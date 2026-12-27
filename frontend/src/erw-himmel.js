// ERW: the bodies of the mentions in the sky.
// Light (WebGL): glow at the head and a shining tail. Its strength is the measured rise alone. Without a rise there is no light.
// Lines (WebGL): hairline of the tail (length = reach), perpendicular onto the arm, flight path, brackets before and after.
// Signs (SVG, the same in the picture and in the list): the shape is the verdict, readable without colour too.
import * as THREE from "three";

const KOMET_VS = `
attribute vec3 aKopf; attribute vec3 aEnde; attribute vec4 aDat;
uniform vec2 uRes; uniform float uDpr,uA;
varying vec2 vP; varying vec2 vS; varying float vLen; varying vec4 vDat; varying float vPad;
void main(){
  vec4 a=projectionMatrix*modelViewMatrix*vec4(aKopf,1.), b=projectionMatrix*modelViewMatrix*vec4(aEnde,1.);
  vec2 pa=a.xy/a.w*uRes*.5, pb=b.xy/max(b.w,.001)*uRes*.5, d=pb-pa; float len=length(d);
  vec2 t=len>.001?d/len:vec2(1.,0.), n=vec2(-t.y,t.x);
  float pad=(17.+9.*aDat.x)*uDpr*(1.+.25*max(aDat.w,0.));
  vec2 q=vec2(mix(-pad,len+pad*.3,position.x*.5+.5),position.y*pad), o=t*q.x+n*q.y, p=pa+o;
  gl_Position=vec4(p/(uRes*.5)*a.w,a.z,a.w); vP=q/uDpr; vS=o/uDpr; vLen=len/uDpr; vDat=aDat; vPad=pad/uDpr;
  if(aDat.x<=.001||uA<=.001||a.w<=0.||b.w<=0.) gl_Position=vec4(2.,2.,2.,1.); }`;
// Measures in the fragment shader in CSS pixels. The head resembles the bright stars of the galaxy (core, cross of rays), the tail points to the source.
const KOMET_FS = `
varying vec2 vP; varying vec2 vS; varying float vLen; varying vec4 vDat; varying float vPad; uniform float uA,uNow;
float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rsch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
void main(){ float L=vDat.x, weich=vDat.y, d=length(vP), rand=smoothstep(vPad,vPad*.4,d);
  // sharp = clear and alone: a glaring point with a cross of rays. weich = shared: the same amount of light, spread out blurred, the tail forks.
  float s0=mix(1.5+.5*L,4.4+1.4*L,weich);
  float kern=exp(-d*d/(s0*s0))*mix(2.4+1.6*L,.75+.4*L,weich);
  float hof=(.07+.09*L)/(1.+d*d/mix(26.,80.,weich));
  vec2 a=abs(vS); float sl=6.+5.*L;
  float strahl=(1.-weich)*(exp(-a.y*1.7)*exp(-a.x/sl)+exp(-a.x*1.7)*exp(-a.y/sl))*(.42+.34*L);
  float u=clamp(vP.x/max(vLen,1.),0.,1.), br=mix(1.2,2.6+1.6*L,u)*(1.+weich*.4), gabel=weich*u*(3.+2.4*L);
  float quer=exp(-pow((abs(vP.y)-gabel)/br,2.));
  float fas=.55+.45*rsch(vec2(vP.x*.11+uNow*.9,vP.y*.6+vDat.z*17.));
  float schweif=smoothstep(0.,4.,vP.x)*quer*exp(-u*1.9)*smoothstep(1.,.5,u)*fas*(.7+.5*L)*mix(1.,.75,weich);
  float I=(kern+hof+strahl)*rand+schweif;
  gl_FragColor=vec4((vec3(1.,.92,.78)*I+vec3(.45,.62,1.)*schweif*.22)*uA*(vDat.w<0.?.2:1.+.35*vDat.w),1.); }`;
