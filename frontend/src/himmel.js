// The sky: one Three.js scene.
// Data:   star = one GitHub star (bright, with core and glint). Grain = one counted visitor on one day (fine cool dust).
// Decoration: nebula (smoothed star density per repo, in the tint of the repo), core (sum of all stars), distant background points.
//         Decoration never has a core, never a glint, cannot be picked and is named in the legend.
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { FARBEN, QFARBEN, T_MAX } from "./daten.js";
import { fmt } from "./i18n.js";

const RAUSCH = `
float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rsch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return rsch(p)*.55+rsch(p*2.13+7.1)*.3+rsch(p*4.31+3.7)*.15; }`;
const MORPH = `float saat=aDat.w; float m=clamp(uMorph*1.5-saat*.5,0.,1.); m=m*m*(3.-2.*m);`;

const STERN_VS = `
attribute vec3 aPos; attribute vec4 aAlt; attribute vec4 aDat; attribute vec2 aZust; attribute float aIdx; attribute vec4 aNah;
uniform float uNahM,uT,uNow,uMorph,uDpr,uDefokus,uSel,uNah,uBlitz,uStern,uLeben,uHiRepo,uMass,uTon,uAndere; uniform vec2 uRes; uniform vec3 uSchatt; uniform vec3 uFarben[64]; uniform vec4 uSchutz[3];
varying vec2 vUv; varying vec3 vFarbe; varying vec4 vP; varying float vKreis;
// age is the axis of warmth: fresh blue-white, then white, gold, orange, old glowing red
vec3 alterFarbe(float a){ float l=log2(1.+a);
  vec3 c=mix(vec3(.5,.72,1.),vec3(1.,.98,.95),smoothstep(.8,3.6,l)); c=mix(c,vec3(1.,.84,.46),smoothstep(4.3,6.4,l));
  c=mix(c,vec3(1.,.5,.16),smoothstep(6.9,8.3,l)); return mix(c,vec3(.96,.2,.08),smoothstep(8.7,9.9,l)); }
void main(){ ${MORPH}
  vec3 p=mix(aPos,aAlt.xyz,m); float bogen=sin(m*3.14159);
  p+=vec3((fract(saat*5.)-.5)*30.,(saat-.5)*44.,(fract(saat*9.)-.5)*60.)*bogen;
  // the jump up close: the stars of the day move from their knot onto the arc of the day (aNah.w = 1), all others stay
  float mn=clamp(uNahM*1.3-saat*.3,0.,1.); mn=mn*mn*(3.-2.*mn)*aNah.w; p=mix(p,aNah.xyz,mn);
  float teil=mix(1.,aAlt.w,m);
  vec4 mv=modelViewMatrix*vec4(p,1.); vec4 clip=projectionMatrix*mv;
  float e=uNow-aZust.x, an=aZust.y;
  float sicht=an>.5?smoothstep(0.,.08,e):1.-smoothstep(0.,.3,e);
  float blitz=an*exp(-e*1.7)*uBlitz, stoss=an*exp(-e*6.)*uBlitz;
  float alter=max(uT-aDat.x,0.), frisch=(1.-smoothstep(.7,1.5,alter))*an, kl=aDat.z, jung=1.-smoothstep(2.,90.,alter);
  // twinkling by age: young light is restless, old light stands almost still. Now and then a flash.
  float fl=1.+uLeben*((.06+.24*jung)*sin(uNow*(1.1+saat*2.7)+saat*90.)+.8*pow(max(0.,sin(uNow*(.21+saat*.33)+saat*53.)),40.));
  float puls=1.+uLeben*frisch*.22*sin(uNow*2.1+saat*20.);
  float nah=clamp(pow(uNah/max(-mv.z,1.),.6),.6,3.6);
  float ich=(uStern>-.5&&abs(uStern-aIdx)<.5)?1.:0.;
  float gr=(1.12+kl*.4+frisch*.4+ich*.9)*nah*(1.+blitz*1.2)*puls;
  float hell=(.95+kl*.55+frisch*1.9+ich*3.)*fl+(blitz*4.5+stoss*11.)/(nah*nah);
  float wahl=(uSel<-.5||abs(uSel-aDat.y)<.5)?1.:uAndere;
  if(uStern>-.5&&ich<.5) wahl*=.4;
  if(uHiRepo>-.5) wahl*=abs(uHiRepo-aDat.y)<.5?1.35:.22;
  float schatt=(abs(uSchatt.x-aDat.y)<.5&&aDat.x>=uSchatt.y&&aDat.x<uSchatt.z)?.22:1.;
  float kreis=uDefokus*(5.+saat*9.)*nah;
  // rays: milestones and the chosen star always carry them. Fresh stars only up close: from afar the rays
  // of a dense burst would add up to an angular field instead of a round glow.
  float glanz=(kl>2.5||blitz>.04||ich>.5)?1.:max(smoothstep(2.,3.,nah)*.7,step(.3,frisch)*smoothstep(1.,2.1,nah));
  float halb=max(gr*7.+glanz*(9.+kl*3.+frisch*7.+ich*14.+blitz*30.)*nah,5.)+kreis;
  vUv=position.xy; clip.xy+=position.xy*halb*uMass*uDpr/uRes*2.*clip.w; gl_Position=clip;
  vP=vec4(gr/halb,glanz*schatt,e*.8,an*exp(-e*2.2)*step(e,1.6)*uBlitz*uBlitz); vKreis=kreis/halb;
  vec3 f=alterFarbe(alter); f=mix(f,f*.5+uFarben[int(aDat.y+.5)]*.8,.14+m*uTon); /* uTon: Farbstich des Repos je Ansicht */
  // text guard: behind head, sentence and bar stars step back softly (uSchutz: boxes in the picture), so that no star shines through a line. The chosen star stays bright.
  vec2 nd=clip.xy/clip.w; float frei=1.; for(int i=0;i<3;i++){ vec4 sz=uSchutz[i]; frei*=1.-.88*smoothstep(sz.x-.07,sz.x+.015,nd.x)*smoothstep(sz.z+.07,sz.z-.015,nd.x)*smoothstep(sz.y-.1,sz.y+.02,nd.y)*smoothstep(sz.w+.1,sz.w-.02,nd.y); }
  vFarbe=f*hell*sicht*wahl*teil*schatt*mix(frei,1.,ich); }`;
const STERN_FS = `
varying vec2 vUv; varying vec3 vFarbe; varying vec4 vP; varying float vKreis;
void main(){ float r=length(vUv), k=vP.x; if(r>1.) discard;
  float kern=exp(-r*r/(k*k)), rand=smoothstep(1.,.55,r);
  float hof=.06/(1.+pow(r/(k*2.),2.))*rand;
  // the rays fade like a bell. With a hard end many dense stars together would give an angular glow.
  vec2 q=abs(vUv); float gl=vP.y*(exp(-q.y/(k*.3))*exp(-q.x*q.x*8.5)*(1.+.35*exp(-q.x*9.))+exp(-q.x/(k*.3))*exp(-q.y*q.y*8.5)*(1.+.35*exp(-q.y*9.)))*.2*rand;
  float ring=vP.w*exp(-pow((r-vP.z)/.02,2.))*.16*step(vP.z,.95);
  float licht=kern+hof+gl+ring;
  if(vKreis>.02){ float sch=smoothstep(vKreis,vKreis*.86,r)*(.7+.3*smoothstep(vKreis*.5,vKreis,r));
    licht=mix(licht,sch*min(1.,k*k/(vKreis*vKreis)*2.2),clamp(vKreis/k*.35,0.,1.)); }
  gl_FragColor=vec4(mix(vFarbe,vec3(dot(vFarbe,vec3(.33))),kern*.5)*licht,1.); }`;

const STAUB_VS = `
attribute vec3 aPos; attribute vec4 aAlt; attribute vec3 aEnd; attribute vec3 aMit; attribute vec4 aDat; attribute vec4 aNah;
uniform float uNahM,uLo,uHi,uNow,uMorph,uFluss,uDpr,uSel,uNah,uDefokus,uMenge,uFarbart,uHiTag,uHiQ,uLeben,uBeitrag,uBeitragQ,uMass,uSpaet,uKorn,uKornH;
uniform vec3 uFarben[64]; uniform vec3 uQ[5];
varying vec3 vC; varying float vGross;
void main(){ ${MORPH}
  vec3 ziel=aAlt.xyz; float fl=1.;
  if(uFluss>.5){ float s=fract(saat*13.7+uNow*(.035+.04*fract(saat*91.))); float u=1.-s;
    ziel=u*u*aAlt.xyz+2.*u*s*aMit+s*s*aEnd; fl=smoothstep(0.,.05,s)*smoothstep(1.,.9,s); } /* flow along an arc through aMit */
  // in the sky the dust drifts slowly around the core, each grain on the radius of its day
  float lauf=fract(saat*7.31+uNow*.012*uLeben), wk=(lauf-.5)*.22*uLeben, cs=cos(wk), sn=sin(wk);
  vec3 heim=vec3(aPos.x*cs-aPos.z*sn,aPos.y,aPos.x*sn+aPos.z*cs); float strom=mix(1.,sin(lauf*3.14159),uLeben*.8*(1.-m));
  vec3 p=mix(heim,ziel,m); p+=vec3(0.,(saat-.5)*30.,(fract(saat*9.)-.5)*40.)*sin(m*3.14159);
  float mn=clamp(uNahM*1.3-saat*.3,0.,1.); mn=mn*mn*(3.-2.*mn)*aNah.w; p=mix(p,aNah.xyz+vec3(0.,sin(uNow*.5+saat*40.)*.12*uLeben,0.),mn);
  vec4 mv=modelViewMatrix*vec4(p,1.); gl_Position=projectionMatrix*mv;
  float da=step(uLo,aDat.x+.5)*step(aDat.x-1.+fract(saat*3.3),uHi)*step(fract(saat*17.3),uMenge);
  float teil=mix(1.,aAlt.w,m), wahl=(uSel<-.5||abs(uSel-aDat.y)<.5)?1.:.2;
  float nah=clamp(pow(uNah/max(-mv.z,1.),.5),.6,3.);
  gl_PointSize=((1.2+fract(saat*7.)*1.1)*nah+uDefokus*7.+m*(1.5+uFluss*.9)*uKorn)*uDpr*mix(1.,uMass,.7);
  vec3 neutral=vec3(.58,.68,.88), bei=abs(aDat.z-uBeitragQ)<.5?mix(neutral,vec3(1.,.6,.2)*1.6,uBeitrag):neutral;
  vec3 fc=uFarbart<.5?neutral:uFarbart<1.5?uFarben[int(aDat.y+.5)]:uQ[int(aDat.z+.5)];
  float hi=1.; if(uHiTag>-.5) hi*=abs(uHiTag-aDat.x)<.5?2.6:.4; if(uHiQ>-.5) hi*=abs(uHiQ-aDat.z)<.5?1.9:.25;
  vC=mix(bei,fc*mix(1.,hi,m),m)*da*teil*wahl*fl*strom*.2/(1.+uDefokus*2.)*(1.+m*(2.4+uFluss*1.4))*mix(1.,uKornH,m);
  if(da<.5) gl_Position=vec4(2.,2.,2.,1.); }`;
