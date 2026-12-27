// Measures the running page in phone and window sizes: overlapping text, cut-off text, the figure against the controls,
// labels against the measured field. 0 problems is the bar.
//   node overlap.mjs <address> <port> [part] [prefix]
// part "k/n" measures every n-th size from the k-th on (16 sizes; with n = 16 a part takes about a minute), "all" all.
// prefix: only states whose name starts with it. LANG_PAGE=de|en picks the language (default en).
// The states follow from the data the page shows (its repositories, its jump, its mentions), so the same check runs
// against the demo and against a real database. It measures with still=1 (no flight, no drift), so the final state stands at once.
// The big number is measured by the height of its digits, not by its line box.
import { chrome, STANDS, wait } from "./chrome.mjs";

const [base, port, part = "all", prefix = ""] = process.argv.slice(2), lang = process.env.LANG_PAGE || "en";
// width, height, safe area bottom and top, pixel density, phone
const SIZES = [[402, 765, 34, 0, 2, 1], [402, 734, 0, 0, 2, 1], [393, 700, 34, 0, 2, 1], [390, 844, 34, 47, 2, 1], [375, 600, 0, 0, 2, 1], [360, 640, 0, 0, 2, 1], [1440, 900, 0, 0, 1, 0], [1280, 720, 0, 0, 1, 0], [1024, 768, 0, 0, 1, 0], [1280, 640, 0, 0, 1, 0], [402, 714, 0, 0, 2, 1], [430, 860, 34, 0, 2, 1], [844, 390, 0, 0, 2, 1], [765, 402, 0, 0, 2, 1], [874, 291, 0, 0, 2, 1], [874, 340, 0, 0, 2, 1]]
  .filter((_, i) => part === "all" || i % +part.split("/")[1] === +part.split("/")[0]);

// What to look at, given the data: every view, the jump in its stages, mentions as list, selected, filtered and by repository,
// the orbit for all, for a repository with a package, for one without release and package, some days ago and before the record.
const data = await (await fetch(new URL("api/instrument.json", base))).json(), MIN = 6e4, DAY = 864e5;
const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0).toString(36); };
const now = Date.parse(data.generated_at), repo = (r) => "repo=" + encodeURIComponent(r.name), days = [...data.traffic, ...data.snapshots, ...data.pypi].map((x) => x.day).sort();
const STATES = [["galaxy", "intro=0"], ["growth", "a=verlauf"], ["shares", "a=anteile"], ["hours", "a=stunden"], ["visitors", "a=besucher"], ["origin", "a=herkunft"], ["orbit", "a=umlauf"], ["mentions", "a=erw"], ["mentions-by-repo", "a=erw&l=repos"]];
if (data.event) STATES.push(["jump", "e=1"], ["jump-open", "e=1&t=offen"], ["jump-first", "e=1&t=jetzt"], ["hours-quiet", "a=stunden&t=ruhig"], ["hours-jump", "a=stunden&t=jetzt"]);
if (data.repos.length) { const first = [...data.repos].sort((a, b) => b.summary.stars - a.summary.stars)[0], pack = data.repos.find((r) => r.summary.pypi), bare = data.repos.find((r) => !r.summary.pypi && !r.summary.last_release), long = [...data.repos].sort((a, b) => b.name.length - a.name.length)[0];
  STATES.push(["galaxy-repo", repo(first)], ["galaxy-long-name", repo(long)], ["mentions-filtered", `a=erw&${repo(first)}&o=wirkung&f=1`], ["orbit-5-days-ago", "a=umlauf&t=" + Math.round((now - 5 * DAY) / MIN)], ["visitors-repo", "a=besucher&" + repo(first)]);
  if (pack) STATES.push(["orbit-package", "a=umlauf&" + repo(pack)]); if (bare) STATES.push(["orbit-bare", "a=umlauf&" + repo(bare)]);
  if (days.length) STATES.push(["orbit-before-record", "a=umlauf&t=" + Math.round((Date.parse(days[0]) - 3 * DAY) / MIN)]); }
