// The light image of the wheel views hours and visitors ("the wheel writes the sky").
// A layer of its own in the scene of the sky: nebulae, trail bands, engraved lines, cores.
// It belongs to ansichten.js, not to the sky. The sky only lends its scene and its uniforms.
// The layer hooks in at two places: himmel.setzeZeichnung (new view, new point in time) and himmel.bild (every frame).
// Time views turn as a whole around the centre of the time wheel: for that the layer turns the scene, not every point on its own.
import * as THREE from "three";

const RAUSCH = `
float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rsch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return rsch(p)*.55+rsch(p*2.13+7.1)*.3+rsch(p*4.31+3.7)*.15; }`;
// the same warmth axis as the stars in the sky: fresh blue-white, then white, gold, orange, old ember red
const ALTER = `
vec3 alterFarbe(float a){ float l=log2(1.+a);
  vec3 c=mix(vec3(.5,.72,1.),vec3(1.,.98,.95),smoothstep(.8,3.6,l)); c=mix(c,vec3(1.,.84,.46),smoothstep(4.3,6.4,l));
  c=mix(c,vec3(1.,.5,.16),smoothstep(6.9,8.3,l)); return mix(c,vec3(.96,.2,.08),smoothstep(8.7,9.9,l)); }`;

// Nebula: the same cloud as in the sky, at the places of the data. aZt = (day from which it is there; days over which it rises)
const NEBEL_VS = `
attribute vec3 aPos; attribute vec4 aInf; attribute vec2 aZt; attribute vec3 aCol;
uniform float uT,uNow,uLeben,uA; varying vec2 vUv; varying vec3 vC; varying float vS;
void main(){ vec4 mv=modelViewMatrix*vec4(aPos,1.); float sa=aInf.z;
  float da=smoothstep(0.,aZt.y,uT-aZt.x), k=da*aInf.y*uA;
  float w=sa*6.283+uNow*.018*uLeben*(sa-.5), c=cos(w), s=sin(w);
  vUv=position.xy; vS=sa; mv.xy+=mat2(c,-s,s,c)*position.xy*aInf.x; gl_Position=projectionMatrix*mv;
  vC=aCol*k*.085; if(k<.002) gl_Position=vec4(2.,2.,2.,1.); }`;
const NEBEL_FS = `
varying vec2 vUv; varying vec3 vC; varying float vS; uniform float uNow,uLeben; ${RAUSCH}
void main(){ float r=length(vUv); if(r>1.) discard;
  vec2 q=vUv*2.3+vS*37.+vec2(uNow*.006*uLeben,0.); float n=fbm(q+fbm(q*2.1+5.)*1.1);
  gl_FragColor=vec4(vC*exp(-r*r*3.8)*smoothstep(1.,.5,r)*(.05+2.6*pow(n,3.5)),1.); }`;