const STAUB_FS = `varying vec3 vC; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*smoothstep(1.,.25,r),1.); }`;

// Nebula: soft, noisy clouds at the places of the stars of a repo. Decoration, derived from the data.
const GAS_VS = `
attribute vec3 aPos; attribute vec4 aInf; attribute float aSaat; attribute vec4 aAlt; attribute float aAltH; attribute vec4 aNah;
uniform float uNahM,uT,uNow,uMorph,uSel,uGas,uLeben,uMenge,uAndere,uSchleier; uniform vec3 uFarben[64];
varying vec2 vUv; varying vec3 vC; varying float vS; varying float vK;
void main(){ float m=uMorph*uMorph*(3.-2.*uMorph); float mn=uNahM*uNahM*(3.-2.*uNahM)*aNah.w; vec4 mv=modelViewMatrix*vec4(mix(mix(aPos,aAlt.xyz,m),aNah.xyz,mn),1.); float gr=aInf.z*mix(1.,aAlt.w,m);   // the nebula flies with its stars
  // in the jump the arc of the day lies in the nebula of its repository: the clouds of the day are there already, otherwise they grow over 30 days
  float da=max(smoothstep(0.,30.,uT-aInf.x),mn*.62*step(aInf.x,uT))*step(aSaat,uMenge), wahl=(uSel<-.5||abs(uSel-aInf.y)<.5)?1.:.12+uAndere;
  float nahe=smoothstep(gr*.25,gr*1.3,-mv.z);
  float w=aSaat*6.283+uNow*.018*uLeben*(aSaat-.5), c=cos(w), s=sin(w);
  vUv=position.xy; vS=aSaat; mv.xy+=mat2(c,-s,s,c)*position.xy*gr; gl_Position=projectionMatrix*mv;
  float rad=length(aPos.xz); vec3 f=mix(uFarben[int(aInf.y+.5)],vec3(1.,.66,.34),exp(-rad/15.)*.85);
  vK=da*wahl*nahe*uGas*abs(aInf.w)*(aInf.w<0.?uSchleier*(1.-m):1.)*mix(1.,aAltH,m)*(1.+mn*.8); /* aInf.w below 0: veils above and below the disc, only up close */ vC=f*vK*.085; if(da*uGas<.001||vK<.0004) gl_Position=vec4(2.,2.,2.,1.); }`;
const GAS_FS = `
varying vec2 vUv; varying vec3 vC; varying float vS; varying float vK; uniform float uNow,uLeben,uDunkel,uFein; ${RAUSCH}
void main(){ float r=length(vUv); if(r>1.) discard;
  vec2 q=vUv*2.3+vS*37.+vec2(uNow*.006*uLeben,0.); float n=fbm(q+fbm(q*2.1+5.)*1.1);
  float a=exp(-r*r*3.8)*smoothstep(1.,.5,r)*(.05+2.6*pow(n,3.5));
  // up close the nebula gets structure: fibres, dark lanes and a fine grain like dust against the light. Decoration, no value.
  float px=max(fwidth(vUv.x),1e-5);   // small when the cloud is large in the picture. Only then is the fine layer worth it, distant clouds stay cheap.
  if(uFein>.01&&px<.0075&&a>.0015){ float tief=smoothstep(.005,.0014,px);   // deep: the cloud fills the screen, then a finer layer is added
    float fas=1.-abs(2.*fbm(q*2.9+n*2.1+11.)-1.), rinne=smoothstep(.62,.3,rsch(q*1.7+3.)*.62+n*.5), fein=0.;
    if(tief>.02) fein=1.-abs(2.*fbm(q*8.3+fas*1.7+23.)-1.);
    float f2=exp2(floor(log2(.2/px))), korn=pow(rsch(vUv*f2+vS*13.),7.)*5.*rinne;
    a*=mix(1.,(.3+2.2*pow(fas,5.)+tief*1.5*pow(fein,4.)+korn)*(.4+.6*rinne),uFein*smoothstep(.0075,.005,px)); }
  if(uDunkel>.5) gl_FragColor=vec4(vec3(1.-min(.6,exp(-r*r*3.)*smoothstep(1.,.4,r)*(.1+1.6*n*n)*vK*1.5)),1.); else gl_FragColor=vec4(vC*a,1.); }`;

// Core and disc: the sum of all stars as a glow in the middle
const SCHEIBE_FS = `
varying vec2 vP; uniform float uKern,uNow,uLeben,uMorph,uRand; ${RAUSCH}
void main(){ float r=length(vP), w=atan(vP.y,vP.x);
  // the angle jumps from pi to -pi: before the jump the noise fades into its own continuation, otherwise a seam cuts through the disc
  float u=w*2.2-log(1.+r*.03)*8.+uNow*.004*uLeben, sp=mix(fbm(vec2(u,r*.09)),fbm(vec2(u-13.8230077,r*.09)),smoothstep(1.6,3.14159265,w));
  float I=exp(-r/3.4)*.9+exp(-r/10.)*.34*(.5+.9*sp)+exp(-r/36.)*.06*(.2+1.5*sp*sp);
  vec3 c=mix(vec3(1.,.93,.78),vec3(1.,.5,.2),smoothstep(0.,26.,r)); c=mix(c,vec3(.45,.55,.9),smoothstep(30.,80.,r));
  gl_FragColor=vec4(c*I*uKern*smoothstep(uRand+8.,uRand-6.,r)*(1.-uMorph),1.); }`;
const KERN_FS = `varying vec2 vUv; uniform float uHell; void main(){ float r=length(vUv); if(r>1.) discard;
  float I=exp(-r*r*60.)*1.1+.05/(1.+r*r*30.)*smoothstep(1.,.5,r); gl_FragColor=vec4(mix(vec3(1.,.72,.4),vec3(1.,.93,.8),exp(-r*r*40.))*I*uHell,1.); }`;
const FERN_VS = `attribute float aH; uniform float uDpr,uHell; varying float vH; void main(){ vH=aH*uHell; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=(1.+aH*1.1)*uDpr; }`;
const FERN_FS = `varying float vH; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.5,.56,.7)*vH*smoothstep(1.,.3,r),1.); }`;

const LINIE_VS = `
attribute vec2 aInfo; uniform float uT,uSel,uMorph,uStark,uNaheL; uniform vec3 uFarben[64]; varying vec3 vC;
void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  float gross=step(50.,aInfo.y), rp=aInfo.y-gross*100.;
  float a=step(aInfo.x,uT)*(abs(uSel-rp)<.5?uStark*(1.-gross*.4):uSel<-.5?uStark*(1.-gross):0.)*(1.-smoothstep(0.,.25,uMorph));
  // up close the chains step back: the coarse strokes of large repositories vanish entirely, they would only be long lines across the picture there
  a*=mix(1.,gross>.5?0.:.4,uNaheL);
  vC=mix(vec3(.85,.9,1.),uFarben[int(rp+.5)],.6)*a; }`;