if (data.publications.length) { const p = data.publications.find((x) => x.published_at) || data.publications[0]; STATES.push(["mention-selected", "a=erw&m=" + hash(p.repo + "|" + p.url)]); }
const states = STATES.filter((s) => s[0].startsWith(prefix));

const measure = `(()=>{const o=[],W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=W.nextNode()){if(!n.data.trim())continue;const e=n.parentElement;if(['SCRIPT','STYLE','NOSCRIPT'].includes(e.tagName))continue;let op=1,a=e,g=e.closest('button,.marke,#lese,#kopf>p,.erw-m,.erw-d,.erw-u,.erw-summe,.erw-filter')||e,v=true;while(a){const c=getComputedStyle(a);op*=+c.opacity;if(c.visibility=='hidden'||c.display=='none')v=false;a=a.parentElement}const er=e.getBoundingClientRect(),cl=getComputedStyle(e),zahl=e.id=='zahl';if(!v||op<.15||er.width<=2||er.height<=2||cl.clipPath!="none"||cl.clip!="auto")continue;
 const nv=e.closest('#ansichten');let sx0=-1e9,sx1=1e9;if(nv){const q=nv.getBoundingClientRect();sx0=q.left;sx1=q.right}
 const rl=e.closest('.erw-lauf');let sy0=-1e9,sy1=1e9;if(rl){const q=rl.getBoundingClientRect();sy0=q.top;sy1=q.bottom-24}
 const cut=e.closest('.rn,.name b');if(cut){const q=cut.getBoundingClientRect();sx0=Math.max(sx0,q.left-2);sx1=Math.min(sx1,q.right+2)}   // a long name ends in an ellipsis inside its box
 const r=document.createRange();r.selectNodeContents(n);for(const b of r.getClientRects())if(b.width>2&&b.height>4){if(b.right<sx0+2||b.left>sx1-2)continue;const y0=Math.max(b.top+2+(zahl?b.height*.2:0),sy0),y1=Math.min(b.bottom-2-(zahl?b.height*.2:0),sy1);if(y1-y0<4)continue;o.push({t:n.data.trim().slice(0,26),x:Math.max(b.left,sx0),y:y0,X:Math.min(b.right,sx1),Y:y1,g,nav:!!nv,marke:!!e.closest('.marke,.name'),erwm:!!e.closest('.erw-m')})}}
 const r=[],sw=window.__sternwarte,M=sw.buehne(),h=sw.himmel,dia=sw.S.ansicht!=='himmel',erw=sw.S.ansicht==='erw',ER=erw?document.getElementById('erw').getBoundingClientRect():null;
 // Mentions: outside its field a black cover lies over the sky. What it hides completely cannot be seen and does not count as figure.
 const dense=erw?[...document.querySelectorAll('#erw-decke div')].map(d=>(d.dataset.dicht||'0,0,0,0').split(',').map(Number)):[];
 for(let i=0;i<o.length;i++){const a=o[i];if(!a.nav&&(a.x<-1||a.X>innerWidth+1||a.Y>innerHeight+1||a.y<-3))r.push('EDGE '+a.t);if(innerWidth>innerHeight&&a.X>M.frei.r+1&&a.y>innerHeight*.12&&a.y<innerHeight*.88)r.push('BEHIND THE ISLAND '+a.t);
  if(a.marke&&M.mobil&&a.Y>M.frei.b+1)r.push('BELOW THE BAR '+a.t);
  if(a.erwm&&ER&&a.X>ER.left&&a.x<ER.right&&a.Y>ER.top&&a.y<ER.bottom)r.push('TEXT under the list '+a.t);
  for(let j=i+1;j<o.length;j++){const b=o[j];if(a.g==b.g)continue;if(Math.min(a.X,b.X)-Math.max(a.x,b.x)>1&&Math.min(a.Y,b.Y)-Math.max(a.y,b.y)>1)r.push(a.t+' × '+b.t)}}
 // The figure against the controls: every drawn star and every grain of the view is projected into the picture
 const T=sw.ring.Z.T,parts=[['bar',M.nav],['sources',M.quelle],['clock',M.uhr]].filter(x=>x[1]);let n1=0,out={},low=0;
 const check=(q)=>{const p=h.projiziere(q[0],q[1],q[2]);if(!p||p[0]<0||p[0]>innerWidth||p[1]<0||p[1]>innerHeight)return;if(dense.some(d=>p[0]>=d[0]&&p[0]<=d[2]&&p[1]>=d[1]&&p[1]<=d[3]))return;n1++;if(M.mobil&&p[1]>M.frei.b)low++;for(const [nm,t] of parts)if(p[0]>t.l&&p[0]<t.r&&p[1]>t.t&&p[1]<t.b)out[nm]=(out[nm]||0)+1};
 if(h){for(const s of sw.D.sterne){if(s.t>T)continue;const q=dia?s.alt:s.pos;if(!q||(dia&&q[3]===0))continue;check(q)}
  const a=sw.ansicht();if(dia&&a&&a.korn){let k=0;for(const c of sw.D.koerner){if(++k%3)continue;const q=a.korn(c);if(q){check(q);if(q.length>5)check([q[3],q[4],q[5]])}}}}
 // In the data views that is a problem. In the sky (galaxy, jump) the galaxy itself is the background: there stars behind the bar are dimmed and only noted.
 const notes=[];for(const k in out)(dia?r:notes).push((dia?'FIGURE in ':'background stars behind ')+k+': '+out[k]+' of '+n1);if(low)(dia?r:notes).push('FIGURE below the bar: '+low+' of '+n1);
 if(erw){const R=x=>x?{left:x.l,top:x.t,right:x.r,bottom:x.b}:null;for(const [nm,t] of [['bar',R(M.nav)],['sources',R(M.quelle)],['clock',R(M.uhr)],['head',R(M.kopf)]])if(t&&ER.left<t.right-1&&ER.right>t.left+1&&ER.top<t.bottom-1&&ER.bottom>t.top+1)r.push('COLUMN reaches into '+nm);if(ER.bottom>M.rad.zeiger+1&&M.mobil)r.push('COLUMN reaches into the wheel');
  for(const b of document.querySelectorAll('#erw button,#erw-links button'))if(b.offsetParent){const q=b.getBoundingClientRect();if(q.width>0&&q.height<(M.mobil?40:28))r.push('TARGET low '+Math.round(q.height)+' '+b.textContent.slice(0,14))}
  const lf=document.querySelector('.erw-lauf'),L=lf?lf.getBoundingClientRect():null,all=document.querySelectorAll('.erw-z').length,z=L?[...document.querySelectorAll('.erw-z')].filter(x=>{const q=x.getBoundingClientRect();return q.top>=L.top-1&&q.bottom<=L.bottom-20}).length:0;notes.push('whole entries visible: '+z+' of '+all);const plain=!document.querySelector('.erw-d,.erw-u,.erw-filter:not([hidden])');if(M.mobil&&innerHeight>=730&&sw.S.repo<0&&plain&&z<Math.min(2,all))r.push('FEWER THAN TWO WHOLE ENTRIES: '+z);if(!M.mobil&&M.flach&&plain&&z<Math.min(1,all))r.push('NO WHOLE ENTRY IN THE FLAT WINDOW');
  const none=document.body.classList.contains('erw-ohne');if(none)notes.push('sky left out on purpose');if(none&&getComputedStyle(document.getElementById('erw-himmel')).display!=='none')r.push('SKY not hidden')}
 const shown=(keys)=>[...document.querySelectorAll('.marke')].filter(e=>e.style.visibility!=='hidden'&&keys.test(e.dataset.key||''));
 // The clock is never cut short: the source line beside it has to give way.
 {const u=document.getElementById('uhr');if(u.scrollWidth>u.clientWidth+1)r.push('CLOCK cut: '+u.textContent.slice(0,22))}
 // Shares: up to eight repositories, every one that has a star at this moment and a name of ordinary length has it in the picture.
 if(sw.S.ansicht==='anteile'){const want=sw.D.repos.filter(x=>!x.leer&&x.start<=T&&x.roh.length<=16).length,got=shown(/^a-n\\d+$/).length;if(want<=8&&got<want)r.push('SHARES: '+got+' of '+want+' names visible')}
 // Orbit: all four lines (PyPI, clones, releases, issues) are visible, none leaves the screen.
 if(sw.S.ansicht==='umlauf'&&sw.D.repos.length){const zl=shown(/^a-z(py|kl|dl|is)$/);if(zl.length!==4)r.push('ORBIT: '+zl.length+' of 4 lines visible');if(zl.some(e=>{const q=e.getBoundingClientRect();return q.left<2||q.right>innerWidth-2}))r.push('ORBIT: a line leaves the screen')}
 // Labels on figures (phone): points of the figure inside the boxes of visible labels. Labels that belong on their figure carry data-af and do not count.
 const F=sw.figur&&sw.figur();let fm=0,fp=0;const fl=[];if(F){for(const e of document.querySelectorAll('.marke')){if(e.style.visibility==='hidden'||e.dataset.af)continue;const q=e.getBoundingClientRect();if(q.width<3)continue;let k=0;for(let i=0;i<F.pk.length;i+=2)if(F.pk[i]>q.left+3&&F.pk[i]<q.right-3&&F.pk[i+1]>q.top+3&&F.pk[i+1]<q.bottom-3)k++;if(k){fm++;fp+=k;fl.push(e.textContent.slice(0,16)+' ('+k+')')}}}
 const missing=[...document.body.innerText.matchAll(/\\b(basis|seite|zeit|daten|quelle|quellen|zahlen|haupt|rad|raum|umlauf|erw)\\.[a-zA-Z][a-zA-Z0-9.]*\\b/g)].map(m=>m[0]).filter(x=>!/\\.(example|com|org|io|js|md|db)\\b/.test(x));if(missing.length)r.push('TEXT KEY shown: '+[...new Set(missing)].slice(0,4).join(', '));
 if(/\\b(undefined|NaN|Infinity)\\b/.test(document.body.innerText.replace(/[a-z]+-(undefined|null)/g,'')))r.push('RAW VALUE shown: '+document.body.innerText.match(/.{0,24}\\b(undefined|NaN|Infinity)\\b.{0,12}/)[0].replace(/\\s+/g,' '));
 return JSON.stringify({fm,fp,fl,r:[...new Set(r)],notes,n:n1})})()`;