// Surfaces. aArt = (kind, time of the place in days, birthday of the light in days, value)
//   Kind 0 trail band: veil of star trails, colour by age, bright seam at the edge (value = 0 at the bottom, 1 at the edge)
//   Kind 1 ray: soft across its direction (uv.x), fades out along uv.y (value = how strongly)
//   Kind 2 fan of light: falls from the source (uv.y = 0) onto what comes later and fades out
const FLAECHE_VS = `
attribute vec3 aC; attribute vec2 aUv; attribute vec4 aArt; varying vec3 vC; varying vec2 vUv; varying vec4 vArt;
void main(){ vC=aC; vUv=aUv; vArt=aArt; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const FLAECHE_FS = `
varying vec3 vC; varying vec2 vUv; varying vec4 vArt; uniform float uT,uNow,uLeben,uA,uSaum,uGeist; ${RAUSCH} ${ALTER}
void main(){ float art=vArt.x;
  float da=vArt.y<-1e8?1.:mix(uGeist,1.,smoothstep(uSaum,0.,vArt.y-uT));
  vec3 grund=vArt.z<-1e8?vec3(1.):alterFarbe(max(uT-vArt.z,0.)); float I;
  if(art<.5){ float zug=rsch(vec2(vUv.x*.007+uNow*.01*uLeben,vUv.y*.5)), fein=rsch(vec2(vUv.x*.03,vUv.y*1.7+3.));
    I=(.1+.62*zug*zug+.3*fein*zug)*(.3+.7*pow(vArt.w,4.)); }
  else if(art<1.5){ I=exp(-vUv.x*vUv.x*4.5)*mix(1.,exp(-vUv.y*2.4),vArt.w); }
  else { float zug=rsch(vec2(vUv.x*5.,vUv.y*2.-uNow*.2*uLeben)); I=exp(-vUv.y*2.6)*(1.-vUv.y)*smoothstep(1.,.55,abs(vUv.x))*(.55+.7*zug); }
  gl_FragColor=vec4(grund*vC*I*da*uA,1.); }`;
const LINIE_VS = `
attribute vec3 aC; attribute float aZt; uniform float uT,uA,uSaum; varying vec3 vC;
void main(){ float da=aZt<-1e8?1.:mix(.3,1.,smoothstep(uSaum,0.,aZt-uT)); vC=aC*da*uA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const LINIE_FS = `varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }`;
// Cores. aInf = (size, brightness, sharpness, kind). Kind 0: the core of the galaxy. Kind 1: body of a publication, sharpness is certainty.
const KERN_VS = `
attribute vec3 aPos; attribute vec4 aInf; attribute vec3 aCol; uniform float uA; varying vec2 vUv; varying vec3 vC; varying vec2 vI;
void main(){ vUv=position.xy; vC=aCol*aInf.y*uA; vI=aInf.zw; vec4 mv=modelViewMatrix*vec4(aPos,1.); mv.xy+=position.xy*aInf.x; gl_Position=projectionMatrix*mv; }`;
const KERN_FS = `
varying vec2 vUv; varying vec3 vC; varying vec2 vI;
void main(){ float r=length(vUv); if(r>1.) discard; vec3 c;
  if(vI.y<.5){ float I=exp(-r*r*60.)*1.1+.05/(1.+r*r*30.)*smoothstep(1.,.5,r); c=mix(vec3(1.,.72,.4),vec3(1.,.93,.8),exp(-r*r*40.))*I; }
  else { float s=vI.x, w=mix(.78,.012,s), rho=mix(.12,.2,s);
    float a=mix(exp(-r*r*5.5),1.-smoothstep(rho-w*.25,rho+w,r),smoothstep(0.,.3,s))*smoothstep(1.,.8,r);
    float sp=step(.95,s); vec2 q=abs(vUv);
    c=vec3(1.,.92,.78)*(a+sp*(exp(-q.y*60.)*exp(-q.x*3.6)+exp(-q.x*60.)*exp(-q.y*3.6))*.6); }
  gl_FragColor=vec4(c*vC,1.); }`;

let morphFn = () => 0;
// ansichten.js asks whether the image already stands. On that depends which point in time a time view takes its places from.
export const morphJetzt = () => morphFn();
export const leer = () => ({ nebel: { p: [], inf: [], zt: [], c: [] }, fl: { p: [], c: [], uv: [], art: [] }, li: { p: [], c: [], zt: [] }, kern: { p: [], inf: [], c: [] } });

export function baueBild(himmel) {
  const { szene, U } = himmel, add = { blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true };
  const UB = { uT: U.uT, uNow: U.uNow, uLeben: U.uLeben, uA: { value: 0 }, uSaum: { value: 1 }, uGeist: { value: 0.07 } };
  const quad = new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3);
  const mNebel = new THREE.ShaderMaterial({ vertexShader: NEBEL_VS, fragmentShader: NEBEL_FS, uniforms: UB, ...add });
  const mFl = new THREE.ShaderMaterial({ vertexShader: FLAECHE_VS, fragmentShader: FLAECHE_FS, uniforms: UB, side: THREE.DoubleSide, ...add });
  const mLi = new THREE.ShaderMaterial({ vertexShader: LINIE_VS, fragmentShader: LINIE_FS, uniforms: UB, ...add });
  const mKern = new THREE.ShaderMaterial({ vertexShader: KERN_VS, fragmentShader: KERN_FS, uniforms: UB, ...add });
  const f32 = (a) => new Float32Array(a);
  // A set of four draw calls: nebulae, surfaces, lines, cores
  function satz() {
    const g = new THREE.Group(), teile = {};
    const neu = (name, obj, ordnung) => { obj.frustumCulled = false; obj.renderOrder = ordnung; obj.visible = false; teile[name] = obj; g.add(obj); };
    neu("nebel", new THREE.Mesh(new THREE.InstancedBufferGeometry(), mNebel), 2);
    neu("fl", new THREE.Mesh(new THREE.BufferGeometry(), mFl), 7);
    neu("li", new THREE.LineSegments(new THREE.BufferGeometry(), mLi), 8);
    neu("kern", new THREE.Mesh(new THREE.InstancedBufferGeometry(), mKern), 4);
    function setze(d) {
      d = d || leer();
      for (const k in teile) teile[k].geometry.dispose();
      const inst = (n) => { const gg = new THREE.InstancedBufferGeometry(); gg.setAttribute("position", quad); gg.setIndex([0, 1, 2, 0, 2, 3]); gg.instanceCount = n; return gg; };
      const ia = (a, n) => new THREE.InstancedBufferAttribute(f32(a), n), ba = (a, n) => new THREE.BufferAttribute(f32(a), n);
      let gg = inst(d.nebel.p.length / 3); gg.setAttribute("aPos", ia(d.nebel.p, 3)); gg.setAttribute("aInf", ia(d.nebel.inf, 4)); gg.setAttribute("aZt", ia(d.nebel.zt, 2)); gg.setAttribute("aCol", ia(d.nebel.c, 3)); teile.nebel.geometry = gg; teile.nebel.visible = d.nebel.p.length > 0;
      gg = new THREE.BufferGeometry(); gg.setAttribute("position", ba(d.fl.p, 3)); gg.setAttribute("aC", ba(d.fl.c, 3)); gg.setAttribute("aUv", ba(d.fl.uv, 2)); gg.setAttribute("aArt", ba(d.fl.art, 4)); teile.fl.geometry = gg; teile.fl.visible = d.fl.p.length > 0;
      gg = new THREE.BufferGeometry(); gg.setAttribute("position", ba(d.li.p, 3)); gg.setAttribute("aC", ba(d.li.c, 3)); gg.setAttribute("aZt", ba(d.li.zt, 1)); teile.li.geometry = gg; teile.li.visible = d.li.p.length > 0;
      gg = inst(d.kern.p.length / 3); gg.setAttribute("aPos", ia(d.kern.p, 3)); gg.setAttribute("aInf", ia(d.kern.inf, 4)); gg.setAttribute("aCol", ia(d.kern.c, 3)); teile.kern.geometry = gg; teile.kern.visible = d.kern.p.length > 0;
    }
    return { g, setze };
  }
  // "mit" turns with the image, "fest" stays fixed on the screen (reading ray, scale, threads to the wheel)
  const mit = satz(), fest = satz(); szene.add(mit.g); mit.g.add(fest.g);
  let key = null, dreh = 0, mitte = [0, 0, 0], achse = new THREE.Vector3(0, 0, 1), da = false;
  const q = new THREE.Quaternion(), v = new THREE.Vector3(), c = new THREE.Vector3();
  function setze(b) {
    da = !!b; if (!b) return;
    if (b.key !== key) { key = b.key; mit.setze(b.statisch()); }
    fest.setze(b.fest); dreh = b.dreh || 0; mitte = b.mitte; achse.set(...b.achse); UB.uSaum.value = b.saum || 1; UB.uGeist.value = b.geist ?? 0.07;
  }
  const weich = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // Turn the scene around the centre of the wheel. In the sky (morph 0) it stands still, in the image it turns fully along.
  function stelle() {
    const m = himmel.morph(), w = da ? dreh * weich(0.34, 0.8, m) : 0; UB.uA.value = da ? weich(0.45, 1, m) : 0; mit.g.visible = UB.uA.value > 0.001;
    c.set(...mitte);
    q.setFromAxisAngle(achse, -w); szene.quaternion.copy(q); szene.position.copy(c).sub(v.copy(c).applyQuaternion(q)); szene.updateMatrix(); szene.matrixWorld.copy(szene.matrix);
    q.invert(); fest.g.quaternion.copy(q); fest.g.position.copy(c).sub(v.copy(c).applyQuaternion(q));
  }
  morphFn = () => himmel.morph();
  const altZ = himmel.setzeZeichnung, altB = himmel.bild;
  himmel.setzeZeichnung = (z) => { altZ(z); setze(z && z.bild); };
  himmel.bild = (dt, now, zustand) => { stelle(); return altB(dt, now, zustand); };
  return { setze };
}
