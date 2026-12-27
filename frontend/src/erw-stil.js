// ERW: style of the view "Erwähnungen". A string that the view puts into a style element of its own when it starts.
// For the final build the content belongs in the style file (strict CSP: style-src 'self').
export const ERW_STIL = `
#erw,#erw-links{position:fixed;display:none;font-variant-numeric:tabular-nums;color:var(--matt);font-size:14px;line-height:1.42}
body.erw.diagramm #erw{display:flex;flex-direction:column;pointer-events:auto}
body.erw.diagramm #erw-links{display:block;pointer-events:auto}
body.erw.erw-eng #erw-links{display:none}
#erw-himmel{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;opacity:0;transition:opacity .35s}
#erw-schrift{position:fixed;inset:0;pointer-events:none;overflow:hidden;opacity:0;transition:opacity .35s}
body.erw.erw-da #erw-himmel,body.erw.erw-da #erw-schrift{opacity:1}
body.aufnahme #erw,body.aufnahme #erw-links,body.aufnahme #erw-himmel,body.aufnahme #erw-schrift,body.reise #erw,body.reise #erw-links{display:none!important}
#erw-himmel .k{transition:opacity .3s}#erw-himmel .k.matt{opacity:.22}
#erw-himmel .ring{fill:none;stroke:#fff;stroke-width:1.25}
#erw-himmel .weg{fill:none;stroke:rgba(255,255,255,.6);stroke-width:1}
.erw-m{position:absolute;left:0;top:0;font-size:13px;line-height:1.3;white-space:nowrap;color:var(--matt);text-shadow:0 0 3px #000,0 0 8px #000,0 0 16px #000;will-change:transform;font-variant-numeric:tabular-nums}
.erw-m b{color:var(--hell);font-weight:600}.erw-m.hell{color:var(--hell);font-size:14px}.erw-m.leise{color:var(--leise)}
.erw-m.jahr{font-size:12px;letter-spacing:.1em;color:rgba(214,226,255,.72)}
.erw-m.repo i{display:inline-block;width:12px;height:2px;background:var(--c,#fff);margin-right:7px;vertical-align:middle;position:relative;top:-1px}
.erw-m.repo.wahl b{border-bottom:1px solid #fff;padding-bottom:2px}.erw-m.repo.fern{color:var(--leise)}.erw-m.repo.fern b{font-weight:400;color:var(--leise)}
/* key to the signs at the bottom left, at the same time the filter by verdict; the two sentences stand above the list */
#erw .fazit b{color:var(--hell)}
.erw-zeichen{list-style:none;display:grid;grid-template-columns:repeat(3,max-content);column-gap:18px}
#erw-links.schmal .erw-zeichen{grid-template-columns:repeat(2,max-content);column-gap:22px}
.erw-zeichen button{display:flex;align-items:center;min-height:30px;padding:3px 0;color:var(--matt);font-size:13px;white-space:nowrap}
.erw-zeichen button svg{margin-right:8px}.erw-zeichen button b{color:var(--hell);font-weight:400}.erw-zeichen button span{color:var(--leise);padding-left:7px}
.erw-zeichen button[aria-pressed=true] b{font-weight:600;border-bottom:1px solid #fff}
.erw-zeichen button.leer{opacity:.45}
.erw-zeichen svg,.erw-z>svg.z,.erw-u svg{width:18px;height:18px;overflow:visible;flex:none}
.erw-lies{font-size:12.5px;color:var(--leise);margin:4px 0 6px;line-height:1.45}
/* right column: list, single mention, influence per repository */
.erw-kopf{display:flex;align-items:stretch;flex:none;border-bottom:1px solid rgba(255,255,255,.26)}
.erw-kopf button{font-size:14px;color:var(--matt);padding:12px 0 0;min-height:44px;margin-right:20px;white-space:nowrap}
.erw-kopf button i{font-style:normal;color:var(--leise);margin-left:5px;font-weight:400}
.erw-kopf button[aria-pressed=true]{color:var(--hell);font-weight:600}
.erw-kopf button::after{content:"";display:block;height:1px;margin-top:9px;background:transparent}
.erw-kopf button[aria-pressed=true]::after{background:#fff}
.erw-kopf .weit{flex:1}
.erw-kopf button.klapp{margin-right:0;margin-left:18px}
.erw-kopf button.klapp::before{content:"";display:inline-block;width:6px;height:6px;border-right:1.5px solid currentColor;border-bottom:1.5px solid currentColor;transform:rotate(45deg);margin:0 9px 3px 0;transition:transform .2s}
.erw-kopf button.klapp[aria-expanded=true]::before{transform:rotate(225deg);margin-bottom:-1px}
.erw-kopf button.rueck{color:var(--hell)}.erw-kopf button.rueck::before{content:"";display:inline-block;width:7px;height:7px;border-left:1.5px solid #fff;border-bottom:1.5px solid #fff;transform:rotate(45deg);margin:0 8px 1px 2px}
.erw-kopf button.pfeil{margin-right:0;margin-left:20px}.erw-kopf button.pfeil::before{content:"";display:inline-block;width:6px;height:6px;border-left:1.5px solid currentColor;border-top:1.5px solid currentColor;transform:rotate(45deg);margin:0 9px -1px 0}
.erw-kopf button.pfeil.ab::before{transform:rotate(225deg);margin-bottom:3px}
/* black is area: darkness lies behind column and key, so that from close up no ring runs through the text */
/* black is area: outside the field of the figure darkness lies over the sky (on the right under list and bar, at the bottom under clock, sources and signs) */
#erw-decke{position:fixed;inset:0;pointer-events:none;display:none}body.erw.diagramm #erw-decke{display:block}
#erw-decke div{position:absolute}
#erw-decke .r{background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.9) 70px,#000 110px)}
#erw-decke .o{background:linear-gradient(90deg,rgba(0,0,0,0),#000 130px);-webkit-mask-image:linear-gradient(#000 calc(100% - 26px),transparent);mask-image:linear-gradient(#000 calc(100% - 26px),transparent)}
#erw-decke .u{background:linear-gradient(rgba(0,0,0,0),#000 38px)}
body.erw-ohne #erw-himmel,body.erw-ohne #erw-schrift{display:none}body.erw-ohne .erw-liste li:first-child .erw-z{border-top:0}body.erw-quer #erw .erw-lauf>ol+.fazit{border-top:1px solid rgba(255,255,255,.13);padding-top:12px}
body.erw-hoch #erw-decke .u{background:linear-gradient(rgba(0,0,0,0),#000 22px)}
body.aufnahme #erw-decke,body.reise #erw-decke{display:none!important}
/* path from the jump to its mentions and back: an underlined line of text */
#erw-weiter,.erw-d .weg{pointer-events:auto;display:block;color:var(--hell);font-size:14px;min-height:44px;padding:12px 0;text-decoration:underline;text-decoration-color:rgba(255,255,255,.5);text-underline-offset:4px;text-shadow:0 0 5px #000,0 0 12px #000}
#erw-weiter[hidden]{display:none}.erw-d .weg{margin-top:6px}
.erw-lauf{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,.28) transparent;padding:0 10px 30px 0;-webkit-mask-image:linear-gradient(#000 calc(100% - 26px),transparent);mask-image:linear-gradient(#000 calc(100% - 26px),transparent)}
.erw-lauf:focus-visible{outline-offset:-2px}
.erw-filter{padding:8px 0 4px;border-bottom:1px solid rgba(255,255,255,.26)}
.erw-filter[hidden]{display:none}
.erw-filter h3{font-size:12px;font-weight:400;letter-spacing:.14em;text-transform:uppercase;color:var(--leise);margin:6px 0 0}
.erw-filter .wahl{display:flex;flex-wrap:wrap;margin-bottom:6px}
.erw-filter .wahl button{font-size:14px;color:var(--matt);min-height:36px;padding:7px 0;margin-right:18px;white-space:nowrap}
.erw-filter .wahl button[aria-pressed=true]{color:var(--hell);font-weight:600;text-decoration:underline;text-underline-offset:5px;text-decoration-thickness:1px}
.erw-filter .wahl button i,.erw-z .r i,.erw-u h3 i,.erw-d .wo i{display:inline-block;width:12px;height:2px;background:var(--c,#fff);margin-right:7px;vertical-align:middle;position:relative;top:-1px}
.erw-liste{list-style:none}
.erw-gruppe{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--leise);padding:18px 0 7px}
.erw-gruppe:first-child{padding-top:12px}
.erw-z{position:relative;display:grid;grid-template-columns:27px minmax(0,1fr) auto;column-gap:0;row-gap:1px;width:100%;padding:11px 0 12px;border-top:1px solid rgba(255,255,255,.13);text-align:left;color:var(--matt);font-size:14px;line-height:1.4}
.erw-z>svg.z{grid-row:1/3;margin-top:1px}
.erw-z .n{color:var(--hell);font-size:15px;padding-right:10px;overflow-wrap:anywhere}
.erw-z .n b{font-weight:600;margin-right:12px}.erw-z .r{color:var(--matt);font-weight:400;white-space:nowrap;display:inline-block}
.erw-z .d{color:var(--matt);font-size:13px;text-align:right;white-space:nowrap;padding-top:2px}
.erw-z .w{grid-column:2;padding-right:14px}.erw-z .w b{color:var(--hell);font-weight:600}
.erw-z svg.kurve{grid-column:3;grid-row:2;align-self:start;margin-top:2px}
.erw-z.hi::before,.erw-z:hover::before,.erw-z:focus-visible::before{content:"";position:absolute;left:0;right:0;top:-1px;height:1px;background:#fff}
.erw-z.hi .n,.erw-z:hover .n{text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:1px}
.erw-z.fern{opacity:.5}
.erw-leer{padding:22px 0;color:var(--matt);font-size:15px;max-width:34em}
svg.kurve{overflow:visible}svg.kurve .v{fill:none;stroke:rgba(255,255,255,.5);stroke-width:1.2}svg.kurve .n{fill:none;stroke:#fff;stroke-width:1.5}
svg.kurve .tag{stroke:rgba(255,255,255,.55);stroke-width:1}svg.kurve .mittel{stroke:rgba(255,255,255,.45);stroke-width:1;stroke-dasharray:1.5 3}
svg.kurve .leer{fill:none;stroke:rgba(255,255,255,.5);stroke-width:1;stroke-dasharray:3 3}svg.kurve .grund{stroke:rgba(255,255,255,.22);stroke-width:1}
svg.kurve .bv{fill:rgba(255,255,255,.5)}svg.kurve .bn{fill:#fff}svg.kurve text{fill:var(--leise);font-size:12px}svg.kurve text.h{fill:var(--hell)}
svg.kurve .kerbe{fill:none;stroke:#fff;stroke-width:1}
/* single mention */
.erw-d{padding:2px 0 10px;-webkit-user-select:text;user-select:text}
.erw-d .urteil{display:flex;align-items:center;gap:9px;font-size:14px;color:var(--hell);margin:16px 0 8px}.erw-d .urteil svg{width:18px;height:18px;overflow:visible}
.erw-d h2{font-weight:200;font-size:31px;line-height:1.12;color:var(--hell);letter-spacing:-.02em;margin-bottom:7px}
.erw-d .wo{font-size:15px;color:var(--matt)}.erw-d .wo b{color:var(--hell)}
.erw-d .titel{font-size:14px;color:var(--leise);margin-top:4px}
.erw-d .satz{font-size:17px;line-height:1.36;color:var(--hell);margin:16px 0 4px}
.erw-d h3{font-size:12px;font-weight:400;letter-spacing:.14em;text-transform:uppercase;color:var(--leise);margin:20px 0 6px}
.erw-mass{display:grid;grid-template-columns:auto 1fr;column-gap:18px;row-gap:8px;align-items:baseline;margin-top:6px}
.erw-mass dt{font-size:14px;color:var(--matt);white-space:nowrap}
.erw-mass dd{font-size:14px;color:var(--matt)}
.erw-mass dd .zf{font-weight:200;font-size:27px;line-height:1;letter-spacing:-.02em;color:var(--hell);font-variant-numeric:lining-nums tabular-nums}
.erw-mass dd .pf{display:inline-block;width:18px;height:1px;background:rgba(255,255,255,.6);vertical-align:middle;margin:0 8px 5px;position:relative}
.erw-mass dd .pf::after{content:"";position:absolute;right:0;top:-3px;width:6px;height:6px;border-right:1px solid rgba(255,255,255,.8);border-top:1px solid rgba(255,255,255,.8);transform:rotate(45deg)}
.erw-mass dd em{font-style:normal;display:block;font-size:13px;color:var(--matt);margin-top:3px}.erw-mass dd em b{color:var(--hell)}
.erw-mass dd.unb{color:var(--leise)}.erw-mass dd.unb u{text-decoration:none;border:1px dashed rgba(255,255,255,.55);padding:1px 7px;color:var(--matt)}
.erw-d ul{list-style:none}.erw-d li{font-size:14px;padding:3px 0;color:var(--matt)}.erw-d li b{color:var(--hell);font-weight:400}
.erw-d li button{color:var(--hell);text-decoration:underline;text-decoration-color:rgba(255,255,255,.5);text-underline-offset:4px;padding:12px 0;min-height:44px;font-size:14px}
.erw-d .tat{display:inline-block;margin-top:20px;background:var(--bernstein);color:#191100;font-weight:600;font-size:15px;line-height:1.25;padding:13px 18px;border-radius:2px;min-height:46px;-webkit-user-select:none;user-select:none}
.erw-d .tat.fertig{background:none;color:var(--bernstein);padding-left:0}
.erw-d .folge{font-size:13px;color:var(--matt);margin-top:8px}
.erw-d .verweis{font-size:13px;color:var(--leise);margin-top:20px;word-break:break-all}.erw-d .verweis span{color:var(--matt);border-bottom:1px solid rgba(255,255,255,.35)}
.erw-d .nah{font-size:13px;color:var(--leise);margin-top:10px}
/* influence per repository */
.erw-u{padding:13px 0 15px;border-top:1px solid rgba(255,255,255,.13);display:block;width:100%;text-align:left;color:var(--matt);font-size:14px}
.erw-u:first-of-type{border-top:0}
.erw-u h3{font-size:15px;font-weight:600;color:var(--hell);display:flex;align-items:baseline}.erw-u h3 em{font-style:normal;font-weight:400;font-size:13px;color:var(--matt);margin-left:auto;white-space:nowrap}
.erw-u .punkte{display:flex;flex-wrap:wrap;gap:3px 2px;margin:8px 0 7px;min-height:12px}.erw-u .punkte svg{width:11px;height:11px}
.erw-u p b{color:var(--hell);font-weight:600}.erw-u p+p{margin-top:5px}
.erw-u.fern{opacity:.5}
.erw-summe{font-size:15px;color:var(--matt);padding:14px 0 12px;border-bottom:1px solid rgba(255,255,255,.26)}.erw-summe b{color:var(--hell)}
.erw-summe .leg{display:flex;flex-wrap:wrap;gap:4px 16px;font-size:13px;color:var(--leise);margin-top:9px}.erw-summe .leg svg{width:11px;height:11px;margin-right:6px;vertical-align:-1px}
/* phone, portrait (the same limit as in the basic state, through the class erw-hoch): sky at the top, list below, the wheel stays free */
body.erw-hoch #erw{padding:0 16px 0 18px}
body.erw-hoch .erw-kopf button{margin-right:16px}body.erw-hoch .erw-kopf button.klapp{margin-left:12px}
body.erw-hoch .erw-kopf button.pfeil{min-width:44px;margin-left:0;text-align:center}body.erw-hoch .erw-kopf button.pfeil span{display:none}body.erw-hoch .erw-kopf button.pfeil::before{margin-right:0}
body.erw-hoch .erw-lauf{padding-right:2px;padding-bottom:22px}
body.erw-hoch .erw-filter .wahl button{min-height:44px;padding:11px 0}
body.erw-hoch .erw-z{padding:9px 0 10px}body.erw-hoch .erw-liste li:first-child .erw-z{border-top:0}
body.erw-hoch .erw-summe{font-size:14px;padding:9px 0 9px}
body.erw-hoch .erw-d h2{font-size:26px}body.erw-hoch .erw-d .satz{font-size:16px}
body.erw-hoch .erw-m{font-size:12.5px}body.erw-hoch .erw-m.hell{font-size:13px}
@media (max-height:480px) and (min-width:701px){.erw-kopf button{min-height:44px;padding-top:11px}.erw-z{padding:8px 0 9px}}
`;