const C = await chrome(+port, base), notes = [], rest = []; let sum = 0, restM = 0, restP = 0, count = 0; const t0 = Date.now();
try {
  for (const [W, H, bottom, top, dpr, phone] of SIZES) { await C.size(W, H, dpr, !!phone, bottom, top);
    for (const [name, hash] of states) { await C.load(`${hash}&still=1&lang=${lang}` + (process.env.EXTRA || ""), 900); await C.evaluate(STANDS); await wait(150); const m = JSON.parse(await C.evaluate(measure)); sum += m.r.length; count++;
      if (m.r.length) console.log(`${W}x${H}${bottom ? "+" + bottom : ""}`, name, "|", m.r.join(" | ")); if (m.notes.length) notes.push(`${W}x${H} ${name}: ${m.notes.join(", ")}`); if (m.fm) { rest.push(`${W}x${H} ${name}: ${m.fm} labels, ${m.fp} points: ${m.fl.join(", ")}`); restM += m.fm; restP += m.fp; } } }
  if (C.errors.length) { console.log("CONSOLE", [...new Set(C.errors)].join("\n")); sum += new Set(C.errors).size; }
  if (process.env.NOTES) console.log("Notes (no problem):\n  " + notes.join("\n  "));
  console.log("Labels on figures (remainder): " + restM + " labels, " + restP + " points" + (rest.length && process.env.NOTES ? "\n  " + rest.join("\n  ") : ""));
  console.log(`part ${part} ${lang}: ${sum} problems in ${count} states, ${Math.round((Date.now() - t0) / 1000)} s`);
} finally { C.end(); }
process.exit(sum ? 1 : 0);
