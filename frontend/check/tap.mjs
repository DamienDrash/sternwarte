// Tapped values: taps many places in every data view on phone sizes and checks that the value shown lies on screen and
// touches no visible text.   node tap.mjs <address> <port> [0|1]   (the last argument halves the sizes)
import { chrome, STANDS, wait } from "./chrome.mjs";

const [base, port, half] = process.argv.slice(2), C = await chrome(+port || 9790, base), lang = process.env.LANG_PAGE || "en"; let n = 0, bad = 0;
try {
  for (const [W, H] of [[402, 714], [375, 600], [874, 291], [844, 390]].filter((_, i) => half == null || i % 2 === +half)) { await C.size(W, H, 2, true);
    for (const a of ["verlauf", "anteile", "stunden", "besucher", "herkunft", "umlauf"]) { await C.load(`a=${a}&still=1&lang=${lang}`, 900); await C.evaluate(STANDS); await wait(200);
      const r = JSON.parse(await C.evaluate(`(async()=>{const o=[],M=__sternwarte.buehne(),hc=document.getElementById('himmel'),tp=document.getElementById('tipp');let n=0;const seen=new Set();hc.setPointerCapture=()=>{};
        for(let y=M.frei.t+8;y<M.frei.b;y+=26)for(let x=Math.max(10,M.frei.l);x<innerWidth-10;x+=26){for(const t of ['pointerdown','pointerup'])hc.dispatchEvent(new PointerEvent(t,{pointerId:1,pointerType:'touch',clientX:x,clientY:y,bubbles:true,isPrimary:true}));
          if(!tp.classList.contains('da')||seen.has(tp.textContent))continue;seen.add(tp.textContent);n++;const q=tp.getBoundingClientRect();if(q.left<0||q.right>innerWidth||q.top<0||q.bottom>innerHeight)o.push('EDGE '+tp.textContent);
          const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let k;while(k=w.nextNode()){const e=k.parentElement;if(!k.data.trim()||e.closest('#tipp,script,style,noscript,.sr,.weicht'))continue;let p=e,v=true;while(p){const c=getComputedStyle(p);if(c.display=='none'||c.visibility=='hidden'||+c.opacity<.15&&!p.classList.contains('weicht'))v=false;p=p.parentElement}if(!v)continue;const g=document.createRange();g.selectNodeContents(k);for(const b of g.getClientRects())if(b.width>2&&Math.min(b.right,q.right)-Math.max(b.left,q.left)>1&&Math.min(b.bottom,q.bottom)-Math.max(b.top,q.top)>4)o.push(tp.textContent.slice(0,40)+' × '+k.data.trim().slice(0,24))}}
        return JSON.stringify({n,o:[...new Set(o)]})})()`)); n += r.n; bad += r.o.length; console.log(`${W}x${H} ${a}: ${r.n} values, ${r.o.length} problems`, r.o.slice(0, 3).join(" | ")); } }
  bad += new Set(C.errors).size;
  console.log("SUM", n, "values,", bad, "problems", C.errors.length ? [...new Set(C.errors)].join(" ") : "");
} finally { C.end(); }
process.exit(bad ? 1 : 0);