const LINIE_VS = `attribute vec3 aC; varying vec3 vC; void main(){ vC=aC; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const LINIE_FS = `varying vec3 vC; uniform float uA; void main(){ gl_FragColor=vec4(vC*uA,1.); }`;

export function baueKometen(himmel, anzahl) {
  const add = { blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true };
  const U = { uRes: { value: new THREE.Vector2(1, 1) }, uDpr: { value: 1 }, uA: { value: 0 }, uNow: { value: 0 } };
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3)); g.setIndex([0, 1, 2, 0, 2, 3]);
  const aKopf = new THREE.InstancedBufferAttribute(new Float32Array(anzahl * 3), 3), aEnde = new THREE.InstancedBufferAttribute(new Float32Array(anzahl * 3), 3), aDat = new THREE.InstancedBufferAttribute(new Float32Array(anzahl * 4), 4);
  for (const a of [aKopf, aEnde, aDat]) a.setUsage(THREE.DynamicDrawUsage);
  g.setAttribute("aKopf", aKopf); g.setAttribute("aEnde", aEnde); g.setAttribute("aDat", aDat); g.instanceCount = 0;
  const licht = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: KOMET_VS, fragmentShader: KOMET_FS, uniforms: U, ...add })); licht.frustumCulled = false; licht.renderOrder = 11;
  const MAXP = 9000, gl = new THREE.BufferGeometry(), lPos = new THREE.BufferAttribute(new Float32Array(MAXP * 3), 3), lCol = new THREE.BufferAttribute(new Float32Array(MAXP * 3), 3);
  lPos.setUsage(THREE.DynamicDrawUsage); lCol.setUsage(THREE.DynamicDrawUsage); gl.setAttribute("position", lPos); gl.setAttribute("aC", lCol); gl.setDrawRange(0, 0);
  const linien = new THREE.LineSegments(gl, new THREE.ShaderMaterial({ vertexShader: LINIE_VS, fragmentShader: LINIE_FS, uniforms: { uA: U.uA }, ...add })); linien.frustumCulled = false; linien.renderOrder = 8;
  const gruppe = new THREE.Group(); gruppe.add(linien, licht); gruppe.visible = false; himmel.szene.add(gruppe);
  const v2 = new THREE.Vector2(); let np = 0;
  return {
    sichtbar(an) { gruppe.visible = an; },
    // Pen for the lines of one frame
    beginn() { np = 0; },
    linie(a, b, hell = 1, hell2 = hell) { if (np + 2 > MAXP) return; lPos.array.set(a, np * 3); lPos.array.set(b, np * 3 + 3); const c = lCol.array, j = np * 3; c[j] = c[j + 1] = hell * 0.92; c[j + 2] = hell; c[j + 3] = c[j + 4] = hell2 * 0.92; c[j + 5] = hell2; np += 2; },
    strich(a, b, hell = 1, n = 12, hell2 = hell) { for (let i = 0; i < n; i += 2) { const s = i / n, e = (i + 1) / n, h = hell + (hell2 - hell) * s; this.linie([a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s], [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e], h); } },
    setze(koerper, alpha, now) {
      himmel.renderer.getDrawingBufferSize(v2); U.uRes.value.copy(v2); U.uDpr.value = himmel.renderer.getPixelRatio(); U.uA.value = alpha; U.uNow.value = now;
      let n = 0; for (const k of koerper) { if (!(k.licht > 0) || n >= anzahl) continue; aKopf.array.set(k.ort, n * 3); aEnde.array.set(k.schein, n * 3); aDat.array.set([k.licht, k.weich ? 1 : 0, k.saat, k.matt ? -1 : k.hi], n * 4); n++; }
      g.instanceCount = n; aKopf.needsUpdate = aEnde.needsUpdate = aDat.needsUpdate = true;
      gl.setDrawRange(0, np); lPos.needsUpdate = lCol.needsUpdate = true;
    },
  };
}

// The six signs. Reference field -8..8. anteil: for "too early" the part of the two days that has passed.
export function zeichen(urteil, anteil = 0.4, himmel = false) {
  const s = `fill="none" stroke="#fff" stroke-width="1.3"`, g = himmel ? `<circle r="6.3" fill="#000" opacity=".5"/>` : "";
  if (urteil === "clear") return `<circle r="${himmel ? 3.3 : 4.7}" fill="#fff"/>`;
  if (urteil === "shared") return himmel ? `<circle r="3.3" fill="#fff"/>` : `<circle cx="-1.5" cy="1.2" r="4" fill="#fff"/><circle cx="4.5" cy="-3.9" r="2.2" ${s}/>`;
  if (urteil === "none") return g + `<circle r="4.3" ${s}/>`;
  if (urteil === "early") { const a = Math.max(0.08, Math.min(0.92, anteil)) * 6.2831853, x = 4.6 * Math.sin(a), y = -4.6 * Math.cos(a); return g + `<circle r="4.6" ${s}/><path d="M0,0V-4.6A4.6,4.6 0 ${a > Math.PI ? 1 : 0} 1 ${x.toFixed(2)},${y.toFixed(2)}Z" fill="#fff"/>`; }
  if (urteil === "no_baseline") return g + `<circle r="4.7" ${s} stroke-dasharray="2.5 2.42"/>`;
  return g + `<path d="M0,-5.8L5.8,0L0,5.8L-5.8,0Z" ${s} stroke-dasharray="2.4 1.7"/>`;
}
export const zeichenSvg = (urteil, anteil) => `<svg viewBox="-9 -9 18 18" aria-hidden="true">${zeichen(urteil, anteil)}</svg>`;
// One point per star for "influence per repository": 1 = after exactly one mention, 2 = claimed more than once, 0 = no mention nearby
export const punktSvg = (art) => `<svg viewBox="-6 -6 12 12" aria-hidden="true">${art === 1 ? `<circle r="4" fill="#fff"/>` : art === 2 ? `<circle cx="-1" cy=".8" r="3.3" fill="#fff"/><circle cx="3.2" cy="-3" r="1.7" fill="none" stroke="#fff" stroke-width="1"/>` : `<circle r="3.4" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1"/>`}</svg>`;