const LINIE_FS = `varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }`;
const FARB_VS = `attribute vec3 aC; uniform float uA; varying vec3 vC; void main(){ vC=aC*uA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;

// The jump from close up: the day lies as an arc in the nebula, in the design language of the time wheel.
// Arc of the day: a band with a bright edge and engraved hour strokes (every third one longer). What has not happened yet stays dashed.
const BOGEN_VS = `attribute float aRad; attribute float aV; varying float vRad; varying float vV; void main(){ vRad=aRad; vV=aV; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const BAND_FS = `
varying float vRad; varying float vV; uniform float uHell,uRadJetzt,uRad0,uDr,uRadA,uRadE; ${RAUSCH}
void main(){ float h=(vRad-uRad0)/uDr, f=abs(fract(h+.5)-.5), fw=max(fwidth(h),1e-4);
  float lang=mod(floor(h+.5),3.)<.5?.8:.42, strich=(1.-smoothstep(fw*.7,fw*1.7,f))*step(vV,lang)*smoothstep(0.,.05,vV);
  float kante=smoothstep(.07,0.,vV)*1.25+smoothstep(.94,1.,vV)*.3;
  // brushed like the metal of the time wheel: fine strokes along the rim, some shine on top
  float zug=rsch(vec2(vRad*2.2,vV*52.))*.6+rsch(vec2(vRad*.7+4.,vV*17.))*.4, grund=.03+.055*zug+.07*(1.-vV)*(1.-vV);
  // what has not happened yet is not engraved: only a dashed edge
  float spaeter=smoothstep(uRadJetzt-.02,uRadJetzt+.02,vRad);
  float I=mix(grund+kante+strich*.95,smoothstep(.07,0.,vV)*.55*step(.5,fract(h*6.)),spaeter);
  float ende=smoothstep(uRadA,uRadA+.3,vRad)*smoothstep(uRadE,uRadE-.4,vRad);
  gl_FragColor=vec4(vec3(.8,.87,1.)*I*ende*uHell,1.); }`;
// Brackets below the arc: lines that follow the arc. They are drawn only between their limits (uK: from, to, from, to as radii).
const KLAMMER_FS = `varying float vRad; varying float vV; uniform float uHell; uniform vec4 uK; void main(){ float in1=step(uK.x,vRad)*step(vRad,uK.y), in2=step(uK.z,vRad)*step(vRad,uK.w); if(in1+in2<.5) discard; gl_FragColor=vec4(vec3(.9,.93,1.)*uHell*mix(.55,1.,in2),1.); }`;
// Light of a publication: it starts at the body and falls only on what comes later. The longer ago, the weaker: closeness in time, no attribution per star.
// uArt 0: curtain of rays from the body to the arc. uArt 1: path of light on the arc itself.
const LICHT_FS = `
varying float vRad; varying float vV; uniform float uStufe,uHell,uNow,uRadJetzt,uLeben,uRadK,uDr,uArt; ${RAUSCH}
void main(){ float dh=(vRad-uRadK)/uDr; if(dh<0.) discard;
  float fein=pow(rsch(vec2(dh*7.,1.7)),2.2), grob=rsch(vec2(dh*1.3,3.)), zug=rsch(vec2(dh*4.,vV*3.-uNow*.22*uLeben));
  float luecke=uStufe<2.5?smoothstep(.34,.58,grob):1.;
  float aus=exp(-dh*.36)*smoothstep(0.,.1,dh)*smoothstep(uRadJetzt+.06,uRadJetzt-.3,vRad);
  float I;
  if(uArt<.5){ float hoch=smoothstep(0.,.06,vV)*(.55+.45*vV); I=uStufe<1.5?.06*exp(-dh*.5)*hoch:(.03+fein*luecke*(uStufe<2.5?.3:.5)*(.7+.5*zug))*hoch; }
  else { float quer=smoothstep(1.,.05,abs(vV*2.-1.)); I=(uStufe<1.5?.08:(uStufe<2.5?.24:.38)*(.55+.45*luecke)*(.75+.35*zug))*quer; }
  vec3 c=mix(vec3(1.,.93,.8),vec3(.62,.78,1.),smoothstep(0.,4.,dh));
  gl_FragColor=vec4(c*I*aus*uHell,1.); }`;
const KOERPER_VS = `uniform float uGr; varying vec2 vUv; void main(){ vUv=position.xy; vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.); mv.xy+=position.xy*uGr; gl_Position=projectionMatrix*mv; }`;
const KOERPER_FS = `
varying vec2 vUv; uniform float uScharf,uHell;
void main(){ float r=length(vUv); if(r>1.) discard; float w=mix(.78,.012,uScharf), rho=mix(.12,.2,uScharf);
  float a=mix(exp(-r*r*5.5),1.-smoothstep(rho-w*.25,rho+w,r),smoothstep(0.,.3,uScharf))*smoothstep(1.,.8,r);
  float sp=step(.95,uScharf); vec2 q=abs(vUv);
  float gl=sp*(exp(-q.y*60.)*exp(-q.x*q.x*6.5)+exp(-q.x*60.)*exp(-q.y*q.y*6.5))*.6+sp*.05/(1.+r*r*30.)*smoothstep(1.,.6,r);
  gl_FragColor=vec4(vec3(1.,.92,.78)*(a+gl)*uHell,1.); }`;
// Event in the sky: shock waves around the jump, so that it is seen at once from any distance
const NOVA_FS = `
varying vec2 vUv; uniform float uNow,uHell,uLeben;
void main(){ float r=length(vUv); if(r>1.) discard; float I=0.;
  for(int i=0;i<3;i++){ float ph=fract(uNow*.22*uLeben+float(i)/3.); float w=.01+ph*.025; I+=exp(-pow((r-ph*.96)/w,2.))*(1.-ph)*(1.-ph)*1.4; }
  I+=.1/(1.+r*r*50.)*smoothstep(1.,.5,r); gl_FragColor=vec4(vec3(.62,.82,1.)*I*uHell,1.); }`;
const OPTIK_FS = `
uniform sampler2D tDiffuse; uniform float uZeit,uCA,uVig,uBel; varying vec2 vUv;
float hsh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uZeit)*43758.5453); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec2 c=vUv-.5; float d=dot(c,c); vec2 v=c*d*uCA;
  vec3 col=vec3(texture2D(tDiffuse,vUv+v).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-v).b);
  col*=uBel*(1.-uVig*smoothstep(.12,.62,d));
  col=pow(aces(col),vec3(1./2.2)); col+=(hsh(gl_FragCoord.xy)-.5)/255.*1.6;
  gl_FragColor=vec4(col,1.); }`;
const UVVS = `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const klemm = (v, a, b) => Math.min(b, Math.max(a, v));

export function baueHimmel(canvas, D, ruhig) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: "high-performance" });
  if (!renderer.capabilities.isWebGL2) throw new Error("kein WebGL 2");
  renderer.setClearColor(0x000000, 1); renderer.toneMapping = THREE.NoToneMapping; renderer.info.autoReset = false;
  const szene = new THREE.Scene(), kamera = new THREE.PerspectiveCamera(38, 1, 0.5, 6000);
  const add = { blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false, transparent: true };
  const vF = FARBEN.map((c) => new THREE.Vector3(...c)), vQ = QFARBEN.map((c) => new THREE.Vector3(...c));
  const U = { uT: { value: 0 }, uNow: { value: 0 }, uMorph: { value: 0 }, uDpr: { value: 1 }, uDefokus: { value: 0 }, uSel: { value: -1 }, uNah: { value: 260 }, uRes: { value: new THREE.Vector2(1, 1) }, uBlitz: { value: 1 },
    uStern: { value: -1 }, uSchutz: { value: [new THREE.Vector4(9, 9, 9, 9), new THREE.Vector4(9, 9, 9, 9), new THREE.Vector4(9, 9, 9, 9)] }, uNahM: { value: 0 }, uAndere: { value: 0.1 }, uTon: { value: 0.5 }, uMass: { value: 1 }, uLeben: { value: 1 }, uHiRepo: { value: -1 }, uSchatt: { value: new THREE.Vector3(-1, 0, 0) }, uFarben: { value: vF } };
  const quad = new THREE.PlaneGeometry(2, 2), quadPos = new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3);
  const instanz = (n) => { const g = new THREE.InstancedBufferGeometry(); g.setAttribute("position", quadPos); g.setIndex([0, 1, 2, 0, 2, 3]); g.instanceCount = n; return g; };
  let zz = 9; const zuf = () => { zz = (zz * 1664525 + 1013904223) >>> 0; return zz / 4294967296; }, gz = () => Math.sqrt(-2 * Math.log(zuf() + 1e-9)) * Math.cos(6.2831853 * zuf());

  // ---- Stars: one draw call, one quad per star ----
  const N = D.sterne.length, g = instanz(N);
  const aPos = new Float32Array(N * 3), aAlt = new Float32Array(N * 4), aDat = new Float32Array(N * 4), aZust = new Float32Array(N * 2), aIdx = new Float32Array(N);
  D.sterne.forEach((s, i) => { aPos.set(s.pos, i * 3); aAlt.set([...s.pos, 1], i * 4); aDat.set([D.tagRel(s.t), s.repo, s.klasse, s.saat], i * 4); aZust.set([-99, 0], i * 2); aIdx[i] = i; });
  const bAlt = new THREE.InstancedBufferAttribute(aAlt, 4), bZust = new THREE.InstancedBufferAttribute(aZust, 2);
  g.setAttribute("aPos", new THREE.InstancedBufferAttribute(aPos, 3)); g.setAttribute("aAlt", bAlt); g.setAttribute("aDat", new THREE.InstancedBufferAttribute(aDat, 4)); g.setAttribute("aZust", bZust); g.setAttribute("aIdx", new THREE.InstancedBufferAttribute(aIdx, 1));
  const sterne = new THREE.Mesh(g, new THREE.ShaderMaterial({ vertexShader: STERN_VS, fragmentShader: STERN_FS, uniforms: U, ...add })); sterne.frustumCulled = false; sterne.renderOrder = 9;

  // ---- Dust: one grain per counted visitor on one day ----
  const K = D.koerner.length, gs = new THREE.BufferGeometry(), kPos = new Float32Array(K * 3), kAlt = new Float32Array(K * 4), kEnd = new Float32Array(K * 3), kMit = new Float32Array(K * 3), kDat = new Float32Array(K * 4);
  D.koerner.forEach((k, i) => { kPos.set(k.pos, i * 3); kAlt.set([...k.pos, 1], i * 4); kDat.set([k.tag, k.repo, k.quelle, k.saat], i * 4); });
  const bkAlt = new THREE.BufferAttribute(kAlt, 4), bkEnd = new THREE.BufferAttribute(kEnd, 3), bkMit = new THREE.BufferAttribute(kMit, 3);
  gs.setAttribute("position", new THREE.BufferAttribute(kPos, 3)); gs.setAttribute("aPos", new THREE.BufferAttribute(kPos, 3)); gs.setAttribute("aAlt", bkAlt); gs.setAttribute("aEnd", bkEnd); gs.setAttribute("aMit", bkMit); gs.setAttribute("aDat", new THREE.BufferAttribute(kDat, 4));
  const US = { ...U, uLo: { value: 0 }, uHi: { value: 0 }, uFluss: { value: 0 }, uMenge: { value: 1 }, uFarbart: { value: 0 }, uHiTag: { value: -1 }, uHiQ: { value: -1 }, uBeitrag: { value: 0 }, uBeitragQ: { value: D.ereignis.kand[0] ? D.ereignis.kand[0].quelleNr : -1 }, uSpaet: { value: 0 }, uKorn: { value: 1 }, uKornH: { value: 1 }, uQ: { value: vQ } };
  const staub = new THREE.Points(gs, new THREE.ShaderMaterial({ vertexShader: STAUB_VS, fragmentShader: STAUB_FS, uniforms: US, ...add })); staub.frustumCulled = false; staub.renderOrder = 5;

  // ---- Nebulae and dark clouds (decoration from the star density) ----
  const UG = { uT: U.uT, uNow: U.uNow, uMorph: U.uMorph, uSel: U.uSel, uLeben: U.uLeben, uFarben: U.uFarben, uAndere: U.uAndere, uNahM: U.uNahM, uGas: { value: 1 }, uMenge: { value: 1 }, uDunkel: { value: 0 }, uFein: { value: 0 }, uSchleier: { value: 0 } };
  function wolken(anzahl, dunkel) {
    const p = [], inf = [], sa = [], quelle = [];
    for (const r of D.repos) { if (!r.sterne.length) continue; const n = Math.round(anzahl(r));   // nebula hangs on stars: a repository without a star has none
      for (let j = 0; j < n; j++) { const s = r.sterne[Math.floor(zuf() * r.sterne.length)], rad = s.rad + gz() * (dunkel ? 1.5 : 2.5) - (dunkel ? 1.2 : 0);
        const pos = D.punkt(r, Math.max(3, rad), s.quer * 0.8 + gz() * r.breite * (dunkel ? 0.5 : 0.75) - (dunkel ? r.breite * 0.9 : 0), gz() * r.breite * (dunkel ? 0.12 : 0.32) * (1 + 1.6 * Math.exp(-rad / 16)));
        const gr = dunkel ? 4 + zuf() * 8 : (3.2 + zuf() * zuf() * 12) * (0.4 + 0.055 * Math.sqrt(Math.min(r.n, 600))) * (0.75 + rad / 160);   // beyond some hundred stars clouds grow no further: a huge repository would drown in its own nebula
        p.push(...pos); quelle.push(s); inf.push(D.tagRel(s.t), r.i, gr, dunkel ? 0.5 + zuf() * 0.5 : 0.5 + zuf() * 0.8); sa.push(zuf()); }
      // Veils: a few large, very faint clouds above and below the disc. They show only from close up and give depth to moving in.
      if (!dunkel) for (let j = 0; j < Math.round(4 + 0.9 * Math.sqrt(r.n)); j++) { const s = r.sterne[Math.floor(zuf() * r.sterne.length)], pos = D.punkt(r, Math.max(6, s.rad + gz() * 4), s.quer + gz() * r.breite * 1.6, (zuf() < 0.5 ? -1 : 1) * (5 + zuf() * 16));
        p.push(...pos); quelle.push(s); inf.push(D.tagRel(s.t), r.i, 12 + zuf() * 20, -(0.3 + zuf() * 0.4)); sa.push(zuf()); } }
    const gg = instanz(sa.length); gg.setAttribute("aPos", new THREE.InstancedBufferAttribute(new Float32Array(p), 3)); gg.setAttribute("aInf", new THREE.InstancedBufferAttribute(new Float32Array(inf), 4)); gg.setAttribute("aSaat", new THREE.InstancedBufferAttribute(new Float32Array(sa), 1));
    const mat = new THREE.ShaderMaterial({ vertexShader: GAS_VS, fragmentShader: GAS_FS, uniforms: dunkel ? { ...UG, uDunkel: { value: 1 } } : UG, depthTest: false, depthWrite: false, transparent: true,
      ...(dunkel ? { blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.SrcColorFactor } : { blending: THREE.AdditiveBlending }) });
    // Target place and size per cloud for the data views
    const alt = new Float32Array(sa.length * 4), altH = new Float32Array(sa.length).fill(1); for (let j = 0; j < sa.length; j++) alt.set([p[j * 3], p[j * 3 + 1], p[j * 3 + 2], 1], j * 4);
    gg.setAttribute("aAlt", new THREE.InstancedBufferAttribute(alt, 4)); gg.setAttribute("aAltH", new THREE.InstancedBufferAttribute(altH, 1));
    const m = new THREE.Mesh(gg, mat); m.frustumCulled = false; m.userData = { quelle, p, alt, altH }; return m;
  }
  const gas = wolken((r) => 10 + 4.4 * Math.pow(Math.min(r.n, 2000), 0.7), false); gas.renderOrder = 2;
  const dunkel = wolken((r) => (r.n > 60 ? 2.4 * Math.sqrt(Math.min(r.n, 2000)) : 0), true); dunkel.renderOrder = 3;

  // ---- Core, disc, distant background ----
  const UK = { uKern: { value: 1 }, uNow: U.uNow, uLeben: U.uLeben, uMorph: { value: 0 }, uRand: { value: 100 } };
  const scheibe = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), new THREE.ShaderMaterial({ vertexShader: `varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: SCHEIBE_FS, uniforms: UK, side: THREE.DoubleSide, ...add }));
  scheibe.rotation.x = -Math.PI / 2; scheibe.renderOrder = 1; scheibe.frustumCulled = false;
  const kern = new THREE.Mesh(quad, new THREE.ShaderMaterial({ vertexShader: KOERPER_VS, fragmentShader: KERN_FS, uniforms: { uGr: { value: 26 }, uHell: { value: 1 } }, ...add })); kern.renderOrder = 4; kern.frustumCulled = false;
  const FN = 2600, fp = new Float32Array(FN * 3), fh = new Float32Array(FN);
  for (let i = 0; i < FN; i++) { const u = zuf() * 2 - 1, w = zuf() * 6.2831853, q = Math.sqrt(1 - u * u); fp.set([2400 * q * Math.cos(w), 2400 * u, 2400 * q * Math.sin(w)], i * 3); fh[i] = Math.pow(zuf(), 3) * 0.75 + 0.1; }
  const gf = new THREE.BufferGeometry(); gf.setAttribute("position", new THREE.BufferAttribute(fp, 3)); gf.setAttribute("aH", new THREE.BufferAttribute(fh, 1));
  const UF = { uDpr: U.uDpr, uHell: { value: 1 } }, fern = new THREE.Points(gf, new THREE.ShaderMaterial({ vertexShader: FERN_VS, fragmentShader: FERN_FS, uniforms: UF, ...add })); fern.frustumCulled = false; fern.renderOrder = 0;

  // ---- Constellation lines: small repos star by star in order of time, large ones through every tenth star ----
  const lp = [], li = [];
  for (const r of D.repos) { const klein = r.sterne.length <= 60, kette = klein ? r.sterne : (() => { const k = []; for (let a = 0; a < r.sterne.length; a += 10) { const g = r.sterne.slice(a, a + 10), c = [0, 0]; for (const s of g) { c[0] += s.pos[0] / g.length; c[1] += s.pos[2] / g.length; } let b = g[0], bd = 1e9; for (const s of g) { const d = (s.pos[0] - c[0]) ** 2 + (s.pos[2] - c[1]) ** 2; if (d < bd) { bd = d; b = s; } } k.push({ pos: b.pos, t: g[g.length - 1].t, sprung: b.sprung }); } return k; })(); for (let j = 1; j < kette.length; j++) { const a = kette[j - 1], b = kette[j]; if ((a.sprung || b.sprung) && r.i === D.ereignis.repo) continue;   /* no chain on the day of the jump: the stars lie on the arc of the day */ if (!klein && Math.hypot(a.pos[0] - b.pos[0], a.pos[2] - b.pos[2]) > 13) continue; /* no long leaps across the thin start of an arm */ lp.push(...a.pos, ...b.pos); li.push(D.tagRel(b.t), r.i + (klein ? 0 : 100), D.tagRel(b.t), r.i + (klein ? 0 : 100)); } }
  const gl = new THREE.BufferGeometry(); gl.setAttribute("position", new THREE.Float32BufferAttribute(lp, 3)); gl.setAttribute("aInfo", new THREE.Float32BufferAttribute(li, 2));
  const UL = { uT: U.uT, uSel: U.uSel, uMorph: U.uMorph, uFarben: U.uFarben, uStark: { value: 0.1 }, uNaheL: { value: 0 } };
  const linien = new THREE.LineSegments(gl, new THREE.ShaderMaterial({ vertexShader: LINIE_VS, fragmentShader: LINIE_FS, uniforms: UL, ...add })); linien.frustumCulled = false; linien.renderOrder = 6;

  // ---- Rings of time: radius = time, labelled with the date ----
  // Year rings always stand faintly in the sky (today lies outside), the near rings only at the selected repo.
  const ringe = new THREE.Group(), ringMat = new THREE.LineBasicMaterial({ color: 0xbfd0ff, opacity: 0, ...add }), jahrMats = [];
  // Rings of time: one for each new year since the first star, and three near ones that name how far the last days are stretched
  const RINGE = [...Array.from({ length: Math.max(0, new Date(T_MAX).getUTCFullYear() - new Date(D.E0).getUTCFullYear()) }, (_, j) => new Date(D.E0).getUTCFullYear() + 1 + j).map((jahr) => [D.radius(Date.UTC(jahr, 0, 1)), String(jahr), 1]),
    ...[30, 7, 2].filter((alter) => alter < D.A / 1.5).map((alter) => [D.radiusAlter(alter), fmt.kurz(T_MAX - alter * 864e5), 0])].map(([rad, name, jahr]) => ({ rad, name, jahr }));
  for (const { rad, jahr } of RINGE) { const p = []; for (let j = 0; j <= 240; j++) { const w = (j / 240) * 6.2831853; p.push(rad * Math.cos(w), 0, rad * Math.sin(w)); } ringe.add(new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(p, 3)), jahr ? (jahrMats[jahrMats.length] = new THREE.LineBasicMaterial({ color: 0xbfd0ff, opacity: 0, ...add })) : ringMat)); }

  // ---- Data views: lines and surfaces in space, supplied by ansichten.js ----
  const MAXL = 16000, MAXF = 24000, dl = new THREE.BufferGeometry(), df = new THREE.BufferGeometry();
  for (const [gg, n] of [[dl, MAXL * 2], [df, MAXF * 3]]) { gg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); gg.setAttribute("aC", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); gg.setDrawRange(0, 0); }
  const UD = { uA: { value: 0 } }, dMat = { vertexShader: FARB_VS, fragmentShader: LINIE_FS, uniforms: UD, ...add };
  const dLinien = new THREE.LineSegments(dl, new THREE.ShaderMaterial(dMat)), dFlaechen = new THREE.Mesh(df, new THREE.ShaderMaterial({ ...dMat, side: THREE.DoubleSide }));
  dLinien.frustumCulled = dFlaechen.frustumCulled = false; dLinien.renderOrder = 8; dFlaechen.renderOrder = 7;
  function setzeZeichnung(z) { for (const [gg, pos, col, max] of [[dl, z ? z.lp : [], z ? z.lc : [], MAXL * 6], [df, z ? z.fp : [], z ? z.fc : [], MAXF * 9]]) { const n = Math.min(pos.length, max); gg.attributes.position.array.set(n < pos.length ? pos.slice(0, n) : pos); gg.attributes.aC.array.set(n < col.length ? col.slice(0, n) : col); gg.attributes.position.needsUpdate = gg.attributes.aC.needsUpdate = true; gg.setDrawRange(0, n / 3); } }

  // ---- The jump: arc of the day, light bodies of the publications with plumb line and light, brackets, reading line, shock waves ----
  // In the sky the jump is a glaring knot at the tip of the arm. When the camera flies in, the stars of the day unfold
  // onto an arc: a piece of time wheel in the nebula, with rim, hour strokes and reading line. Behind it lies the galaxy.
  // Local frame: apex of the arc at RHO along the direction of the arm, X to the right in the image, depth towards the core, Y up.
  const E = D.ereignis, eRepo = E.da ? D.repos[E.repo] : null, erw = new THREE.Group(), nahG = new THREE.Group(); erw.add(nahG);
  const wE = Math.atan2(E.mitte[2], E.mitte[0]), eR = [Math.cos(wE), Math.sin(wE)], RK = 30, RHO = 96, TH = 0.45, H0 = E.h0, H1 = E.h1, STD = 36e5;   // the arc spans the hours of the jump
  const thVon = (t) => ((((t - E.stunde(0)) / STD - H0) / (H1 - H0)) * 2 - 1) * TH, thStd = (h) => (((h - H0) / (H1 - H0)) * 2 - 1) * TH, DTH = thStd(1) - thStd(0);
  // Point on the arc: angle th, radius RK + dr (larger lies further back), height y
  const bp = (th, dr = 0, y = 0) => { const r = RK + dr, X = r * Math.sin(th), rr = RHO - (r * Math.cos(th) - RK); return [rr * eR[0] + X * eR[1], y, rr * eR[1] - X * eR[0]]; };
  const koerper = (pos, gruppe = nahG) => { const m = new THREE.Mesh(quad, new THREE.ShaderMaterial({ vertexShader: KOERPER_VS, fragmentShader: KOERPER_FS, uniforms: { uGr: { value: 2 }, uScharf: { value: 0 }, uHell: { value: 0 } }, ...add })); m.position.set(...pos); m.frustumCulled = false; m.renderOrder = 10; gruppe.add(m); return m; };
  // Layers of the arc: stars on the star layer, below it the rim (an upright band facing the viewer), below that the brackets
  const LAGE = { stern: [0, 0.45], reifO: [-0.1, 0], reifU: [-0.7, -1.55], klammer: [-1.05, -2.9], marke: [-1.1, -3.05], stunde: [-0.82, -1.7] }, HK = { k0: 4.7, k1: 3.6 };
  // The stars of the day get their place on the arc, at their time of day. Dense runs stand slightly offset so that every star can be seen on its own.
  const aNah = new Float32Array(N * 4); { let vor = -9, wechsel = 0; for (const st of eRepo ? eRepo.sterne : []) { if (!st.sprung) continue; const th = thVon(st.t); wechsel = th - vor < DTH * 0.3 ? 1 - wechsel : 0; vor = th; st.nah = bp(th, wechsel ? 0.5 : 0, LAGE.stern[1] + (wechsel ? 0.5 : 0)); aNah.set([...st.nah, 1], st.i * 4); } }
  g.setAttribute("aNah", new THREE.InstancedBufferAttribute(aNah, 4));
  // Visitors of the day of the jump: grains along the arc. When in the day each one came is not known, so they lie low and evenly.
  { const kNah = new Float32Array(K * 4), zeitVon = (rad) => (D.radius(E.stunde(0)) - rad) / (D.radius(E.stunde(0)) - D.radius(E.stunde(1))) * STD + E.stunde(0);
    D.koerner.forEach((k, i) => { if (!E.da || k.repo !== E.repo || D.REC0 + k.tag * 864e5 !== E.tag) return; const t = Math.min(E.stunde(H1 - 0.3), Math.max(E.stunde(H0 + 0.2), zeitVon(Math.hypot(k.pos[0], k.pos[2])))), z1 = (k.saat * 7.13) % 1, z3 = (k.saat * 29.3) % 1;
      kNah.set([...bp(thVon(t), (z1 - 0.5) * 1.6, 0.15 + z3 * 0.6), 1], i * 4); });
    gs.setAttribute("aNah", new THREE.BufferAttribute(kNah, 4)); }
  // The nebula of the day moves along: clouds that hang on a star of the day lie around the arc
  for (const w of [gas, dunkel]) { const q = w.userData.quelle, a = new Float32Array(q.length * 4); q.forEach((st, j) => { if (!st.nah) return; const z1 = (j * 0.618) % 1, z2 = (j * 0.371) % 1; a.set([...bp(thVon(st.t) + (z1 - 0.5) * 0.12, (z2 - 0.4) * 9, 0.3 + z1 * 1.6), 1], j * 4); }); w.geometry.setAttribute("aNah", new THREE.InstancedBufferAttribute(a, 4)); }
  // Strip along the arc between two layers, aV runs from 0 (top) to 1 (bottom), aRad is the hour
  const streifen = (l0, l1, h0, h1, n) => { const p = [], r = [], v = [], ix = []; for (let j = 0; j <= n; j++) { const h = h0 + ((h1 - h0) * j) / n, th = thStd(h); p.push(...bp(th, l0[0], l0[1]), ...bp(th, l1[0], l1[1])); r.push(h, h); v.push(0, 1); if (j < n) { const i0 = j * 2; ix.push(i0, i0 + 1, i0 + 2, i0 + 2, i0 + 1, i0 + 3); } }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); gg.setAttribute("aRad", new THREE.Float32BufferAttribute(r, 1)); gg.setAttribute("aV", new THREE.Float32BufferAttribute(v, 1)); gg.setIndex(ix); return gg; };
  const UBAND = { uHell: { value: 0 }, uRadJetzt: { value: 200 }, uRad0: { value: 0 }, uDr: { value: 1 }, uRadA: { value: H0 }, uRadE: { value: H1 } };
  const band = new THREE.Mesh(streifen(LAGE.reifO, LAGE.reifU, H0, H1, 160), new THREE.ShaderMaterial({ vertexShader: BOGEN_VS, fragmentShader: BAND_FS, uniforms: UBAND, side: THREE.DoubleSide, ...add })); band.renderOrder = 6; band.frustumCulled = false; nahG.add(band);
  // Brackets: two lines that follow the arc, and their ends. They hang in a group of their own: on a phone they move lower so that the hour numbers fit between rim and bracket.
  const klG = new THREE.Group(); nahG.add(klG);
  const UKL = { uHell: { value: 0 }, uK: { value: new THREE.Vector4(0, 0, 0, 0) } };
  { const p = [], r = [], v = []; for (let j = 0; j <= 260; j++) { const h = H0 + ((H1 - H0) * j) / 260; p.push(...bp(thStd(h), ...LAGE.klammer)); r.push(h); v.push(0); }
    const gg = new THREE.BufferGeometry(); gg.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); gg.setAttribute("aRad", new THREE.Float32BufferAttribute(r, 1)); gg.setAttribute("aV", new THREE.Float32BufferAttribute(v, 1));
    const l = new THREE.Line(gg, new THREE.ShaderMaterial({ vertexShader: BOGEN_VS, fragmentShader: KLAMMER_FS, uniforms: UKL, ...add })); l.renderOrder = 6; l.frustumCulled = false; klG.add(l); }
  const endenG = new THREE.BufferGeometry(); endenG.setAttribute("position", new THREE.BufferAttribute(new Float32Array(10 * 3), 3));
  const enden = new THREE.LineSegments(endenG, new THREE.LineBasicMaterial({ color: 0xe6ecff, opacity: 0, ...add })); enden.renderOrder = 6; enden.frustumCulled = false; klG.add(enden);
  let klKey = "", klammern = []; const stdVon = (t) => (t - E.stunde(0)) / STD;
  // Limits of the brackets in hours: before (from the first star to the publication) and after (from the publication to the reading line). The candidate k1 has only after.
  function setzeKlammern(lage, kandidat, hJetzt) { const hn = kandidat !== "k1", kd = hn ? E.kand[0] : E.kand[1], an = !!kd && lage && lage.stufe !== "offen", key = [an, hn, hJetzt.toFixed(3)].join("|"); if (key === klKey) return; klKey = key;
    const h0 = stdVon(E.start) - 0.22, h1 = Math.min(hJetzt + 0.05, H1 - 0.1), hk = kd ? stdVon(kd.t) : 0, luft = 0.1; klammern = !an ? [] : hn ? [[h0, hk - luft, "davor"], [hk + luft, h1, "danach"]] : [[hk + luft, h1, "danach"]];
    const k1 = klammern.find((k) => k[2] === "davor") || [0, 0], k2 = klammern.find((k) => k[2] === "danach") || [0, 0]; UKL.uK.value.set(k1[0], k1[1], k2[0], k2[1]);
    const a = endenG.attributes.position.array; a.fill(0); let i = 0; for (const k of klammern) for (const h of [k[0], k[1]]) { a.set([...bp(thStd(h), ...LAGE.klammer), ...bp(thStd(h), LAGE.klammer[0], LAGE.klammer[1] + 0.42)], i); i += 6; } endenG.attributes.position.needsUpdate = true; endenG.setDrawRange(0, i / 3); }
  // Reading line: the white line of the time wheel, here it stands at the arc
  const jetztG = new THREE.BufferGeometry(); jetztG.setAttribute("position", new THREE.BufferAttribute(new Float32Array(9), 3));
  const jetzt = new THREE.Line(jetztG, new THREE.LineBasicMaterial({ color: 0xffffff, opacity: 0, ...add })); jetzt.renderOrder = 7; jetzt.frustumCulled = false; nahG.add(jetzt); let jetztH = -1;
  const kand = E.kand.map((k) => { const th = thVon(k.t), hk = stdVon(k.t), pos = bp(th, 0, HK[k.id]); k.nah = pos;
    // Plumb line from the body to its time of day on the arc, through the rim
    const lot = new THREE.Line(new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute([...pos, ...bp(th, ...LAGE.reifO), ...bp(th, ...LAGE.reifU)], 3)), new THREE.LineBasicMaterial({ color: 0xfff0d8, opacity: 0, ...add })); lot.renderOrder = 6; lot.frustumCulled = false; nahG.add(lot);
    // Curtain: rays from the body onto every later point of the arc. Path of light: the same light on the arc itself.
    const nv = 140, p = [], r = [], v = [], ix = []; for (let j = 0; j <= nv; j++) { const h = hk + ((H1 - hk) * j) / nv; p.push(...pos, ...bp(thStd(h), 0.2, 0.05)); r.push(h, h); v.push(0, 1); if (j < nv) { const i0 = j * 2; ix.push(i0, i0 + 1, i0 + 3); } }
    const gv = new THREE.BufferGeometry(); gv.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); gv.setAttribute("aRad", new THREE.Float32BufferAttribute(r, 1)); gv.setAttribute("aV", new THREE.Float32BufferAttribute(v, 1)); gv.setIndex(ix);
    const UL2 = { uStufe: { value: 1 }, uHell: { value: 0 }, uNow: U.uNow, uLeben: U.uLeben, uRadJetzt: { value: 200 }, uRadK: { value: hk }, uDr: { value: 1 }, uArt: { value: 0 } };
    const vorhang = new THREE.Mesh(gv, new THREE.ShaderMaterial({ vertexShader: BOGEN_VS, fragmentShader: LICHT_FS, uniforms: UL2, side: THREE.DoubleSide, ...add })); vorhang.renderOrder = 4; vorhang.frustumCulled = false; nahG.add(vorhang);
    const bahn = new THREE.Mesh(streifen([1.5, 0.02], [-0.1, 0.02], hk, H1, 110), new THREE.ShaderMaterial({ vertexShader: BOGEN_VS, fragmentShader: LICHT_FS, uniforms: { ...UL2, uArt: { value: 1 } }, side: THREE.DoubleSide, ...add })); bahn.renderOrder = 4; bahn.frustumCulled = false; nahG.add(bahn);
    return { k, lot, vorhang, bahn, UL2, koerper: koerper(pos), hell: 0, scharf: 0, fh: 0 };
  });
  const offenOrt = bp(E.da ? thVon(E.start) - DTH * 0.5 : 0, 0, 2.9), offen = { koerper: koerper(offenOrt), hell: 0 };
  const nova = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ vertexShader: `varying vec2 vUv; void main(){ vUv=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`, fragmentShader: NOVA_FS, uniforms: { uNow: U.uNow, uLeben: U.uLeben, uHell: { value: 0 } }, side: THREE.DoubleSide, ...add }));
  nova.rotation.x = -Math.PI / 2; nova.position.set(E.mitte[0], 0.05, E.mitte[2]); nova.scale.setScalar(15); nova.renderOrder = 6; nova.frustumCulled = false; erw.add(nova);
  szene.add(fern, scheibe, gas, dunkel, kern, staub, linien, ringe, erw, dFlaechen, dLinien, sterne);

  // ---- Optics: bloom, tone curve, colour fringe of the lens, noise against banding ----
  const ziel = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, samples: 4 });   // sampled four times: fine lines without steps, even at single pixel density
  const composer = new EffectComposer(renderer, ziel), bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), 0.55, 0.62, 1.15);
  // Bloom without square halos: the blur of Three.js cuts its bell off at one sigma already. Around very bright, small sources
  // (the burst) that gives a square glow. Here the bell fades out fully over twice the width, with the same reach of the glow.
  bloom.separableBlurMaterials = [3, 5, 7, 9, 11].map((kr, i) => { bloom.separableBlurMaterials[i].dispose(); const m = bloom.getSeperableBlurMaterial(kr * 2), sg = kr * 0.6; m.uniforms.gaussianCoefficients.value = Array.from({ length: kr * 2 }, (_, j) => Math.exp((-0.5 * j * j) / (sg * sg))); return m; });
  const optik = new ShaderPass({ uniforms: { tDiffuse: { value: null }, uZeit: { value: 0 }, uCA: { value: 0.004 }, uVig: { value: 0.5 }, uBel: { value: 1 } }, vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`, fragmentShader: OPTIK_FS });
  composer.addPass(new RenderPass(szene, kamera)); composer.addPass(bloom); composer.addPass(optik);

  // ---- Camera: a damped spring per quantity, the hand takes over at any time ----
  const K0 = { az: 0, pol: 0.9, dist: 260, x: 0, y: 0, z: 0, sx: 0, sy: 0, fov: 38 }, kam = { ...K0 }, soll = { ...K0 }, tempo = {}; for (const k in K0) tempo[k] = 0;
  const POLMAX = 1.2;   // flatter than about 69 degrees the disc becomes a line, tilting ends there
  let buehne = {};   // what the data view keeps of the sky (core, nebula, tint, turning)
  let omega = 4.2, schwungAz = 0, schwungPol = 0, gesperrt = false, W = 1, Hh = 1, dpr = 1, stufe = 2, frei = false;
  const neig = { az: 0, pol: 0, saz: 0, spol: 0 };
  const kuerzer = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  function flieg(pose, hart, w = 4.2) { Object.assign(soll, pose); soll.az = kam.az + kuerzer(soll.az - kam.az); omega = w; schwungAz = schwungPol = 0; frei = false; if (hart || ruhig()) { Object.assign(kam, soll); for (const k in tempo) tempo[k] = 0; } }
  const VP = new THREE.Matrix4(), VPI = new THREE.Matrix4(), v4 = new THREE.Vector4(), va = new THREE.Vector3(), vb = new THREE.Vector3();
  function kameraSchritt(dt) {
    let ruhe = true;
    if (Math.abs(schwungAz) + Math.abs(schwungPol) > 1e-4) { soll.az += schwungAz * dt; kam.az += schwungAz * dt; soll.pol = kam.pol = klemm(kam.pol + schwungPol * dt, 0.12, POLMAX); const f = Math.exp(-2.6 * dt); schwungAz *= f; schwungPol *= f; ruhe = false; }
    for (const k in kam) { const d = soll[k] - kam[k]; if (Math.abs(d) < 1e-5 && Math.abs(tempo[k]) < 1e-5) { kam[k] = soll[k]; tempo[k] = 0; continue; } const w = omega * ((k === "x" || k === "y" || k === "z") && soll.dist < kam.dist - 1 ? 1.8 : 1); tempo[k] += (w * w * d - 2 * w * tempo[k]) * dt; kam[k] += tempo[k] * dt; if (Math.abs(d) > (k === "dist" || k === "sx" || k === "sy" ? 0.05 : 0.0005)) ruhe = false; }
    neig.az += (neig.saz - neig.az) * Math.min(1, dt * 4); neig.pol += (neig.spol - neig.pol) * Math.min(1, dt * 4);
    const az = kam.az + neig.az, pol = klemm(kam.pol + neig.pol, 0.1, 1.55), sp = Math.sin(pol);
    kamera.position.set(kam.x + kam.dist * sp * Math.cos(az), kam.y + kam.dist * Math.cos(pol), kam.z + kam.dist * sp * Math.sin(az));
    kamera.lookAt(kam.x, kam.y, kam.z); kamera.fov = kam.fov; kamera.setViewOffset(W, Hh, -kam.sx * W, -kam.sy * Hh, W, Hh); kamera.updateProjectionMatrix(); kamera.updateMatrixWorld(); VP.multiplyMatrices(kamera.projectionMatrix, kamera.matrixWorldInverse).multiply(szene.matrixWorld) /* the wheel views turn the scene, in the sky this is the identity */; VPI.copy(VP).invert();
    return ruhe;
  }
  function projiziere(x, y, z) { v4.set(x, y, z, 1).applyMatrix4(VP); return v4.w <= 0 ? null : [(v4.x / v4.w * 0.5 + 0.5) * W, (0.5 - v4.y / v4.w * 0.5) * Hh, v4.w]; }
  // Point of the star disc under a pixel
  function boden(px, py) { const nx = (px / W) * 2 - 1, ny = 1 - (py / Hh) * 2; va.set(nx, ny, -1).applyMatrix4(VPI); vb.set(nx, ny, 1).applyMatrix4(VPI).sub(va); if (vb.y > -1e-6) return null; const t = -va.y / vb.y, x = va.x + vb.x * t, z = va.z + vb.z * t, r = Math.hypot(x, z); if (r > 130) return [(x / r) * 130, 0, (z / r) * 130]; return [x, 0, z]; }

  // ---- Time: stars ignite and go out in real seconds, however fast the time wheel turns ----
  let rate = 0, morph = 0, morphSoll = 0, defokus = 0, defokusSoll = 0, hiSoll = 0, sichtbar = 0, kernSoll = 1, kernIst = 1, belSoll = 1;
  function setzeZeit(T, now, still) {
    let geaendert = false; const e = D.sterne;
    for (let i = 0; i < N; i++) { const an = e[i].t <= T ? 1 : 0; if (aZust[i * 2 + 1] !== an) { aZust[i * 2 + 1] = an; aZust[i * 2] = still ? -99 : now; geaendert = true; } }
    if (geaendert) bZust.needsUpdate = true; const neuSicht = D.zaehle(T); rate += Math.abs(neuSicht - sichtbar); U.uT.value = D.tagRel(T); sichtbar = neuSicht;
    kernSoll = 0.08 + 0.92 * Math.sqrt(sichtbar / N); UK.uRand.value = Math.max(14, D.radius(T));
  }
  function setzeAlt(fn, kfn) {
    D.sterne.forEach((s, i) => { const a = fn && fn(s); aAlt.set(a ? [a[0], a[1], a[2], a[3] ?? 1] : [...s.pos, 0], i * 4); s.alt = a || null; }); bAlt.needsUpdate = true;
    D.koerner.forEach((k, i) => { const a = kfn && kfn(k); if (a) { kAlt.set([a[0], a[1], a[2], 1], i * 4); const e = [a[3] ?? a[0], a[4] ?? a[1], a[5] ?? a[2]]; kEnd.set(e, i * 3); kMit.set([a[6] ?? (a[0] + e[0]) / 2, a[7] ?? (a[1] + e[1]) / 2, a[8] ?? (a[2] + e[2]) / 2], i * 3); } else kAlt.set([...k.pos, 0], i * 4); }); bkAlt.needsUpdate = true; bkEnd.needsUpdate = true; bkMit.needsUpdate = true;
    // Every nebula cloud follows its star. a[3] is the brightness, a[4] the size of the cloud (else buehne.nebelMass), a[5] dims only the cloud (0 = star without nebula).
    for (const w of [gas, dunkel]) { const { quelle, p, alt, altH } = w.userData; for (let j = 0; j < quelle.length; j++) { const s = quelle[j], a = fn ? s.alt : s.pos, ms = a && fn ? a[4] ?? buehne.nebelMass ?? 1 : 1;
      if (a) { alt.set([a[0] + (p[j * 3] - s.pos[0]) * ms, a[1] + (p[j * 3 + 1] - s.pos[1]) * ms, a[2] + (p[j * 3 + 2] - s.pos[2]) * ms, ms], j * 4); altH[j] = fn ? Math.min(1, a[3] ?? 1) * (a[5] ?? 1) * (buehne.nebel ?? 1) * (w === dunkel ? buehne.dunkel ?? 0 : 1) : 1; } else altH[j] = 0; }
      w.geometry.attributes.aAlt.needsUpdate = w.geometry.attributes.aAltH.needsUpdate = true; }
  }
  function groesse(w, h, d) { W = w; Hh = h; dpr = d; renderer.setPixelRatio(d); renderer.setSize(w, h, false);
    // Antialiasing: four samples at single density, two at high density, none at the most frugal level
    { const n = stufe === 0 ? 0 : d < 1.5 ? 4 : 2; for (const rt of [composer.renderTarget1, composer.renderTarget2]) if (rt.samples !== n) { rt.samples = n; rt.dispose(); } } composer.setPixelRatio(d); composer.setSize(w, h); const f = stufe === 2 ? 1 : 0.5; bloom.resolution.set(w * d * f, h * d * f); bloom.setSize(w * d * f, h * d * f); U.uDpr.value = d; U.uRes.value.set(w * d, h * d); U.uMass.value = klemm(Math.min(w, h) / 760, 0.62, 1); kamera.aspect = w / h; }
  // Quality levels: 2 = everything, 1 = half bloom, less nebula, 0 = no bloom and no dark clouds, half the dust
  function qualitaet(n) { stufe = n; bloom.enabled = n > 0; US.uMenge.value = n === 0 ? 0.5 : 1; UG.uMenge.value = n === 2 ? 1 : n === 1 ? 0.6 : 0.35; dunkel.visible = n > 0; fern.visible = true; optik.uniforms.uCA.value = n === 0 ? 0 : 0.004; }

  function bild(dt, now, zustand) {
    U.uNow.value = now; U.uLeben.value = ruhig() ? 0 : 1; optik.uniforms.uZeit.value = (now * 7.13) % 10; rate *= Math.exp(-dt * 2.2); U.uBlitz.value += (klemm(14 / Math.max(rate, 1), 0.1, 1) - U.uBlitz.value) * Math.min(1, dt * 8);
    const zu = (a, b, k) => (ruhig() ? b : a + (b - a) * Math.min(1, dt * k));
    morph = ruhig() ? morphSoll : Math.abs(morphSoll - morph) < 0.002 ? morphSoll : morph + Math.sign(morphSoll - morph) * Math.min(Math.abs(morphSoll - morph), dt / 1.5);
    U.uMorph.value = morph; US.uFluss.value = zustand.fluss ? 1 : 0; UD.uA.value = Math.max(0, (morph - 0.72) / 0.28) ** 2;
    defokus = Math.abs(defokusSoll - defokus) < 0.002 ? defokusSoll : zu(defokus, defokusSoll, 3.2); U.uDefokus.value = defokus;
    US.uHi.value = ruhig() ? hiSoll : Math.abs(hiSoll - US.uHi.value) > 3 ? hiSoll : US.uHi.value + Math.sign(hiSoll - US.uHi.value) * Math.min(Math.abs(hiSoll - US.uHi.value), dt / 2.4);
    US.uLo.value = zustand.staubLo;
    UL.uStark.value = zu(UL.uStark.value, zustand.stern ? 0 : zustand.repo >= 0 ? 0.5 : 0.13, 5); UL.uNaheL.value = klemm((150 - kam.dist) / 60, 0, 1);
    ringMat.opacity = zu(ringMat.opacity, zustand.ringe ? 0.06 : 0, 4); jahrMats.forEach((jm, j) => { jm.opacity = zu(jm.opacity, zustand.jahre && RINGE[j].rad <= zustand.radJetzt ? 0.085 * (1 - morph) : 0, 4); });
    // Core and disc stay as bright and as large in the view as buehne.kern and buehne.kernMass say
    const ms = morph * morph * (3 - 2 * morph), kf = 1 - ms * (1 - (buehne.kern ?? 0)), ks = 1 + ms * ((buehne.kernMass ?? 1) - 1); UK.uMorph.value = 1 - kf; scheibe.scale.setScalar(ks);
    kernIst = zu(kernIst, kernSoll, 3); UK.uKern.value = kernIst * (zustand.repo >= 0 ? 0.35 : 1); kern.material.uniforms.uHell.value = kernIst * kf * (zustand.repo >= 0 ? 0.3 : 1); kern.material.uniforms.uGr.value = (10 + 18 * kernIst) * ks; kern.visible = kf > 0.02;
    UF.uHell.value = zu(UF.uHell.value, morph > 0.5 ? buehne.fern ?? 0.45 : 1, 3);
    // Exposure: reduce it from close up and with few stars, so that nothing burns out to white
    const nahe = 1 - klemm((kam.dist - 30) / 170, 0, 1), dicht = (1 - 0.88 * nahe * nahe) * (1 - U.uNahM.value) + 0.85 * U.uNahM.value;   // in the jump the core lies far off at the horizon and may glow UK.uKern.value *= dicht; kern.material.uniforms.uHell.value *= dicht; bloom.strength = (0.62 - 0.3 * nahe) * (stufe === 2 ? 1 : 0.85); belSoll = 1 - 0.16 * nahe; optik.uniforms.uBel.value = zu(optik.uniforms.uBel.value, belSoll, 3);
    { const fein = stufe === 0 ? 0 : klemm((170 - kam.dist) / 110, 0, 1) * (1 - morph); UG.uFein.value = fein; UG.uSchleier.value = fein * (1 - U.uNahM.value * 0.6); }
    UG.uGas.value = zu(UG.uGas.value, zustand.ereignisNah ? 0.46 : zustand.stern ? 0.3 : 0.62 - 0.26 * nahe, 3);
    // Publications: sharpness is certainty
    const lage = zustand.lage, nah = zustand.ereignisNah, grund = morph > 0.01 ? 0 : 1; let schattVon = -1;
    U.uAndere.value = zu(U.uAndere.value, nah || zustand.reich ? 0.5 : 0.1, 2.5);
    for (const c of kand) {
      const hn = c.k.id === "k0", sk = lage ? E.stufeVon(c.k, zustand.T) : null, st = !sk ? 0 : sk === "gestuetzt" ? 3 : sk === "wahrscheinlich" ? 2 : 1;   // sharpness follows the stage the server gave this candidate
      const gewaehlt = hn ? zustand.kandidat !== "k1" : zustand.kandidat === "k1";
      const hell = st === 3 ? 4.2 : st === 2 ? 1.5 : st === 1 ? 0.7 : 0, scharf = st === 3 ? 1 : st === 2 ? 0.74 : 0.3;
      c.hell = zu(c.hell, hell * grund * (nah ? 1 : 0), 3); c.scharf = zu(c.scharf, scharf, 2.2);
      c.fh = zu(c.fh, st && gewaehlt && nah ? (st === 3 ? 1 : st === 2 ? 0.8 : 0.6) * grund : 0, 3);
      const mu = c.koerper.material.uniforms; mu.uHell.value = c.hell; mu.uScharf.value = c.scharf; mu.uGr.value = klemm(kam.dist * 0.05, 0.34, 2.6) * (st === 3 ? 1.5 : st === 1 ? 1 : 0.9);
      const hJ = (zustand.T - E.stunde(0)) / STD; c.UL2.uHell.value = c.fh; c.UL2.uRadJetzt.value = hJ; c.UL2.uStufe.value = st; c.bahn.material.uniforms.uHell.value = c.fh; c.bahn.material.uniforms.uRadJetzt.value = hJ; c.bahn.material.uniforms.uStufe.value = st; c.vorhang.visible = c.bahn.visible = c.fh > 0.003;
      c.lot.material.opacity = zu(c.lot.material.opacity, st && nah ? (gewaehlt ? 0.6 : 0.2) * grund : 0, 4); c.lot.visible = c.lot.material.opacity > 0.004; c.koerper.visible = c.hell > 0.003;
      if (st && gewaehlt && nah && hn) schattVon = D.tagRel(c.k.t);
    }
    U.uSchatt.value.set(schattVon >= 0 ? E.repo : -1, E.da ? D.tagRel(E.start) - 0.001 : 0, schattVon);
    offen.hell = zu(offen.hell, lage && lage.stufe === "offen" && nah ? 0.2 * grund : 0, 3); offen.koerper.visible = offen.hell > 0.003;
    offen.koerper.material.uniforms.uHell.value = offen.hell; offen.koerper.material.uniforms.uGr.value = klemm(kam.dist * 0.16, 1.6, 7);
    const nv = nova.material.uniforms; nv.uHell.value = zu(nv.uHell.value, lage ? (nah ? 0 : zustand.repo >= 0 && zustand.repo !== E.repo ? 0.1 : 1) * grund * (1 - defokus) * (zustand.novaDimm ?? 1) : 0, 3); nova.visible = nv.uHell.value > 0.004; nova.scale.setScalar(klemm(kam.dist * 0.06, 6, 17));
    // Arc of the day, brackets and reading line: only from close up. They rise while the stars of the day move from their knot onto the arc.
    U.uNahM.value = ruhig() ? (nah && lage ? 1 : 0) : Math.abs((nah && lage ? 1 : 0) - U.uNahM.value) < 0.002 ? (nah && lage ? 1 : 0) : U.uNahM.value + Math.sign((nah && lage ? 1 : 0) - U.uNahM.value) * Math.min(Math.abs((nah && lage ? 1 : 0) - U.uNahM.value), dt / 1.3);
    const hJetzt = (zustand.T - E.stunde(0)) / STD, bogenAn = grund * klemm((U.uNahM.value - 0.45) / 0.55, 0, 1); UBAND.uHell.value = bogenAn; UBAND.uRadJetzt.value = hJetzt; nahG.visible = bogenAn > 0.004;
    setzeKlammern(nah ? lage : null, zustand.kandidat, hJetzt); UKL.uHell.value = bogenAn * 0.85; enden.material.opacity = UKL.uHell.value;
    if (jetztH !== hJetzt) { jetztH = hJetzt; const th = thStd(Math.min(hJetzt, H1)); jetztG.attributes.position.array.set([...bp(th, LAGE.reifU[0], LAGE.reifU[1] - 0.25), ...bp(th, ...LAGE.reifO), ...bp(th, 0, 2.3)]); jetztG.attributes.position.needsUpdate = true; }
    jetzt.material.opacity = hJetzt <= H1 ? bogenAn * 0.9 : 0; jetzt.visible = jetzt.material.opacity > 0.004;
    US.uBeitrag.value = zu(US.uBeitrag.value, nah && lage && lage.stufe === "gestuetzt" ? 1 : 0, 2);   // the share of visitors the first candidate's site sent, if GitHub lists that site
    const ruhe = kameraSchritt(dt);
    renderer.info.reset(); composer.render(dt);
    return ruhe && morph === morphSoll && defokus === defokusSoll && US.uHi.value === hiSoll;
  }

  // ---- Selection: nearest visible star under the pointer ----
  function greifStern(px, py, radiusPx = 16) {
    if (morph > 0.02 && morph < 0.98) return null; let best = null, bd = radiusPx * radiusPx; const sel = U.uSel.value;
    for (let i = 0; i < N; i++) { if (!aZust[i * 2 + 1]) continue; const s = D.sterne[i]; let p;
      if (morph > 0.5) { if (!s.alt || s.alt[3] === 0) continue; p = projiziere(s.alt[0], s.alt[1], s.alt[2]); } else { const q = U.uNahM.value > 0.5 && s.nah ? s.nah : s.pos; p = projiziere(q[0], q[1], q[2]); }
      if (!p) continue; const d = (p[0] - px) ** 2 + (p[1] - py) ** 2, f = sel >= 0 && s.repo !== sel ? 4 : 1; if (d * f < bd) { bd = d * f; best = s; } }
    return best;
  }
  const dichte = new Float32Array(N); for (let i = 0; i < N; i++) { const a = D.sterne[i].pos; for (let j = i + 1; j < N; j++) { const b = D.sterne[j].pos; if ((a[0] - b[0]) ** 2 + (a[2] - b[2]) ** 2 < 30) { dichte[i]++; dichte[j]++; } } }
  // Zoom target: the nearest star cluster, not the nearest single star and never the empty core nebula
  function naechster(x, z, max) { let best = null, bw = 1e9; for (let i = 0; i < N; i++) { if (!aZust[i * 2 + 1]) continue; const s = D.sterne[i], q = U.uNahM.value > 0.5 && s.nah ? s.nah : s.pos, d = Math.hypot(q[0] - x, q[2] - z); if (d > max) continue; const w = (d + 3) / Math.sqrt(2 + dichte[i]); if (w < bw) { bw = w; best = s; } } return best; }
  return {
    szene, U,   // for bild.js: the light layer of the wheel views hangs in the same scene
    kam, soll, flieg, projiziere, boden, setzeZeit, setzeAlt, setzeZeichnung, groesse, qualitaet, bild, greifStern, RINGE, renderer,
    setzeBuehne: (b) => { buehne = b || {}; U.uTon.value = buehne.ton ?? 0.5; US.uKorn.value = buehne.korn ?? 1; US.uKornH.value = buehne.kornHell ?? 1; }, setzeMorph: (z) => { morphSoll = z; }, morph: () => morph, setzeDefokus: (z, hart) => { defokusSoll = z; if (hart) defokus = z; }, setzeStaubHi: (h, hart) => { hiSoll = h; if (hart) US.uHi.value = h; },
    setzeWahl: (r) => { U.uSel.value = r; }, setzeStern: (i) => { U.uStern.value = i; }, setzeFarbart: (n) => { US.uFarbart.value = n; }, setzeSpaet: (n) => { US.uSpaet.value = n; },
    setzeHi: ({ tag = -1, quelle = -1, repo = -1 } = {}) => { US.uHiTag.value = tag; US.uHiQ.value = quelle; U.uHiRepo.value = repo; },
    sperre: (s) => { gesperrt = s; }, naechsterBei: (max = 40) => naechster(soll.x, soll.z, max), istFrei: () => frei, neige: (a, p) => { neig.saz = a; neig.spol = p; },
    treib(d) { kam.az += d; soll.az += d; },
    dreh(dx, dy) { if (gesperrt && !buehne.frei) return; const f = 0.0052; kam.az += dx * f; soll.az = kam.az; kam.pol = soll.pol = klemm(kam.pol - dy * f, 0.12, POLMAX); tempo.az = tempo.pol = 0; schwungAz = schwungPol = 0; frei = true; },
    schwung(vx, vy) { if (gesperrt && !buehne.frei) return; const k = (v) => klemm(v * 0.0052, -1.6, 1.6); schwungAz = k(vx); schwungPol = k(-vy) * 0.6; },
    // Panning: the point under the finger stays under the finger
    schieb(dx, dy) { if (gesperrt) return; const wpp = (2 * kam.dist * Math.tan((kam.fov * Math.PI) / 360)) / Hh, c = Math.cos(kam.az), s = Math.sin(kam.az), vor = (dy * wpp) / Math.max(0.3, Math.cos(kam.pol));
      let x = soll.x - s * dx * wpp - c * vor, z = soll.z + c * dx * wpp - s * vor; const r = Math.hypot(x, z); if (r > 120) { x *= 120 / r; z *= 120 / r; } soll.x = kam.x = x; soll.z = kam.z = z; tempo.x = tempo.z = 0; frei = true; },
    // Zoom to the pointer: the star or disc point under the pointer stays where it is. From close up the target snaps to the nearest star, so one never ends in nothing.
    zoom(f, px, py) { if (gesperrt) return; const alt = soll.dist, neu = klemm(alt * f, 36, 620), k = 1 - neu / alt; if (Math.abs(k) < 1e-5) return;
      if (k > 0) { const s = px == null ? null : greifStern(px, py, 40), a = s ? (U.uNahM.value > 0.5 && s.nah ? s.nah : s.pos) : px == null ? null : boden(px, py); if (a) { soll.x += (a[0] - soll.x) * k; soll.y += (a[1] - soll.y) * k; soll.z += (a[2] - soll.z) * k; }
        if (neu < 80) { const n = naechster(soll.x, soll.z, 60); if (n) { const q = U.uNahM.value > 0.5 && n.nah ? n.nah : n.pos, zug = Math.min(1, k * (neu < 30 ? 2.2 : 1.1)); soll.x += (q[0] - soll.x) * zug; soll.y += (q[1] - soll.y) * zug; soll.z += (q[2] - soll.z) * zug; } } }
      else { const heim = Math.min(1, -k * (neu > 150 ? 1.3 : 0.5)); soll.x *= 1 - heim; soll.y *= 1 - heim; soll.z *= 1 - heim; }
      // Never end in the void: as close as at least three stars still fit into the image at the target, and no closer. In thin arms the zoom ends earlier.
      let ende = neu; if (k > 0 && neu < 140) { const l = []; for (let i = 0; i < N; i++) { if (!aZust[i * 2 + 1]) continue; const s = D.sterne[i], q = U.uNahM.value > 0.5 && s.nah ? s.nah : s.pos; l.push(Math.hypot(q[0] - soll.x, q[2] - soll.z)); } l.sort((a, b) => a - b);
        if (l.length) { const r3 = l[Math.min(2, l.length - 1)], halb = Math.tan((kam.fov * Math.PI) / 360) * Math.min(1, W / Hh) * 0.62; ende = Math.max(neu, Math.min(alt, klemm(r3 / halb, 36, 220))); } }
      soll.dist = ende; kam.dist += (ende - kam.dist) * 0.3; omega = 7; frei = true; },
    zahlSichtbar: () => { let n = 0; for (let i = 0; i < N; i++) n += aZust[i * 2 + 1]; return n; },
    stats: () => ({ aufrufe: renderer.info.render.calls, dreiecke: renderer.info.render.triangles, stufe, nebel: gas.geometry.instanceCount, dunkel: dunkel.geometry.instanceCount, fern: FN }),
    schnitt() { nova.material.uniforms.uHell.value = 0; kernIst = kernSoll; for (const c of kand) c.hell = c.fh = 0; }, koerperGr: (j) => kand[j].koerper.material.uniforms.uGr.value,
    // Measures of the arc of the day for the labelling: layers across the arc, hour radius, current brackets
    BOGEN: { LAGE, HK, RK, TH, H0, H1, punkt: (h, lage, dy = 0) => { const q = bp(thStd(h), lage[0], lage[1] + dy); return [q[0], q[1] * nahG.scale.y, q[2]]; }, koerper: (j) => { const q = kand[j].k.nah; return [q[0], q[1] * nahG.scale.y, q[2]]; }, offen: () => [offenOrt[0], offenOrt[1] * nahG.scale.y, offenOrt[2]], scheitel: bp(0, 0, 0), breite: 2 * RK * Math.sin(TH), klammern: () => klammern, tief: () => -klG.position.y, nahM: () => U.uNahM.value },
    // Upright the arc is narrow in the image: then rim, bodies and brackets stand taller so that they stay readable
    setzeBogenHoch: (f, tief = 0) => { nahG.scale.y = f; klG.position.y = -tief; },
    ort: (st) => (U.uNahM.value > 0.5 && st.nah ? st.nah : st.pos),
    // Text protection: up to three rectangles in pixels [left, top, right, bottom], behind which stars step back
    setzeSchutz: (l) => { for (let i = 0; i < 3; i++) { const q = l && l[i]; if (q) U.uSchutz.value[i].set((q[0] / W) * 2 - 1, 1 - (q[3] / Hh) * 2, (q[2] / W) * 2 - 1, 1 - (q[1] / Hh) * 2); else U.uSchutz.value[i].set(9, 9, 9, 9); } },
    standbild: () => { composer.render(0); return canvas.toDataURL("image/png"); },
  };
}
