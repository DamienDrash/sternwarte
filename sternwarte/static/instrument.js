var np={de:{himmel:"Galaxie: jeder helle Punkt ist ein GitHub-Stern. Ziehen dreht, Rad oder zwei Finger fahren hinein, rechte Taste oder zwei Finger verschieben.",voriges:"Voriges Repo",naechstes:"Nächstes Repo",lage:"Lage",ansichten:"Ansichten",repos:"Repos",tabelle:"Tabelle",hilfe:"Hilfe",aufnahme:"Aufnahme",ring:"Zeitring. Pfeiltasten: ein Tag, mit Umschalt eine Stunde.",png:"Als PNG sichern",hochformat:"Hochformat 4:5",zumInstrument:"Zurück zum Instrument",ladefehler:"Die Daten konnten nicht geladen werden.",ladehinweis:"Läuft der Dienst? Die Seite versucht es beim Neuladen noch einmal.",neuLaden:"Neu laden",angehalten:"Die Grafik wurde vom Gerät angehalten.",kommtZurueck:"Der Himmel kommt gleich zurück. Sätze, Ring und Tabelle gelten weiter."},en:{himmel:"Galaxy: every bright point is a GitHub star. Drag to turn, wheel or two fingers to move in, right button or two fingers to shift.",voriges:"Previous repository",naechstes:"Next repository",lage:"Situation",ansichten:"Views",repos:"Repositories",tabelle:"Table",hilfe:"Help",aufnahme:"Capture",ring:"Time wheel. Arrow keys: one day, with Shift one hour.",png:"Save as PNG",hochformat:"Portrait 4:5",zumInstrument:"Back to the instrument",ladefehler:"The data could not be loaded.",ladehinweis:"Is the service running? The page tries again when reloaded.",neuLaden:"Reload",angehalten:"The device has paused the graphics.",kommtZurueck:"The sky will be back in a moment. Sentences, wheel and table still hold."}},ip={de:{dauer:t=>t<1?`${Math.max(1,Math.round(t*24))} Std.`:t<1.5?"1 Tag":t<60?`${Math.round(t)} Tage`:t<730?`${Math.round(t/30.4)} Monate`:`${(t/365).toFixed(1).replace(".",",")} Jahre`,utc:"UTC"},en:{dauer:t=>t<1?`${Math.max(1,Math.round(t*24))} h`:t<1.5?"1 day":t<60?`${Math.round(t)} days`:t<730?`${Math.round(t/30.4)} months`:`${(t/365).toFixed(1)} years`,utc:"UTC"}},sp={de:{uebrige:"übrige und unbekannt"},en:{uebrige:"others and unknown"}},rp={de:{github:"GitHub-Liste",hackernews:"Hacker News",x:"X",reddit:"Reddit",linkedin:"LinkedIn",youtube:"YouTube",website:"Website"},en:{github:"GitHub list",hackernews:"Hacker News",x:"X",reddit:"Reddit",linkedin:"LinkedIn",youtube:"YouTube",website:"Website"}},ap={de:{name:{stars:"Sterne",traffic:"Besucher und Klone",releases:"Downloads",issues:"Issues",publications:"Erwähnungen",pypi:"PyPI"},nie:"keine Daten",gestoert:"gestört",bis:t=>`Stand ${t}`,textNie:t=>`${t}: noch kein Abruf gelungen. Was fehlt, gilt als unbekannt, nicht als null.`,textGestoert:(t,e,n,i,s)=>`${t}: gestört${e?" seit "+e:""}${n?" ("+n+")":""}, bei ${i} von ${s} Abrufen. Werte fehlen seither und gelten als unbekannt.`,textAlt:(t,e)=>`${t}: letzter Abruf ${e}. Das ist länger her als üblich.`,textFrisch:(t,e)=>`${t}: letzter Abruf ${e}.`,verkehrBis:t=>`Tage bis ${t} sind bekannt; etwa ein Tag Verzug ist normal, das Licht ist noch unterwegs.`},en:{name:{stars:"Stars",traffic:"Visitors and clones",releases:"Downloads",issues:"Issues",publications:"Mentions",pypi:"PyPI"},nie:"no data",gestoert:"failing",bis:t=>`as of ${t}`,textNie:t=>`${t}: no fetch has succeeded yet. What is missing counts as unknown, not as zero.`,textGestoert:(t,e,n,i,s)=>`${t}: failing${e?" since "+e:""}${n?" ("+n+")":""}, for ${i} of ${s} requests. Figures have been missing since then and count as unknown.`,textAlt:(t,e)=>`${t}: last fetched ${e}. That is longer ago than usual.`,textFrisch:(t,e)=>`${t}: last fetched ${e}.`,verkehrBis:t=>`Days up to ${t} are known; a delay of about a day is normal, the light is still on its way.`}},op={de:{startseite:"Startseite"},en:{startseite:"Front page"}},lp={seite:np,zeit:ip,daten:sp,quelle:rp,quellen:ap,zahlen:op},gu=Object.fromEntries(Object.entries(lp).map(([t,e])=>[t,e]));var fi=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),vu={de:{ansicht:{himmel:"Galaxie",verlauf:"Verlauf",anteile:"Anteile",stunden:"Stunden",besucher:"Besucher",herkunft:"Herkunft",umlauf:"Umlauf",erw:"Erwähnungen"},stufe:{offen:"Ursache offen",moeglich:"möglich",wahrscheinlich:"wahrscheinlich",gestuetzt:"stark gestützt"},neueSterne:t=>t===1?"Ein neuer Stern":t===0?"Kein neuer Stern":`${fi(t,"de")} neue Sterne`,etwa:t=>t<.75?"weniger als einer":"etwa "+fi(t,"de"),privat:"privat",demodaten:"Demodaten",demoKnopf:"Demodaten<span>, alles erfunden</span>",unterAlle:t=>`Sterne auf GitHub · ${t===1?"1 Repo":t+" Repos"}`,unterRepo:(t,e)=>`Sterne · ${t} · erster Stern ${e}`,unterRepoKurz:t=>`Sterne · ${t}`,unterRepoLeer:t=>`Sterne · ${t} · noch keiner`,unterSprung:(t,e)=>`neue Sterne · ${t} · seit ${e}`,kapitelErster:t=>`<b>${t}</b> bekommt den ersten Stern.`,kapitelRepo:t=>`<b>${t}</b> kommt dazu.`,kapitelInnen:"Innen liegt der Anfang, außen wächst das Heute.",kapitelArm:"Ein neuer Arm, ein neues Repo.",kapitelTausend:"Der <b>tausendste</b> Stern.",kapitelBesucher:"Ab hier zählt die Sternwarte auch <b>Besucher</b>.",kapitelDavor:"Davor: unbekannt, nicht null.",kapitelSprung:(t,e,n)=>`<b>${t} leuchtet auf:</b> ${e} auf ${n} an einem Tag.`,kapitelWarum:"Warum wohl? Die Szene zeigt es.",sprungSatz:(t,e,n)=>`<b>${t}:</b> ${e} neue Sterne in ${n===1?"einem Tag":n+" Tagen"}.`,ueblichWaren:t=>`Üblich ${t===1?"war etwa einer":"waren etwa "+t} je Woche.`,offenDamals:'<b class="st-offen">Ursache offen.</b> Erwähnungen wurden damals noch nicht aufgezeichnet, das lässt sich nicht mehr nachprüfen.',offenNahe:t=>`<b class="st-offen">Ursache offen.</b> ${t===1?"Eine Erwähnung stammt":t+" Erwähnungen stammen"} aus diesen Tagen: zeitliche Nähe, kein Beweis.`,offenNichts:'<b class="st-offen">Ursache offen.</b> Keine Erwähnung aus diesen Tagen gefunden.',offenNie:'<b class="st-offen">Ursache offen.</b> Bisher ist keine Erwähnung aufgezeichnet.',offenJetzt:'<b class="st-offen">Ursache offen.</b> Keine Erwähnung aus diesen Stunden gefunden.',offenMarke:"ein Schein ohne Körper,<br>keine Quelle gefunden",sprungNah:(t,e,n)=>`${t} auf ${e} an einem Tag. Üblich ${n<=1?"war höchstens einer":"waren etwa "+Math.round(n)} je Woche.`,sprungFern:(t,e,n)=>`<b>${t}:</b> ${e===1?"ein neuer Stern":e+" neue Sterne"} seit ${n}.`,gestuetzt:(t,e,n,i)=>`<b class="st-gestuetzt">Stark gestützt:</b> ${fi(t,"de")} von ${fi(e,"de")} Besuchern in 14 Tagen kamen über ${n}, veröffentlicht ${i}.`,wahrscheinlich:(t,e,n,i)=>`<b class="st-wahrscheinlich">Wahrscheinlich</b> ${t}, ${e}. ${n} ${n===1?"Stern kam":"Sterne kamen"} danach, ${i} davor.`,wahrscheinlichNah:(t,e)=>`<b class="st-wahrscheinlich">Wahrscheinlich</b> ${t}, ${e}. Kein Beweis, aber eine Spur.`,moeglich:(t,e,n,i)=>`<b class="st-moeglich">Möglich:</b> ${t}, ${e}. ${n} ${n===1?"Stern kam":"Sterne kamen"} danach, ${i} davor.`,dagegenReichweite:"Dagegen: Reichweite unbekannt.",naehe:"Zeitliche Nähe, kein Beweis. Bestätigen kannst nur du.",ohneZeit:t=>`${t===1?"Ein weiterer Stern":t+" weitere Sterne"} des Tages ohne bekannte Uhrzeit.`,argGestuetzt:(t,e,n)=>`${fi(t,"de")} von ${fi(e,"de")} Besuchern kamen über ihn.<br>Dagegen: ${n===1?"ein Stern war":n+" Sterne waren"} schon da.`,argZeit:(t,e)=>`${t} ${t===1?"Stern":"Sterne"} danach, ${e} davor.`,argOhneBesucher:"Dagegen: Besucher von dort sind nicht belegt.",argWenigBesucher:t=>`Dagegen: nur ${fi(t,"de")} Besucher von dort in 14 Tagen.`,davor:t=>`${t} davor`,danach:t=>`${t} danach`,imSchatten:"im Schatten",imLicht:"im Licht · zeitliche Nähe, kein Beweis",uhr:"Uhr",seit:(t,e)=>`+${t} seit ${e}`,keinStern:"Noch kein Stern.",keinSternMehr:"Sobald der erste kommt, zündet er hier.",keinRepo:"Noch kein Repo.",keinRepoMehr:"Die Sternwarte hat noch keine Liste von GitHub. Der Stand der Quellen steht unten.",ersterZuendet:t=>`Der erste Stern zündet am ${t}.`,in30:t=>`${t} in 30 Tagen.`,sternNr:(t,e)=>`Stern Nr. ${t} von ${e}`,sternKurz:t=>`Stern Nr. ${t}`,sternKonto:t=>`Stern Nr. ${t} des Kontos`,meilenstein:"Meilenstein, deshalb heller",sternVon:t=>`Von ${t}.`,sternNamenlos:"Von wem er kam, nennt GitHub der Sternwarte nicht.",sternTasten:"N und P: nächster und voriger Stern.",lichtAlt:t=>`Dieses Licht ist ${t} alt.`,nochNicht:"Dieser Stern ist noch nicht entzündet.",licht:"Licht",alt:t=>`${t} alt`,gesehen:t=>`zuerst gesehen ${t}`,nurTag:"nur der Tag ist bekannt",kern:t=>`<b>Kern</b> · die Summe: ${t} Sterne. Zier, kein einzelner Stern.`,repoLeer:"Dieses Repo hat noch keinen Stern.",repoNochNicht:"Dieses Repo gibt es zu diesem Zeitpunkt noch nicht.",woche:(t,e)=>`${t} in 7 Tagen, üblich ${e<.75?"ist weniger als einer":e<1.5?"ist etwa einer":"sind etwa "+fi(e,"de")} je Woche.`,wocheJung:t=>`${t} in 7 Tagen. Was üblich ist, zeigt sich erst nach ein paar Wochen.`,ersteWochen:"Die ersten Wochen.",besucherNichts:"Besucher: für diesen Zeitpunkt nichts aufgezeichnet.",besucher14:(t,e)=>`${t} Besucher in 14 Tagen (bis ${e}), als Staub um den Arm.`,nichtsUngewoehnlich:"Nichts Ungewöhnliches.",ruhig:"Ruhiger Himmel.",mehrLicht:"Etwas mehr Licht als sonst.",nichtsZuTun:"Nichts zu tun.",keinsStichtHeraus:"Kein einzelnes Repo sticht heraus.",jetzt:"jetzt",zurueck:t=>`${t} zurück`,quellen:"Quellen",qFrisch:t=>`${t} frisch`,qAlleFrisch:"alle frisch",qKurzFrisch:"Quellen frisch",qGestoert:t=>`${t} gestört`,qGestoertN:t=>`${t} gestört`,qNichtFrisch:t=>`${t} nicht frisch`,hinweise:t=>t===1?"1 Hinweis":`${t} Hinweise`,qSchliessen:"Quellen und Hinweise schließen",schliessen:"Schließen",qTitel:"Stand der Quellen",qStand:t=>`Letzter gelungener Abruf überhaupt: ${t}.`,hTitel:"Hinweise",hKeine:"Nichts Auffälliges. Alle Frühwarnregeln sind ruhig.",schwere:{critical:"Dringend",warning:"Handeln",notice:"Hinweis",chance:"Chance"},zurueckKnopf:"Zurück",ganzerHimmel:"Ganzer Himmel",vonAnfang:"Von Anfang an",anhalten:"Anhalten",tabelleZu:"Tabelle schließen",tabTitel:"Repos im Vergleich, Stand jetzt",tabRepo:"Repo",tabAlle:"Alle zusammen",tabKopf:["Sterne","neu in 7 T.","Besucher, 7 T.","Aufrufe, 7 T.","Kloner, 7 T.","Downloads","PyPI, 30 T.","Stern-Quote, 14 T.","Issues","PRs","Forks","Beobachter","letztes Release"],tabFuss:t=>`Besucher, Aufrufe und Kloner: Summe der 7 Tage bis ${t} (UTC); wer an zwei Tagen kommt, zählt zweimal. Pfeile: gegenüber den 7 Tagen davor. Klone enthalten CI und Bots. Stern-Quote: neue Sterne je 100 Besucher. Ein Strich heißt unbekannt, nicht null.`,ciRot:t=>`CI rot: ${t}`,diag:(t,e,n,i,s,r,a,o,l)=>`Bildzeit ${t} ms · p95 ${e} ms
Stufe ${n} · ${i} Zeichenaufrufe
${s} Sterne gezeichnet · ${r} in den Daten
Zier: ${a} Nebelwolken, ${o} Dunkelwolken, ${l} ferne Punkte`,ohneGl:"Dieses Gerät bietet kein WebGL 2. Du siehst ein gezeichnetes Standbild; Sätze, Ring und Tabelle gelten unverändert.",legende:"Punkt = ein GitHub-Stern · frisch<i></i>alt<br>Staub = Besucher · Nebel und Kern sind Zier",kornJe:t=>` · 1 Korn = ${t} Besucher`,sprache:"English",demoTitel:"Demo: der Sprung von gestern",demoText:"Alle Zahlen sind erfunden. Nichts wird geöffnet oder gesendet.",demoZu:"Demo-Zeitpunkte schließen",moment:{ruhig:"ruhiger Tag",offen:"Ursache offen",jetzt:"erste Spur",spaeter:"letzter Stand"},hilfeZu:"Hilfe schließen",hilfe:t=>`<h2>Was man sieht</h2>
 <p><b>Heller Punkt mit Kern:</b> genau ein GitHub-Stern. Farbe = Alter, Abstand von der Mitte = Datum.</p>
 <p><b>Feiner kühler Staub:</b> gezählte Besucher an einem Tag.</p>
 <p><b>Nebel, Kern, ferne Punkte:</b> Zier, nie antippbar.</p>
 <p><b>Strich unter der Stufe:</b> <u class="st-offen">Ursache offen</u> · <u class="st-moeglich">möglich</u> · <u class="st-wahrscheinlich">wahrscheinlich</u> · <u class="st-gestuetzt">stark gestützt</u>. Das ist zeitliche Nähe, nie ein Beweis.</p>
 <h2>Bewegen</h2>
 <p class="maus">Ziehen dreht und neigt · Rad: hinein zum Zeiger · rechte Taste oder Umschalt: verschieben · Stern oder Name anklicken: hinfliegen · Ring ziehen: Zeit</p>
 <p class="finger">Ein Finger dreht und neigt · zwei Finger: hinein und verschieben · Stern oder Name antippen: hinfliegen · Ring ziehen: Zeit</p>
 <h2>Wie gezählt wird</h2>
 <p>Alle Zeiten sind UTC. GitHub zählt Besucher je Tag: Eine 7-Tage-Zahl ist die Summe der Tage, wer an zwei Tagen kommt, zählt zweimal. Die Zahlen treffen etwa einen Tag später ein. Unbekannt ist nie null.</p>
 <p>Die Sternwarte läuft bei dir, ohne zentralen Dienst. Hinweise und der Stand der Quellen stehen unten links hinter »Quellen«.</p>
 ${t?`<div class="maus"><h2>Tasten</h2>
 <p>Pfeile: ein Tag · mit Umschalt: eine Stunde · mit Alt: nächste Kerbe · J: jetzt<br>1 bis 9: Repo · Pfeil auf und ab: blättern · E: Sprung aus der Nähe · N und P: Stern vor, zurück · Esc: zurück<br>G V C S B H U W: Ansichten (U Umlauf, W Erwähnungen) · T: Tabelle · Leertaste: Zeitreise · A: Aufnahme · L: Sprache · Q: Qualität · D: Messwerte</p></div>`:""}`},en:{ansicht:{himmel:"Galaxy",verlauf:"Growth",anteile:"Shares",stunden:"Hours",besucher:"Visitors",herkunft:"Origin",umlauf:"Orbit",erw:"Mentions"},stufe:{offen:"cause open",moeglich:"possible",wahrscheinlich:"probable",gestuetzt:"well supported"},neueSterne:t=>t===1?"One new star":t===0?"No new star":`${fi(t,"en")} new stars`,etwa:t=>t<.75?"less than one":"about "+fi(t,"en"),privat:"private",demodaten:"Demo data",demoKnopf:"Demo data<span>, all invented</span>",unterAlle:t=>`stars on GitHub · ${t===1?"1 repository":t+" repositories"}`,unterRepo:(t,e)=>`stars · ${t} · first star ${e}`,unterRepoKurz:t=>`stars · ${t}`,unterRepoLeer:t=>`stars · ${t} · none yet`,unterSprung:(t,e)=>`new stars · ${t} · since ${e}`,kapitelErster:t=>`<b>${t}</b> gets the first star.`,kapitelRepo:t=>`<b>${t}</b> joins.`,kapitelInnen:"The beginning lies inside, today grows outside.",kapitelArm:"A new arm, a new repository.",kapitelTausend:"The <b>thousandth</b> star.",kapitelBesucher:"From here on Sternwarte counts <b>visitors</b> too.",kapitelDavor:"Before that: unknown, not zero.",kapitelSprung:(t,e,n)=>`<b>${t} lights up:</b> from ${e} to ${n} in one day.`,kapitelWarum:"Why? The scene shows it.",sprungSatz:(t,e,n)=>`<b>${t}:</b> ${e} new stars in ${n===1?"one day":n+" days"}.`,ueblichWaren:t=>`About ${t} a week ${t===1?"was":"were"} usual.`,offenDamals:'<b class="st-offen">Cause open.</b> Mentions were not recorded then, so it can no longer be checked.',offenNahe:t=>`<b class="st-offen">Cause open.</b> ${t===1?"One mention dates":t+" mentions date"} from these days: nearness in time, no proof.`,offenNichts:'<b class="st-offen">Cause open.</b> No mention from these days was found.',offenNie:'<b class="st-offen">Cause open.</b> No mention has been recorded so far.',offenJetzt:'<b class="st-offen">Cause open.</b> No mention from these hours was found.',offenMarke:"a glow without a body,<br>no source found",sprungNah:(t,e,n)=>`From ${t} to ${e} in one day. ${n<=1?"One a week at most was":"About "+Math.round(n)+" a week were"} usual.`,sprungFern:(t,e,n)=>`<b>${t}:</b> ${e===1?"one new star":e+" new stars"} since ${n}.`,gestuetzt:(t,e,n,i)=>`<b class="st-gestuetzt">Well supported:</b> ${fi(t,"en")} of ${fi(e,"en")} visitors in 14 days came through ${n}, published ${i}.`,wahrscheinlich:(t,e,n,i)=>`<b class="st-wahrscheinlich">Probably</b> ${t}, ${e}. ${n} ${n===1?"star":"stars"} came after it, ${i} before.`,wahrscheinlichNah:(t,e)=>`<b class="st-wahrscheinlich">Probably</b> ${t}, ${e}. No proof, but a trace.`,moeglich:(t,e,n,i)=>`<b class="st-moeglich">Possible:</b> ${t}, ${e}. ${n} ${n===1?"star":"stars"} came after it, ${i} before.`,dagegenReichweite:"Against it: reach unknown.",naehe:"Nearness in time, no proof. Only you can confirm it.",ohneZeit:t=>`${t===1?"One more star":t+" more stars"} that day without a known time.`,argGestuetzt:(t,e,n)=>`${fi(t,"en")} of ${fi(e,"en")} visitors came through it.<br>Against it: ${n===1?"one star was":n+" stars were"} already there.`,argZeit:(t,e)=>`${t} ${t===1?"star":"stars"} after, ${e} before.`,argOhneBesucher:"Against it: no visitors from there are on record.",argWenigBesucher:t=>`Against it: only ${fi(t,"en")} visitors from there in 14 days.`,davor:t=>`${t} before`,danach:t=>`${t} after`,imSchatten:"in the shadow",imLicht:"in the light · nearness in time, no proof",uhr:"h",seit:(t,e)=>`+${t} since ${e}`,keinStern:"No star yet.",keinSternMehr:"As soon as the first one comes, it lights up here.",keinRepo:"No repository yet.",keinRepoMehr:"Sternwarte has no list from GitHub yet. The state of the sources is below.",ersterZuendet:t=>`The first star lights up on ${t}.`,in30:t=>`${t} in 30 days.`,sternNr:(t,e)=>`star no. ${t} of ${e}`,sternKurz:t=>`star no. ${t}`,sternKonto:t=>`star no. ${t} of the account`,meilenstein:"a milestone, hence brighter",sternVon:t=>`By ${t}.`,sternNamenlos:"GitHub does not tell Sternwarte who gave it.",sternTasten:"N and P: next and previous star.",lichtAlt:t=>`This light is ${t} old.`,nochNicht:"This star has not lit up yet.",licht:"light",alt:t=>`${t} old`,gesehen:t=>`first seen ${t}`,nurTag:"only the day is known",kern:t=>`<b>Core</b> · the sum: ${t} stars. Decoration, not a single star.`,repoLeer:"This repository has no star yet.",repoNochNicht:"This repository does not exist yet at this moment.",woche:(t,e)=>`${t} in 7 days; ${e<.75?"less than one":e<1.5?"about one":"about "+fi(e,"en")} a week is usual.`,wocheJung:t=>`${t} in 7 days. What is usual shows only after a few weeks.`,ersteWochen:"The first weeks.",besucherNichts:"Visitors: nothing recorded for this moment.",besucher14:(t,e)=>`${t} visitors in 14 days (up to ${e}), as dust around the arm.`,nichtsUngewoehnlich:"Nothing unusual.",ruhig:"A quiet sky.",mehrLicht:"A little more light than usual.",nichtsZuTun:"Nothing to do.",keinsStichtHeraus:"No single repository stands out.",jetzt:"now",zurueck:t=>`${t} back`,quellen:"Sources",qFrisch:t=>`${t} fresh`,qAlleFrisch:"all fresh",qKurzFrisch:"Sources fresh",qGestoert:t=>`${t} failing`,qGestoertN:t=>`${t} failing`,qNichtFrisch:t=>`${t} not fresh`,hinweise:t=>t===1?"1 warning":`${t} warnings`,qSchliessen:"Close sources and warnings",schliessen:"Close",qTitel:"State of the sources",qStand:t=>`Last successful fetch of all: ${t}.`,hTitel:"Warnings",hKeine:"Nothing unusual. All early-warning rules are quiet.",schwere:{critical:"Urgent",warning:"Act",notice:"Notice",chance:"Chance"},zurueckKnopf:"Back",ganzerHimmel:"Whole sky",vonAnfang:"From the start",anhalten:"Stop",tabelleZu:"Close table",tabTitel:"Repositories compared, as of now",tabRepo:"Repository",tabAlle:"All together",tabKopf:["Stars","new in 7 d","Visitors, 7 d","Views, 7 d","Cloners, 7 d","Downloads","PyPI, 30 d","Star rate, 14 d","Issues","PRs","Forks","Watchers","Last release"],tabFuss:t=>`Visitors, views and cloners: sum of the 7 days up to ${t} (UTC); someone who comes on two days counts twice. Arrows: against the 7 days before. Clones include CI and bots. Star rate: new stars per 100 visitors. A dash means unknown, not zero.`,ciRot:t=>`CI failing: ${t}`,diag:(t,e,n,i,s,r,a,o,l)=>`Frame time ${t} ms · p95 ${e} ms
Level ${n} · ${i} draw calls
${s} stars drawn · ${r} in the data
Decoration: ${a} nebulae, ${o} dark clouds, ${l} distant points`,ohneGl:"This device offers no WebGL 2. You see a drawn still image; sentences, wheel and table hold as they are.",legende:"Point = one GitHub star · fresh<i></i>old<br>Dust = visitors · nebula and core are decoration",kornJe:t=>` · 1 grain = ${t} visitors`,sprache:"Deutsch",demoTitel:"Demo: yesterday's jump",demoText:"All figures are invented. Nothing is opened or sent.",demoZu:"Close the demo moments",moment:{ruhig:"a quiet day",offen:"cause open",jetzt:"first trace",spaeter:"latest state"},hilfeZu:"Close help",hilfe:t=>`<h2>What you see</h2>
 <p><b>Bright point with a core:</b> exactly one GitHub star. Colour = age, distance from the centre = date.</p>
 <p><b>Fine cool dust:</b> counted visitors on one day.</p>
 <p><b>Nebula, core, distant points:</b> decoration, never to be tapped.</p>
 <p><b>Line under the stage:</b> <u class="st-offen">cause open</u> · <u class="st-moeglich">possible</u> · <u class="st-wahrscheinlich">probable</u> · <u class="st-gestuetzt">well supported</u>. This is nearness in time, never a proof.</p>
 <h2>Moving</h2>
 <p class="maus">Drag to turn and tilt · wheel: move in towards the pointer · right button or Shift: shift · click a star or a name: fly there · drag the wheel: time</p>
 <p class="finger">One finger turns and tilts · two fingers: move in and shift · tap a star or a name: fly there · drag the wheel: time</p>
 <h2>How things are counted</h2>
 <p>All times are UTC. GitHub counts visitors per day: a 7-day figure is the sum of its days, so someone who comes on two days counts twice. Figures arrive about one day late. Unknown is never zero.</p>
 <p>Sternwarte runs at your place, without a central service. Warnings and the state of the sources are at the bottom left behind “Sources”.</p>
 ${t?`<div class="maus"><h2>Keys</h2>
 <p>Arrows: one day · with Shift: one hour · with Alt: next notch · J: now<br>1 to 9: repository · arrow up and down: browse · E: the jump up close · N and P: next and previous star · Esc: back<br>G V C S B H U W: views (U orbit, W mentions) · T: table · space: time travel · A: capture · L: language · Q: quality · D: measurements</p></div>`:""}`}};var Bn=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),xu={de:{alle:"alle Repos",unbekannt:"unbekannt",nochNicht:"noch nicht",neueSterne:t=>t===1?"1 neuer Stern":`${Bn(t,"de")} neue Sterne`,umMitternacht:(t,e)=>`<b>${t}</b>${e?"":" um Mitternacht"}`,sterneFett:(t,e)=>`<b>${t}</b> ${e===1?"Stern":"Sterne"}`,davor:(t,e)=>`<b>${t} davor</b>${e?"":"<br>im Schatten"}`,danach:(t,e)=>`<b>${t} danach</b>${e?"":" im Licht<br>zeitliche Nähe, kein Beweis"}`,offen:t=>`<b>Ursache offen.</b>${t?"<br>":" "}Noch keine Erwähnung${t?"<br>":" "}gefunden.`,spaeter:t=>t?"später:<br>noch nicht<br>geschehen":"später: noch nicht geschehen",bisKein:(t,e)=>`Bis ${t}${e?"<br>":" "}kein neuer Stern.`,keinAmTag:t=>`Kein neuer Stern${t?"<br>":" "}an diesem Tag.`,gemessen:"Gemessen, nicht geschätzt.",letzter:(t,e)=>`Der letzte kam ${t}${e?", "+e:""}.`,nurOhneZeit:(t,e)=>`<b>${t===1?"1 neuer Stern":Bn(t,"de")+" neue Sterne"}${e?"<br>":" "}ohne bekannte Uhrzeit.</b><br>GitHub nennt nur den Tag.`,liesStd:(t,e)=>t?`<b>${e}.</b> Jede Stufe ist ein Stern.`:"<b>Der Tag über dem Rad.</b> Jeder Stern steht über seiner Uhrzeit, jeder neue eine Stufe weiter außen. Seine Spur läuft bis zum Ablesestrich.",liesOhneZeit:(t,e)=>(t===e?t===1?"Seine Uhrzeit ist nicht bekannt":`Alle ${Bn(t,"de")} ohne bekannte Uhrzeit`:`${Bn(t,"de")} der ${Bn(e,"de")} neuen Sterne ohne bekannte Uhrzeit`)+": GitHub nennt nur den Tag.",fern:(t,e,n,i)=>n?`Dahinter: die Galaxie,<br>${t} ${e===1?"Stern":"Sterne"}`:e===0?"Dahinter, fern: die Galaxie":i==="frueher"?`Dahinter, fern: die Galaxie<br>mit ${e===1?"einem Stern":t+" Sternen"} von früher`:e===1?`Dahinter, fern: die Galaxie<br>mit einem ${i==="aelter"?"älteren":"übrigen"} Stern`:`Dahinter, fern: die Galaxie<br>mit ihren ${t} ${i==="aelter"?"älteren":"übrigen"} Sternen`,zeigSpaeter:t=>`${t} · noch nicht geschehen`,zeigStd:(t,e,n,i,s)=>`${t} · <b>${e}</b> ${n===1?"Stern":"Sterne"} · ${i?"+"+Bn(i,"de")+" seit Mitternacht":"noch kein neuer"}${s?` · ${Bn(s,"de")} ohne Uhrzeit nicht mitgezählt`:""}`,kopfStd:(t,e,n)=>`${t===1?"neuer Stern":"neue Sterne"} am ${e} · ${n}`,tabStdTitel:(t,e)=>`Neue Sterne am ${t}, ${e}`,tabStdKopf:["Uhrzeit","Stern Nr."],tabZu:(t,e)=>`zu ${t}, ${e}`,davorWort:"davor",danachWort:"danach",tabOhneZeit:t=>`${t===1?"1 Stern":Bn(t,"de")+" Sterne"} ohne bekannte Uhrzeit: GitHub nennt nur den Tag.`,fehlt:(t,e)=>`<b>${t} unbekannt</b>${e?"":"<br>kein Abruf"}`,weg:(t,e,n)=>`<b>${t}${e?" bis "+e:""}${n?"<br>":" "}noch unterwegs</b><br>${n?"kommt am Folgetag":"erwartet am Folgetag"}`,nix:t=>`<b>Für diesen Zeitpunkt sind keine${t?"<br>":" "}Besucher aufgezeichnet.</b><br>Unbekannt, nicht null.`,nixNie:t=>`<b>Noch keine Besucher${t?"<br>":" "}aufgezeichnet.</b><br>Unbekannt, nicht null.`,liesBes:(t,e)=>t?`<b>Ein Strahl je Tag,</b> ein Korn je ${e===1?"Besucher":Bn(e,"de")+" Besucher"}.`:`<b>Ein Strahl je Tag, ein Korn je ${e===1?"Besucher":Bn(e,"de")+" Besucher"}.</b> Die Farbe ist das Repo. Die Punkte an der Spitze sind die neuen Sterne des Tages.`,liesFehlt:t=>`${Bn(t,"de")} der gezeigten Tage sind unbekannt: kein Abruf, nicht null.`,liesNie:"<b>Noch keine Besucherzahlen aufgezeichnet.</b> Die Sternwarte hat von GitHub noch keine erhalten. Das ist keine Null: Es wurde nichts gezählt, also ist die Zahl unbekannt.",kopfJetztUnbekannt:"Besucher: für diesen Zeitpunkt unbekannt",kopfNie:"Besucher: noch nichts aufgezeichnet",kopfBes:(t,e,n,i)=>`${t===1?"Besucher am "+e:`Besucher in ${t} Tagen bis ${e}`}${i?`, ${i===1?"1 Tag":i+" Tage"} davon unbekannt`:""} · ${n}`,zeigFehlt:"<b>unbekannt</b>, kein Abruf",zeigVor:"vor der Aufzeichnung",zeigZukunft:"liegt in der Zukunft",zeigWeg:"<b>noch unterwegs</b>",zeigBes:(t,e)=>`<b>${t}</b> Besucher`,tabBesTitel:t=>`Besucher je Tag, ${t}`,tabBesKopf:["Tag","Besucher","neue Sterne"],tabWeg:"noch unterwegs",tabFehlt:"unbekannt, kein Abruf",tabVor:"vor der Aufzeichnung",tabBesFuss:(t,e)=>`Aufgezeichnet seit ${t}, davor unbekannt. Tagessummen eindeutiger Besucher laut GitHub, keine Einzelpersonen über mehrere Tage. Unbekannte Tage sind nie 0.${e?` Seither ${e===1?"ist 1 Tag":"sind "+Bn(e,"de")+" Tage"} unbekannt: kein Abruf.`:""}`,tabBesNie:"Noch keine Besucherzahlen aufgezeichnet: Die Sternwarte hat von GitHub noch keine erhalten. Das ist unbekannt, nicht null."},en:{alle:"all repositories",unbekannt:"unknown",nochNicht:"not yet",neueSterne:t=>t===1?"1 new star":`${Bn(t,"en")} new stars`,umMitternacht:(t,e)=>`<b>${t}</b>${e?"":" at midnight"}`,sterneFett:(t,e)=>`<b>${t}</b> ${e===1?"star":"stars"}`,davor:(t,e)=>`<b>${t} before</b>${e?"":"<br>in the shadow"}`,danach:(t,e)=>`<b>${t} after</b>${e?"":" in the light<br>nearness in time, no proof"}`,offen:t=>`<b>Cause open.</b>${t?"<br>":" "}No mention${t?"<br>":" "}found yet.`,spaeter:t=>t?"later:<br>has not<br>happened yet":"later: has not happened yet",bisKein:(t,e)=>`No new star${e?"<br>":" "}up to ${t}.`,keinAmTag:t=>`No new star${t?"<br>":" "}on this day.`,gemessen:"Measured, not estimated.",letzter:(t,e)=>`The last one came on ${t}${e?", "+e:""}.`,nurOhneZeit:(t,e)=>`<b>${t===1?"1 new star":Bn(t,"en")+" new stars"}${e?"<br>":" "}without a known time of day.</b><br>GitHub names only the day.`,liesStd:(t,e)=>t?`<b>${e}.</b> Each step is one star.`:"<b>The day above the wheel.</b> Each star stands above its time of day, each new one a step further out. Its trace runs to the reading line.",liesOhneZeit:(t,e)=>(t===e?t===1?"Its time of day is not known":`All ${Bn(t,"en")} without a known time of day`:`${Bn(t,"en")} of the ${Bn(e,"en")} new stars without a known time of day`)+": GitHub names only the day.",fern:(t,e,n,i)=>n?`Behind: the galaxy,<br>${t} ${e===1?"star":"stars"}`:e===0?"Behind, far away: the galaxy":i==="frueher"?`Behind, far away: the galaxy<br>with ${e===1?"one star":t+" stars"} from earlier`:e===1?`Behind, far away: the galaxy<br>with one ${i==="aelter"?"older":"other"} star`:`Behind, far away: the galaxy<br>with its ${t} ${i==="aelter"?"older":"other"} stars`,zeigSpaeter:t=>`${t} · has not happened yet`,zeigStd:(t,e,n,i,s)=>`${t} · <b>${e}</b> ${n===1?"star":"stars"} · ${i?"+"+Bn(i,"en")+" since midnight":"no new one yet"}${s?` · ${Bn(s,"en")} without a time of day not counted`:""}`,kopfStd:(t,e,n)=>`${t===1?"new star":"new stars"} on ${e} · ${n}`,tabStdTitel:(t,e)=>`New stars on ${t}, ${e}`,tabStdKopf:["Time","Star no."],tabZu:(t,e)=>`relative to ${t}, ${e}`,davorWort:"before",danachWort:"after",tabOhneZeit:t=>`${t===1?"1 star":Bn(t,"en")+" stars"} without a known time of day: GitHub names only the day.`,fehlt:(t,e)=>`<b>${t} unknown</b>${e?"":"<br>not fetched"}`,weg:(t,e,n)=>`<b>${t}${e?" to "+e:""}${n?"<br>":" "}still on ${e?"their":"its"} way</b><br>${n?"comes the next day":"expected the following day"}`,nix:t=>`<b>No visitors are recorded${t?"<br>":" "}for this moment.</b><br>Unknown, not zero.`,nixNie:t=>`<b>No visitors${t?"<br>":" "}recorded yet.</b><br>Unknown, not zero.`,liesBes:(t,e)=>t?`<b>One ray per day,</b> one grain per ${e===1?"visitor":Bn(e,"en")+" visitors"}.`:`<b>One ray per day, one grain per ${e===1?"visitor":Bn(e,"en")+" visitors"}.</b> The colour is the repository. The points at the tip are the new stars of that day.`,liesFehlt:t=>`${Bn(t,"en")} of the days shown are unknown: not fetched, not zero.`,liesNie:"<b>No visitor figures recorded yet.</b> Sternwarte has not received any from GitHub so far. That is not zero: nothing was counted, so the figure is unknown.",kopfJetztUnbekannt:"visitors: unknown for this moment",kopfNie:"visitors: nothing recorded yet",kopfBes:(t,e,n,i)=>`${t===1?"visitors on "+e:`visitors in ${t} days up to ${e}`}${i?`, ${i===1?"1 day":i+" days"} of them unknown`:""} · ${n}`,zeigFehlt:"<b>unknown</b>, not fetched",zeigVor:"before recording began",zeigZukunft:"lies in the future",zeigWeg:"<b>still on its way</b>",zeigBes:(t,e)=>`<b>${t}</b> ${e===1?"visitor":"visitors"}`,tabBesTitel:t=>`Visitors per day, ${t}`,tabBesKopf:["Day","Visitors","New stars"],tabWeg:"still on its way",tabFehlt:"unknown, not fetched",tabVor:"before recording began",tabBesFuss:(t,e)=>`Recorded since ${t}, unknown before that. Daily sums of unique visitors as GitHub reports them, not individual people across several days. Unknown days are never 0.${e?` Since then ${e===1?"1 day is":Bn(e,"en")+" days are"} unknown: not fetched.`:""}`,tabBesNie:"No visitor figures recorded yet: Sternwarte has not received any from GitHub so far. That is unknown, not zero."}};var an=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),bu={de:{alleRepos:"alle Repos",alle:"alle",zusammen:"zusammen",unbekannt:"unbekannt",keiner:"noch keiner",nochKeinStern:"noch kein Stern",prozent:t=>t===0?"0 %":t<1?"unter 1 %":Math.round(t)+" %",sprungMarke:(t,e)=>`<b>+${an(t,"de")}</b> in ${e===1?"einem Tag":e+" Tagen"}`,verlaufLiesKurz:"<b>Höhe = Sterne.</b> Abstand von der Mitte = Zeit. Jeder Arm steigt mit jedem Stern um eine Stufe.",verlaufLies:t=>`<b>Die Scheibe bleibt liegen.</b> Der Abstand von der Mitte ist die Zeit, wie in der Galaxie. Jeder Arm steigt mit jedem Stern um eine Stufe. Am Ende steht das Lot mit der Zahl, jede Kerbe sind ${an(t,"de")} Sterne.`,verlaufKopf:(t,e)=>`Sterne · ${t} · Verlauf seit ${e}`,verlaufKopfLeer:t=>`Sterne · ${t} · noch keiner`,verlaufZeig:(t,e,n)=>`<b>${t}</b> · ${e} · ${an(n,"de")} ${n===1?"Stern":"Sterne"}`,verlaufTitel:t=>`Sterne je Repo am ${t}`,verlaufSpalten:["Repo","Sterne","7 Tage","30 Tage","erster Stern"],verlaufFuss:"Die Zahlen sind die gezeichneten Punkte.",plusSeit:(t,e)=>`<b>+${an(t,"de")}</b> seit ${e}`,anteileLiesKurz:"<b>Fläche = Anzahl.</b> Jedes Repo ist eine eigene kleine Galaxie. Innen alt, außen frisch.",anteileLies:"<b>Jedes Repo ballt sich zu einer eigenen Galaxie.</b> Die Fläche ist die Zahl der Sterne, der Kreis misst sie. Innen liegen die ältesten, außen die frischen. Die Zahl steht darunter.",anteileKopf:t=>t===0?"Sterne · noch kein Repo":`Sterne · ${t===1?"1 Repo":t+" Repos"} · wem sie gehören`,anteileZeig:(t,e,n,i,s)=>`<b>${t}</b> · ${an(e,"de")} von ${n===1?"einem Stern":an(n,"de")+" Sternen"} · ${i} · ${s?"+"+an(s,"de"):"kein neuer"} in 30 Tagen`,anteileTitel:t=>`Anteile am ${t}`,anteileSpalten:["Repo","Sterne","Anteil","30 Tage"],anteileFuss:"Jede Zahl ist die Zahl der gezeichneten Punkte.",bindewort:" und ",zeitraum:(t,e)=>t===1?`am ${e}`:`in ${t} Tagen bis ${e}`,quelleWert:(t,e,n,i)=>`${e?"etwa ":""}${an(t,"de")}${n?"":" Besucher"} · ${i}`,besucherZahl:(t,e)=>`${e?"etwa ":""}${an(t,"de")}`,seitenKurz:t=>`<b>Meist angesehen:</b> ${t} Aufrufe`,seitenLang:(t,e)=>`<b>Wohin sie gingen</b> · Aufrufe je Seite, Liste der 14 Tage bis ${t}<br>${e}`,seitenUnbekannt:"<b>Wohin sie gingen:</b> für diesen Zeitpunkt unbekannt",seitenZeile:"Beliebte Seiten",seiteZeile:t=>`Beliebte Seite: ${t}`,aufrufe:t=>`${an(t,"de")} ${t===1?"Aufruf":"Aufrufe"}`,besucherN:t=>`${an(t,"de")} Besucher`,herkunftLiesKurz:t=>`<b>Je dicker der Strom, desto mehr Besucher.</b> Verteilt nach GitHubs 14-Tage-Liste je Repo; wer woher kam, ist nicht bekannt. ${t===0?"Dazu kein neuer Stern.":t===1?"Dazu ein neuer Stern. Von wem, ist nicht bekannt.":`Dazu ${an(t,"de")} neue Sterne. Von wem, ist nicht bekannt.`}`,herkunftLies:({je:t,tage:e,von:n,bis:i,uebrige:s,sterne:r,unbekannt:a,unterwegs:o})=>`<b>Lichtströme laufen in die Arme ein.</b> Jedes Korn steht für ${t===1?"einen Besucher":"etwa "+an(t,"de")+" Besucher"} ${e===1?`vom ${i}`:`der Tage vom ${n} bis zum ${i}`} auf dem Weg zu seinem Repo. GitHub nennt Verweise nur als Liste über 14 Tage je Repo, nicht je Besucher: Das Bild verteilt die Besucher dieser Tage nach den Anteilen der Liste. Wer woher kam, ist nicht bekannt. Besucher von Tagen außerhalb der Liste stehen bei »${s}«. Je dicker der Strom, desto mehr Besucher. Die Zahl steht an der Quelle${t===1?"":", gerundet"}.<br><br>`+(r===0?"Im selben Zeitraum kam kein neuer Stern.":r===1?"<b>Ein neuer Stern</b> im selben Zeitraum leuchtet heller. Ob er von einem der Besucher kam, ist nicht bekannt.":`<b>${an(r,"de")} neue Sterne</b> im selben Zeitraum leuchten heller. Wer von den Besuchern einen Stern gab, ist nicht bekannt.`)+(a?a===1?" Ein Tag in diesem Zeitraum ist unbekannt (kein Abruf).":` ${a} Tage in diesem Zeitraum sind unbekannt (kein Abruf).`:"")+(o?` Der ${o} ist noch unterwegs.`:""),nixUnbekannt:"<b>Für diesen Zeitpunkt sind keine Besucher aufgezeichnet.</b><br>Unbekannt, nicht null.",nixNull:"<b>In diesen Tagen kam kein Besucher.</b><br>Gezählt, nicht unbekannt.",nixZuWenig:"<b>Zu wenige Besucher für einen Strom.</b><br>Die Zahl steht oben.",liesNie:"<b>Herkunft unbekannt.</b> Die Sternwarte hat bisher keine Besucher aufgezeichnet.",liesVor:t=>`<b>Herkunft unbekannt.</b> Die Sternwarte zählt Besucher erst seit dem ${t}.`,liesLuecke:"<b>Herkunft unbekannt.</b> Für diese Tage liegt kein Abruf vor.",liesNull:"<b>Kein Besucher in diesen Tagen.</b> Das ist gezählt, nicht unbekannt. Ohne Besucher gibt es keine Herkunft zu zeigen.",liesZuWenig:t=>`<b>Kein Strom zu zeichnen.</b> Ein Korn steht für etwa ${an(t,"de")} Besucher, hier waren es weniger. Woher sie kamen, lässt sich so nicht zeigen.`,herkunftKopf:(t,e,n)=>`Besucher${n?", gerundet,":""} ${t}${e?"<br>":" · "}woher sie kamen`,herkunftKopfOhne:t=>`Besucher ${t}`,herkunftKopfUnbekannt:"Herkunft: für diesen Zeitpunkt unbekannt",zeigQuelle:(t,e,n,i)=>`<b>${t}</b> · ${i?"etwa ":""}${an(e,"de")} von ${an(n,"de")} Besuchern`,zeigRepo:(t,e,n,i,s)=>`<b>${t}</b> nach ${e} · ${s?"etwa ":""}${an(n,"de")} von ${an(i,"de")} Besuchern`,herkunftTitel:(t,e,n)=>`Herkunft der Besucher, ${t}, ${e} bis ${n}`,herkunftTitelOhne:t=>`Herkunft der Besucher, ${t}`,herkunftSpalten:["Quelle","Besucher","Anteil"],herkunftFuss:({je:t,uebrige:e,unbekannt:n,seitenBis:i})=>`GitHub nennt Verweise als Liste über 14 Tage je Repo, nicht je Besucher. Die Tabelle verteilt die Besucher dieser Tage nach den Anteilen dieser Liste; wer woher kam, ist nicht bekannt. Besucher von Tagen außerhalb der Liste stehen bei »${e}«.`+(t===1?"":` Die Zahlen sind gerundet: Ein Korn im Bild steht für etwa ${an(t,"de")} Besucher.`)+(n?n===1?" Ein Tag im Zeitraum ist unbekannt (kein Abruf) und nicht mitgezählt.":` ${n} Tage im Zeitraum sind unbekannt (kein Abruf) und nicht mitgezählt.`:"")+(i?` Beliebte Seiten: GitHubs Liste der 14 Tage bis ${i} mit Aufrufen und Besuchern je Seite. Welche Quelle zu welcher Seite führte, ist nicht bekannt.`:" Beliebte Seiten: für diesen Zeitpunkt unbekannt.")},en:{alleRepos:"all repositories",alle:"all",zusammen:"together",unbekannt:"unknown",keiner:"none yet",nochKeinStern:"no star yet",prozent:t=>t===0?"0%":t<1?"under 1%":Math.round(t)+"%",sprungMarke:(t,e)=>`<b>+${an(t,"en")}</b> in ${e===1?"one day":e+" days"}`,verlaufLiesKurz:"<b>Height = stars.</b> Distance from the centre = time. Each arm rises one step with every star.",verlaufLies:t=>`<b>The disc stays flat.</b> The distance from the centre is time, as in the galaxy. Each arm rises one step with every star. At its end stands the plumb line with the figure; each notch is ${an(t,"en")} stars.`,verlaufKopf:(t,e)=>`stars · ${t} · growth since ${e}`,verlaufKopfLeer:t=>`stars · ${t} · none yet`,verlaufZeig:(t,e,n)=>`<b>${t}</b> · ${e} · ${an(n,"en")} ${n===1?"star":"stars"}`,verlaufTitel:t=>`Stars per repository on ${t}`,verlaufSpalten:["Repository","Stars","7 days","30 days","First star"],verlaufFuss:"The figures are the points drawn.",plusSeit:(t,e)=>`<b>+${an(t,"en")}</b> since ${e}`,anteileLiesKurz:"<b>Area = count.</b> Each repository is a small galaxy of its own. Old inside, fresh outside.",anteileLies:"<b>Each repository gathers into a galaxy of its own.</b> The area is the number of stars, the circle measures it. The oldest lie inside, the fresh ones outside. The figure stands below.",anteileKopf:t=>t===0?"stars · no repository yet":`stars · ${t===1?"1 repository":t+" repositories"} · whose they are`,anteileZeig:(t,e,n,i,s)=>`<b>${t}</b> · ${an(e,"en")} of ${an(n,"en")} ${n===1?"star":"stars"} · ${i} · ${s?"+"+an(s,"en"):"no new one"} in 30 days`,anteileTitel:t=>`Shares on ${t}`,anteileSpalten:["Repository","Stars","Share","30 days"],anteileFuss:"Each figure is the number of points drawn.",bindewort:" and ",zeitraum:(t,e)=>t===1?`on ${e}`:`in ${t} days up to ${e}`,quelleWert:(t,e,n,i)=>`${e?"about ":""}${an(t,"en")}${n?"":t===1?" visitor":" visitors"} · ${i}`,besucherZahl:(t,e)=>`${e?"about ":""}${an(t,"en")}`,seitenKurz:t=>`<b>Most viewed:</b> ${t} views`,seitenLang:(t,e)=>`<b>Where they went</b> · views per page, list of the 14 days up to ${t}<br>${e}`,seitenUnbekannt:"<b>Where they went:</b> unknown for this moment",seitenZeile:"Popular pages",seiteZeile:t=>`Popular page: ${t}`,aufrufe:t=>`${an(t,"en")} ${t===1?"view":"views"}`,besucherN:t=>`${an(t,"en")} ${t===1?"visitor":"visitors"}`,herkunftLiesKurz:t=>`<b>The thicker the stream, the more visitors.</b> Spread by GitHub's 14-day list per repository; which visitor came from where is not known. ${t===0?"No new star with them.":t===1?"One new star with them. From whom is not known.":`${an(t,"en")} new stars with them. From whom is not known.`}`,herkunftLies:({je:t,tage:e,von:n,bis:i,uebrige:s,sterne:r,unbekannt:a,unterwegs:o})=>`<b>Streams of light run into the arms.</b> Each grain stands for ${t===1?"one visitor":"about "+an(t,"en")+" visitors"} ${e===1?`of ${i}`:`of the days from ${n} to ${i}`}, on the way to its repository. GitHub names referrers only as a list over 14 days per repository, not per visitor: the picture spreads the visitors of those days by the shares of that list. Which visitor came from where is not known. Visitors of days outside the list are in “${s}”. The thicker the stream, the more visitors. The figure stands at the source${t===1?"":", rounded"}.<br><br>`+(r===0?"No new star came in the same period.":r===1?"<b>One new star</b> from the same period shines brighter. Whether it came from one of the visitors is not known.":`<b>${an(r,"en")} new stars</b> from the same period shine brighter. Which of the visitors gave a star is not known.`)+(a?a===1?" One day in this period is unknown (not fetched).":` ${a} days in this period are unknown (not fetched).`:"")+(o?` ${o} is still on its way.`:""),nixUnbekannt:"<b>No visitors are recorded for this moment.</b><br>Unknown, not zero.",nixNull:"<b>No visitor came in these days.</b><br>Counted, not unknown.",nixZuWenig:"<b>Too few visitors for a stream.</b><br>The figure stands above.",liesNie:"<b>Origin unknown.</b> Sternwarte has not recorded any visitors so far.",liesVor:t=>`<b>Origin unknown.</b> Sternwarte has counted visitors only since ${t}.`,liesLuecke:"<b>Origin unknown.</b> These days were never fetched.",liesNull:"<b>No visitor in these days.</b> That is counted, not unknown. Without visitors there is no origin to show.",liesZuWenig:t=>`<b>No stream to draw.</b> One grain stands for about ${an(t,"en")} visitors, and there were fewer here. Where they came from cannot be shown this way.`,herkunftKopf:(t,e,n)=>`visitors${n?", rounded,":""} ${t}${e?"<br>":" · "}where they came from`,herkunftKopfOhne:t=>`visitors ${t}`,herkunftKopfUnbekannt:"Origin: unknown for this moment",zeigQuelle:(t,e,n,i)=>`<b>${t}</b> · ${i?"about ":""}${an(e,"en")} of ${an(n,"en")} visitors`,zeigRepo:(t,e,n,i,s)=>`<b>${t}</b> to ${e} · ${s?"about ":""}${an(n,"en")} of ${an(i,"en")} visitors`,herkunftTitel:(t,e,n)=>`Origin of visitors, ${t}, ${e} to ${n}`,herkunftTitelOhne:t=>`Origin of visitors, ${t}`,herkunftSpalten:["Source","Visitors","Share"],herkunftFuss:({je:t,uebrige:e,unbekannt:n,seitenBis:i})=>`GitHub names referrers as a list over 14 days per repository, not per visitor. The table spreads the visitors of those days by the shares of that list; which visitor came from where is not known. Visitors of days outside the list are in “${e}”.`+(t===1?"":` The figures are rounded: one grain in the picture stands for about ${an(t,"en")} visitors.`)+(n?n===1?" One day in the period is unknown (not fetched) and not counted.":` ${n} days in the period are unknown (not fetched) and not counted.`:"")+(i?` Popular pages: views and visitors per page according to GitHub, list of the 14 days up to ${i}. Which source led to which page is not known.`:" Popular pages: unknown for this moment.")}};var en=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),ao=(t,e)=>t<0?"−"+en(-t,e):"+"+en(t,e),yu={de:{bahn:{dl:"Releases",kl:"Klone",py:"PyPI"},grund:{vor:"nicht aufgezeichnet",fehlt:"unbekannt, kein Abruf",unterwegs:"noch unterwegs",gestoert:"unbekannt, PyPI ist gestört"},unbekannt:"unbekannt",alle:"alle Repos",nichtAufgezeichnet:"nicht aufgezeichnet",keinAbruf:"kein Abruf gelungen",ersteTage:"die ersten Tage sind noch unterwegs",pypiGestoert:"PyPI ist gestört",keinPaket:"kein Paket",keinPaketMehr:"also keine Zahl, nicht null",pyLang1:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Abruf":"Abrufe"} ${e===1?"an einem Tag":`in ${e} Tagen`}`,pyLang2:(t,e)=>`davon <b>${en(t,"de")}</b> (${e} %) mit bekanntem Betriebssystem`,pyLang3:(t,e)=>`Abrufe sind keine Menschen. Bis ${t}${e?' <u class="st-offen">Seither gestört.</u>':""}`,pyKurz1:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Abruf":"Abrufe"} bis ${e}`,pyKurz2:t=>`${t} % mit Betriebssystem`,klLang1:t=>`<b>${en(t,"de")}</b> Kloner in 7 Tagen`,klLang2:t=>`<b>${en(t,"de")}</b> ${t===1?"Klon":"Klone"}, einschließlich CI und Bots`,klLang3:t=>`Bis ${t} Etwa ein Tag Verzug ist normal.`,klKurz1:t=>`<b>${en(t,"de")}</b> Kloner in 7 T.`,klKurz2:t=>`mit CI und Bots · bis ${t}`,relKeines:"noch keines",relKeinesLang:"also keine Downloads zu zählen",relKeinesKurz:"also keine Downloads",dl:t=>`<b>${en(t,"de")}</b> ${t===1?"Download":"Downloads"}`,keinVergleich:"noch kein Vergleich",dl7:t=>`<b>${ao(t,"de")}</b> in 7 Tagen`,dl7Tab:t=>ao(t,"de"),dlNur:"Nur Installationsdateien. Nicht zu PyPI addieren.",issuesTitel:"Issues",prsTitel:"Pull Requests",issues:t=>`<b>${en(t,"de")}</b> ${t===1?"offenes Issue":"offene Issues"}`,issuesMind:(t,e,n)=>`mindestens <b>${en(t,"de")}</b> ${t===1?"offenes Issue":"offene Issues"}, Rest ${n}`,issuesMehr:(t,e)=>`, ${en(t,"de")} ${t===1?"Ring":"Ringe"} und ${en(e,"de")} weitere`,prs:(t,e)=>`<b>${en(t,"de")}</b> ${e?t===1?"PR":"PRs":t===1?"Pull Request":"Pull Requests"}`,prsMind:(t,e,n)=>`mindestens <b>${en(t,"de")}</b> ${e?t===1?"PR":"PRs":t===1?"Pull Request":"Pull Requests"}, Rest ${n}`,prsMehr:(t,e)=>`, ${en(t,"de")} ${t===1?"Raute":"Rauten"} und ${en(e,"de")} weitere`,stoerAb:t=>`<b>ab ${t} unbekannt</b>`,kopfLeer:"Umlauf · noch kein Repo",kopfVor:(t,e)=>`Umlauf · ${t} · vor dem ${e} nicht aufgezeichnet`,kopfKloner:(t,e)=>e?`Kloner in 7 Tagen · ${t}<br>mit CI und Bots · noch kein Release`:`Kloner in 7 Tagen · ${t} · mit CI und Bots · noch kein Release`,kopfDl:(t,e)=>e?`Downloads · ${t}<br>nur Installationsdateien`:`Downloads der Releases · ${t}`,kopfDlUnb:(t,e)=>e?`Downloads · ${t}<br>unbekannt, kein Abruf gelungen`:`Downloads der Releases · ${t} · unbekannt`,liesVor:t=>`<b>Unbekannt, nicht null.</b> Downloads, PyPI und Klone zeichnet die Sternwarte erst seit dem ${t} auf.`,liesEng:"<b>Drei Bahnen, drei Wege, das Projekt zu holen.</b> 30 Tage, ein Strich je Tag. Nichts wird addiert.",liesLang:"<b>Drei Bahnen, drei Wege, das Projekt zu holen.</b> Ein Strich je Tag, 30 Tage, oben am weißen Strich ist jetzt. Jede Bahn zählt etwas anderes und hat ihren eigenen Maßstab. Nichts wird addiert.<br><br><b>Hell</b> ist der engere Teil: Downloads, Kloner, Abrufe mit bekanntem Betriebssystem. <b>Blass</b> ist der Rest, oft CI, Scanner und Bots. Gestrichelt und leer heißt unbekannt. Die kleinen Ringe am Kern sind offene Issues, die Rauten Pull Requests.",zeigRelease:(t,e)=>`Release <b>${t}</b> von ${e}`,zeigDl:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Download":"Downloads"} der Releases${e?", bis jetzt":""}`,zeigKl:(t,e)=>`<b>${en(t,"de")}</b> Kloner, ${en(e,"de")} ${e===1?"Klon":"Klone"} · mit CI und Bots`,zeigPy:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Abruf":"Abrufe"} von PyPI, ${en(e,"de")} mit bekanntem Betriebssystem`,tabTitel:(t,e)=>`Umlauf am ${t}, ${e}`,tabKopf:["Repo","Downloads der Releases","in 7 Tagen","PyPI, Abrufe in 30 Tagen","davon mit bekanntem Betriebssystem","Kloner in 7 Tagen","Klone in 7 Tagen","offene Issues","Pull Requests","letztes Release"],anteil:(t,e)=>`${en(t,"de")} (${e} %)`,keinRelease:"kein Release",keines:"keines",pyGestoertBis:t=>` (gestört, bis ${t})`,fuss:t=>`Downloads zählen nur Installationsdateien der Releases (ohne Prüfsummen und Signaturen) und sind nicht mit PyPI zu addieren. Abrufe von PyPI sind keine Menschen, ohne Betriebssystem sind es oft Scanner und Bots. Klone enthalten CI und Bots. Kloner sind Summen täglicher eindeutiger Werte. Klone hinken etwa einen Tag nach${t?` (Stand ${t})`:""}. Unbekannt ist nie 0.`,fussGekappt:(t,e)=>` Im Bild ist jeder Ring ein Issue und jede Raute ein Pull Request; gezeichnet sind höchstens ${t} Ringe und ${e} Rauten, die übrigen stehen nur als Zahl da.`},en:{bahn:{dl:"Releases",kl:"Clones",py:"PyPI"},grund:{vor:"not recorded",fehlt:"unknown, not fetched",unterwegs:"still on its way",gestoert:"unknown, PyPI is failing"},unbekannt:"unknown",alle:"all repositories",nichtAufgezeichnet:"not recorded",keinAbruf:"no fetch has succeeded",ersteTage:"the first days are still on their way",pypiGestoert:"PyPI is failing",keinPaket:"no package",keinPaketMehr:"so no figure, not zero",pyLang1:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"request":"requests"} in ${e===1?"one day":`${e} days`}`,pyLang2:(t,e)=>`<b>${en(t,"en")}</b> of them (${e}%) with a known operating system`,pyLang3:(t,e)=>`Requests are not people. Up to ${t}.${e?' <u class="st-offen">Failing since then.</u>':""}`,pyKurz1:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"request":"requests"} up to ${e}`,pyKurz2:t=>`${t}% with a known system`,klLang1:t=>`<b>${en(t,"en")}</b> ${t===1?"cloner":"cloners"} in 7 days`,klLang2:t=>`<b>${en(t,"en")}</b> ${t===1?"clone":"clones"}, including CI and bots`,klLang3:t=>`Up to ${t}. A delay of about a day is normal.`,klKurz1:t=>`<b>${en(t,"en")}</b> ${t===1?"cloner":"cloners"} in 7 d`,klKurz2:t=>`with CI and bots · up to ${t}`,relKeines:"none yet",relKeinesLang:"so there are no downloads to count",relKeinesKurz:"so no downloads",dl:t=>`<b>${en(t,"en")}</b> ${t===1?"download":"downloads"}`,keinVergleich:"no comparison yet",dl7:t=>`<b>${ao(t,"en")}</b> in 7 days`,dl7Tab:t=>ao(t,"en"),dlNur:"Installable files only. Do not add to PyPI.",issuesTitel:"Issues",prsTitel:"Pull requests",issues:t=>`<b>${en(t,"en")}</b> ${t===1?"open issue":"open issues"}`,issuesMind:(t,e,n)=>`at least <b>${en(t,"en")}</b> ${t===1?"open issue":"open issues"}, the rest ${n}`,issuesMehr:(t,e)=>`, ${en(t,"en")} ${t===1?"ring":"rings"} and ${en(e,"en")} more`,prs:(t,e)=>`<b>${en(t,"en")}</b> ${e?t===1?"PR":"PRs":t===1?"pull request":"pull requests"}`,prsMind:(t,e,n)=>`at least <b>${en(t,"en")}</b> ${e?t===1?"PR":"PRs":t===1?"pull request":"pull requests"}, the rest ${n}`,prsMehr:(t,e)=>`, ${en(t,"en")} ${t===1?"diamond":"diamonds"} and ${en(e,"en")} more`,stoerAb:t=>`<b>unknown from ${t}</b>`,kopfLeer:"Orbit · no repository yet",kopfVor:(t,e)=>`Orbit · ${t} · not recorded before ${e}`,kopfKloner:(t,e)=>e?`cloners in 7 days · ${t}<br>with CI and bots · no release yet`:`cloners in 7 days · ${t} · with CI and bots · no release yet`,kopfDl:(t,e)=>e?`downloads · ${t}<br>installable files only`:`downloads of the releases · ${t}`,kopfDlUnb:(t,e)=>e?`downloads · ${t}<br>unknown, no fetch has succeeded`:`downloads of the releases · ${t} · unknown`,liesVor:t=>`<b>Unknown, not zero.</b> Sternwarte has recorded downloads, PyPI and clones only since ${t}.`,liesEng:"<b>Three lanes, three ways to get the project.</b> 30 days, one stroke a day. Nothing is added up.",liesLang:"<b>Three lanes, three ways to get the project.</b> One stroke a day, 30 days, now is at the white line on top. Each lane counts something else and has its own scale. Nothing is added up.<br><br><b>Bright</b> is the narrower part: downloads, cloners, requests with a known operating system. <b>Pale</b> is the rest, often CI, scanners and bots. Dashed and empty means unknown. The small rings at the core are open issues, the diamonds pull requests.",zeigRelease:(t,e)=>`release <b>${t}</b> of ${e}`,zeigDl:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"download":"downloads"} of the releases${e?", so far":""}`,zeigKl:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"cloner":"cloners"}, ${en(e,"en")} ${e===1?"clone":"clones"} · with CI and bots`,zeigPy:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"request":"requests"} to PyPI, ${en(e,"en")} with a known operating system`,tabTitel:(t,e)=>`Orbit on ${t}, ${e}`,tabKopf:["Repository","Downloads of the releases","in 7 days","PyPI, requests in 30 days","of them with a known operating system","Cloners in 7 days","Clones in 7 days","Open issues","Pull requests","Last release"],anteil:(t,e)=>`${en(t,"en")} (${e}%)`,keinRelease:"no release",keines:"none",pyGestoertBis:t=>` (failing, up to ${t})`,fuss:t=>`Downloads count only the installable files of the releases (without checksums and signatures) and must not be added to PyPI. Requests to PyPI are not people; those without an operating system are often scanners and bots. Clones include CI and bots. Cloners are sums of daily unique values. Clones lag about a day behind${t?` (as of ${t})`:""}. Unknown is never 0.`,fussGekappt:(t,e)=>` In the picture each ring is one issue and each diamond one pull request; at most ${t} rings and ${e} diamonds are drawn, the others appear only as a figure.`}};var Kt=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),In=t=>({b:String(t)}),On=(t,...e)=>{let n=[];return t.forEach((i,s)=>{if(i&&n.push({t:i}),s>=e.length)return;let r=e[s];r==null||r===""||r===!1||(Array.isArray(r)?n.push(...r):typeof r=="object"?n.push(r):n.push({t:String(r)}))}),n},_u={de:{links:"Zusammenfassung und Zeichen",lies:"Licht = gemessene zusätzliche Sterne und Besucher · Schweif = Reichweite · zeitliche Nähe, kein Beweis",urteil:{clear:{wort:"deutlich",lang:"Deutlicher Anstieg",warum:"Mehr, als der Zufall üblicherweise erklärt, und kein anderer bekannter Anlass von 3 Tagen davor bis 6 Tage danach."},shared:{wort:"geteilt",lang:"Anstieg, mehrere Anlässe",warum:"Mehr als üblich, aber von 3 Tagen davor bis 6 Tage danach gab es weitere Veröffentlichungen oder ein Release."},none:{wort:"kein Anstieg",lang:"Kein Anstieg erkennbar",warum:"Der Unterschied liegt im Rahmen der üblichen Schwankung."},early:{wort:"zu früh",lang:"Noch zu früh",warum:"Es fehlen noch Tage nach der Veröffentlichung."},no_baseline:{wort:"kein Vergleich",lang:"Kein Vergleich möglich",warum:"Zu wenige bekannte Tage davor, etwa weil das Repo zu jung war."},undated:{wort:"ohne Datum",lang:"Datum unbekannt",warum:"Der Eintrag bestand schon, als die Sternwarte zum ersten Mal suchte."}},zeichenAria:(t,e,n)=>`${t}, ${e}. ${n}. Als Filter setzen.`,ohneDatum:"ohne Datum",gruppeOhne:"Ohne Datum",gruppeVor:"Vor der Aufzeichnung",unbekannt:"unbekannt",wUndatiert:"Zeitpunkt unbekannt, deshalb kein Vergleich.",wFrueh:t=>`Noch zu früh: ${t} alt, es fehlen Tage danach.`,kFrueh:t=>`zu früh, ${t} alt`,wOhneVergleich:"Kein Vergleich möglich: zu wenige bekannte Tage davor oder danach.",kOhneVergleich:"kein Vergleich",wKein:t=>t==null?"Kein Anstieg erkennbar.":`Kein Anstieg erkennbar: +${Kt(t,"de")} Besucher liegen im üblichen Schwanken.`,kKein:"kein Anstieg",plusSterne:t=>`+${Kt(t,"de")} ${t===1?"Stern":"Sterne"}`,plusBesucher:t=>`+${Kt(t,"de")} Besucher`,wAnstieg:(t,e,n,i)=>On`${In(t.join(" und "))} in ${e===1?"einem Tag":e+" Tagen"}${n==="shared"?`, aber ${i===1?"ein anderes Ereignis":i+" andere Ereignisse"} in der Nähe.`:n==="sterne"?", Sterne im Üblichen.":n==="besucher"?", Besucher im Üblichen.":"."}`,reich:{github:t=>`${Kt(t,"de")} ${t===1?"Stern":"Sterne"} der Liste`,x:t=>`${Kt(t,"de")}-mal angezeigt`,punkte:t=>`${Kt(t,"de")} ${t===1?"Punkt":"Punkte"}`},kommentare:t=>t===1?"1 Kommentar":`${Kt(t,"de")} Kommentare`,fazitVor:t=>On`${In("Für diesen Zeitpunkt ist nichts bekannt.")} Die Sternwarte sucht Erwähnungen erst seit dem ${t}. Was davor geschah, lässt sich nicht nachprüfen.`,fazitNichts:"Noch keine Erwähnung gefunden.",fazitNichtsDann:"Für diesen Zeitpunkt ist keine Erwähnung bekannt.",fazitRepoLeer:"Für dieses Repo ist noch keine Erwähnung gefunden.",fazitKeinVergleich:"Für keine ist ein Vergleich möglich: ohne Datum, zu früh oder zu wenige bekannte Tage.",bei:t=>` bei ${t}`,fazitKlar:(t,e,n,i)=>On`${i?"Deutlicher Anstieg: ":"Ein deutlicher Anstieg folgte auf "}${t}${e?n?", ":" und ":""}${e}${n?` und ${n===1?"eine weitere":n+" weitere"}`:""}.`,fazitKeinKlar:(t,e)=>e?t?"Keine zeigt allein einen deutlichen Anstieg.":"Keine zeigt einen deutlichen Anstieg.":"Auf keine Erwähnung allein folgte ein deutlicher Anstieg.",fazitGeteilt:(t,e)=>`Bei ${t===1?"einer":t} ${e?"weiteren ":""}stieg etwas, aber mehrere Anlässe kommen in Frage.`,fazitOhne1:(t,e)=>On`Ohne erkennbaren Anstieg blieb ${In(t)}${e?` (${e})`:""}.`,fazitOhneN:(t,e,n)=>On`Ohne erkennbaren Anstieg blieben ${t}${e?On`, darunter ${In(e)} (${n})`:""}.`,zurListe:"Zur Liste",vorige:"Vorige",naechste:"Nächste",vorigeLang:"Vorige Erwähnung",naechsteLang:"Nächste Erwähnung",liste:"Liste",jeRepo:"Je Repo",filter:t=>t?`Filter · ${t}`:"Filter",filtern:"Filtern und sortieren",nachWirkung:"nach Wirkung",himmelGroesser:"Himmel größer",listeGroesser:"Liste größer",fRepo:"Repo",fAlle:"alle",fWirkung:"Wirkung",fJede:"jede",fSort:"Sortiert nach",fDatum:"Datum",fNachWirkung:"Wirkung",leerVor:t=>`Erwähnungen sucht die Sternwarte erst seit dem ${t}. Für diesen Zeitpunkt ist nichts bekannt, nicht null.`,leerFilter:"Kein Eintrag passt zu diesem Filter.",leerNichts:"Sobald die Sternwarte eine findet, steht sie hier.",leerSeitUnbekannt:"Seit wann die Sternwarte nach Erwähnungen sucht, ist nicht bekannt.",artikel:(t,e)=>`Erwähnung: ${t} nennt ${e}`,wo:(t,e,n)=>On`nennt ${t}${In(e)}${n}`,woUnbekannt:", Zeitpunkt unbekannt",woAm:(t,e,n,i)=>` am ${t} ${e}, ${n} ${i}`,woTag:(t,e)=>` am ${t} ${e}`,woGesehen:(t,e)=>` am ${t} ${e} (zuerst gesehen)`,zitatAuf:"„",zitatZu:"“",hWoche:"Woche davor und Tage danach",besucherJeTag:"Besucher je Tag",sterneJeTag:"Sterne je Tag",wUnterwegs:"noch unterwegs",wNichts:"keine Besucherzahlen aufgezeichnet",wVor:t=>`vor dem ${t} nicht aufgezeichnet`,wWenige:"zu wenige bekannte Tage",wZweiTage:"erst nach zwei vollständigen Tagen",mass:(t,e,n)=>On`${In(t)} in ${e===1?"einem Tag":e+" Tagen"} gegenüber der Woche davor · ${n?"mehr, als der Zufall meist bringt":"im üblichen Schwanken"}`,kurveText:(t,e,n)=>`${t?"Linie: Besucher je Tag. Punkte: Sterne.":"Balken: Sterne je Tag."} Senkrechter Strich: Tag der Erwähnung. Gepunktet: Mittel der Woche davor.${n?" Gestrichelter Rahmen: zu wenige bekannte Tage davor.":""}${e?" Kerben: andere Ereignisse.":""}`,hNah:"Auch in der Nähe",nahKein:"Kein anderes bekanntes Ereignis von 3 Tagen davor bis 6 Tage danach.",nahZaehlt:t=>`Die Auswertung zählt ${t===1?"ein anderes Ereignis":t+" andere Ereignisse"} von 3 Tagen davor bis 6 Tage danach.`,release:t=>`Release ${t}`,hNicht:"Nicht messbar",nSchickte:(t,e,n)=>`Wie viele Besucher dieser eine Eintrag brachte. ${t} schickte in 14 Tagen ${Kt(e,"de")} Besucher zu ${n}, alle Seiten dort zusammen.`,nVonDort:"Wie viele Besucher von dort kamen. GitHub nennt diese Quelle nicht einzeln.",nReichweite:"Die Reichweite der Quelle.",nEntstand:"Wann der Eintrag entstand. Bekannt ist, wann die Sternwarte ihn zuerst sah.",nUnterwegs:t=>`Besucher nach dem ${t}: noch unterwegs.`,nWer:"Wer von den Besuchern einen Stern gab.",zumEreignis:(t,e)=>`Zum Ereignis: ${t===1?"ein neuer Stern":Kt(t,"de")+" neue Sterne"} am ${e}`,quelleZeile:"Quelle: ",naehe:"Zeitliche Nähe, kein Beweis.",weiter:t=>t===1?"Die Erwähnung ansehen":t===2?"Beide Erwähnungen ansehen":"Die Erwähnungen ansehen",reposVor:t=>`Erwähnungen sucht die Sternwarte erst seit dem ${t}. Davor ist nichts bekannt.`,reposSumme:(t,e,n,i,s,r)=>On`${In(t===1?"1 neuer Stern":Kt(t,"de")+" neue Sterne")} seit dem ${e} in ${n===1?"einem Repo":n+" Repos"}: ${In(Kt(i,"de"))} nach genau einer Erwähnung, ${In(Kt(s,"de"))} mit mehreren möglichen Anlässen, ${In(Kt(r,"de"))} ohne Erwähnung in der Nähe.`,leg1:"nach einer Erwähnung",leg2:"mehrfach beansprucht, einmal gezählt",leg0:"ungeklärt",nErw:t=>t===1?"1 Erwähnung":`${Kt(t,"de")} Erwähnungen`,jeKeinStern:t=>`Kein neuer Stern seit dem ${t}.`,jeNeu:t=>On`${In(t===1?"1 neuer Stern":Kt(t,"de")+" neue Sterne")}: `,jeKeinerNach:"keiner in der Woche nach einer Erwähnung mit deutlichem Anstieg. Alle ungeklärt.",jeKeineErw:"keine Erwähnung bekannt. Alle ungeklärt.",jeEinzeln:(t,e)=>`${Kt(t,"de")} in der Woche nach ${e}.`,jeGeteilt:(t,e,n,i)=>`${Kt(t,"de")} in der Woche nach ${e.join(" und ")}${n?` und ${n===1?"einer weiteren":n+" weiteren"}`:""}${i?`, aber ${i===1?"ein weiteres Ereignis":i+" weitere Ereignisse"} im selben Zeitraum`:""}. Einmal gezählt.`,jeRest:t=>`${Kt(t,"de")} ungeklärt.`,besPlus:(t,e)=>On`Besucher: etwa ${In("+"+Kt(t,"de"))} über dem Üblichen in den Tagen nach ${e===1?"einer Erwähnung":e+" Erwähnungen"}.`,besEinzeln:t=>` Einzeln gerechnet wären es +${Kt(t,"de")}, überlappende Tage zählen einmal.`,besGemischt:" Darunter Tage mit mehreren möglichen Anlässen.",besKein:"Besucher: kein deutlicher Anstieg nach einer Erwähnung.",besOhne:"Besucher: keine Erwähnung, kein Vergleich.",skyQuelle:(t,e)=>`${t}${e>1?` · nennt ${e} Repos`:""}`,klammer:(t,e,n)=>On`${t?"Woche davor ":"danach "}${In(e)} ${n?"Besucher":"Sterne"} je Tag`,bahnZahl:(t,e,n)=>` ${Kt(t,"de")} von ${e===1?"1 Stern":Kt(e,"de")+" Sternen"}${n==null?"":`, +${Kt(n,"de")} Besucher`}`,kopfVor:"Erwähnungen: für diesen Zeitpunkt unbekannt",kopfHoch:(t,e,n,i,s)=>`${t===1?"Erwähnung":"Erwähnungen"}${e?" · "+e:""}${n?" · "+n:` · ${i} deutlich · ${s} geteilt`}`,kopfBreit:(t,e,n,i,s,r)=>`${t===1?"Erwähnung":"Erwähnungen"}${e?", gesucht seit dem "+e:""} · ${n||(i===1?"1 Repo":i+" Repos")}${s?" · nur "+s:` · ${r} mit deutlichem Anstieg`}`,tabTitel:(t,e)=>`Erwähnungen am ${t}${e?", "+e:""}`,tabKopf:["Quelle","Repo","Datum","Urteil","Besucher zusätzlich","Sterne zusätzlich","andere Ereignisse","Reichweite"],tabFuss:"Verglichen wird mit der Woche davor. Zeitliche Nähe, kein Beweis. Unbekannt ist nie 0."},en:{links:"Summary and signs",lies:"Light = extra stars and visitors measured · Tail = reach · nearness in time, no proof",urteil:{clear:{wort:"clear",lang:"Clear rise",warum:"More than chance usually explains, and no other known event from 3 days before to 6 days after."},shared:{wort:"shared",lang:"Rise, several events",warum:"More than usual, but there were other publications or a release from 3 days before to 6 days after."},none:{wort:"no rise",lang:"No rise visible",warum:"The difference is within the usual fluctuation."},early:{wort:"too early",lang:"Too early",warum:"Days after the publication are still missing."},no_baseline:{wort:"no comparison",lang:"No comparison possible",warum:"Too few known days before, for example because the repository was too young."},undated:{wort:"undated",lang:"Date unknown",warum:"The entry already existed when Sternwarte looked for the first time."}},zeichenAria:(t,e,n)=>`${t}, ${e}. ${n}. Set as filter.`,ohneDatum:"undated",gruppeOhne:"Undated",gruppeVor:"Before recording",unbekannt:"unknown",wUndatiert:"Moment unknown, so no comparison.",wFrueh:t=>`Too early: ${t} old, days after it are still missing.`,kFrueh:t=>`too early, ${t} old`,wOhneVergleich:"No comparison possible: too few known days before or after.",kOhneVergleich:"no comparison",wKein:t=>t==null?"No rise visible.":`No rise visible: +${Kt(t,"en")} ${t===1?"visitor is":"visitors are"} within the usual fluctuation.`,kKein:"no rise",plusSterne:t=>`+${Kt(t,"en")} ${t===1?"star":"stars"}`,plusBesucher:t=>`+${Kt(t,"en")} ${t===1?"visitor":"visitors"}`,wAnstieg:(t,e,n,i)=>On`${In(t.join(" and "))} in ${e===1?"one day":e+" days"}${n==="shared"?`, but ${i===1?"one other event":i+" other events"} nearby.`:n==="sterne"?", stars as usual.":n==="besucher"?", visitors as usual.":"."}`,reich:{github:t=>`${Kt(t,"en")} ${t===1?"star":"stars"} of the list`,x:t=>`shown ${Kt(t,"en")} ${t===1?"time":"times"}`,punkte:t=>`${Kt(t,"en")} ${t===1?"point":"points"}`},kommentare:t=>t===1?"1 comment":`${Kt(t,"en")} comments`,fazitVor:t=>On`${In("Nothing is known for this moment.")} Sternwarte has only been looking for mentions since ${t}. What happened before can no longer be checked.`,fazitNichts:"No mention found yet.",fazitNichtsDann:"No mention is known for this moment.",fazitRepoLeer:"No mention has been found for this repository yet.",fazitKeinVergleich:"None of them can be compared: undated, too early or too few known days.",bei:t=>` of ${t}`,fazitKlar:(t,e,n,i)=>On`${i?"Clear rise: ":"A clear rise followed "}${t}${e?n?", ":" and ":""}${e}${n?` and ${n===1?"one more":n+" more"}`:""}.`,fazitKeinKlar:(t,e)=>e?t?"None shows a clear rise on its own.":"None shows a clear rise.":"No mention alone was followed by a clear rise.",fazitGeteilt:(t,e)=>`After ${t===1?"one":t}${e?" more":""}, something rose, but several events come into question.`,fazitOhne1:(t,e)=>On`No rise was visible after ${In(t)}${e?` (${e})`:""}.`,fazitOhneN:(t,e,n)=>On`No rise was visible after ${t} of them${e?On`, among them ${In(e)} (${n})`:""}.`,zurListe:"To the list",vorige:"Previous",naechste:"Next",vorigeLang:"Previous mention",naechsteLang:"Next mention",liste:"List",jeRepo:"By repo",filter:t=>t?`Filter · ${t}`:"Filter",filtern:"Filter and sort",nachWirkung:"by verdict",himmelGroesser:"Larger sky",listeGroesser:"Larger list",fRepo:"Repository",fAlle:"all",fWirkung:"Verdict",fJede:"any",fSort:"Sorted by",fDatum:"Date",fNachWirkung:"Verdict",leerVor:t=>`Sternwarte has only been looking for mentions since ${t}. Nothing is known for this moment, which is not zero.`,leerFilter:"No entry matches this filter.",leerNichts:"As soon as Sternwarte finds one, it appears here.",leerSeitUnbekannt:"Since when Sternwarte has been looking for mentions is not known.",artikel:(t,e)=>`Mention: ${t} names ${e}`,wo:(t,e,n)=>On`names ${t}${In(e)}${n}`,woUnbekannt:", moment unknown",woAm:(t,e,n,i)=>` on ${t} ${e}, ${n} ${i}`,woTag:(t,e)=>` on ${t} ${e}`,woGesehen:(t,e)=>` on ${t} ${e} (first seen)`,zitatAuf:"“",zitatZu:"”",hWoche:"The week before and the days after",besucherJeTag:"Visitors per day",sterneJeTag:"Stars per day",wUnterwegs:"still on its way",wNichts:"no visitor figures recorded",wVor:t=>`not recorded before ${t}`,wWenige:"too few known days",wZweiTage:"only after two complete days",mass:(t,e,n)=>On`${In(t)} in ${e===1?"one day":e+" days"} compared with the week before · ${n?"more than chance usually gives":"within the usual fluctuation"}`,kurveText:(t,e,n)=>`${t?"Line: visitors per day. Points: stars.":"Bars: stars per day."} Vertical stroke: day of the mention. Dotted: mean of the week before.${n?" Dashed frame: too few known days before.":""}${e?" Notches: other events.":""}`,hNah:"Also nearby",nahKein:"No other known event from 3 days before to 6 days after.",nahZaehlt:t=>`The evaluation counts ${t===1?"one other event":t+" other events"} from 3 days before to 6 days after.`,release:t=>`Release ${t}`,hNicht:"Cannot be measured",nSchickte:(t,e,n)=>`How many visitors this one entry brought. ${t} sent ${Kt(e,"en")} ${e===1?"visitor":"visitors"} to ${n} in 14 days, all its pages together.`,nVonDort:"How many visitors came from there. GitHub does not name this source on its own.",nReichweite:"The reach of the source.",nEntstand:"When the entry was made. What is known is when Sternwarte first saw it.",nUnterwegs:t=>`Visitors after ${t}: still on their way.`,nWer:"Which of the visitors gave a star.",zumEreignis:(t,e)=>`To the jump: ${t===1?"one new star":Kt(t,"en")+" new stars"} on ${e}`,quelleZeile:"Source: ",naehe:"Nearness in time, no proof.",weiter:t=>t===1?"See the mention":t===2?"See both mentions":"See the mentions",reposVor:t=>`Sternwarte has only been looking for mentions since ${t}. Nothing is known before that.`,reposSumme:(t,e,n,i,s,r)=>On`${In(t===1?"1 new star":Kt(t,"en")+" new stars")} since ${e} in ${n===1?"one repository":n+" repositories"}: ${In(Kt(i,"en"))} after exactly one mention, ${In(Kt(s,"en"))} with several possible events, ${In(Kt(r,"en"))} with no mention nearby.`,leg1:"after one mention",leg2:"claimed more than once, counted once",leg0:"unexplained",nErw:t=>t===1?"1 mention":`${Kt(t,"en")} mentions`,jeKeinStern:t=>`No new star since ${t}.`,jeNeu:t=>On`${In(t===1?"1 new star":Kt(t,"en")+" new stars")}: `,jeKeinerNach:"none in the week after a mention with a clear rise. All unexplained.",jeKeineErw:"no mention known. All unexplained.",jeEinzeln:(t,e)=>`${Kt(t,"en")} in the week after ${e}.`,jeGeteilt:(t,e,n,i)=>`${Kt(t,"en")} in the week after ${e.join(" and ")}${n?` and ${n===1?"one more":n+" more"}`:""}${i?`, but ${i===1?"one more event":i+" more events"} in the same period`:""}. Counted once.`,jeRest:t=>`${Kt(t,"en")} unexplained.`,besPlus:(t,e)=>On`Visitors: about ${In("+"+Kt(t,"en"))} above the usual in the days after ${e===1?"one mention":e+" mentions"}.`,besEinzeln:t=>` Counted one by one it would be +${Kt(t,"en")}; overlapping days count once.`,besGemischt:" Among them days with several possible events.",besKein:"Visitors: no clear rise after a mention.",besOhne:"Visitors: no mention, no comparison.",skyQuelle:(t,e)=>`${t}${e>1?` · names ${e} repositories`:""}`,klammer:(t,e,n)=>On`${t?"week before ":"after "}${In(e)} ${n?"visitors":"stars"} per day`,bahnZahl:(t,e,n)=>` ${Kt(t,"en")} of ${e===1?"1 star":Kt(e,"en")+" stars"}${n==null?"":`, +${Kt(n,"en")} ${n===1?"visitor":"visitors"}`}`,kopfVor:"mentions: unknown for this moment",kopfHoch:(t,e,n,i,s)=>`${t===1?"mention":"mentions"}${e?" · "+e:""}${n?" · "+n:` · ${i} clear · ${s} shared`}`,kopfBreit:(t,e,n,i,s,r)=>`${t===1?"mention":"mentions"}${e?", looked for since "+e:""} · ${n||(i===1?"1 repository":i+" repositories")}${s?" · only "+s:` · ${r} with a clear rise`}`,tabTitel:(t,e)=>`Mentions on ${t}${e?", "+e:""}`,tabKopf:["Source","Repository","Date","Verdict","Extra visitors","Extra stars","Other events","Reach"],tabFuss:"The comparison is with the week before. Nearness in time, no proof. Unknown is never 0."}};var cp={...gu,haupt:vu,rad:xu,raum:bu,umlauf:yu,erw:_u},oo={de:{},en:{}};for(let[t,e]of Object.entries(cp))oo.de[t]=e.de,oo.en[t]=e.en;var hp=(()=>{try{return localStorage.getItem("lang")}catch{return null}})(),up=new URLSearchParams(location.hash.slice(1)).get("lang")||hp||navigator.language||"en",Gi=up.toLowerCase().startsWith("de")?"de":"en";function Dl(){try{localStorage.setItem("lang",Gi==="de"?"en":"de")}catch{}let t=new URLSearchParams(location.hash.slice(1));t.delete("lang"),location.hash=t.toString(),location.reload()}function _(t,...e){let n=oo[Gi];for(let i of t.split("."))n=n==null?n:n[i];return n==null?t:typeof n=="function"?n(...e):n}var fp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Ln=t=>String(t??"").replace(/[&<>"']/g,e=>fp[e]),Qs=t=>{try{let e=new URL(String(t));return e.protocol==="http:"||e.protocol==="https:"?e.href:null}catch{return null}},Er=t=>String(t).padStart(2,"0"),dp={de:["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}[Gi],Ul={de:["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]}[Gi],lo=Gi==="de",ne={tag:t=>{let e=new Date(t);return lo?`${Er(e.getUTCDate())}.${Er(e.getUTCMonth()+1)}.${e.getUTCFullYear()}`:`${e.getUTCDate()} ${Ul[e.getUTCMonth()]} ${e.getUTCFullYear()}`},kurz:t=>{let e=new Date(t);return lo?`${Er(e.getUTCDate())}.${Er(e.getUTCMonth()+1)}.`:`${e.getUTCDate()} ${Ul[e.getUTCMonth()]}`},wt:t=>dp[new Date(t).getUTCDay()],uhr:t=>{let e=new Date(t);return`${Er(e.getUTCHours())}:${Er(e.getUTCMinutes())}`},monat:t=>{let e=new Date(t);return`${Ul[e.getUTCMonth()]} ${e.getUTCFullYear()}`},zahl:t=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,lo?".":","),komma:(t,e=1)=>t.toFixed(e).replace(".",lo?",":"."),dauer:t=>_("zeit.dauer",t)};var wu=[[.3,.55,1],[1,.64,.2],[1,.3,.48],[.14,.9,.72],[.66,.42,1],[.6,.86,1],[.54,1,.4]],Mu=64,Nn=[],_a=[[1,.52,.14],[.36,.6,1],[.18,.9,.74],[1,.36,.58],[.4,.42,.5]],ki=(t,e=1)=>`rgba(${t.map(n=>Math.round(Math.pow(n,.6)*255)).join(",")},${e})`,de=864e5,fn=36e5,Jn=6e4;var Zn=t=>t?Date.parse(t.length===10?t+"T00:00:00Z":t):null;function Su(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Bl=t=>{let e=0;for(;e<1e-9;)e=t();return Math.sqrt(-2*Math.log(e))*Math.cos(6.2831853*t())},Eu=Bl,Fl=t=>{let e=2166136261;for(let n of t)e=Math.imul(e^n.charCodeAt(0),16777619);return e>>>0};function pp(t){if(t<wu.length)return wu[t];let e=t*.618034%1,n=i=>{let s=(i+e*6)%6;return 1-.72*Math.max(0,Math.min(s,4-s,1))};return[n(5),n(3),n(1)]}var Tu=t=>t.length>24?t.slice(0,14)+"…"+t.slice(-9):t,mp=36e3;function gp(t){let e=Zn(t.generated_at),n=Math.floor(e/de)*de,i="sternwarte",s=new Map,r=t.repos.slice(0,Mu).map((A,Q)=>(s.set(A.name,Q),Nn[Q]=pp(A.slot??Q),{i:Q,name:Ln(Tu(A.name)),voll:Ln(A.name),roh:A.name,kurzRoh:Tu(A.name),slot:A.slot,privat:!!A.private,url:A.url,sprache:A.language,beschreibung:A.description,ci:A.ci_failing,geboren:Zn(A.created_at),summe:A.summary,n:0,sterne:[],spruenge:[]}));for(;Nn.length<Mu;)Nn.push([.5,.55,.7]);let a=r.map(()=>[]);for(let A of t.stars){let Q=s.get(A.repo);if(Q==null)continue;let ge=Zn(A.at);ge>e||a[Q].push([ge,A.precision,A.login])}for(let A of r)a[A.i].sort((Q,ge)=>Q[0]-ge[0]),A.n=a[A.i].length,A.leer=!A.n,A.start=A.n?a[A.i][0][0]:Math.min(A.geboren??e,e);let o=e,l=r.length?Math.min(...r.map(A=>A.start)):e-30*de,c=Math.floor(l/de)*de,f=Math.max(1,(o-l)/de),d=[[0,100],...[[2,80],[7,75],[30,68],[365,41]].filter(([A])=>A<f/1.5),[f,7]],u=A=>{if(A<=0)return 100+Math.min(8,-A*10);for(let Q=1;Q<d.length;Q++)if(A<=d[Q][0]){let[ge,Fe]=d[Q-1],[at,ze]=d[Q];return Fe+(A-ge)/(at-ge)*(ze-Fe)}return 7},p=A=>u((o-A)/de),g=[...r].sort((A,Q)=>A.start-Q.start||A.i-Q.i);g.forEach((A,Q)=>{A.basis=Q/Math.max(1,r.length)*6.2831853+(Fl(i+A.roh)%1e3/1e3-.5)*.12,A.breite=(1.6+.3*Math.sqrt(Math.min(A.n,900)))*Math.min(1,9/Math.max(9,r.length)+.35)});let y=(A,Q)=>A.basis+2.5*Math.log(1+3*Q/100),m=(A,Q,ge=0,Fe=0)=>{let at=y(A,Q)+ge/Math.max(Q,2.5);return[Q*Math.cos(at),Fe,Q*Math.sin(at)]},h=t.event&&s.has(t.event.repo)?t.event:null,R=h?r[s.get(h.repo)]:null,S=h?Zn(h.day):-1,M=h?Zn(h.start):1/0,G=h?Zn(h.end):-1/0,P=(A,Q=0)=>S+A*fn+Q*Jn,q=h?p((M+G)/2):100,x=(A,Q=0,ge=0)=>{let Fe=y(R,q)+Q/q;return[A*Math.cos(Fe),ge,A*Math.sin(Fe)]},v=(A,Q,ge)=>h&&A===R&&ge&&Q>=M&&Q<=G,b=[],T=t.stars.length>3e3;for(let A of r){let Q=Su(Fl(i+"/"+A.roh)),ge=a[A.i],Fe=new Map,at=new Map,ze=T?D=>Math.max(-2.3,Math.min(2.3,Bl(D))):Bl;for(let[D]of ge){let ae=Math.floor(D/de);Fe.set(ae,(Fe.get(ae)||0)+1)}ge.forEach(([D,ae,W],K)=>{let Se=Math.floor(D/de),ve=Fe.get(Se),He=p(D),F=Math.pow(Math.max(He,4)/100,.35),Ie=ae==="exact";at.has(Se)||at.set(Se,[ze(Q)*A.breite*F,ze(Q)*A.breite*.42*(.6+2.2*Math.exp(-He/16))]);let[fe,L]=at.get(Se),ce=ve>8?.2*Math.sqrt(ve):ve>1?.36*Math.sqrt(ve):0,ke=v(A,D,Ie),Je=fe+ze(Q)*(ke?.26:ce),Be=ke?ze(Q)*.06:L*(ve>8?.3:1)+ze(Q)*(ve>8?.5:ce*.5),gt=K+1,Ue={t:D,genau:Ie,art:ae,sprung:ke,login:W?Ln(W):null,repo:A.i,nr:gt,quer:Je,rad:He,pos:ke?x(He,Je,Be):m(A,He,Je,Be),klasse:gt===1||gt%100===0?3:gt%50===0?2:gt%10===0?1:0,saat:Q()};A.sterne.push(Ue),b.push(Ue)}),A.radStart=p(A.start)}b.sort((A,Q)=>A.t-Q.t||A.repo-Q.repo),b.forEach((A,Q)=>{A.i=Q,A.gnr=Q+1,A.gnr%1e3===0&&(A.klasse=4)});let I=(A,Q=-1)=>{let ge=Q<0?b:r[Q].sterne,Fe=0,at=ge.length;for(;Fe<at;){let ze=Fe+at>>1;ge[ze].t<=A?Fe=ze+1:at=ze}return Fe},U=[...t.traffic.map(A=>A.day),...t.snapshots.map(A=>A.day),...t.pypi.map(A=>A.day)].sort(),ie=U.length?Math.min(Zn(U[0]),n):n,ue=Math.round((n-ie)/de)+1,se=A=>Math.round((Zn(A)-ie)/de),Te=()=>new Array(ue).fill(null),N=r.map(Te),B=r.map(Te),ee=r.map(Te),re=-1,O=ue;for(let A of t.traffic){let Q=s.get(A.repo),ge=se(A.day);Q==null||ge<0||ge>=ue||(A.kind==="views"?(N[Q][ge]=A.uniques,B[Q][ge]=A.count,re=Math.max(re,ge),O=Math.min(O,ge)):ee[Q][ge]={n:A.count,u:A.uniques})}let me=A=>Math.min(36*fn,Math.max(0,e-(ie+(A+1)*de))),H=A=>Math.min(re,Math.floor((A-me(re)-ie)/de)-1),pe=A=>{let Q=r.map(()=>({tag:-1,zeilen:[]}));for(let ge of A){let Fe=s.get(ge.repo);Fe!=null&&(Q[Fe].tag=se(ge.day),Q[Fe].zeilen.push(ge))}return Q},Ne=pe(t.referrers),De=pe(t.paths),Qe=new Map;for(let A of Ne)for(let Q of A.zeilen)Qe.set(Q.name,(Qe.get(Q.name)||0)+Q.uniques);let Ze=[...Qe].sort((A,Q)=>Q[1]-A[1]||(A[0]<Q[0]?-1:1)).slice(0,4).map(([A])=>A),Ke=[...Ze.map(Ln),...Array(4-Ze.length).fill(null),_("daten.uebrige")],ut=A=>{let Q=Ze.indexOf(A);return Q<0?4:Q},_t=0;for(let A of N)for(let Q of A)_t+=Q||0;let Ot=Math.max(1,Math.ceil(_t/mp)),te=[],It=(A,Q)=>p(ie+(A+Q)*de);for(let A of r){let Q=Su(Fl(i+"#"+A.roh)),ge=Ne[A.i],Fe=[0,0,0,0,0],at=0;for(let ae of ge.zeilen)Fe[ut(ae.name)]+=ae.uniques,at+=ae.uniques;let ze=0,D=0;for(let ae=0;ae<ue;ae++){let W=N[A.i][ae];if(W==null){Q();continue}let K=at>0&&ae<=ge.tag&&ae>ge.tag-14,Se=h&&A===R&&ie+ae*de===S;ze+=W/Ot;let ve=Math.floor(ze);ze-=ve;for(let He=0;He<ve;He++){let F=4;if(K){let fe=D++*.6180339887%1*at,L=0;for(let ce=0;ce<5;ce++)if(L+=Fe[ce],fe<L){F=ce;break}}let Ie=It(ae,Q());te.push({repo:A.i,tag:ae,quelle:F,bekannt:K,saat:Q(),pos:(Se?x:(fe,L,ce)=>m(A,fe,L,ce))(Ie,Eu(Q)*A.breite*(Se?1.1:2.1)+(Se?bt():0),Eu(Q)*A.breite*.45)})}}}function bt(){let A=R.sterne.filter(Q=>Q.sprung);return A.length?A.reduce((Q,ge)=>Q+ge.quer,0)/A.length:0}let Ve=(A,Q)=>I(A,Q)-I(A-7*de,Q),nt=(A,Q)=>{let ge=Q>=0?r[Q].start:l,Fe=Math.min(8,Math.floor((A-7*de-ge)/(7*de)));if(Fe<2)return null;let at=[];for(let ze=1;ze<=Fe;ze++)at.push(Ve(A-ze*7*de,Q));return at.sort((ze,D)=>ze-D),Fe%2?at[(Fe-1)/2]:(at[Fe/2-1]+at[Fe/2])/2},Tt=[];for(let A of t.jumps||[]){let Q=s.get(A.repo);if(Q==null)continue;let ge=r[Q],Fe=Zn(A.from),at=Zn(A.to)+de-1,ze=ge.sterne.filter(ae=>ae.t>=Fe&&ae.t<=at);if(!ze.length||h&&ge===R&&Zn(A.peak_day)===S)continue;let D=[0,0,0];for(let ae of ze)for(let W=0;W<3;W++)D[W]+=ae.pos[W]/ze.length;Tt.push({repo:Q,t:ze[0].t,ende:ze[ze.length-1].t,n:ze.length,tage:Math.round((Zn(A.to)-Fe)/de)+1,vor:I(ze[0].t-1,Q),pos:D,rad:p((ze[0].t+ze[ze.length-1].t)/2),ueblich:Math.max(1,Math.round(A.usual_per_week)),gipfel:Zn(A.peak_day)})}let wt=A=>{let Q=null;for(let ge of Tt)if(ge.t<=A&&A-ge.ende<7*de){let Fe=I(A,ge.repo)-I(ge.t-1,ge.repo);(!Q||Fe>Q.n)&&(Q={repo:ge.repo,n:Fe,m:ge.ueblich,sprung:ge})}return Q},z;if(h){let A=R.sterne.filter(K=>K.sprung),Q=bt(),ge=h.candidates.slice(0,2).map((K,Se)=>({id:"k"+Se,name:Ln(K.title),kurz:K.source==="website"&&K.site?Ln(K.site):K.source==="github"?Ln(K.title):_("quelle."+K.source),art:K.source,t:Zn(K.published_at),veroeffentlicht:Zn(K.published_at),ab:Zn(K.found_at)??Zn(K.published_at),url:K.url,quelleNr:Ze.findIndex(ve=>!!K.site&&ve.toLowerCase().replace(/^www\./,"")===K.site),davor:K.stars_before,danach:K.stars_after,geschickt:K.visitors_sent_14d,besucher14:K.visitors_14d,reichweite:K.reach,stufen:K.stages.map(ve=>({ab:Zn(ve.from),stufe:{possible:"moeglich",probable:"wahrscheinlich",supported:"gestuetzt"}[ve.stage]||"moeglich"}))})),Fe=[M,G,...ge.map(K=>K.t).filter(K=>K>=S&&K<S+de)],at=Math.max(0,Math.floor((Math.min(...Fe)-S)/fn-1.7)),ze=Math.min(24,Math.max(at+8,Math.ceil((Math.max(...Fe)-S)/fn+1)));for(let K of ge)K.t=Math.max(K.t,P(at+.3)),K.rad=p(K.t),K.seite=Q-1.2,K.pos=x(K.rad,K.seite,0);let D=ge.length?Math.min(...ge.map(K=>K.ab)):1/0,ae=y(R,q)+Q/q,W=(K,Se)=>{let ve=null;for(let He of K.stufen)He.ab<=Se&&(ve=He.stufe);return ve};z={da:!0,repo:R.i,start:M,ende:G,tag:S,vorher:h.before,ohneZeit:h.without_time,ueblich:h.usual_per_week,quer:Q,kand:ge,T_FUND:D,h0:at,h1:ze,oben:-1,lang:[Math.cos(ae),Math.sin(ae)],stunde:P,mitte:x(q,Q-.15,0),radVon:p(P(at+1)),offenPos:x(p(M-50*Jn),Q-1,0),punkt:x,stufeVon:W,lage(K){if(K<M)return null;let Se=A.filter(F=>F.t<=K),ve=ge[0],He=ve?Se.filter(F=>F.t<ve.t).length:0;return{neu:Se.length,davor:He,danach:Se.length-He,stufe:ve&&W(ve,K)||"offen",gesamt:h.before+Se.length}}}}else{let A=g[g.length-1],Q=A?y(A,100):0;z={da:!1,repo:-1,start:1/0,ende:-1/0,tag:-1,vorher:0,quer:0,kand:[],T_FUND:1/0,h0:6,h1:18,oben:-1,lang:[Math.cos(Q),Math.sin(Q)],stunde:P,mitte:[100*Math.cos(Q),0,100*Math.sin(Q)],radVon:100,offenPos:[0,0,0],punkt:(ge,Fe=0,at=0)=>[ge*Math.cos(Q),at,ge*Math.sin(Q)],stufeVon:()=>null,lage:()=>null}}let w=(t.publications||[]).map(A=>Zn(A.found_at)).filter(A=>A!=null),J=w.length?Math.min(...w):null,xe=(t.sources||[]).map(A=>({...A,ok:Zn(A.last_ok),seit:Zn(A.failing_since)})),Le=()=>xe.map(A=>{let Q=_("quellen.name."+A.name),ge=A.ok==null?"":e-A.ok<de?ne.uhr(A.ok):ne.kurz(A.ok);if(A.state==="never")return{id:A.name,name:Q,zustand:"nie",kurz:_("quellen.nie"),text:_("quellen.textNie",Q),archiv:!1};if(A.state==="failing")return{id:A.name,name:Q,zustand:"gestoert",kurz:_("quellen.gestoert"),text:_("quellen.textGestoert",Q,A.seit==null?null:`${ne.wt(A.seit)} ${ne.kurz(A.seit)}, ${ne.uhr(A.seit)}`,A.errors.map(Ln).join(", "),A.failing.length,A.asked),archiv:!1};if(A.state==="stale")return{id:A.name,name:Q,zustand:"verzug",kurz:_("quellen.bis",ge),text:_("quellen.textAlt",Q,`${ne.wt(A.ok)} ${ne.kurz(A.ok)}, ${ne.uhr(A.ok)}`),archiv:!1};let Fe=A.name==="traffic"&&re>=0?" "+_("quellen.verkehrBis",ne.kurz(ie+re*de)):"";return{id:A.name,name:Q,zustand:"frisch",kurz:ge,text:_("quellen.textFrisch",Q,`${ne.wt(A.ok)} ${ne.kurz(A.ok)}, ${ne.uhr(A.ok)}`)+Fe,archiv:!1}});return{roh:t,demo:!!t.demo,jetzt:e,heute:n,repos:r,sterne:b,koerner:te,kornJe:Ot,bes:N,aufrufe:B,klone:ee,besVon:O,besBis:re,spruenge:Tt,woche:Ve,median8:nt,auffaellig:wt,T_ERW:J,E0:l,E0TAG:c,A:f,radius:p,radiusAlter:u,winkel:y,punkt:m,REC0:ie,RECN:ue,QUELLEN:Ke,verweise:Ne,seitenJe:De,ereignis:z,zaehle:I,bekanntBis:H,verzug:me,quellen:xe,quellenStand:Le,hinweise:t.alerts||[],namen:s,tagNr:se,tagRel:A=>(A-l)/de}}async function Au(){let t=await fetch("api/instrument.json",{cache:"no-store"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}var Ru;try{Ru=gp(await Au())}catch(t){let e=document.getElementById("stoer");throw e&&(e.hidden=!1,document.getElementById("stoertext").textContent=_("seite.ladefehler")),document.body.classList.remove("vorspiel"),t}var qe=Ru,Gn=qe.jetzt,Dn=qe.jetzt;function Cu(t){setInterval(async()=>{if(!(document.hidden||!t()))try{let e=await Au();(e.synced_at!==qe.roh.synced_at||e.generated_at.slice(0,10)!==qe.roh.generated_at.slice(0,10))&&location.reload()}catch{}},15*6e4)}var vp=0,ku=1,xp=2;var Df=1,bp=2,_s=3,Hs=0,Ti=1,si=2,os=0,Hr=1,Yi=2,Pu=3,zu=4,zh=5,Ms=100,yp=101,_p=102,wp=103,Mp=104,Ih=200,Sp=201,Lh=202,Ep=203,vc=204,xc=205,Tp=206,Ap=207,Rp=208,Cp=209,kp=210,Pp=211,zp=212,Ip=213,Lp=214,bc=0,yc=1,_c=2,Wr=3,wc=4,Mc=5,Sc=6,Ec=7,Ff=0,Np=1,Up=2,ls=0,Dp=1,Fp=2,Bp=3,Op=4,Hp=5,$p=6,Vp=7;var Bf=300,qr=301,Xr=302,Tc=303,Ac=304,al=306,Rc=1e3,cr=1001,Cc=1002,Ki=1003,Gp=1004;var co=1005;var as=1006,Ol=1007;var hr=1008;var As=1009,Of=1010,Hf=1011,Pa=1012,Nh=1013,ur=1014,Ss=1015,Li=1016,Uh=1017,Dh=1018,Zr=1020,$f=35902,Vf=1021,Gf=1022,Zi=1023,Wf=1024,qf=1025,$r=1026,Kr=1027,Xf=1028,Fh=1029,Zf=1030,Bh=1031;var Oh=1033,Uo=33776,Do=33777,Fo=33778,Bo=33779,kc=35840,Pc=35841,zc=35842,Ic=35843,Lc=36196,Nc=37492,Uc=37496,Dc=37808,Fc=37809,Bc=37810,Oc=37811,Hc=37812,$c=37813,Vc=37814,Gc=37815,Wc=37816,qc=37817,Xc=37818,Zc=37819,Kc=37820,Yc=37821,Oo=36492,Jc=36494,jc=36495,Kf=36283,Qc=36284,eh=36285,th=36286;var Ho=2300,nh=2301,Hl=2302,Iu=2400,Lu=2401,Nu=2402;var Wp=3200,qp=3201;var Xp=0,Zp=1,Os="",Bi="srgb",Qr="srgb-linear",ol="linear",An="srgb";var Tr=7680;var Uu=519,Kp=512,Yp=513,Jp=514,Yf=515,jp=516,Qp=517,em=518,tm=519,Du=35044,ll=35048;var Fu="300 es",Es=2e3,$o=2001,$s=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var $l=Math.PI/180,ih=180/Math.PI;function Ua(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[t&255]+di[t>>8&255]+di[t>>16&255]+di[t>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[n&63|128]+di[n>>8&255]+"-"+di[n>>16&255]+di[n>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Ei(t,e,n){return Math.max(e,Math.min(n,t))}function nm(t,e){return(t%e+e)%e}function Vl(t,e,n){return(1-n)*t+n*e}function wa(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Si(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Jt=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ei(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],y=s[0],m=s[3],h=s[6],R=s[1],S=s[4],M=s[7],G=s[2],P=s[5],q=s[8];return r[0]=a*y+o*R+l*G,r[3]=a*m+o*S+l*P,r[6]=a*h+o*M+l*q,r[1]=c*y+f*R+d*G,r[4]=c*m+f*S+d*P,r[7]=c*h+f*M+d*q,r[2]=u*y+p*R+g*G,r[5]=u*m+p*S+g*P,r[8]=u*h+p*M+g*q,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,g=n*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(f*n-s*l)*y,e[5]=(s*r-o*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*r)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(Gl.makeScale(e,n)),this}rotate(e){return this.premultiply(Gl.makeRotation(-e)),this}translate(e,n){return this.premultiply(Gl.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gl=new sn;function Jf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Vo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function im(){let t=Vo("canvas");return t.style.display="block",t}var Bu={};function Ra(t){t in Bu||(Bu[t]=!0,console.warn(t))}function sm(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function rm(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function am(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xn={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===An&&(t.r=Ts(t.r),t.g=Ts(t.g),t.b=Ts(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===An&&(t.r=Vr(t.r),t.g=Vr(t.g),t.b=Vr(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===Os?ol:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function Ts(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Vr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ou=[.64,.33,.3,.6,.15,.06],Hu=[.2126,.7152,.0722],$u=[.3127,.329],Vu=new sn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new sn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xn.define({[Qr]:{primaries:Ou,whitePoint:$u,transfer:ol,toXYZ:Vu,fromXYZ:Gu,luminanceCoefficients:Hu,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:Ou,whitePoint:$u,transfer:An,toXYZ:Vu,fromXYZ:Gu,luminanceCoefficients:Hu,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}});var Ar,sh=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Vo("canvas")),Ar.width=e.width,Ar.height=e.height;let i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ar}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Vo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ts(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Ts(n[i]/255)*255):n[i]=Ts(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},om=0,Go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Ua(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wl(s[a].image)):r.push(Wl(s[a]))}else r=Wl(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Wl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?sh.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var lm=0,Oi=class t extends $s{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=cr,s=cr,r=as,a=hr,o=Zi,l=As,c=t.DEFAULT_ANISOTROPY,f=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Ua(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rc:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case Cc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rc:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case Cc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=Bf;Oi.DEFAULT_ANISOTROPY=1;var kn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let S=(c+1)/2,M=(p+1)/2,G=(h+1)/2,P=(f+u)/4,q=(d+y)/4,x=(g+m)/4;return S>M&&S>G?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=P/i,r=q/i):M>G?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=P/s,r=x/s):G<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),i=q/r,s=x/r),this.set(i,s,r,n),this}let R=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(R)<.001&&(R=1),this.x=(m-g)/R,this.y=(d-y)/R,this.z=(u-f)/R,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rh=class extends $s{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new kn(0,0,e,n),this.scissorTest=!1,this.viewport=new kn(0,0,e,n);let s={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:as,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Oi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Go(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends rh{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Wo=class extends Oi{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends Oi{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=d;return}if(o===1){e[n+0]=u,e[n+1]=p,e[n+2]=g,e[n+3]=y;return}if(d!==y||l!==u||c!==p||f!==g){let m=1-o,h=l*u+c*p+f*g+d*y,R=h>=0?1:-1,S=1-h*h;if(S>Number.EPSILON){let G=Math.sqrt(S),P=Math.atan2(G,h*R);m=Math.sin(m*P)/G,o=Math.sin(o*P)/G}let M=o*R;if(l=l*m+u*M,c=c*m+p*M,f=f*m+g*M,d=d*m+y*M,m===1-o){let G=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=G,c*=G,f*=G,d*=G}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[n]=o*g+f*d+l*p-c*u,e[n+1]=l*g+f*u+c*d-o*p,e[n+2]=c*g+f*p+o*u-l*d,e[n+3]=f*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],d=n[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ei(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Me=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Wu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Wu.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ei(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ql=new Me,Wu=new cs,fr=class{constructor(e=new Me(1/0,1/0,1/0),n=new Me(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),uo.subVectors(this.max,Ma),Rr.subVectors(e.a,Ma),Cr.subVectors(e.b,Ma),kr.subVectors(e.c,Ma),Ls.subVectors(Cr,Rr),Ns.subVectors(kr,Cr),er.subVectors(Rr,kr);let n=[0,-Ls.z,Ls.y,0,-Ns.z,Ns.y,0,-er.z,er.y,Ls.z,0,-Ls.x,Ns.z,0,-Ns.x,er.z,0,-er.x,-Ls.y,Ls.x,0,-Ns.y,Ns.x,0,-er.y,er.x,0];return!Xl(n,Rr,Cr,kr,uo)||(n=[1,0,0,0,1,0,0,0,1],!Xl(n,Rr,Cr,kr,uo))?!1:(fo.crossVectors(Ls,Ns),n=[fo.x,fo.y,fo.z],Xl(n,Rr,Cr,kr,uo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},gs=[new Me,new Me,new Me,new Me,new Me,new Me,new Me,new Me],Wi=new Me,ho=new fr,Rr=new Me,Cr=new Me,kr=new Me,Ls=new Me,Ns=new Me,er=new Me,Ma=new Me,uo=new Me,fo=new Me,tr=new Me;function Xl(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){tr.fromArray(t,r);let o=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=n.dot(tr),f=i.dot(tr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var cm=new fr,Sa=new Me,Zl=new Me,dr=class{constructor(e=new Me,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):cm.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let n=Sa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Zl)),this.expandByPoint(Sa.copy(e.center).sub(Zl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},vs=new Me,Kl=new Me,po=new Me,Us=new Me,Yl=new Me,mo=new Me,Jl=new Me,za=class{constructor(e=new Me,n=new Me(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=vs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,n),vs.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Kl.copy(e).add(n).multiplyScalar(.5),po.copy(n).sub(e).normalize(),Us.copy(this.origin).sub(Kl);let r=e.distanceTo(n)*.5,a=-this.direction.dot(po),o=Us.dot(this.direction),l=-Us.dot(po),c=Us.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=r*f,d>=0)if(u>=-g)if(u<=g){let y=1/f;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Kl).addScaledVector(po,u),p}intersectSphere(e,n){vs.subVectors(e.center,this.origin);let i=vs.dot(this.direction),s=vs.dot(vs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,n,i,s,r){Yl.subVectors(n,e),mo.subVectors(i,e),Jl.crossVectors(Yl,mo);let a=this.direction.dot(Jl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Us.subVectors(this.origin,e);let l=o*this.direction.dot(mo.crossVectors(Us,mo));if(l<0)return null;let c=o*this.direction.dot(Yl.cross(Us));if(c<0||l+c>a)return null;let f=-o*Us.dot(Jl);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$n=class t{constructor(e,n,i,s,r,a,o,l,c,f,d,u,p,g,y,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,f,d,u,p,g,y,m)}set(e,n,i,s,r,a,o,l,c,f,d,u,p,g,y,m){let h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=g,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,y=o*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=c*f,y=c*d;n[0]=u+y*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*d,n[5]=a*f,n[9]=-o,n[2]=p*o-g,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=c*f,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*f,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,y=o*d;n[0]=l*f,n[4]=g*c-p,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,y=o*c;n[0]=l*f,n[4]=y-u*d,n[8]=g*d+p,n[1]=d,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*d+g,n[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,y=o*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=u*d+y,n[5]=a*f,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*f,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(hm,e,um)}lookAt(e,n,i){let s=this.elements;return Pi.subVectors(e,n),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Ds.crossVectors(i,Pi),Ds.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Ds.crossVectors(i,Pi)),Ds.normalize(),go.crossVectors(Pi,Ds),s[0]=Ds.x,s[4]=go.x,s[8]=Pi.x,s[1]=Ds.y,s[5]=go.y,s[9]=Pi.y,s[2]=Ds.z,s[6]=go.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],y=i[6],m=i[10],h=i[14],R=i[3],S=i[7],M=i[11],G=i[15],P=s[0],q=s[4],x=s[8],v=s[12],b=s[1],T=s[5],I=s[9],U=s[13],ie=s[2],ue=s[6],se=s[10],Te=s[14],N=s[3],B=s[7],ee=s[11],re=s[15];return r[0]=a*P+o*b+l*ie+c*N,r[4]=a*q+o*T+l*ue+c*B,r[8]=a*x+o*I+l*se+c*ee,r[12]=a*v+o*U+l*Te+c*re,r[1]=f*P+d*b+u*ie+p*N,r[5]=f*q+d*T+u*ue+p*B,r[9]=f*x+d*I+u*se+p*ee,r[13]=f*v+d*U+u*Te+p*re,r[2]=g*P+y*b+m*ie+h*N,r[6]=g*q+y*T+m*ue+h*B,r[10]=g*x+y*I+m*se+h*ee,r[14]=g*v+y*U+m*Te+h*re,r[3]=R*P+S*b+M*ie+G*N,r[7]=R*q+S*T+M*ue+G*B,r[11]=R*x+S*I+M*se+G*ee,r[15]=R*v+S*U+M*Te+G*re,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],y=e[7],m=e[11],h=e[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*p-i*l*p)+y*(+n*l*p-n*c*u+r*a*u-s*a*p+s*c*f-r*l*f)+m*(+n*c*d-n*o*p-r*a*d+i*a*p+r*o*f-i*c*f)+h*(-s*o*f-n*l*d+n*o*u+s*a*d-i*a*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],y=e[13],m=e[14],h=e[15],R=d*m*c-y*u*c+y*l*p-o*m*p-d*l*h+o*u*h,S=g*u*c-f*m*c-g*l*p+a*m*p+f*l*h-a*u*h,M=f*y*c-g*d*c+g*o*p-a*y*p-f*o*h+a*d*h,G=g*d*l-f*y*l-g*o*u+a*y*u+f*o*m-a*d*m,P=n*R+i*S+s*M+r*G;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/P;return e[0]=R*q,e[1]=(y*u*r-d*m*r-y*s*p+i*m*p+d*s*h-i*u*h)*q,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*h+i*l*h)*q,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*p-i*l*p)*q,e[4]=S*q,e[5]=(f*m*r-g*u*r+g*s*p-n*m*p-f*s*h+n*u*h)*q,e[6]=(g*l*r-a*m*r-g*s*c+n*m*c+a*s*h-n*l*h)*q,e[7]=(a*u*r-f*l*r+f*s*c-n*u*c-a*s*p+n*l*p)*q,e[8]=M*q,e[9]=(g*d*r-f*y*r-g*i*p+n*y*p+f*i*h-n*d*h)*q,e[10]=(a*y*r-g*o*r+g*i*c-n*y*c-a*i*h+n*o*h)*q,e[11]=(f*o*r-a*d*r-f*i*c+n*d*c+a*i*p-n*o*p)*q,e[12]=G*q,e[13]=(f*y*s-g*d*s+g*i*u-n*y*u-f*i*m+n*d*m)*q,e[14]=(g*o*s-a*y*s-g*i*l+n*y*l+a*i*m-n*o*m)*q,e[15]=(a*d*s-f*o*s+f*i*l-n*d*l-a*i*u+n*o*u)*q,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,g=r*d,y=a*f,m=a*d,h=o*d,R=l*c,S=l*f,M=l*d,G=i.x,P=i.y,q=i.z;return s[0]=(1-(y+h))*G,s[1]=(p+M)*G,s[2]=(g-S)*G,s[3]=0,s[4]=(p-M)*P,s[5]=(1-(u+h))*P,s[6]=(m+R)*P,s[7]=0,s[8]=(g+S)*q,s[9]=(m-R)*q,s[10]=(1-(u+y))*q,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),a=Pr.set(s[4],s[5],s[6]).length(),o=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qi.copy(this);let c=1/r,f=1/a,d=1/o;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=f,qi.elements[5]*=f,qi.elements[6]*=f,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,n.setFromRotationMatrix(qi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Es){let l=this.elements,c=2*r/(n-e),f=2*r/(i-s),d=(n+e)/(n-e),u=(i+s)/(i-s),p,g;if(o===Es)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===$o)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Es){let l=this.elements,c=1/(n-e),f=1/(i-s),d=1/(a-r),u=(n+e)*c,p=(i+s)*f,g,y;if(o===Es)g=(a+r)*d,y=-2*d;else if(o===$o)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Pr=new Me,qi=new $n,hm=new Me(0,0,0),um=new Me(1,1,1),Ds=new Me,go=new Me,Pi=new Me,qu=new $n,Xu=new cs,Rs=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Ei(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ei(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ei(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ei(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ei(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ei(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rs.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fm=0,Zu=new Me,zr=new cs,xs=new $n,vo=new Me,Ea=new Me,dm=new Me,pm=new cs,Ku=new Me(1,0,0),Yu=new Me(0,1,0),Ju=new Me(0,0,1),ju={type:"added"},mm={type:"removed"},Ir={type:"childadded",child:null},jl={type:"childremoved",child:null},Ii=class t extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new Me,n=new Rs,i=new cs,s=new Me(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $n},normalMatrix:{value:new sn}}),this.matrix=new $n,this.matrixWorld=new $n,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return zr.setFromAxisAngle(e,n),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,n){return zr.setFromAxisAngle(e,n),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(Yu,e)}rotateZ(e){return this.rotateOnAxis(Ju,e)}translateOnAxis(e,n){return Zu.copy(e).applyQuaternion(this.quaternion),this.position.add(Zu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(Yu,e)}translateZ(e){return this.translateOnAxis(Ju,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?vo.copy(e):vo.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Ea,vo,this.up):xs.lookAt(vo,Ea,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(xs),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(mm),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,dm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,pm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ii.DEFAULT_UP=new Me(0,1,0);Ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new Me,bs=new Me,Ql=new Me,ys=new Me,Lr=new Me,Nr=new Me,Qu=new Me,ec=new Me,tc=new Me,nc=new Me,ic=new kn,sc=new kn,rc=new kn,or=class t{constructor(e=new Me,n=new Me,i=new Me){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Xi.subVectors(e,n),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Xi.subVectors(s,n),bs.subVectors(i,n),Ql.subVectors(e,n);let a=Xi.dot(Xi),o=Xi.dot(bs),l=Xi.dot(Ql),c=bs.dot(bs),f=bs.dot(Ql),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,ys)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ys.x),l.addScaledVector(a,ys.y),l.addScaledVector(o,ys.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,n),sc.fromBufferAttribute(e,i),rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(e,n,i,s){return Xi.subVectors(i,n),bs.subVectors(e,n),Xi.cross(bs).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),Xi.cross(bs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,i),Nr.subVectors(r,i),ec.subVectors(e,i);let l=Lr.dot(ec),c=Nr.dot(ec);if(l<=0&&c<=0)return n.copy(i);tc.subVectors(e,s);let f=Lr.dot(tc),d=Nr.dot(tc);if(f>=0&&d<=f)return n.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Lr,a);nc.subVectors(e,r);let p=Lr.dot(nc),g=Nr.dot(nc);if(g>=0&&p<=g)return n.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Nr,o);let m=f*g-p*d;if(m<=0&&d-f>=0&&p-g>=0)return Qu.subVectors(r,s),o=(d-f)/(d-f+(p-g)),n.copy(s).addScaledVector(Qu,o);let h=1/(m+y+u);return a=y*h,o=u*h,n.copy(i).addScaledVector(Lr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fs={h:0,s:0,l:0},xo={h:0,s:0,l:0};function ac(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var un=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=xn.workingColorSpace){return this.r=e,this.g=n,this.b=i,xn.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=xn.workingColorSpace){if(e=nm(e,1),n=Ei(n,0,1),i=Ei(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=ac(a,r,e+1/3),this.g=ac(a,r,e),this.b=ac(a,r,e-1/3)}return xn.toWorkingColorSpace(this,s),this}setStyle(e,n=Bi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Bi){let i=jf[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ts(e.r),this.g=Ts(e.g),this.b=Ts(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return xn.fromWorkingColorSpace(pi.copy(this),e),Math.round(Ei(pi.r*255,0,255))*65536+Math.round(Ei(pi.g*255,0,255))*256+Math.round(Ei(pi.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=xn.workingColorSpace){xn.fromWorkingColorSpace(pi.copy(this),n);let i=pi.r,s=pi.g,r=pi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=xn.workingColorSpace){return xn.fromWorkingColorSpace(pi.copy(this),n),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=Bi){xn.fromWorkingColorSpace(pi.copy(this),e);let n=pi.r,i=pi.g,s=pi.b;return e!==Bi?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Fs),this.setHSL(Fs.h+e,Fs.s+n,Fs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Fs),e.getHSL(xo);let i=Vl(Fs.h,xo.h,n),s=Vl(Fs.s,xo.s,n),r=Vl(Fs.l,xo.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new un;un.NAMES=jf;var gm=0,Vs=class extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Ua(),this.name="",this.blending=Hr,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vc,this.blendDst=xc,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new un(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Hr&&(i.blending=this.blending),this.side!==Hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vc&&(i.blendSrc=this.blendSrc),this.blendDst!==xc&&(i.blendDst=this.blendDst),this.blendEquation!==Ms&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yr=class extends Vs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new un(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=Ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var jn=new Me,bo=new Jt,pn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Du,this.updateRanges=[],this.gpuType=Ss,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)bo.fromBufferAttribute(this,n),bo.applyMatrix3(e),this.setXY(n,bo.x,bo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.applyMatrix3(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.applyMatrix4(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.applyNormalMatrix(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)jn.fromBufferAttribute(this,n),jn.transformDirection(e),this.setXYZ(n,jn.x,jn.y,jn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=wa(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Si(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=wa(n,this.array)),n}setX(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=wa(n,this.array)),n}setY(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=wa(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=wa(n,this.array)),n}setW(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array),s=Si(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array),s=Si(s,this.array),r=Si(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Du&&(e.usage=this.usage),e}};var Xo=class extends pn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Zo=class extends pn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Rn=class extends pn{constructor(e,n,i){super(new Float32Array(e),n,i)}},vm=0,Fi=new $n,oc=new Ii,Ur=new Me,zi=new fr,Ta=new fr,ii=new Me,bn=class t extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vm++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jf(e)?Zo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new sn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,n,i){return Fi.makeTranslation(e,n,i),this.applyMatrix4(Fi),this}scale(e,n,i){return Fi.makeScale(e,n,i),this.applyMatrix4(Fi),this}lookAt(e){return oc.lookAt(e),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=e[i];n.setXYZ(i,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Me(-1/0,-1/0,-1/0),new Me(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];zi.setFromBufferAttribute(r),this.morphTargetsRelative?(ii.addVectors(this.boundingBox.min,zi.min),this.boundingBox.expandByPoint(ii),ii.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(ii)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Me,1/0);return}if(e){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(ii.addVectors(zi.min,Ta.min),zi.expandByPoint(ii),ii.addVectors(zi.max,Ta.max),zi.expandByPoint(ii)):(zi.expandByPoint(Ta.min),zi.expandByPoint(Ta.max))}zi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ii));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ii.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(e,c),ii.add(Ur)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new Me,l[x]=new Me;let c=new Me,f=new Me,d=new Me,u=new Jt,p=new Jt,g=new Jt,y=new Me,m=new Me;function h(x,v,b){c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,b),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),f.sub(c),d.sub(c),p.sub(u),g.sub(u);let T=1/(p.x*g.y-g.x*p.y);isFinite(T)&&(y.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(T),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(T),o[x].add(y),o[v].add(y),o[b].add(y),l[x].add(m),l[v].add(m),l[b].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let x=0,v=R.length;x<v;++x){let b=R[x],T=b.start,I=b.count;for(let U=T,ie=T+I;U<ie;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let S=new Me,M=new Me,G=new Me,P=new Me;function q(x){G.fromBufferAttribute(s,x),P.copy(G);let v=o[x];S.copy(v),S.sub(G.multiplyScalar(G.dot(v))).normalize(),M.crossVectors(P,v);let T=M.dot(l[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,T)}for(let x=0,v=R.length;x<v;++x){let b=R[x],T=b.start,I=b.count;for(let U=T,ie=T+I;U<ie;U+=3)q(e.getX(U+0)),q(e.getX(U+1)),q(e.getX(U+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new pn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new Me,r=new Me,a=new Me,o=new Me,l=new Me,c=new Me,f=new Me,d=new Me;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ii.fromBufferAttribute(e,n),ii.normalize(),e.setXYZ(n,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let h=0;h<f;h++)u[g++]=c[p++]}return new pn(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ef=new $n,nr=new za,yo=new dr,tf=new Me,_o=new Me,wo=new Me,Mo=new Me,lc=new Me,So=new Me,nf=new Me,Eo=new Me,_n=class extends Ii{constructor(e=new bn,n=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(lc.fromBufferAttribute(d,e),a?So.addScaledVector(lc,f):So.addScaledVector(lc.sub(n),f))}n.add(So)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),nr.copy(e.ray).recast(e.near),!(yo.containsPoint(nr.origin)===!1&&(nr.intersectSphere(yo,tf)===null||nr.origin.distanceToSquared(tf)>(e.far-e.near)**2))&&(ef.copy(r).invert(),nr.copy(e.ray).applyMatrix4(ef),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,nr)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],h=a[m.materialIndex],R=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=R,G=S;M<G;M+=3){let P=o.getX(M),q=o.getX(M+1),x=o.getX(M+2);s=To(this,h,e,i,c,f,d,P,q,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){let R=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=To(this,a,e,i,c,f,d,R,S,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],h=a[m.materialIndex],R=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=R,G=S;M<G;M+=3){let P=M,q=M+1,x=M+2;s=To(this,h,e,i,c,f,d,P,q,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){let R=m,S=m+1,M=m+2;s=To(this,a,e,i,c,f,d,R,S,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function xm(t,e,n,i,s,r,a,o){let l;if(e.side===Ti?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hs,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Eo);return c<n.near||c>n.far?null:{distance:c,point:Eo.clone(),object:t}}function To(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,_o),t.getVertexPosition(l,wo),t.getVertexPosition(c,Mo);let f=xm(t,e,n,i,_o,wo,Mo,nf);if(f){let d=new Me;or.getBarycoord(nf,_o,wo,Mo,d),s&&(f.uv=or.getInterpolatedAttribute(s,o,l,c,d,new Jt)),r&&(f.uv1=or.getInterpolatedAttribute(r,o,l,c,d,new Jt)),a&&(f.normal=or.getInterpolatedAttribute(a,o,l,c,d,new Me),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Me,materialIndex:0};or.getNormal(_o,wo,Mo,u.normal),f.face=u,f.barycoord=d}return f}var Ia=class t extends bn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(f,3)),this.setAttribute("uv",new Rn(d,2));function g(y,m,h,R,S,M,G,P,q,x,v){let b=M/q,T=G/x,I=M/2,U=G/2,ie=P/2,ue=q+1,se=x+1,Te=0,N=0,B=new Me;for(let ee=0;ee<se;ee++){let re=ee*T-U;for(let O=0;O<ue;O++){let me=O*b-I;B[y]=me*R,B[m]=re*S,B[h]=ie,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[h]=P>0?1:-1,f.push(B.x,B.y,B.z),d.push(O/q),d.push(1-ee/x),Te+=1}}for(let ee=0;ee<x;ee++)for(let re=0;re<q;re++){let O=u+re+ue*ee,me=u+re+ue*(ee+1),H=u+(re+1)+ue*(ee+1),pe=u+(re+1)+ue*ee;l.push(O,me,pe),l.push(me,H,pe),N+=6}o.addGroup(p,N,v),p+=N,u+=Te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function vi(t){let e={};for(let n=0;n<t.length;n++){let i=Jr(t[n]);for(let s in i)e[s]=i[s]}return e}function bm(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Qf(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xn.workingColorSpace}var ea={clone:Jr,merge:vi},ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends Vs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=bm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ko=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $n,this.projectionMatrix=new $n,this.projectionMatrixInverse=new $n,this.coordinateSystem=Es}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bs=new Me,sf=new Jt,rf=new Jt,xi=class extends Ko{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=ih*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($l*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ih*2*Math.atan(Math.tan($l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-e/Bs.z)}getViewSize(e,n){return this.getViewBounds(e,sf,rf),n.subVectors(rf,sf)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan($l*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Dr=-90,Fr=1,oh=class extends Ii{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xi(Dr,Fr,e,n);s.layers=this.layers,this.add(s);let r=new xi(Dr,Fr,e,n);r.layers=this.layers,this.add(r);let a=new xi(Dr,Fr,e,n);a.layers=this.layers,this.add(a);let o=new xi(Dr,Fr,e,n);o.layers=this.layers,this.add(o);let l=new xi(Dr,Fr,e,n);l.layers=this.layers,this.add(l);let c=new xi(Dr,Fr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$o)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(n,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yo=class extends Oi{constructor(e,n,i,s,r,a,o,l,c,f){e=e!==void 0?e:[],n=n!==void 0?n:qr,super(e,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},lh=class extends ci{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:as}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ia(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ti,blending:os});r.uniforms.tEquirect.value=n;let a=new _n(s,r),o=n.minFilter;return n.minFilter===hr&&(n.minFilter=as),new oh(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},cc=new Me,wm=new Me,Mm=new sn,ws=class{constructor(e=new Me(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=cc.subVectors(i,n).cross(wm.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(cc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Mm.getNormalMatrix(e),s=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ir=new dr,Ao=new Me,Jo=class{constructor(e=new ws,n=new ws,i=new ws,s=new ws,r=new ws,a=new ws){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Es){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],p=s[8],g=s[9],y=s[10],m=s[11],h=s[12],R=s[13],S=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,m-p,M-h).normalize(),i[1].setComponents(l+r,u+c,m+p,M+h).normalize(),i[2].setComponents(l+a,u+f,m+g,M+R).normalize(),i[3].setComponents(l-a,u-f,m-g,M-R).normalize(),i[4].setComponents(l-o,u-d,m-y,M-S).normalize(),n===Es)i[5].setComponents(l+o,u+d,m+y,M+S).normalize();else if(n===$o)i[5].setComponents(o,d,y,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ir.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){return ir.center.set(0,0,0),ir.radius=.7071067811865476,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ed(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Sm(t){let e=new WeakMap;function n(o,l){let c=o.array,f=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,f);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];t.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Gs=class t extends bn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=n/l,p=[],g=[],y=[],m=[];for(let h=0;h<f;h++){let R=h*u-a;for(let S=0;S<c;S++){let M=S*d-r;g.push(M,-R,0),y.push(0,0,1),m.push(S/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let R=0;R<o;R++){let S=R+c*h,M=R+c*(h+1),G=R+1+c*(h+1),P=R+1+c*h;p.push(S,M,P),p.push(M,G,P)}this.setIndex(p),this.setAttribute("position",new Rn(g,3)),this.setAttribute("normal",new Rn(y,3)),this.setAttribute("uv",new Rn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Am=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Zm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Km=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ym=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ng=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ig=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,lg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,dg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,vg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Mg=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Sg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ag=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Lg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ng=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Zg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,o0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,c0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,h0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,p0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,v0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,x0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,b0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,M0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,E0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,P0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,z0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,I0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,L0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,D0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,F0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,B0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,V0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,G0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,W0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,q0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,X0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,K0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Y0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,J0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,j0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,nv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,on={alphahash_fragment:Em,alphahash_pars_fragment:Tm,alphamap_fragment:Am,alphamap_pars_fragment:Rm,alphatest_fragment:Cm,alphatest_pars_fragment:km,aomap_fragment:Pm,aomap_pars_fragment:zm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Nm,beginnormal_vertex:Um,bsdfs:Dm,iridescence_fragment:Fm,bumpmap_pars_fragment:Bm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Hm,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Vm,color_fragment:Gm,color_pars_fragment:Wm,color_pars_vertex:qm,color_vertex:Xm,common:Zm,cube_uv_reflection_fragment:Km,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Jm,displacementmap_vertex:jm,emissivemap_fragment:Qm,emissivemap_pars_fragment:eg,colorspace_fragment:tg,colorspace_pars_fragment:ng,envmap_fragment:ig,envmap_common_pars_fragment:sg,envmap_pars_fragment:rg,envmap_pars_vertex:ag,envmap_physical_pars_fragment:vg,envmap_vertex:og,fog_vertex:lg,fog_pars_vertex:cg,fog_fragment:hg,fog_pars_fragment:ug,gradientmap_pars_fragment:fg,lightmap_pars_fragment:dg,lights_lambert_fragment:pg,lights_lambert_pars_fragment:mg,lights_pars_begin:gg,lights_toon_fragment:xg,lights_toon_pars_fragment:bg,lights_phong_fragment:yg,lights_phong_pars_fragment:_g,lights_physical_fragment:wg,lights_physical_pars_fragment:Mg,lights_fragment_begin:Sg,lights_fragment_maps:Eg,lights_fragment_end:Tg,logdepthbuf_fragment:Ag,logdepthbuf_pars_fragment:Rg,logdepthbuf_pars_vertex:Cg,logdepthbuf_vertex:kg,map_fragment:Pg,map_pars_fragment:zg,map_particle_fragment:Ig,map_particle_pars_fragment:Lg,metalnessmap_fragment:Ng,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Dg,morphcolor_vertex:Fg,morphnormal_vertex:Bg,morphtarget_pars_vertex:Og,morphtarget_vertex:Hg,normal_fragment_begin:$g,normal_fragment_maps:Vg,normal_pars_fragment:Gg,normal_pars_vertex:Wg,normal_vertex:qg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Zg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Yg,iridescence_pars_fragment:Jg,opaque_fragment:jg,packing:Qg,premultiplied_alpha_fragment:e0,project_vertex:t0,dithering_fragment:n0,dithering_pars_fragment:i0,roughnessmap_fragment:s0,roughnessmap_pars_fragment:r0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:o0,shadowmap_vertex:l0,shadowmask_pars_fragment:c0,skinbase_vertex:h0,skinning_pars_vertex:u0,skinning_vertex:f0,skinnormal_vertex:d0,specularmap_fragment:p0,specularmap_pars_fragment:m0,tonemapping_fragment:g0,tonemapping_pars_fragment:v0,transmission_fragment:x0,transmission_pars_fragment:b0,uv_pars_fragment:y0,uv_pars_vertex:_0,uv_vertex:w0,worldpos_vertex:M0,background_vert:S0,background_frag:E0,backgroundCube_vert:T0,backgroundCube_frag:A0,cube_vert:R0,cube_frag:C0,depth_vert:k0,depth_frag:P0,distanceRGBA_vert:z0,distanceRGBA_frag:I0,equirect_vert:L0,equirect_frag:N0,linedashed_vert:U0,linedashed_frag:D0,meshbasic_vert:F0,meshbasic_frag:B0,meshlambert_vert:O0,meshlambert_frag:H0,meshmatcap_vert:$0,meshmatcap_frag:V0,meshnormal_vert:G0,meshnormal_frag:W0,meshphong_vert:q0,meshphong_frag:X0,meshphysical_vert:Z0,meshphysical_frag:K0,meshtoon_vert:Y0,meshtoon_frag:J0,points_vert:j0,points_frag:Q0,shadow_vert:ev,shadow_frag:tv,sprite_vert:nv,sprite_frag:iv},yt={common:{diffuse:{value:new un(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new sn}},envmap:{envMap:{value:null},envMapRotation:{value:new sn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new sn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new sn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new sn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new sn},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new sn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new sn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new sn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new sn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new un(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new un(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new un(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new sn},alphaMap:{value:null},alphaMapTransform:{value:new sn},alphaTest:{value:0}}},rs={basic:{uniforms:vi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:on.meshbasic_vert,fragmentShader:on.meshbasic_frag},lambert:{uniforms:vi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new un(0)}}]),vertexShader:on.meshlambert_vert,fragmentShader:on.meshlambert_frag},phong:{uniforms:vi([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new un(0)},specular:{value:new un(1118481)},shininess:{value:30}}]),vertexShader:on.meshphong_vert,fragmentShader:on.meshphong_frag},standard:{uniforms:vi([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new un(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:on.meshphysical_vert,fragmentShader:on.meshphysical_frag},toon:{uniforms:vi([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new un(0)}}]),vertexShader:on.meshtoon_vert,fragmentShader:on.meshtoon_frag},matcap:{uniforms:vi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:on.meshmatcap_vert,fragmentShader:on.meshmatcap_frag},points:{uniforms:vi([yt.points,yt.fog]),vertexShader:on.points_vert,fragmentShader:on.points_frag},dashed:{uniforms:vi([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:on.linedashed_vert,fragmentShader:on.linedashed_frag},depth:{uniforms:vi([yt.common,yt.displacementmap]),vertexShader:on.depth_vert,fragmentShader:on.depth_frag},normal:{uniforms:vi([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:on.meshnormal_vert,fragmentShader:on.meshnormal_frag},sprite:{uniforms:vi([yt.sprite,yt.fog]),vertexShader:on.sprite_vert,fragmentShader:on.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:on.background_vert,fragmentShader:on.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new sn}},vertexShader:on.backgroundCube_vert,fragmentShader:on.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:on.cube_vert,fragmentShader:on.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:on.equirect_vert,fragmentShader:on.equirect_frag},distanceRGBA:{uniforms:vi([yt.common,yt.displacementmap,{referencePosition:{value:new Me},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:on.distanceRGBA_vert,fragmentShader:on.distanceRGBA_frag},shadow:{uniforms:vi([yt.lights,yt.fog,{color:{value:new un(0)},opacity:{value:1}}]),vertexShader:on.shadow_vert,fragmentShader:on.shadow_frag}};rs.physical={uniforms:vi([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new sn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new sn},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new sn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new sn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new sn},sheen:{value:0},sheenColor:{value:new un(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new sn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new sn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new sn},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new sn},attenuationDistance:{value:0},attenuationColor:{value:new un(0)},specularColor:{value:new un(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new sn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new sn},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new sn}}]),vertexShader:on.meshphysical_vert,fragmentShader:on.meshphysical_frag};var Ro={r:0,b:0,g:0},sr=new Rs,sv=new $n;function rv(t,e,n,i,s,r,a){let o=new un(0),l=r===!0?0:1,c,f,d=null,u=0,p=null;function g(R){let S=R.isScene===!0?R.background:null;return S&&S.isTexture&&(S=(R.backgroundBlurriness>0?n:e).get(S)),S}function y(R){let S=!1,M=g(R);M===null?h(o,l):M&&M.isColor&&(h(M,1),S=!0);let G=t.xr.getEnvironmentBlendMode();G==="additive"?i.buffers.color.setClear(0,0,0,1,a):G==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(R,S){let M=g(S);M&&(M.isCubeTexture||M.mapping===al)?(f===void 0&&(f=new _n(new Ia(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:Jr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(G,P,q){this.matrixWorld.copyPosition(q.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),sr.copy(S.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(sv.makeRotationFromEuler(sr)),f.material.toneMapped=xn.getTransfer(M.colorSpace)!==An,(d!==M||u!==M.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,d=M,u=M.version,p=t.toneMapping),f.layers.enableAll(),R.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new _n(new Gs(2,2),new nn({name:"BackgroundMaterial",uniforms:Jr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=xn.getTransfer(M.colorSpace)!==An,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,p=t.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function h(R,S){R.getRGB(Ro,Qf(t)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(R,S=1){o.set(R),l=S,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(R){l=R,h(o,l)},render:y,addToRenderList:m}}function av(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,T,I,U,ie){let ue=!1,se=d(U,I,T);r!==se&&(r=se,c(r.object)),ue=p(b,U,I,ie),ue&&g(b,U,I,ie),ie!==null&&e.update(ie,t.ELEMENT_ARRAY_BUFFER),(ue||a)&&(a=!1,M(b,T,I,U),ie!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function l(){return t.createVertexArray()}function c(b){return t.bindVertexArray(b)}function f(b){return t.deleteVertexArray(b)}function d(b,T,I){let U=I.wireframe===!0,ie=i[b.id];ie===void 0&&(ie={},i[b.id]=ie);let ue=ie[T.id];ue===void 0&&(ue={},ie[T.id]=ue);let se=ue[U];return se===void 0&&(se=u(l()),ue[U]=se),se}function u(b){let T=[],I=[],U=[];for(let ie=0;ie<n;ie++)T[ie]=0,I[ie]=0,U[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function p(b,T,I,U){let ie=r.attributes,ue=T.attributes,se=0,Te=I.getAttributes();for(let N in Te)if(Te[N].location>=0){let ee=ie[N],re=ue[N];if(re===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(re=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(re=b.instanceColor)),ee===void 0||ee.attribute!==re||re&&ee.data!==re.data)return!0;se++}return r.attributesNum!==se||r.index!==U}function g(b,T,I,U){let ie={},ue=T.attributes,se=0,Te=I.getAttributes();for(let N in Te)if(Te[N].location>=0){let ee=ue[N];ee===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor));let re={};re.attribute=ee,ee&&ee.data&&(re.data=ee.data),ie[N]=re,se++}r.attributes=ie,r.attributesNum=se,r.index=U}function y(){let b=r.newAttributes;for(let T=0,I=b.length;T<I;T++)b[T]=0}function m(b){h(b,0)}function h(b,T){let I=r.newAttributes,U=r.enabledAttributes,ie=r.attributeDivisors;I[b]=1,U[b]===0&&(t.enableVertexAttribArray(b),U[b]=1),ie[b]!==T&&(t.vertexAttribDivisor(b,T),ie[b]=T)}function R(){let b=r.newAttributes,T=r.enabledAttributes;for(let I=0,U=T.length;I<U;I++)T[I]!==b[I]&&(t.disableVertexAttribArray(I),T[I]=0)}function S(b,T,I,U,ie,ue,se){se===!0?t.vertexAttribIPointer(b,T,I,ie,ue):t.vertexAttribPointer(b,T,I,U,ie,ue)}function M(b,T,I,U){y();let ie=U.attributes,ue=I.getAttributes(),se=T.defaultAttributeValues;for(let Te in ue){let N=ue[Te];if(N.location>=0){let B=ie[Te];if(B===void 0&&(Te==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),Te==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),B!==void 0){let ee=B.normalized,re=B.itemSize,O=e.get(B);if(O===void 0)continue;let me=O.buffer,H=O.type,pe=O.bytesPerElement,Ne=H===t.INT||H===t.UNSIGNED_INT||B.gpuType===Nh;if(B.isInterleavedBufferAttribute){let De=B.data,Qe=De.stride,Ze=B.offset;if(De.isInstancedInterleavedBuffer){for(let Ke=0;Ke<N.locationSize;Ke++)h(N.location+Ke,De.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let Ke=0;Ke<N.locationSize;Ke++)m(N.location+Ke);t.bindBuffer(t.ARRAY_BUFFER,me);for(let Ke=0;Ke<N.locationSize;Ke++)S(N.location+Ke,re/N.locationSize,H,ee,Qe*pe,(Ze+re/N.locationSize*Ke)*pe,Ne)}else{if(B.isInstancedBufferAttribute){for(let De=0;De<N.locationSize;De++)h(N.location+De,B.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let De=0;De<N.locationSize;De++)m(N.location+De);t.bindBuffer(t.ARRAY_BUFFER,me);for(let De=0;De<N.locationSize;De++)S(N.location+De,re/N.locationSize,H,ee,re*pe,re/N.locationSize*De*pe,Ne)}}else if(se!==void 0){let ee=se[Te];if(ee!==void 0)switch(ee.length){case 2:t.vertexAttrib2fv(N.location,ee);break;case 3:t.vertexAttrib3fv(N.location,ee);break;case 4:t.vertexAttrib4fv(N.location,ee);break;default:t.vertexAttrib1fv(N.location,ee)}}}}R()}function G(){x();for(let b in i){let T=i[b];for(let I in T){let U=T[I];for(let ie in U)f(U[ie].object),delete U[ie];delete T[I]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;let T=i[b.id];for(let I in T){let U=T[I];for(let ie in U)f(U[ie].object),delete U[ie];delete T[I]}delete i[b.id]}function q(b){for(let T in i){let I=i[T];if(I[b.id]===void 0)continue;let U=I[b.id];for(let ie in U)f(U[ie].object),delete U[ie];delete I[b.id]}}function x(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:x,resetDefaultState:v,dispose:G,releaseStatesOfGeometry:P,releaseStatesOfProgram:q,initAttributes:y,enableAttribute:m,disableUnusedAttributes:R}}function ov(t,e,n){let i;function s(c){i=c}function r(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,d){d!==0&&(t.drawArraysInstanced(i,c,f,d),n.update(f,i,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];n.update(p,i,1)}function l(c,f,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],f[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=f[y]*u[y];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lv(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let q=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(q.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(q){return!(q!==Zi&&i.convert(q)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(q){let x=q===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(q!==As&&i.convert(q)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&q!==Ss&&!x)}function l(q){if(q==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";q="mediump"}return q==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),R=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),G=g>0,P=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:R,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:G,maxSamples:P}}function cv(t){let e=this,n=null,i=0,s=!1,r=!1,a=new ws,o=new sn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,h=t.get(d);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let R=r?0:i,S=R*4,M=h.clippingState||null;l.value=M,M=f(g,u,S,p);for(let G=0;G!==S;++G)M[G]=n[G];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let h=p+y*4,R=u.matrixWorldInverse;o.getNormalMatrix(R),(m===null||m.length<h)&&(m=new Float32Array(h));for(let S=0,M=p;S!==y;++S,M+=4)a.copy(d[S]).applyMatrix4(R,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function hv(t){let e=new WeakMap;function n(a,o){return o===Tc?a.mapping=qr:o===Ac&&(a.mapping=Xr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Tc||o===Ac)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new lh(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var La=class extends Ko{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Or=4,af=[.125,.215,.35,.446,.526,.582],lr=20,hc=new La,of=new un,uc=null,fc=0,dc=0,pc=!1,ar=(1+Math.sqrt(5))/2,Br=1/ar,lf=[new Me(-ar,Br,0),new Me(ar,Br,0),new Me(-Br,0,ar),new Me(Br,0,ar),new Me(0,ar,-Br),new Me(0,ar,Br),new Me(-1,1,-1),new Me(1,1,-1),new Me(-1,1,1),new Me(1,1,1)],jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uc,fc,dc),this._renderer.xr.enabled=pc,e.scissorTest=!1,Co(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uc=this._renderer.getRenderTarget(),fc=this._renderer.getActiveCubeFace(),dc=this._renderer.getActiveMipmapLevel(),pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:as,minFilter:as,generateMipmaps:!1,type:Li,format:Zi,colorSpace:Qr,depthBuffer:!1},s=cf(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cf(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=uv(r)),this._blurMaterial=fv(r,e,n)}return s}_compileMaterial(e){let n=new _n(this._lodPlanes[0],e);this._renderer.compile(n,hc)}_sceneToCubeUV(e,n,i,s){let o=new xi(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(of),f.toneMapping=ls,f.autoClear=!1;let p=new Yr({name:"PMREM.Background",side:Ti,depthWrite:!1,depthTest:!1}),g=new _n(new Ia,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(of),y=!0);for(let h=0;h<6;h++){let R=h%3;R===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):R===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));let S=this._cubeSize;Co(s,R*S,h>2?S:0,S,S),f.setRenderTarget(s),y&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===qr||e.mapping===Xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new _n(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Co(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,hc)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lf[(s-r-1)%lf.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new _n(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*lr-1),y=r/g,m=isFinite(r)?1+Math.floor(f*y):lr;m>lr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${lr}`);let h=[],R=0;for(let q=0;q<lr;++q){let x=q/y,v=Math.exp(-x*x/2);h.push(v),q===0?R+=v:q<m&&(R+=2*v)}for(let q=0;q<h.length;q++)h[q]=h[q]/R;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:S}=this;u.dTheta.value=g,u.mipInt.value=S-i;let M=this._sizeLods[s],G=3*M*(s>S-Or?s-S+Or:0),P=4*(this._cubeSize-M);Co(n,G,P,3*M,2*M),l.setRenderTarget(n),l.render(d,hc)}};function uv(t){let e=[],n=[],i=[],s=t,r=t-Or+1+af.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Or?l=af[a-t+Or-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,g=6,y=3,m=2,h=1,R=new Float32Array(y*g*p),S=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let P=0;P<p;P++){let q=P%3*2/3-1,x=P>2?0:-1,v=[q,x,0,q+2/3,x,0,q+2/3,x+1,0,q,x,0,q+2/3,x+1,0,q,x+1,0];R.set(v,y*g*P),S.set(u,m*g*P);let b=[P,P,P,P,P,P];M.set(b,h*g*P)}let G=new bn;G.setAttribute("position",new pn(R,y)),G.setAttribute("uv",new pn(S,m)),G.setAttribute("faceIndex",new pn(M,h)),e.push(G),s>Or&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function cf(t,e,n){let i=new ci(t,e,n);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function fv(t,e,n){let i=new Float32Array(lr),s=new Me(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:lr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function hf(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function uf(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Hh(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dv(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Tc||l===Ac,f=l===qr||l===Xr;if(c||f){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new jo(t)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new jo(t)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function pv(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mv(t,e,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,h=y.length;m<h;m++)e.remove(y[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],t.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,h=y.length;m<h;m++)e.update(y[m],t.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let R=p.array;y=p.version;for(let S=0,M=R.length;S<M;S+=3){let G=R[S+0],P=R[S+1],q=R[S+2];u.push(G,P,P,q,q,G)}}else if(g!==void 0){let R=g.array;y=g.version;for(let S=0,M=R.length/3-1;S<M;S+=3){let G=S+0,P=S+1,q=S+2;u.push(G,P,P,q,q,G)}}else return;let m=new(Jf(u)?Zo:Xo)(u,1);m.version=y;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function gv(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){t.drawElements(i,p,r,u*a),n.update(p,i,1)}function c(u,p,g){g!==0&&(t.drawElementsInstanced(i,p,r,u*a,g),n.update(p,i,g))}function f(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];n.update(m,i,1)}function d(u,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)c(u[h]/a,p[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,y,0,g);let h=0;for(let R=0;R<g;R++)h+=p[R]*y[R];n.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function vv(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function xv(t,e,n){let i=new WeakMap,s=new kn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){q.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),y===!0&&(S=3);let M=o.attributes.position.count*S,G=1;M>e.maxTextureSize&&(G=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let P=new Float32Array(M*G*4*d),q=new Wo(P,M,G,d);q.type=Ss,q.needsUpdate=!0;let x=S*4;for(let b=0;b<d;b++){let T=m[b],I=h[b],U=R[b],ie=M*G*4*b;for(let ue=0;ue<T.count;ue++){let se=ue*x;p===!0&&(s.fromBufferAttribute(T,ue),P[ie+se+0]=s.x,P[ie+se+1]=s.y,P[ie+se+2]=s.z,P[ie+se+3]=0),g===!0&&(s.fromBufferAttribute(I,ue),P[ie+se+4]=s.x,P[ie+se+5]=s.y,P[ie+se+6]=s.z,P[ie+se+7]=0),y===!0&&(s.fromBufferAttribute(U,ue),P[ie+se+8]=s.x,P[ie+se+9]=s.y,P[ie+se+10]=s.z,P[ie+se+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:q,size:new Jt(M,G)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function bv(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var Qo=class extends Oi{constructor(e,n,i,s,r,a,o,l,c,f=$r){if(f!==$r&&f!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===$r&&(i=ur),i===void 0&&f===Kr&&(i=Zr),super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Ki,this.minFilter=l!==void 0?l:Ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},td=new Oi,ff=new Qo(1,1),nd=new Wo,id=new ah,sd=new Yo,df=[],pf=[],mf=new Float32Array(16),gf=new Float32Array(9),vf=new Float32Array(4);function ta(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=df[s];if(r===void 0&&(r=new Float32Array(s),df[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function ei(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ti(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function cl(t,e){let n=pf[e];n===void 0&&(n=new Int32Array(e),pf[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function yv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function _v(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ei(n,e))return;t.uniform2fv(this.addr,e),ti(n,e)}}function wv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ei(n,e))return;t.uniform3fv(this.addr,e),ti(n,e)}}function Mv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ei(n,e))return;t.uniform4fv(this.addr,e),ti(n,e)}}function Sv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ei(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ti(n,e)}else{if(ei(n,i))return;vf.set(i),t.uniformMatrix2fv(this.addr,!1,vf),ti(n,i)}}function Ev(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ei(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ti(n,e)}else{if(ei(n,i))return;gf.set(i),t.uniformMatrix3fv(this.addr,!1,gf),ti(n,i)}}function Tv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ei(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ti(n,e)}else{if(ei(n,i))return;mf.set(i),t.uniformMatrix4fv(this.addr,!1,mf),ti(n,i)}}function Av(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Rv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ei(n,e))return;t.uniform2iv(this.addr,e),ti(n,e)}}function Cv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ei(n,e))return;t.uniform3iv(this.addr,e),ti(n,e)}}function kv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ei(n,e))return;t.uniform4iv(this.addr,e),ti(n,e)}}function Pv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function zv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ei(n,e))return;t.uniform2uiv(this.addr,e),ti(n,e)}}function Iv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ei(n,e))return;t.uniform3uiv(this.addr,e),ti(n,e)}}function Lv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ei(n,e))return;t.uniform4uiv(this.addr,e),ti(n,e)}}function Nv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(ff.compareFunction=Yf,r=ff):r=td,n.setTexture2D(e||r,s)}function Uv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||id,s)}function Dv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||sd,s)}function Fv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||nd,s)}function Bv(t){switch(t){case 5126:return yv;case 35664:return _v;case 35665:return wv;case 35666:return Mv;case 35674:return Sv;case 35675:return Ev;case 35676:return Tv;case 5124:case 35670:return Av;case 35667:case 35671:return Rv;case 35668:case 35672:return Cv;case 35669:case 35673:return kv;case 5125:return Pv;case 36294:return zv;case 36295:return Iv;case 36296:return Lv;case 35678:case 36198:case 36298:case 36306:case 35682:return Nv;case 35679:case 36299:case 36307:return Uv;case 35680:case 36300:case 36308:case 36293:return Dv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Ov(t,e){t.uniform1fv(this.addr,e)}function Hv(t,e){let n=ta(e,this.size,2);t.uniform2fv(this.addr,n)}function $v(t,e){let n=ta(e,this.size,3);t.uniform3fv(this.addr,n)}function Vv(t,e){let n=ta(e,this.size,4);t.uniform4fv(this.addr,n)}function Gv(t,e){let n=ta(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Wv(t,e){let n=ta(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function qv(t,e){let n=ta(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Xv(t,e){t.uniform1iv(this.addr,e)}function Zv(t,e){t.uniform2iv(this.addr,e)}function Kv(t,e){t.uniform3iv(this.addr,e)}function Yv(t,e){t.uniform4iv(this.addr,e)}function Jv(t,e){t.uniform1uiv(this.addr,e)}function jv(t,e){t.uniform2uiv(this.addr,e)}function Qv(t,e){t.uniform3uiv(this.addr,e)}function ex(t,e){t.uniform4uiv(this.addr,e)}function tx(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ei(i,r)||(t.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||td,r[a])}function nx(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ei(i,r)||(t.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||id,r[a])}function ix(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ei(i,r)||(t.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||sd,r[a])}function sx(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ei(i,r)||(t.uniform1iv(this.addr,r),ti(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||nd,r[a])}function rx(t){switch(t){case 5126:return Ov;case 35664:return Hv;case 35665:return $v;case 35666:return Vv;case 35674:return Gv;case 35675:return Wv;case 35676:return qv;case 5124:case 35670:return Xv;case 35667:case 35671:return Zv;case 35668:case 35672:return Kv;case 35669:case 35673:return Yv;case 5125:return Jv;case 36294:return jv;case 36295:return Qv;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return sx}}var ch=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Bv(n.type)}},hh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=rx(n.type)}},uh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},mc=/(\w+)(\])?(\[|\.)?/g;function xf(t,e){t.seq.push(e),t.map[e.id]=e}function ax(t,e,n){let i=t.name,s=i.length;for(mc.lastIndex=0;;){let r=mc.exec(i),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){xf(n,c===void 0?new ch(o,t,e):new hh(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new uh(o),xf(n,d)),n=d}}}var Gr=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);ax(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function bf(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var ox=37297,lx=0;function cx(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var yf=new sn;function hx(t){xn._getMatrix(yf,xn.workingColorSpace,t);let e=`mat3( ${yf.elements.map(n=>n.toFixed(4))} )`;switch(xn.getTransfer(t)){case ol:return[e,"LinearTransferOETF"];case An:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function _f(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+cx(t.getShaderSource(e),a)}else return s}function ux(t,e){let n=hx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function fx(t,e){let n;switch(e){case Dp:n="Linear";break;case Fp:n="Reinhard";break;case Bp:n="Cineon";break;case Op:n="ACESFilmic";break;case $p:n="AgX";break;case Vp:n="Neutral";break;case Hp:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ko=new Me;function dx(){xn.getLuminanceCoefficients(ko);let t=ko.x.toFixed(4),e=ko.y.toFixed(4),n=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function mx(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function gx(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ca(t){return t!==""}function wf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mf(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(t){return t.replace(vx,bx)}var xx=new Map;function bx(t,e){let n=on[e];if(n===void 0){let i=xx.get(e);if(i!==void 0)n=on[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return fh(n)}var yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sf(t){return t.replace(yx,_x)}function _x(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ef(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wx(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Df?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===bp?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===_s&&(e="SHADOWMAP_TYPE_VSM"),e}function Mx(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case qr:case Xr:e="ENVMAP_TYPE_CUBE";break;case al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sx(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Xr:e="ENVMAP_MODE_REFRACTION";break}return e}function Ex(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ff:e="ENVMAP_BLENDING_MULTIPLY";break;case Np:e="ENVMAP_BLENDING_MIX";break;case Up:e="ENVMAP_BLENDING_ADD";break}return e}function Tx(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Ax(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=wx(n),c=Mx(n),f=Sx(n),d=Ex(n),u=Tx(n),p=px(n),g=mx(r),y=s.createProgram(),m,h,R=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ca).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ca).join(`
`),h.length>0&&(h+=`
`)):(m=[Ef(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),h=[Ef(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ls?"#define TONE_MAPPING":"",n.toneMapping!==ls?on.tonemapping_pars_fragment:"",n.toneMapping!==ls?fx("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",on.colorspace_pars_fragment,ux("linearToOutputTexel",n.outputColorSpace),dx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ca).join(`
`)),a=fh(a),a=wf(a,n),a=Mf(a,n),o=fh(o),o=wf(o,n),o=Mf(o,n),a=Sf(a),o=Sf(o),n.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",n.glslVersion===Fu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Fu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let S=R+m+a,M=R+h+o,G=bf(s,s.VERTEX_SHADER,S),P=bf(s,s.FRAGMENT_SHADER,M);s.attachShader(y,G),s.attachShader(y,P),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function q(T){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(G).trim(),ie=s.getShaderInfoLog(P).trim(),ue=!0,se=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(ue=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,y,G,P);else{let Te=_f(s,G,"vertex"),N=_f(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+I+`
`+Te+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||ie==="")&&(se=!1);se&&(T.diagnostics={runnable:ue,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:ie,prefix:h}})}s.deleteShader(G),s.deleteShader(P),x=new Gr(s,y),v=gx(s,y)}let x;this.getUniforms=function(){return x===void 0&&q(this),x};let v;this.getAttributes=function(){return v===void 0&&q(this),v};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,ox)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=G,this.fragmentShader=P,this}var Rx=0,dh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new ph(e),n.set(e,i)),i}},ph=class{constructor(e){this.id=Rx++,this.code=e,this.usedTimes=0}};function Cx(t,e,n,i,s,r,a){let o=new qo,l=new dh,c=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,T,I,U){let ie=I.fog,ue=U.geometry,se=v.isMeshStandardMaterial?I.environment:null,Te=(v.isMeshStandardMaterial?n:e).get(v.envMap||se),N=Te&&Te.mapping===al?Te.image.height:null,B=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let ee=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,re=ee!==void 0?ee.length:0,O=0;ue.morphAttributes.position!==void 0&&(O=1),ue.morphAttributes.normal!==void 0&&(O=2),ue.morphAttributes.color!==void 0&&(O=3);let me,H,pe,Ne;if(B){let Ue=rs[B];me=Ue.vertexShader,H=Ue.fragmentShader}else me=v.vertexShader,H=v.fragmentShader,l.update(v),pe=l.getVertexShaderID(v),Ne=l.getFragmentShaderID(v);let De=t.getRenderTarget(),Qe=t.state.buffers.depth.getReversed(),Ze=U.isInstancedMesh===!0,Ke=U.isBatchedMesh===!0,ut=!!v.map,_t=!!v.matcap,Ot=!!Te,te=!!v.aoMap,It=!!v.lightMap,bt=!!v.bumpMap,Ve=!!v.normalMap,nt=!!v.displacementMap,Tt=!!v.emissiveMap,wt=!!v.metalnessMap,z=!!v.roughnessMap,w=v.anisotropy>0,J=v.clearcoat>0,xe=v.dispersion>0,Le=v.iridescence>0,A=v.sheen>0,Q=v.transmission>0,ge=w&&!!v.anisotropyMap,Fe=J&&!!v.clearcoatMap,at=J&&!!v.clearcoatNormalMap,ze=J&&!!v.clearcoatRoughnessMap,D=Le&&!!v.iridescenceMap,ae=Le&&!!v.iridescenceThicknessMap,W=A&&!!v.sheenColorMap,K=A&&!!v.sheenRoughnessMap,Se=!!v.specularMap,ve=!!v.specularColorMap,He=!!v.specularIntensityMap,F=Q&&!!v.transmissionMap,Ie=Q&&!!v.thicknessMap,fe=!!v.gradientMap,L=!!v.alphaMap,ce=v.alphaTest>0,ke=!!v.alphaHash,Je=!!v.extensions,Be=ls;v.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Be=t.toneMapping);let gt={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:H,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ke,batchingColor:Ke&&U._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&U.instanceColor!==null,instancingMorph:Ze&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:De===null?t.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Qr,alphaToCoverage:!!v.alphaToCoverage,map:ut,matcap:_t,envMap:Ot,envMapMode:Ot&&Te.mapping,envMapCubeUVHeight:N,aoMap:te,lightMap:It,bumpMap:bt,normalMap:Ve,displacementMap:u&&nt,emissiveMap:Tt,normalMapObjectSpace:Ve&&v.normalMapType===Zp,normalMapTangentSpace:Ve&&v.normalMapType===Xp,metalnessMap:wt,roughnessMap:z,anisotropy:w,anisotropyMap:ge,clearcoat:J,clearcoatMap:Fe,clearcoatNormalMap:at,clearcoatRoughnessMap:ze,dispersion:xe,iridescence:Le,iridescenceMap:D,iridescenceThicknessMap:ae,sheen:A,sheenColorMap:W,sheenRoughnessMap:K,specularMap:Se,specularColorMap:ve,specularIntensityMap:He,transmission:Q,transmissionMap:F,thicknessMap:Ie,gradientMap:fe,opaque:v.transparent===!1&&v.blending===Hr&&v.alphaToCoverage===!1,alphaMap:L,alphaTest:ce,alphaHash:ke,combine:v.combine,mapUv:ut&&y(v.map.channel),aoMapUv:te&&y(v.aoMap.channel),lightMapUv:It&&y(v.lightMap.channel),bumpMapUv:bt&&y(v.bumpMap.channel),normalMapUv:Ve&&y(v.normalMap.channel),displacementMapUv:nt&&y(v.displacementMap.channel),emissiveMapUv:Tt&&y(v.emissiveMap.channel),metalnessMapUv:wt&&y(v.metalnessMap.channel),roughnessMapUv:z&&y(v.roughnessMap.channel),anisotropyMapUv:ge&&y(v.anisotropyMap.channel),clearcoatMapUv:Fe&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:at&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:W&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(v.sheenRoughnessMap.channel),specularMapUv:Se&&y(v.specularMap.channel),specularColorMapUv:ve&&y(v.specularColorMap.channel),specularIntensityMapUv:He&&y(v.specularIntensityMap.channel),transmissionMapUv:F&&y(v.transmissionMap.channel),thicknessMapUv:Ie&&y(v.thicknessMap.channel),alphaMapUv:L&&y(v.alphaMap.channel),vertexTangents:!!ue.attributes.tangent&&(Ve||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!ue.attributes.uv&&(ut||L),fog:!!ie,useFog:v.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Qe,skinning:U.isSkinnedMesh===!0,morphTargets:ue.morphAttributes.position!==void 0,morphNormals:ue.morphAttributes.normal!==void 0,morphColors:ue.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:O,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&T.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:ut&&v.map.isVideoTexture===!0&&xn.getTransfer(v.map.colorSpace)===An,decodeVideoTextureEmissive:Tt&&v.emissiveMap.isVideoTexture===!0&&xn.getTransfer(v.emissiveMap.colorSpace)===An,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===si,flipSided:v.side===Ti,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Je&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&v.extensions.multiDraw===!0||Ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function h(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let T in v.defines)b.push(T),b.push(v.defines[T]);return v.isRawShaderMaterial===!1&&(R(b,v),S(b,v),b.push(t.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function R(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function S(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){let b=g[v.type],T;if(b){let I=rs[b];T=ea.clone(I.uniforms)}else T=v.uniforms;return T}function G(v,b){let T;for(let I=0,U=f.length;I<U;I++){let ie=f[I];if(ie.cacheKey===b){T=ie,++T.usedTimes;break}}return T===void 0&&(T=new Ax(t,b,v,r),f.push(T)),T}function P(v){if(--v.usedTimes===0){let b=f.indexOf(v);f[b]=f[f.length-1],f.pop(),v.destroy()}}function q(v){l.remove(v)}function x(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:G,releaseProgram:P,releaseShaderCache:q,programs:f,dispose:x}}function kx(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Px(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Tf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Af(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d,u,p,g,y,m){let h=t[e];return h===void 0?(h={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},t[e]=h):(h.id=d.id,h.object=d,h.geometry=u,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=y,h.group=m),e++,h}function o(d,u,p,g,y,m){let h=a(d,u,p,g,y,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):n.push(h)}function l(d,u,p,g,y,m){let h=a(d,u,p,g,y,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):n.unshift(h)}function c(d,u){n.length>1&&n.sort(d||Px),i.length>1&&i.sort(u||Tf),s.length>1&&s.sort(u||Tf)}function f(){for(let d=e,u=t.length;d<u;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function zx(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Af,t.set(i,[a])):s>=r.length?(a=new Af,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Ix(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new Me,color:new un};break;case"SpotLight":n={position:new Me,direction:new Me,color:new un,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Me,color:new un,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Me,skyColor:new un,groundColor:new un};break;case"RectAreaLight":n={color:new un,position:new Me,halfWidth:new Me,halfHeight:new Me};break}return t[e.id]=n,n}}}function Lx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Nx=0;function Ux(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Dx(t){let e=new Ix,n=Lx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new Me);let s=new Me,r=new $n,a=new $n;function o(c){let f=0,d=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,y=0,m=0,h=0,R=0,S=0,M=0,G=0,P=0,q=0;c.sort(Ux);for(let v=0,b=c.length;v<b;v++){let T=c[v],I=T.color,U=T.intensity,ie=T.distance,ue=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)f+=I.r*U,d+=I.g*U,u+=I.b*U;else if(T.isLightProbe){for(let se=0;se<9;se++)i.probe[se].addScaledVector(T.sh.coefficients[se],U);q++}else if(T.isDirectionalLight){let se=e.get(T);if(se.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Te=T.shadow,N=n.get(T);N.shadowIntensity=Te.intensity,N.shadowBias=Te.bias,N.shadowNormalBias=Te.normalBias,N.shadowRadius=Te.radius,N.shadowMapSize=Te.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=ue,i.directionalShadowMatrix[p]=T.shadow.matrix,R++}i.directional[p]=se,p++}else if(T.isSpotLight){let se=e.get(T);se.position.setFromMatrixPosition(T.matrixWorld),se.color.copy(I).multiplyScalar(U),se.distance=ie,se.coneCos=Math.cos(T.angle),se.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),se.decay=T.decay,i.spot[y]=se;let Te=T.shadow;if(T.map&&(i.spotLightMap[G]=T.map,G++,Te.updateMatrices(T),T.castShadow&&P++),i.spotLightMatrix[y]=Te.matrix,T.castShadow){let N=n.get(T);N.shadowIntensity=Te.intensity,N.shadowBias=Te.bias,N.shadowNormalBias=Te.normalBias,N.shadowRadius=Te.radius,N.shadowMapSize=Te.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=ue,M++}y++}else if(T.isRectAreaLight){let se=e.get(T);se.color.copy(I).multiplyScalar(U),se.halfWidth.set(T.width*.5,0,0),se.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=se,m++}else if(T.isPointLight){let se=e.get(T);if(se.color.copy(T.color).multiplyScalar(T.intensity),se.distance=T.distance,se.decay=T.decay,T.castShadow){let Te=T.shadow,N=n.get(T);N.shadowIntensity=Te.intensity,N.shadowBias=Te.bias,N.shadowNormalBias=Te.normalBias,N.shadowRadius=Te.radius,N.shadowMapSize=Te.mapSize,N.shadowCameraNear=Te.camera.near,N.shadowCameraFar=Te.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=ue,i.pointShadowMatrix[g]=T.shadow.matrix,S++}i.point[g]=se,g++}else if(T.isHemisphereLight){let se=e.get(T);se.skyColor.copy(T.color).multiplyScalar(U),se.groundColor.copy(T.groundColor).multiplyScalar(U),i.hemi[h]=se,h++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let x=i.hash;(x.directionalLength!==p||x.pointLength!==g||x.spotLength!==y||x.rectAreaLength!==m||x.hemiLength!==h||x.numDirectionalShadows!==R||x.numPointShadows!==S||x.numSpotShadows!==M||x.numSpotMaps!==G||x.numLightProbes!==q)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+G-P,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=q,x.directionalLength=p,x.pointLength=g,x.spotLength=y,x.rectAreaLength=m,x.hemiLength=h,x.numDirectionalShadows=R,x.numPointShadows=S,x.numSpotShadows=M,x.numSpotMaps=G,x.numLightProbes=q,i.version=Nx++)}function l(c,f){let d=0,u=0,p=0,g=0,y=0,m=f.matrixWorldInverse;for(let h=0,R=c.length;h<R;h++){let S=c[h];if(S.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),u++}else if(S.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function Rf(t){let e=new Dx(t),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Fx(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Rf(t),e.set(s,[o])):r>=a.length?(o=new Rf(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var mh=class extends Vs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Wp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},gh=class extends Vs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Hx(t,e,n){let i=new Jo,s=new Jt,r=new Jt,a=new kn,o=new mh({depthPacking:qp}),l=new gh,c={},f=n.maxTextureSize,d={[Hs]:Ti,[Ti]:Hs,[si]:si},u=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Bx,fragmentShader:Ox}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new bn;g.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new _n(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Df;let h=this.type;this.render=function(P,q,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let v=t.getRenderTarget(),b=t.getActiveCubeFace(),T=t.getActiveMipmapLevel(),I=t.state;I.setBlending(os),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=h!==_s&&this.type===_s,ie=h===_s&&this.type!==_s;for(let ue=0,se=P.length;ue<se;ue++){let Te=P[ue],N=Te.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Te,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||U===!0||ie===!0){let re=this.type!==_s?{minFilter:Ki,magFilter:Ki}:{};N.map!==null&&N.map.dispose(),N.map=new ci(s.x,s.y,re),N.map.texture.name=Te.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();let ee=N.getViewportCount();for(let re=0;re<ee;re++){let O=N.getViewport(re);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),I.viewport(a),N.updateMatrices(Te,re),i=N.getFrustum(),M(q,x,N.camera,Te,this.type)}N.isPointLightShadow!==!0&&this.type===_s&&R(N,x),N.needsUpdate=!1}h=this.type,m.needsUpdate=!1,t.setRenderTarget(v,b,T)};function R(P,q){let x=e.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ci(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,t.setRenderTarget(P.mapPass),t.clear(),t.renderBufferDirect(q,null,x,u,y,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,t.setRenderTarget(P.map),t.clear(),t.renderBufferDirect(q,null,x,p,y,null)}function S(P,q,x,v){let b=null,T=x.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(T!==void 0)b=T;else if(b=x.isPointLight===!0?l:o,t.localClippingEnabled&&q.clipShadows===!0&&Array.isArray(q.clippingPlanes)&&q.clippingPlanes.length!==0||q.displacementMap&&q.displacementScale!==0||q.alphaMap&&q.alphaTest>0||q.map&&q.alphaTest>0){let I=b.uuid,U=q.uuid,ie=c[I];ie===void 0&&(ie={},c[I]=ie);let ue=ie[U];ue===void 0&&(ue=b.clone(),ie[U]=ue,q.addEventListener("dispose",G)),b=ue}if(b.visible=q.visible,b.wireframe=q.wireframe,v===_s?b.side=q.shadowSide!==null?q.shadowSide:q.side:b.side=q.shadowSide!==null?q.shadowSide:d[q.side],b.alphaMap=q.alphaMap,b.alphaTest=q.alphaTest,b.map=q.map,b.clipShadows=q.clipShadows,b.clippingPlanes=q.clippingPlanes,b.clipIntersection=q.clipIntersection,b.displacementMap=q.displacementMap,b.displacementScale=q.displacementScale,b.displacementBias=q.displacementBias,b.wireframeLinewidth=q.wireframeLinewidth,b.linewidth=q.linewidth,x.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=t.properties.get(b);I.light=x}return b}function M(P,q,x,v,b){if(P.visible===!1)return;if(P.layers.test(q.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===_s)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,P.matrixWorld);let U=e.update(P),ie=P.material;if(Array.isArray(ie)){let ue=U.groups;for(let se=0,Te=ue.length;se<Te;se++){let N=ue[se],B=ie[N.materialIndex];if(B&&B.visible){let ee=S(P,B,v,b);P.onBeforeShadow(t,P,q,x,U,ee,N),t.renderBufferDirect(x,null,U,ee,P,N),P.onAfterShadow(t,P,q,x,U,ee,N)}}}else if(ie.visible){let ue=S(P,ie,v,b);P.onBeforeShadow(t,P,q,x,U,ue,null),t.renderBufferDirect(x,null,U,ue,P,null),P.onAfterShadow(t,P,q,x,U,ue,null)}}let I=P.children;for(let U=0,ie=I.length;U<ie;U++)M(I[U],q,x,v,b)}function G(P){P.target.removeEventListener("dispose",G);for(let x in c){let v=c[x],b=P.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var $x={[bc]:yc,[_c]:Sc,[wc]:Ec,[Wr]:Mc,[yc]:bc,[Sc]:_c,[Ec]:wc,[Mc]:Wr};function Vx(t,e){function n(){let F=!1,Ie=new kn,fe=null,L=new kn(0,0,0,0);return{setMask:function(ce){fe!==ce&&!F&&(t.colorMask(ce,ce,ce,ce),fe=ce)},setLocked:function(ce){F=ce},setClear:function(ce,ke,Je,Be,gt){gt===!0&&(ce*=Be,ke*=Be,Je*=Be),Ie.set(ce,ke,Je,Be),L.equals(Ie)===!1&&(t.clearColor(ce,ke,Je,Be),L.copy(Ie))},reset:function(){F=!1,fe=null,L.set(-1,0,0,0)}}}function i(){let F=!1,Ie=!1,fe=null,L=null,ce=null;return{setReversed:function(ke){if(Ie!==ke){let Je=e.get("EXT_clip_control");Ie?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let Be=ce;ce=null,this.setClear(Be)}Ie=ke},getReversed:function(){return Ie},setTest:function(ke){ke?De(t.DEPTH_TEST):Qe(t.DEPTH_TEST)},setMask:function(ke){fe!==ke&&!F&&(t.depthMask(ke),fe=ke)},setFunc:function(ke){if(Ie&&(ke=$x[ke]),L!==ke){switch(ke){case bc:t.depthFunc(t.NEVER);break;case yc:t.depthFunc(t.ALWAYS);break;case _c:t.depthFunc(t.LESS);break;case Wr:t.depthFunc(t.LEQUAL);break;case wc:t.depthFunc(t.EQUAL);break;case Mc:t.depthFunc(t.GEQUAL);break;case Sc:t.depthFunc(t.GREATER);break;case Ec:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}L=ke}},setLocked:function(ke){F=ke},setClear:function(ke){ce!==ke&&(Ie&&(ke=1-ke),t.clearDepth(ke),ce=ke)},reset:function(){F=!1,fe=null,L=null,ce=null,Ie=!1}}}function s(){let F=!1,Ie=null,fe=null,L=null,ce=null,ke=null,Je=null,Be=null,gt=null;return{setTest:function(Ue){F||(Ue?De(t.STENCIL_TEST):Qe(t.STENCIL_TEST))},setMask:function(Ue){Ie!==Ue&&!F&&(t.stencilMask(Ue),Ie=Ue)},setFunc:function(Ue,xt,Z){(fe!==Ue||L!==xt||ce!==Z)&&(t.stencilFunc(Ue,xt,Z),fe=Ue,L=xt,ce=Z)},setOp:function(Ue,xt,Z){(ke!==Ue||Je!==xt||Be!==Z)&&(t.stencilOp(Ue,xt,Z),ke=Ue,Je=xt,Be=Z)},setLocked:function(Ue){F=Ue},setClear:function(Ue){gt!==Ue&&(t.clearStencil(Ue),gt=Ue)},reset:function(){F=!1,Ie=null,fe=null,L=null,ce=null,ke=null,Je=null,Be=null,gt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,h=null,R=null,S=null,M=null,G=null,P=null,q=new un(0,0,0),x=0,v=!1,b=null,T=null,I=null,U=null,ie=null,ue=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),se=!1,Te=0,N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(Te=parseFloat(/^WebGL (\d)/.exec(N)[1]),se=Te>=1):N.indexOf("OpenGL ES")!==-1&&(Te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),se=Te>=2);let B=null,ee={},re=t.getParameter(t.SCISSOR_BOX),O=t.getParameter(t.VIEWPORT),me=new kn().fromArray(re),H=new kn().fromArray(O);function pe(F,Ie,fe,L){let ce=new Uint8Array(4),ke=t.createTexture();t.bindTexture(F,ke),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Je=0;Je<fe;Je++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(Ie,0,t.RGBA,1,1,L,0,t.RGBA,t.UNSIGNED_BYTE,ce):t.texImage2D(Ie+Je,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ce);return ke}let Ne={};Ne[t.TEXTURE_2D]=pe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[t.TEXTURE_2D_ARRAY]=pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),De(t.DEPTH_TEST),a.setFunc(Wr),bt(!1),Ve(ku),De(t.CULL_FACE),te(os);function De(F){f[F]!==!0&&(t.enable(F),f[F]=!0)}function Qe(F){f[F]!==!1&&(t.disable(F),f[F]=!1)}function Ze(F,Ie){return d[F]!==Ie?(t.bindFramebuffer(F,Ie),d[F]=Ie,F===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=Ie),F===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=Ie),!0):!1}function Ke(F,Ie){let fe=p,L=!1;if(F){fe=u.get(Ie),fe===void 0&&(fe=[],u.set(Ie,fe));let ce=F.textures;if(fe.length!==ce.length||fe[0]!==t.COLOR_ATTACHMENT0){for(let ke=0,Je=ce.length;ke<Je;ke++)fe[ke]=t.COLOR_ATTACHMENT0+ke;fe.length=ce.length,L=!0}}else fe[0]!==t.BACK&&(fe[0]=t.BACK,L=!0);L&&t.drawBuffers(fe)}function ut(F){return g!==F?(t.useProgram(F),g=F,!0):!1}let _t={[Ms]:t.FUNC_ADD,[yp]:t.FUNC_SUBTRACT,[_p]:t.FUNC_REVERSE_SUBTRACT};_t[wp]=t.MIN,_t[Mp]=t.MAX;let Ot={[Ih]:t.ZERO,[Sp]:t.ONE,[Lh]:t.SRC_COLOR,[vc]:t.SRC_ALPHA,[kp]:t.SRC_ALPHA_SATURATE,[Rp]:t.DST_COLOR,[Tp]:t.DST_ALPHA,[Ep]:t.ONE_MINUS_SRC_COLOR,[xc]:t.ONE_MINUS_SRC_ALPHA,[Cp]:t.ONE_MINUS_DST_COLOR,[Ap]:t.ONE_MINUS_DST_ALPHA,[Pp]:t.CONSTANT_COLOR,[zp]:t.ONE_MINUS_CONSTANT_COLOR,[Ip]:t.CONSTANT_ALPHA,[Lp]:t.ONE_MINUS_CONSTANT_ALPHA};function te(F,Ie,fe,L,ce,ke,Je,Be,gt,Ue){if(F===os){y===!0&&(Qe(t.BLEND),y=!1);return}if(y===!1&&(De(t.BLEND),y=!0),F!==zh){if(F!==m||Ue!==v){if((h!==Ms||M!==Ms)&&(t.blendEquation(t.FUNC_ADD),h=Ms,M=Ms),Ue)switch(F){case Hr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yi:t.blendFunc(t.ONE,t.ONE);break;case Pu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case zu:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Hr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yi:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Pu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case zu:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}R=null,S=null,G=null,P=null,q.set(0,0,0),x=0,m=F,v=Ue}return}ce=ce||Ie,ke=ke||fe,Je=Je||L,(Ie!==h||ce!==M)&&(t.blendEquationSeparate(_t[Ie],_t[ce]),h=Ie,M=ce),(fe!==R||L!==S||ke!==G||Je!==P)&&(t.blendFuncSeparate(Ot[fe],Ot[L],Ot[ke],Ot[Je]),R=fe,S=L,G=ke,P=Je),(Be.equals(q)===!1||gt!==x)&&(t.blendColor(Be.r,Be.g,Be.b,gt),q.copy(Be),x=gt),m=F,v=!1}function It(F,Ie){F.side===si?Qe(t.CULL_FACE):De(t.CULL_FACE);let fe=F.side===Ti;Ie&&(fe=!fe),bt(fe),F.blending===Hr&&F.transparent===!1?te(os):te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let L=F.stencilWrite;o.setTest(L),L&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Tt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?De(t.SAMPLE_ALPHA_TO_COVERAGE):Qe(t.SAMPLE_ALPHA_TO_COVERAGE)}function bt(F){b!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),b=F)}function Ve(F){F!==vp?(De(t.CULL_FACE),F!==T&&(F===ku?t.cullFace(t.BACK):F===xp?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Qe(t.CULL_FACE),T=F}function nt(F){F!==I&&(se&&t.lineWidth(F),I=F)}function Tt(F,Ie,fe){F?(De(t.POLYGON_OFFSET_FILL),(U!==Ie||ie!==fe)&&(t.polygonOffset(Ie,fe),U=Ie,ie=fe)):Qe(t.POLYGON_OFFSET_FILL)}function wt(F){F?De(t.SCISSOR_TEST):Qe(t.SCISSOR_TEST)}function z(F){F===void 0&&(F=t.TEXTURE0+ue-1),B!==F&&(t.activeTexture(F),B=F)}function w(F,Ie,fe){fe===void 0&&(B===null?fe=t.TEXTURE0+ue-1:fe=B);let L=ee[fe];L===void 0&&(L={type:void 0,texture:void 0},ee[fe]=L),(L.type!==F||L.texture!==Ie)&&(B!==fe&&(t.activeTexture(fe),B=fe),t.bindTexture(F,Ie||Ne[F]),L.type=F,L.texture=Ie)}function J(){let F=ee[B];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function xe(){try{t.compressedTexImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{t.compressedTexImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function A(){try{t.texSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{t.texSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{t.texStorage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{t.texStorage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function D(){try{t.texImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{t.texImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function W(F){me.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),me.copy(F))}function K(F){H.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),H.copy(F))}function Se(F,Ie){let fe=c.get(Ie);fe===void 0&&(fe=new WeakMap,c.set(Ie,fe));let L=fe.get(F);L===void 0&&(L=t.getUniformBlockIndex(Ie,F.name),fe.set(F,L))}function ve(F,Ie){let L=c.get(Ie).get(F);l.get(Ie)!==L&&(t.uniformBlockBinding(Ie,L,F.__bindingPointIndex),l.set(Ie,L))}function He(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},B=null,ee={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,h=null,R=null,S=null,M=null,G=null,P=null,q=new un(0,0,0),x=0,v=!1,b=null,T=null,I=null,U=null,ie=null,me.set(0,0,t.canvas.width,t.canvas.height),H.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:De,disable:Qe,bindFramebuffer:Ze,drawBuffers:Ke,useProgram:ut,setBlending:te,setMaterial:It,setFlipSided:bt,setCullFace:Ve,setLineWidth:nt,setPolygonOffset:Tt,setScissorTest:wt,activeTexture:z,bindTexture:w,unbindTexture:J,compressedTexImage2D:xe,compressedTexImage3D:Le,texImage2D:D,texImage3D:ae,updateUBOMapping:Se,uniformBlockBinding:ve,texStorage2D:at,texStorage3D:ze,texSubImage2D:A,texSubImage3D:Q,compressedTexSubImage2D:ge,compressedTexSubImage3D:Fe,scissor:W,viewport:K,reset:He}}function Cf(t,e,n,i){let s=Gx(i);switch(n){case Vf:return t*e;case Wf:return t*e;case qf:return t*e*2;case Xf:return t*e/s.components*s.byteLength;case Fh:return t*e/s.components*s.byteLength;case Zf:return t*e*2/s.components*s.byteLength;case Bh:return t*e*2/s.components*s.byteLength;case Gf:return t*e*3/s.components*s.byteLength;case Zi:return t*e*4/s.components*s.byteLength;case Oh:return t*e*4/s.components*s.byteLength;case Uo:case Do:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Bo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Ic:return Math.max(t,16)*Math.max(e,8)/4;case kc:case zc:return Math.max(t,8)*Math.max(e,8)/2;case Lc:case Nc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Uc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case qc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Zc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Jc:case jc:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Kf:case Qc:return Math.ceil(t/4)*Math.ceil(e/4)*8;case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Gx(t){switch(t){case As:case Of:return{byteLength:1,components:1};case Pa:case Hf:case Li:return{byteLength:2,components:1};case Uh:case Dh:return{byteLength:2,components:4};case ur:case Nh:case Ss:return{byteLength:4,components:1};case $f:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Wx(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,w){return p?new OffscreenCanvas(z,w):Vo("canvas")}function y(z,w,J){let xe=1,Le=wt(z);if((Le.width>J||Le.height>J)&&(xe=J/Math.max(Le.width,Le.height)),xe<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let A=Math.floor(xe*Le.width),Q=Math.floor(xe*Le.height);d===void 0&&(d=g(A,Q));let ge=w?g(A,Q):d;return ge.width=A,ge.height=Q,ge.getContext("2d").drawImage(z,0,0,A,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Le.width+"x"+Le.height+") to ("+A+"x"+Q+")."),ge}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Le.width+"x"+Le.height+")."),z;return z}function m(z){return z.generateMipmaps}function h(z){t.generateMipmap(z)}function R(z){return z.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?t.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function S(z,w,J,xe,Le=!1){if(z!==null){if(t[z]!==void 0)return t[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let A=w;if(w===t.RED&&(J===t.FLOAT&&(A=t.R32F),J===t.HALF_FLOAT&&(A=t.R16F),J===t.UNSIGNED_BYTE&&(A=t.R8)),w===t.RED_INTEGER&&(J===t.UNSIGNED_BYTE&&(A=t.R8UI),J===t.UNSIGNED_SHORT&&(A=t.R16UI),J===t.UNSIGNED_INT&&(A=t.R32UI),J===t.BYTE&&(A=t.R8I),J===t.SHORT&&(A=t.R16I),J===t.INT&&(A=t.R32I)),w===t.RG&&(J===t.FLOAT&&(A=t.RG32F),J===t.HALF_FLOAT&&(A=t.RG16F),J===t.UNSIGNED_BYTE&&(A=t.RG8)),w===t.RG_INTEGER&&(J===t.UNSIGNED_BYTE&&(A=t.RG8UI),J===t.UNSIGNED_SHORT&&(A=t.RG16UI),J===t.UNSIGNED_INT&&(A=t.RG32UI),J===t.BYTE&&(A=t.RG8I),J===t.SHORT&&(A=t.RG16I),J===t.INT&&(A=t.RG32I)),w===t.RGB_INTEGER&&(J===t.UNSIGNED_BYTE&&(A=t.RGB8UI),J===t.UNSIGNED_SHORT&&(A=t.RGB16UI),J===t.UNSIGNED_INT&&(A=t.RGB32UI),J===t.BYTE&&(A=t.RGB8I),J===t.SHORT&&(A=t.RGB16I),J===t.INT&&(A=t.RGB32I)),w===t.RGBA_INTEGER&&(J===t.UNSIGNED_BYTE&&(A=t.RGBA8UI),J===t.UNSIGNED_SHORT&&(A=t.RGBA16UI),J===t.UNSIGNED_INT&&(A=t.RGBA32UI),J===t.BYTE&&(A=t.RGBA8I),J===t.SHORT&&(A=t.RGBA16I),J===t.INT&&(A=t.RGBA32I)),w===t.RGB&&J===t.UNSIGNED_INT_5_9_9_9_REV&&(A=t.RGB9_E5),w===t.RGBA){let Q=Le?ol:xn.getTransfer(xe);J===t.FLOAT&&(A=t.RGBA32F),J===t.HALF_FLOAT&&(A=t.RGBA16F),J===t.UNSIGNED_BYTE&&(A=Q===An?t.SRGB8_ALPHA8:t.RGBA8),J===t.UNSIGNED_SHORT_4_4_4_4&&(A=t.RGBA4),J===t.UNSIGNED_SHORT_5_5_5_1&&(A=t.RGB5_A1)}return(A===t.R16F||A===t.R32F||A===t.RG16F||A===t.RG32F||A===t.RGBA16F||A===t.RGBA32F)&&e.get("EXT_color_buffer_float"),A}function M(z,w){let J;return z?w===null||w===ur||w===Zr?J=t.DEPTH24_STENCIL8:w===Ss?J=t.DEPTH32F_STENCIL8:w===Pa&&(J=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ur||w===Zr?J=t.DEPTH_COMPONENT24:w===Ss?J=t.DEPTH_COMPONENT32F:w===Pa&&(J=t.DEPTH_COMPONENT16),J}function G(z,w){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ki&&z.minFilter!==as?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function P(z){let w=z.target;w.removeEventListener("dispose",P),x(w),w.isVideoTexture&&f.delete(w)}function q(z){let w=z.target;w.removeEventListener("dispose",q),b(w)}function x(z){let w=i.get(z);if(w.__webglInit===void 0)return;let J=z.source,xe=u.get(J);if(xe){let Le=xe[w.__cacheKey];Le.usedTimes--,Le.usedTimes===0&&v(z),Object.keys(xe).length===0&&u.delete(J)}i.remove(z)}function v(z){let w=i.get(z);t.deleteTexture(w.__webglTexture);let J=z.source,xe=u.get(J);delete xe[w.__cacheKey],a.memory.textures--}function b(z){let w=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(w.__webglFramebuffer[xe]))for(let Le=0;Le<w.__webglFramebuffer[xe].length;Le++)t.deleteFramebuffer(w.__webglFramebuffer[xe][Le]);else t.deleteFramebuffer(w.__webglFramebuffer[xe]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[xe])}else{if(Array.isArray(w.__webglFramebuffer))for(let xe=0;xe<w.__webglFramebuffer.length;xe++)t.deleteFramebuffer(w.__webglFramebuffer[xe]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let xe=0;xe<w.__webglColorRenderbuffer.length;xe++)w.__webglColorRenderbuffer[xe]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[xe]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=z.textures;for(let xe=0,Le=J.length;xe<Le;xe++){let A=i.get(J[xe]);A.__webglTexture&&(t.deleteTexture(A.__webglTexture),a.memory.textures--),i.remove(J[xe])}i.remove(z)}let T=0;function I(){T=0}function U(){let z=T;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),T+=1,z}function ie(z){let w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function ue(z,w){let J=i.get(z);if(z.isVideoTexture&&nt(z),z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){let xe=z.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(J,z,w);return}}n.bindTexture(t.TEXTURE_2D,J.__webglTexture,t.TEXTURE0+w)}function se(z,w){let J=i.get(z);if(z.version>0&&J.__version!==z.version){H(J,z,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,J.__webglTexture,t.TEXTURE0+w)}function Te(z,w){let J=i.get(z);if(z.version>0&&J.__version!==z.version){H(J,z,w);return}n.bindTexture(t.TEXTURE_3D,J.__webglTexture,t.TEXTURE0+w)}function N(z,w){let J=i.get(z);if(z.version>0&&J.__version!==z.version){pe(J,z,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture,t.TEXTURE0+w)}let B={[Rc]:t.REPEAT,[cr]:t.CLAMP_TO_EDGE,[Cc]:t.MIRRORED_REPEAT},ee={[Ki]:t.NEAREST,[Gp]:t.NEAREST_MIPMAP_NEAREST,[co]:t.NEAREST_MIPMAP_LINEAR,[as]:t.LINEAR,[Ol]:t.LINEAR_MIPMAP_NEAREST,[hr]:t.LINEAR_MIPMAP_LINEAR},re={[Kp]:t.NEVER,[tm]:t.ALWAYS,[Yp]:t.LESS,[Yf]:t.LEQUAL,[Jp]:t.EQUAL,[em]:t.GEQUAL,[jp]:t.GREATER,[Qp]:t.NOTEQUAL};function O(z,w){if(w.type===Ss&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===as||w.magFilter===Ol||w.magFilter===co||w.magFilter===hr||w.minFilter===as||w.minFilter===Ol||w.minFilter===co||w.minFilter===hr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(z,t.TEXTURE_WRAP_S,B[w.wrapS]),t.texParameteri(z,t.TEXTURE_WRAP_T,B[w.wrapT]),(z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY)&&t.texParameteri(z,t.TEXTURE_WRAP_R,B[w.wrapR]),t.texParameteri(z,t.TEXTURE_MAG_FILTER,ee[w.magFilter]),t.texParameteri(z,t.TEXTURE_MIN_FILTER,ee[w.minFilter]),w.compareFunction&&(t.texParameteri(z,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(z,t.TEXTURE_COMPARE_FUNC,re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ki||w.minFilter!==co&&w.minFilter!==hr||w.type===Ss&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(z,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function me(z,w){let J=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",P));let xe=w.source,Le=u.get(xe);Le===void 0&&(Le={},u.set(xe,Le));let A=ie(w);if(A!==z.__cacheKey){Le[A]===void 0&&(Le[A]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,J=!0),Le[A].usedTimes++;let Q=Le[z.__cacheKey];Q!==void 0&&(Le[z.__cacheKey].usedTimes--,Q.usedTimes===0&&v(w)),z.__cacheKey=A,z.__webglTexture=Le[A].texture}return J}function H(z,w,J){let xe=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(xe=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(xe=t.TEXTURE_3D);let Le=me(z,w),A=w.source;n.bindTexture(xe,z.__webglTexture,t.TEXTURE0+J);let Q=i.get(A);if(A.version!==Q.__version||Le===!0){n.activeTexture(t.TEXTURE0+J);let ge=xn.getPrimaries(xn.workingColorSpace),Fe=w.colorSpace===Os?null:xn.getPrimaries(w.colorSpace),at=w.colorSpace===Os||ge===Fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let ze=y(w.image,!1,s.maxTextureSize);ze=Tt(w,ze);let D=r.convert(w.format,w.colorSpace),ae=r.convert(w.type),W=S(w.internalFormat,D,ae,w.colorSpace,w.isVideoTexture);O(xe,w);let K,Se=w.mipmaps,ve=w.isVideoTexture!==!0,He=Q.__version===void 0||Le===!0,F=A.dataReady,Ie=G(w,ze);if(w.isDepthTexture)W=M(w.format===Kr,w.type),He&&(ve?n.texStorage2D(t.TEXTURE_2D,1,W,ze.width,ze.height):n.texImage2D(t.TEXTURE_2D,0,W,ze.width,ze.height,0,D,ae,null));else if(w.isDataTexture)if(Se.length>0){ve&&He&&n.texStorage2D(t.TEXTURE_2D,Ie,W,Se[0].width,Se[0].height);for(let fe=0,L=Se.length;fe<L;fe++)K=Se[fe],ve?F&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,K.width,K.height,D,ae,K.data):n.texImage2D(t.TEXTURE_2D,fe,W,K.width,K.height,0,D,ae,K.data);w.generateMipmaps=!1}else ve?(He&&n.texStorage2D(t.TEXTURE_2D,Ie,W,ze.width,ze.height),F&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ze.width,ze.height,D,ae,ze.data)):n.texImage2D(t.TEXTURE_2D,0,W,ze.width,ze.height,0,D,ae,ze.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&He&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,W,Se[0].width,Se[0].height,ze.depth);for(let fe=0,L=Se.length;fe<L;fe++)if(K=Se[fe],w.format!==Zi)if(D!==null)if(ve){if(F)if(w.layerUpdates.size>0){let ce=Cf(K.width,K.height,w.format,w.type);for(let ke of w.layerUpdates){let Je=K.data.subarray(ke*ce/K.data.BYTES_PER_ELEMENT,(ke+1)*ce/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,ke,K.width,K.height,1,D,Je)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,ze.depth,D,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,fe,W,K.width,K.height,ze.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?F&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,fe,0,0,0,K.width,K.height,ze.depth,D,ae,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,fe,W,K.width,K.height,ze.depth,0,D,ae,K.data)}else{ve&&He&&n.texStorage2D(t.TEXTURE_2D,Ie,W,Se[0].width,Se[0].height);for(let fe=0,L=Se.length;fe<L;fe++)K=Se[fe],w.format!==Zi?D!==null?ve?F&&n.compressedTexSubImage2D(t.TEXTURE_2D,fe,0,0,K.width,K.height,D,K.data):n.compressedTexImage2D(t.TEXTURE_2D,fe,W,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?F&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,K.width,K.height,D,ae,K.data):n.texImage2D(t.TEXTURE_2D,fe,W,K.width,K.height,0,D,ae,K.data)}else if(w.isDataArrayTexture)if(ve){if(He&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ie,W,ze.width,ze.height,ze.depth),F)if(w.layerUpdates.size>0){let fe=Cf(ze.width,ze.height,w.format,w.type);for(let L of w.layerUpdates){let ce=ze.data.subarray(L*fe/ze.data.BYTES_PER_ELEMENT,(L+1)*fe/ze.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,L,ze.width,ze.height,1,D,ae,ce)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ze.width,ze.height,ze.depth,D,ae,ze.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,W,ze.width,ze.height,ze.depth,0,D,ae,ze.data);else if(w.isData3DTexture)ve?(He&&n.texStorage3D(t.TEXTURE_3D,Ie,W,ze.width,ze.height,ze.depth),F&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ze.width,ze.height,ze.depth,D,ae,ze.data)):n.texImage3D(t.TEXTURE_3D,0,W,ze.width,ze.height,ze.depth,0,D,ae,ze.data);else if(w.isFramebufferTexture){if(He)if(ve)n.texStorage2D(t.TEXTURE_2D,Ie,W,ze.width,ze.height);else{let fe=ze.width,L=ze.height;for(let ce=0;ce<Ie;ce++)n.texImage2D(t.TEXTURE_2D,ce,W,fe,L,0,D,ae,null),fe>>=1,L>>=1}}else if(Se.length>0){if(ve&&He){let fe=wt(Se[0]);n.texStorage2D(t.TEXTURE_2D,Ie,W,fe.width,fe.height)}for(let fe=0,L=Se.length;fe<L;fe++)K=Se[fe],ve?F&&n.texSubImage2D(t.TEXTURE_2D,fe,0,0,D,ae,K):n.texImage2D(t.TEXTURE_2D,fe,W,D,ae,K);w.generateMipmaps=!1}else if(ve){if(He){let fe=wt(ze);n.texStorage2D(t.TEXTURE_2D,Ie,W,fe.width,fe.height)}F&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,D,ae,ze)}else n.texImage2D(t.TEXTURE_2D,0,W,D,ae,ze);m(w)&&h(xe),Q.__version=A.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function pe(z,w,J){if(w.image.length!==6)return;let xe=me(z,w),Le=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+J);let A=i.get(Le);if(Le.version!==A.__version||xe===!0){n.activeTexture(t.TEXTURE0+J);let Q=xn.getPrimaries(xn.workingColorSpace),ge=w.colorSpace===Os?null:xn.getPrimaries(w.colorSpace),Fe=w.colorSpace===Os||Q===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let at=w.isCompressedTexture||w.image[0].isCompressedTexture,ze=w.image[0]&&w.image[0].isDataTexture,D=[];for(let L=0;L<6;L++)!at&&!ze?D[L]=y(w.image[L],!0,s.maxCubemapSize):D[L]=ze?w.image[L].image:w.image[L],D[L]=Tt(w,D[L]);let ae=D[0],W=r.convert(w.format,w.colorSpace),K=r.convert(w.type),Se=S(w.internalFormat,W,K,w.colorSpace),ve=w.isVideoTexture!==!0,He=A.__version===void 0||xe===!0,F=Le.dataReady,Ie=G(w,ae);O(t.TEXTURE_CUBE_MAP,w);let fe;if(at){ve&&He&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,Se,ae.width,ae.height);for(let L=0;L<6;L++){fe=D[L].mipmaps;for(let ce=0;ce<fe.length;ce++){let ke=fe[ce];w.format!==Zi?W!==null?ve?F&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,0,0,ke.width,ke.height,W,ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,Se,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,0,0,ke.width,ke.height,W,K,ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce,Se,ke.width,ke.height,0,W,K,ke.data)}}}else{if(fe=w.mipmaps,ve&&He){fe.length>0&&Ie++;let L=wt(D[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ie,Se,L.width,L.height)}for(let L=0;L<6;L++)if(ze){ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,D[L].width,D[L].height,W,K,D[L].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Se,D[L].width,D[L].height,0,W,K,D[L].data);for(let ce=0;ce<fe.length;ce++){let Je=fe[ce].image[L].image;ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,0,0,Je.width,Je.height,W,K,Je.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,Se,Je.width,Je.height,0,W,K,Je.data)}}else{ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,W,K,D[L]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Se,W,K,D[L]);for(let ce=0;ce<fe.length;ce++){let ke=fe[ce];ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,0,0,W,K,ke.image[L]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,ce+1,Se,W,K,ke.image[L])}}}m(w)&&h(t.TEXTURE_CUBE_MAP),A.__version=Le.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function Ne(z,w,J,xe,Le,A){let Q=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),Fe=S(J.internalFormat,Q,ge,J.colorSpace),at=i.get(w),ze=i.get(J);if(ze.__renderTarget=w,!at.__hasExternalTextures){let D=Math.max(1,w.width>>A),ae=Math.max(1,w.height>>A);Le===t.TEXTURE_3D||Le===t.TEXTURE_2D_ARRAY?n.texImage3D(Le,A,Fe,D,ae,w.depth,0,Q,ge,null):n.texImage2D(Le,A,Fe,D,ae,0,Q,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,z),Ve(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,xe,Le,ze.__webglTexture,0,bt(w)):(Le===t.TEXTURE_2D||Le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,xe,Le,ze.__webglTexture,A),n.bindFramebuffer(t.FRAMEBUFFER,null)}function De(z,w,J){if(t.bindRenderbuffer(t.RENDERBUFFER,z),w.depthBuffer){let xe=w.depthTexture,Le=xe&&xe.isDepthTexture?xe.type:null,A=M(w.stencilBuffer,Le),Q=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=bt(w);Ve(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ge,A,w.width,w.height):J?t.renderbufferStorageMultisample(t.RENDERBUFFER,ge,A,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,A,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,z)}else{let xe=w.textures;for(let Le=0;Le<xe.length;Le++){let A=xe[Le],Q=r.convert(A.format,A.colorSpace),ge=r.convert(A.type),Fe=S(A.internalFormat,Q,ge,A.colorSpace),at=bt(w);J&&Ve(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,at,Fe,w.width,w.height):Ve(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,at,Fe,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,Fe,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Qe(z,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=i.get(w.depthTexture);xe.__renderTarget=w,(!xe.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ue(w.depthTexture,0);let Le=xe.__webglTexture,A=bt(w);if(w.depthTexture.format===$r)Ve(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Le,0,A):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Le,0);else if(w.depthTexture.format===Kr)Ve(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Le,0,A):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Le,0);else throw new Error("Unknown depthTexture format")}function Ze(z){let w=i.get(z),J=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){let xe=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),xe){let Le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,xe.removeEventListener("dispose",Le)};xe.addEventListener("dispose",Le),w.__depthDisposeCallback=Le}w.__boundDepthTexture=xe}if(z.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Qe(w.__webglFramebuffer,z)}else if(J){w.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[xe]),w.__webglDepthbuffer[xe]===void 0)w.__webglDepthbuffer[xe]=t.createRenderbuffer(),De(w.__webglDepthbuffer[xe],z,!1);else{let Le=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,A=w.__webglDepthbuffer[xe];t.bindRenderbuffer(t.RENDERBUFFER,A),t.framebufferRenderbuffer(t.FRAMEBUFFER,Le,t.RENDERBUFFER,A)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),De(w.__webglDepthbuffer,z,!1);else{let xe=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Le),t.framebufferRenderbuffer(t.FRAMEBUFFER,xe,t.RENDERBUFFER,Le)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ke(z,w,J){let xe=i.get(z);w!==void 0&&Ne(xe.__webglFramebuffer,z,z.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),J!==void 0&&Ze(z)}function ut(z){let w=z.texture,J=i.get(z),xe=i.get(w);z.addEventListener("dispose",q);let Le=z.textures,A=z.isWebGLCubeRenderTarget===!0,Q=Le.length>1;if(Q||(xe.__webglTexture===void 0&&(xe.__webglTexture=t.createTexture()),xe.__version=w.version,a.memory.textures++),A){J.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[ge]=[];for(let Fe=0;Fe<w.mipmaps.length;Fe++)J.__webglFramebuffer[ge][Fe]=t.createFramebuffer()}else J.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)J.__webglFramebuffer[ge]=t.createFramebuffer()}else J.__webglFramebuffer=t.createFramebuffer();if(Q)for(let ge=0,Fe=Le.length;ge<Fe;ge++){let at=i.get(Le[ge]);at.__webglTexture===void 0&&(at.__webglTexture=t.createTexture(),a.memory.textures++)}if(z.samples>0&&Ve(z)===!1){J.__webglMultisampledFramebuffer=t.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ge=0;ge<Le.length;ge++){let Fe=Le[ge];J.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,J.__webglColorRenderbuffer[ge]);let at=r.convert(Fe.format,Fe.colorSpace),ze=r.convert(Fe.type),D=S(Fe.internalFormat,at,ze,Fe.colorSpace,z.isXRRenderTarget===!0),ae=bt(z);t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,D,z.width,z.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,J.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),z.depthBuffer&&(J.__webglDepthRenderbuffer=t.createRenderbuffer(),De(J.__webglDepthRenderbuffer,z,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(A){n.bindTexture(t.TEXTURE_CUBE_MAP,xe.__webglTexture),O(t.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ne(J.__webglFramebuffer[ge][Fe],z,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe);else Ne(J.__webglFramebuffer[ge],z,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Q){for(let ge=0,Fe=Le.length;ge<Fe;ge++){let at=Le[ge],ze=i.get(at);n.bindTexture(t.TEXTURE_2D,ze.__webglTexture),O(t.TEXTURE_2D,at),Ne(J.__webglFramebuffer,z,at,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,0),m(at)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ge=z.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,xe.__webglTexture),O(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let Fe=0;Fe<w.mipmaps.length;Fe++)Ne(J.__webglFramebuffer[Fe],z,w,t.COLOR_ATTACHMENT0,ge,Fe);else Ne(J.__webglFramebuffer,z,w,t.COLOR_ATTACHMENT0,ge,0);m(w)&&h(ge),n.unbindTexture()}z.depthBuffer&&Ze(z)}function _t(z){let w=z.textures;for(let J=0,xe=w.length;J<xe;J++){let Le=w[J];if(m(Le)){let A=R(z),Q=i.get(Le).__webglTexture;n.bindTexture(A,Q),h(A),n.unbindTexture()}}}let Ot=[],te=[];function It(z){if(z.samples>0){if(Ve(z)===!1){let w=z.textures,J=z.width,xe=z.height,Le=t.COLOR_BUFFER_BIT,A=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=i.get(z),ge=w.length>1;if(ge)for(let Fe=0;Fe<w.length;Fe++)n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Le|=t.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Le|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe]);let at=i.get(w[Fe]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,at,0)}t.blitFramebuffer(0,0,J,xe,0,0,J,xe,Le,t.NEAREST),l===!0&&(Ot.length=0,te.length=0,Ot.push(t.COLOR_ATTACHMENT0+Fe),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ot.push(A),te.push(A),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,te)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ot))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let Fe=0;Fe<w.length;Fe++){n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.RENDERBUFFER,Q.__webglColorRenderbuffer[Fe]);let at=i.get(w[Fe]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Fe,t.TEXTURE_2D,at,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let w=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function bt(z){return Math.min(s.maxSamples,z.samples)}function Ve(z){let w=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nt(z){let w=a.render.frame;f.get(z)!==w&&(f.set(z,w),z.update())}function Tt(z,w){let J=z.colorSpace,xe=z.format,Le=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||J!==Qr&&J!==Os&&(xn.getTransfer(J)===An?(xe!==Zi||Le!==As)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function wt(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=ue,this.setTexture2DArray=se,this.setTexture3D=Te,this.setTextureCube=N,this.rebindTextures=Ke,this.setupRenderTarget=ut,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Ve}function qx(t,e){function n(i,s=Os){let r,a=xn.getTransfer(s);if(i===As)return t.UNSIGNED_BYTE;if(i===Uh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Dh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===$f)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Of)return t.BYTE;if(i===Hf)return t.SHORT;if(i===Pa)return t.UNSIGNED_SHORT;if(i===Nh)return t.INT;if(i===ur)return t.UNSIGNED_INT;if(i===Ss)return t.FLOAT;if(i===Li)return t.HALF_FLOAT;if(i===Vf)return t.ALPHA;if(i===Gf)return t.RGB;if(i===Zi)return t.RGBA;if(i===Wf)return t.LUMINANCE;if(i===qf)return t.LUMINANCE_ALPHA;if(i===$r)return t.DEPTH_COMPONENT;if(i===Kr)return t.DEPTH_STENCIL;if(i===Xf)return t.RED;if(i===Fh)return t.RED_INTEGER;if(i===Zf)return t.RG;if(i===Bh)return t.RG_INTEGER;if(i===Oh)return t.RGBA_INTEGER;if(i===Uo||i===Do||i===Fo||i===Bo)if(a===An)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kc||i===Pc||i===zc||i===Ic)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lc||i===Nc||i===Uc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Lc||i===Nc)return a===An?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Dc||i===Fc||i===Bc||i===Oc||i===Hc||i===$c||i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===Zc||i===Kc||i===Yc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Dc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$c)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Xc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Jc||i===jc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return a===An?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===jc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kf||i===Qc||i===eh||i===th)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var vh=class extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bi=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Xx={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Me,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Me),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Me,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Me),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=n.getJointPose(y,i),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Xx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Zx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new Oi,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new nn({vertexShader:Zx,fragmentShader:Kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new _n(new Gs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends $s{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,y=new xh,m=n.getContextAttributes(),h=null,R=null,S=[],M=[],G=new Jt,P=null,q=new xi;q.viewport=new kn;let x=new xi;x.viewport=new kn;let v=[q,x],b=new vh,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let pe=S[H];return pe===void 0&&(pe=new ka,S[H]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(H){let pe=S[H];return pe===void 0&&(pe=new ka,S[H]=pe),pe.getGripSpace()},this.getHand=function(H){let pe=S[H];return pe===void 0&&(pe=new ka,S[H]=pe),pe.getHandSpace()};function U(H){let pe=M.indexOf(H.inputSource);if(pe===-1)return;let Ne=S[pe];Ne!==void 0&&(Ne.update(H.inputSource,H.frame,c||a),Ne.dispatchEvent({type:H.type,data:H.inputSource}))}function ie(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",ue);for(let H=0;H<S.length;H++){let pe=M[H];pe!==null&&(M[H]=null,S[H].disconnect(pe))}T=null,I=null,y.reset(),e.setRenderTarget(h),p=null,u=null,d=null,s=null,R=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",ue),m.xrCompatible!==!0&&await n.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(G),s.renderState.layers===void 0){let pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new ci(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:As,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let pe=null,Ne=null,De=null;m.depth&&(De=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=m.stencil?Kr:$r,Ne=m.stencil?Zr:ur);let Qe={colorFormat:n.RGBA8,depthFormat:De,scaleFactor:r};d=new XRWebGLBinding(s,n),u=d.createProjectionLayer(Qe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),R=new ci(u.textureWidth,u.textureHeight,{format:Zi,type:As,depthTexture:new Qo(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function ue(H){for(let pe=0;pe<H.removed.length;pe++){let Ne=H.removed[pe],De=M.indexOf(Ne);De>=0&&(M[De]=null,S[De].disconnect(Ne))}for(let pe=0;pe<H.added.length;pe++){let Ne=H.added[pe],De=M.indexOf(Ne);if(De===-1){for(let Ze=0;Ze<S.length;Ze++)if(Ze>=M.length){M.push(Ne),De=Ze;break}else if(M[Ze]===null){M[Ze]=Ne,De=Ze;break}if(De===-1)break}let Qe=S[De];Qe&&Qe.connect(Ne)}}let se=new Me,Te=new Me;function N(H,pe,Ne){se.setFromMatrixPosition(pe.matrixWorld),Te.setFromMatrixPosition(Ne.matrixWorld);let De=se.distanceTo(Te),Qe=pe.projectionMatrix.elements,Ze=Ne.projectionMatrix.elements,Ke=Qe[14]/(Qe[10]-1),ut=Qe[14]/(Qe[10]+1),_t=(Qe[9]+1)/Qe[5],Ot=(Qe[9]-1)/Qe[5],te=(Qe[8]-1)/Qe[0],It=(Ze[8]+1)/Ze[0],bt=Ke*te,Ve=Ke*It,nt=De/(-te+It),Tt=nt*-te;if(pe.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(Tt),H.translateZ(nt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Qe[10]===-1)H.projectionMatrix.copy(pe.projectionMatrix),H.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let wt=Ke+nt,z=ut+nt,w=bt-Tt,J=Ve+(De-Tt),xe=_t*ut/z*wt,Le=Ot*ut/z*wt;H.projectionMatrix.makePerspective(w,J,xe,Le,wt,z),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function B(H,pe){pe===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(pe.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let pe=H.near,Ne=H.far;y.texture!==null&&(y.depthNear>0&&(pe=y.depthNear),y.depthFar>0&&(Ne=y.depthFar)),b.near=x.near=q.near=pe,b.far=x.far=q.far=Ne,(T!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,I=b.far),q.layers.mask=H.layers.mask|2,x.layers.mask=H.layers.mask|4,b.layers.mask=q.layers.mask|x.layers.mask;let De=H.parent,Qe=b.cameras;B(b,De);for(let Ze=0;Ze<Qe.length;Ze++)B(Qe[Ze],De);Qe.length===2?N(b,q,x):b.projectionMatrix.copy(q.projectionMatrix),ee(H,b,De)};function ee(H,pe,Ne){Ne===null?H.matrix.copy(pe.matrixWorld):(H.matrix.copy(Ne.matrixWorld),H.matrix.invert(),H.matrix.multiply(pe.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(pe.projectionMatrix),H.projectionMatrixInverse.copy(pe.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=ih*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(H){l=H,u!==null&&(u.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let re=null;function O(H,pe){if(f=pe.getViewerPose(c||a),g=pe,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(R,p.framebuffer),e.setRenderTarget(R));let De=!1;Ne.length!==b.cameras.length&&(b.cameras.length=0,De=!0);for(let Ze=0;Ze<Ne.length;Ze++){let Ke=Ne[Ze],ut=null;if(p!==null)ut=p.getViewport(Ke);else{let Ot=d.getViewSubImage(u,Ke);ut=Ot.viewport,Ze===0&&(e.setRenderTargetTextures(R,Ot.colorTexture,u.ignoreDepthValues?void 0:Ot.depthStencilTexture),e.setRenderTarget(R))}let _t=v[Ze];_t===void 0&&(_t=new xi,_t.layers.enable(Ze),_t.viewport=new kn,v[Ze]=_t),_t.matrix.fromArray(Ke.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Ke.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(ut.x,ut.y,ut.width,ut.height),Ze===0&&(b.matrix.copy(_t.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),De===!0&&b.cameras.push(_t)}let Qe=s.enabledFeatures;if(Qe&&Qe.includes("depth-sensing")){let Ze=d.getDepthInformation(Ne[0]);Ze&&Ze.isValid&&Ze.texture&&y.init(e,Ze,s.renderState)}}for(let Ne=0;Ne<S.length;Ne++){let De=M[Ne],Qe=S[Ne];De!==null&&Qe!==void 0&&Qe.update(De,pe,c||a)}re&&re(H,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}let me=new ed;me.setAnimationLoop(O),this.setAnimationLoop=function(H){re=H},this.dispose=function(){}}},rr=new Rs,Yx=new $n;function Jx(t,e){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,Qf(t)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,R,S,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h)):h.isMeshStandardMaterial?(r(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),y(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,R,S):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ti&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ti&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let R=e.get(h),S=R.envMap,M=R.envMapRotation;S&&(m.envMap.value=S,rr.copy(M),rr.x*=-1,rr.y*=-1,rr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(rr)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,R,S){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*R,m.scale.value=S*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,R){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ti&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){let R=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function jx(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,S){let M=S.program;i.uniformBlockBinding(R,M)}function c(R,S){let M=s[R.id];M===void 0&&(g(R),M=f(R),s[R.id]=M,R.addEventListener("dispose",m));let G=S.program;i.updateUBOMapping(R,G);let P=e.render.frame;r[R.id]!==P&&(u(R),r[R.id]=P)}function f(R){let S=d();R.__bindingPointIndex=S;let M=t.createBuffer(),G=R.__size,P=R.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,G,P),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,S,M),M}function d(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(R){let S=s[R.id],M=R.uniforms,G=R.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let P=0,q=M.length;P<q;P++){let x=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,b=x.length;v<b;v++){let T=x[v];if(p(T,P,v,G)===!0){let I=T.__offset,U=Array.isArray(T.value)?T.value:[T.value],ie=0;for(let ue=0;ue<U.length;ue++){let se=U[ue],Te=y(se);typeof se=="number"||typeof se=="boolean"?(T.__data[0]=se,t.bufferSubData(t.UNIFORM_BUFFER,I+ie,T.__data)):se.isMatrix3?(T.__data[0]=se.elements[0],T.__data[1]=se.elements[1],T.__data[2]=se.elements[2],T.__data[3]=0,T.__data[4]=se.elements[3],T.__data[5]=se.elements[4],T.__data[6]=se.elements[5],T.__data[7]=0,T.__data[8]=se.elements[6],T.__data[9]=se.elements[7],T.__data[10]=se.elements[8],T.__data[11]=0):(se.toArray(T.__data,ie),ie+=Te.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,I,T.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(R,S,M,G){let P=R.value,q=S+"_"+M;if(G[q]===void 0)return typeof P=="number"||typeof P=="boolean"?G[q]=P:G[q]=P.clone(),!0;{let x=G[q];if(typeof P=="number"||typeof P=="boolean"){if(x!==P)return G[q]=P,!0}else if(x.equals(P)===!1)return x.copy(P),!0}return!1}function g(R){let S=R.uniforms,M=0,G=16;for(let q=0,x=S.length;q<x;q++){let v=Array.isArray(S[q])?S[q]:[S[q]];for(let b=0,T=v.length;b<T;b++){let I=v[b],U=Array.isArray(I.value)?I.value:[I.value];for(let ie=0,ue=U.length;ie<ue;ie++){let se=U[ie],Te=y(se),N=M%G,B=N%Te.boundary,ee=N+B;M+=B,ee!==0&&G-ee<Te.storage&&(M+=G-ee),I.__data=new Float32Array(Te.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=Te.storage}}}let P=M%G;return P>0&&(M+=G-P),R.__size=M,R.__cache={},this}function y(R){let S={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(S.boundary=4,S.storage=4):R.isVector2?(S.boundary=8,S.storage=8):R.isVector3||R.isColor?(S.boundary=16,S.storage=12):R.isVector4?(S.boundary=16,S.storage=16):R.isMatrix3?(S.boundary=48,S.storage=48):R.isMatrix4?(S.boundary=64,S.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),S}function m(R){let S=R.target;S.removeEventListener("dispose",m);let M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),t.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function h(){for(let R in s)t.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}var el=class{constructor(e={}){let{canvas:n=im(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,h=null,R=[],S=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bi,this.toneMapping=ls,this.toneMappingExposure=1;let M=this,G=!1,P=0,q=0,x=null,v=-1,b=null,T=new kn,I=new kn,U=null,ie=new un(0),ue=0,se=n.width,Te=n.height,N=1,B=null,ee=null,re=new kn(0,0,se,Te),O=new kn(0,0,se,Te),me=!1,H=new Jo,pe=!1,Ne=!1,De=new $n,Qe=new $n,Ze=new Me,Ke=new kn,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function Ot(){return x===null?N:1}let te=i;function It(C,he){return n.getContext(C,he)}try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",L,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",ke,!1),te===null){let he="webgl2";if(te=It(he,C),te===null)throw It(he)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let bt,Ve,nt,Tt,wt,z,w,J,xe,Le,A,Q,ge,Fe,at,ze,D,ae,W,K,Se,ve,He,F;function Ie(){bt=new pv(te),bt.init(),ve=new qx(te,bt),Ve=new lv(te,bt,e,ve),nt=new Vx(te,bt),Ve.reverseDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),Tt=new vv(te),wt=new kx,z=new Wx(te,bt,nt,wt,Ve,ve,Tt),w=new hv(M),J=new dv(M),xe=new Sm(te),He=new av(te,xe),Le=new mv(te,xe,Tt,He),A=new bv(te,Le,xe,Tt),W=new xv(te,Ve,z),ze=new cv(wt),Q=new Cx(M,w,J,bt,Ve,He,ze),ge=new Jx(M,wt),Fe=new zx,at=new Fx(bt),ae=new rv(M,w,J,nt,A,p,l),D=new Hx(M,A,Ve),F=new jx(te,Tt,Ve,nt),K=new ov(te,bt,Tt),Se=new gv(te,bt,Tt),Tt.programs=Q.programs,M.capabilities=Ve,M.extensions=bt,M.properties=wt,M.renderLists=Fe,M.shadowMap=D,M.state=nt,M.info=Tt}Ie();let fe=new bh(M,te);this.xr=fe,this.getContext=function(){return te},this.getContextAttributes=function(){return te.getContextAttributes()},this.forceContextLoss=function(){let C=bt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=bt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(se,Te,!1))},this.getSize=function(C){return C.set(se,Te)},this.setSize=function(C,he,be=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=C,Te=he,n.width=Math.floor(C*N),n.height=Math.floor(he*N),be===!0&&(n.style.width=C+"px",n.style.height=he+"px"),this.setViewport(0,0,C,he)},this.getDrawingBufferSize=function(C){return C.set(se*N,Te*N).floor()},this.setDrawingBufferSize=function(C,he,be){se=C,Te=he,N=be,n.width=Math.floor(C*be),n.height=Math.floor(he*be),this.setViewport(0,0,C,he)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,he,be,ye){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,he,be,ye),nt.viewport(T.copy(re).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(O)},this.setScissor=function(C,he,be,ye){C.isVector4?O.set(C.x,C.y,C.z,C.w):O.set(C,he,be,ye),nt.scissor(I.copy(O).multiplyScalar(N).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(C){nt.setScissorTest(me=C)},this.setOpaqueSort=function(C){B=C},this.setTransparentSort=function(C){ee=C},this.getClearColor=function(C){return C.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor.apply(ae,arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha.apply(ae,arguments)},this.clear=function(C=!0,he=!0,be=!0){let ye=0;if(C){let le=!1;if(x!==null){let it=x.texture.format;le=it===Oh||it===Bh||it===Fh}if(le){let it=x.texture.type,ct=it===As||it===ur||it===Pa||it===Zr||it===Uh||it===Dh,Xe=ae.getClearColor(),E=ae.getClearAlpha(),k=Xe.r,X=Xe.g,V=Xe.b;ct?(g[0]=k,g[1]=X,g[2]=V,g[3]=E,te.clearBufferuiv(te.COLOR,0,g)):(y[0]=k,y[1]=X,y[2]=V,y[3]=E,te.clearBufferiv(te.COLOR,0,y))}else ye|=te.COLOR_BUFFER_BIT}he&&(ye|=te.DEPTH_BUFFER_BIT),be&&(ye|=te.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),te.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",L,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",ke,!1),Fe.dispose(),at.dispose(),wt.dispose(),w.dispose(),J.dispose(),A.dispose(),He.dispose(),F.dispose(),Q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",st),fe.removeEventListener("sessionend",rt),Lt.stop()};function L(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;let C=Tt.autoReset,he=D.enabled,be=D.autoUpdate,ye=D.needsUpdate,le=D.type;Ie(),Tt.autoReset=C,D.enabled=he,D.autoUpdate=be,D.needsUpdate=ye,D.type=le}function ke(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Je(C){let he=C.target;he.removeEventListener("dispose",Je),Be(he)}function Be(C){gt(C),wt.remove(C)}function gt(C){let he=wt.get(C).programs;he!==void 0&&(he.forEach(function(be){Q.releaseProgram(be)}),C.isShaderMaterial&&Q.releaseShaderCache(C))}this.renderBufferDirect=function(C,he,be,ye,le,it){he===null&&(he=ut);let ct=le.isMesh&&le.matrixWorld.determinant()<0,Xe=yn(C,he,be,ye,le);nt.setMaterial(ye,ct);let E=be.index,k=1;if(ye.wireframe===!0){if(E=Le.getWireframeAttribute(be),E===void 0)return;k=2}let X=be.drawRange,V=be.attributes.position,j=X.start*k,we=(X.start+X.count)*k;it!==null&&(j=Math.max(j,it.start*k),we=Math.min(we,(it.start+it.count)*k)),E!==null?(j=Math.max(j,0),we=Math.min(we,E.count)):V!=null&&(j=Math.max(j,0),we=Math.min(we,V.count));let Ce=we-j;if(Ce<0||Ce===1/0)return;He.setup(le,ye,Xe,be,E);let Ae,ot=K;if(E!==null&&(Ae=xe.get(E),ot=Se,ot.setIndex(Ae)),le.isMesh)ye.wireframe===!0?(nt.setLineWidth(ye.wireframeLinewidth*Ot()),ot.setMode(te.LINES)):ot.setMode(te.TRIANGLES);else if(le.isLine){let Oe=ye.linewidth;Oe===void 0&&(Oe=1),nt.setLineWidth(Oe*Ot()),le.isLineSegments?ot.setMode(te.LINES):le.isLineLoop?ot.setMode(te.LINE_LOOP):ot.setMode(te.LINE_STRIP)}else le.isPoints?ot.setMode(te.POINTS):le.isSprite&&ot.setMode(te.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)ot.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))ot.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Oe=le._multiDrawStarts,Rt=le._multiDrawCounts,Ye=le._multiDrawCount,We=E?xe.get(E).bytesPerElement:1,$e=wt.get(ye).currentProgram.getUniforms();for(let St=0;St<Ye;St++)$e.setValue(te,"_gl_DrawID",St),ot.render(Oe[St]/We,Rt[St])}else if(le.isInstancedMesh)ot.renderInstances(j,Ce,le.count);else if(be.isInstancedBufferGeometry){let Oe=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Rt=Math.min(be.instanceCount,Oe);ot.renderInstances(j,Ce,Rt)}else ot.render(j,Ce)};function Ue(C,he,be){C.transparent===!0&&C.side===si&&C.forceSinglePass===!1?(C.side=Ti,C.needsUpdate=!0,Wt(C,he,be),C.side=Hs,C.needsUpdate=!0,Wt(C,he,be),C.side=si):Wt(C,he,be)}this.compile=function(C,he,be=null){be===null&&(be=C),h=at.get(be),h.init(he),S.push(h),be.traverseVisible(function(le){le.isLight&&le.layers.test(he.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),C!==be&&C.traverseVisible(function(le){le.isLight&&le.layers.test(he.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),h.setupLights();let ye=new Set;return C.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let it=le.material;if(it)if(Array.isArray(it))for(let ct=0;ct<it.length;ct++){let Xe=it[ct];Ue(Xe,be,le),ye.add(Xe)}else Ue(it,be,le),ye.add(it)}),S.pop(),h=null,ye},this.compileAsync=function(C,he,be=null){let ye=this.compile(C,he,be);return new Promise(le=>{function it(){if(ye.forEach(function(ct){wt.get(ct).currentProgram.isReady()&&ye.delete(ct)}),ye.size===0){le(C);return}setTimeout(it,10)}bt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let xt=null;function Z(C){xt&&xt(C)}function st(){Lt.stop()}function rt(){Lt.start()}let Lt=new ed;Lt.setAnimationLoop(Z),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(C){xt=C,fe.setAnimationLoop(C),C===null?Lt.stop():Lt.start()},fe.addEventListener("sessionstart",st),fe.addEventListener("sessionend",rt),this.render=function(C,he){if(he!==void 0&&he.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),he.parent===null&&he.matrixWorldAutoUpdate===!0&&he.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(he),he=fe.getCamera()),C.isScene===!0&&C.onBeforeRender(M,C,he,x),h=at.get(C,S.length),h.init(he),S.push(h),Qe.multiplyMatrices(he.projectionMatrix,he.matrixWorldInverse),H.setFromProjectionMatrix(Qe),Ne=this.localClippingEnabled,pe=ze.init(this.clippingPlanes,Ne),m=Fe.get(C,R.length),m.init(),R.push(m),fe.enabled===!0&&fe.isPresenting===!0){let it=M.xr.getDepthSensingMesh();it!==null&&Ft(it,he,-1/0,M.sortObjects)}Ft(C,he,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(B,ee),_t=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,_t&&ae.addToRenderList(m,C),this.info.render.frame++,pe===!0&&ze.beginShadows();let be=h.state.shadowsArray;D.render(be,C,he),pe===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=m.opaque,le=m.transmissive;if(h.setupLights(),he.isArrayCamera){let it=he.cameras;if(le.length>0)for(let ct=0,Xe=it.length;ct<Xe;ct++){let E=it[ct];vn(ye,le,C,E)}_t&&ae.render(C);for(let ct=0,Xe=it.length;ct<Xe;ct++){let E=it[ct];ln(m,C,E,E.viewport)}}else le.length>0&&vn(ye,le,C,he),_t&&ae.render(C),ln(m,C,he);x!==null&&(z.updateMultisampleRenderTarget(x),z.updateRenderTargetMipmap(x)),C.isScene===!0&&C.onAfterRender(M,C,he),He.resetDefaultState(),v=-1,b=null,S.pop(),S.length>0?(h=S[S.length-1],pe===!0&&ze.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function Ft(C,he,be,ye){if(C.visible===!1)return;if(C.layers.test(he.layers)){if(C.isGroup)be=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(he);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||H.intersectsSprite(C)){ye&&Ke.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Qe);let ct=A.update(C),Xe=C.material;Xe.visible&&m.push(C,ct,Xe,be,Ke.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||H.intersectsObject(C))){let ct=A.update(C),Xe=C.material;if(ye&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ke.copy(C.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ke.copy(ct.boundingSphere.center)),Ke.applyMatrix4(C.matrixWorld).applyMatrix4(Qe)),Array.isArray(Xe)){let E=ct.groups;for(let k=0,X=E.length;k<X;k++){let V=E[k],j=Xe[V.materialIndex];j&&j.visible&&m.push(C,ct,j,be,Ke.z,V)}}else Xe.visible&&m.push(C,ct,Xe,be,Ke.z,null)}}let it=C.children;for(let ct=0,Xe=it.length;ct<Xe;ct++)Ft(it[ct],he,be,ye)}function ln(C,he,be,ye){let le=C.opaque,it=C.transmissive,ct=C.transparent;h.setupLightsView(be),pe===!0&&ze.setGlobalState(M.clippingPlanes,be),ye&&nt.viewport(T.copy(ye)),le.length>0&&mn(le,he,be),it.length>0&&mn(it,he,be),ct.length>0&&mn(ct,he,be),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function vn(C,he,be,ye){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ye.id]===void 0&&(h.state.transmissionRenderTarget[ye.id]=new ci(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?Li:As,minFilter:hr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xn.workingColorSpace}));let it=h.state.transmissionRenderTarget[ye.id],ct=ye.viewport||T;it.setSize(ct.z,ct.w);let Xe=M.getRenderTarget();M.setRenderTarget(it),M.getClearColor(ie),ue=M.getClearAlpha(),ue<1&&M.setClearColor(16777215,.5),M.clear(),_t&&ae.render(be);let E=M.toneMapping;M.toneMapping=ls;let k=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),h.setupLightsView(ye),pe===!0&&ze.setGlobalState(M.clippingPlanes,ye),mn(C,be,ye),z.updateMultisampleRenderTarget(it),z.updateRenderTargetMipmap(it),bt.has("WEBGL_multisampled_render_to_texture")===!1){let X=!1;for(let V=0,j=he.length;V<j;V++){let we=he[V],Ce=we.object,Ae=we.geometry,ot=we.material,Oe=we.group;if(ot.side===si&&Ce.layers.test(ye.layers)){let Rt=ot.side;ot.side=Ti,ot.needsUpdate=!0,dt(Ce,be,ye,Ae,ot,Oe),ot.side=Rt,ot.needsUpdate=!0,X=!0}}X===!0&&(z.updateMultisampleRenderTarget(it),z.updateRenderTargetMipmap(it))}M.setRenderTarget(Xe),M.setClearColor(ie,ue),k!==void 0&&(ye.viewport=k),M.toneMapping=E}function mn(C,he,be){let ye=he.isScene===!0?he.overrideMaterial:null;for(let le=0,it=C.length;le<it;le++){let ct=C[le],Xe=ct.object,E=ct.geometry,k=ye===null?ct.material:ye,X=ct.group;Xe.layers.test(be.layers)&&dt(Xe,he,be,E,k,X)}}function dt(C,he,be,ye,le,it){C.onBeforeRender(M,he,be,ye,le,it),C.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),le.onBeforeRender(M,he,be,ye,C,it),le.transparent===!0&&le.side===si&&le.forceSinglePass===!1?(le.side=Ti,le.needsUpdate=!0,M.renderBufferDirect(be,he,ye,le,C,it),le.side=Hs,le.needsUpdate=!0,M.renderBufferDirect(be,he,ye,le,C,it),le.side=si):M.renderBufferDirect(be,he,ye,le,C,it),C.onAfterRender(M,he,be,ye,le,it)}function Wt(C,he,be){he.isScene!==!0&&(he=ut);let ye=wt.get(C),le=h.state.lights,it=h.state.shadowsArray,ct=le.state.version,Xe=Q.getParameters(C,le.state,it,he,be),E=Q.getProgramCacheKey(Xe),k=ye.programs;ye.environment=C.isMeshStandardMaterial?he.environment:null,ye.fog=he.fog,ye.envMap=(C.isMeshStandardMaterial?J:w).get(C.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&C.envMap===null?he.environmentRotation:C.envMapRotation,k===void 0&&(C.addEventListener("dispose",Je),k=new Map,ye.programs=k);let X=k.get(E);if(X!==void 0){if(ye.currentProgram===X&&ye.lightsStateVersion===ct)return rn(C,Xe),X}else Xe.uniforms=Q.getUniforms(C),C.onBeforeCompile(Xe,M),X=Q.acquireProgram(Xe,E),k.set(E,X),ye.uniforms=Xe.uniforms;let V=ye.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(V.clippingPlanes=ze.uniform),rn(C,Xe),ye.needsLights=Tn(C),ye.lightsStateVersion=ct,ye.needsLights&&(V.ambientLightColor.value=le.state.ambient,V.lightProbe.value=le.state.probe,V.directionalLights.value=le.state.directional,V.directionalLightShadows.value=le.state.directionalShadow,V.spotLights.value=le.state.spot,V.spotLightShadows.value=le.state.spotShadow,V.rectAreaLights.value=le.state.rectArea,V.ltc_1.value=le.state.rectAreaLTC1,V.ltc_2.value=le.state.rectAreaLTC2,V.pointLights.value=le.state.point,V.pointLightShadows.value=le.state.pointShadow,V.hemisphereLights.value=le.state.hemi,V.directionalShadowMap.value=le.state.directionalShadowMap,V.directionalShadowMatrix.value=le.state.directionalShadowMatrix,V.spotShadowMap.value=le.state.spotShadowMap,V.spotLightMatrix.value=le.state.spotLightMatrix,V.spotLightMap.value=le.state.spotLightMap,V.pointShadowMap.value=le.state.pointShadowMap,V.pointShadowMatrix.value=le.state.pointShadowMatrix),ye.currentProgram=X,ye.uniformsList=null,X}function cn(C){if(C.uniformsList===null){let he=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(he.seq,C.uniforms)}return C.uniformsList}function rn(C,he){let be=wt.get(C);be.outputColorSpace=he.outputColorSpace,be.batching=he.batching,be.batchingColor=he.batchingColor,be.instancing=he.instancing,be.instancingColor=he.instancingColor,be.instancingMorph=he.instancingMorph,be.skinning=he.skinning,be.morphTargets=he.morphTargets,be.morphNormals=he.morphNormals,be.morphColors=he.morphColors,be.morphTargetsCount=he.morphTargetsCount,be.numClippingPlanes=he.numClippingPlanes,be.numIntersection=he.numClipIntersection,be.vertexAlphas=he.vertexAlphas,be.vertexTangents=he.vertexTangents,be.toneMapping=he.toneMapping}function yn(C,he,be,ye,le){he.isScene!==!0&&(he=ut),z.resetTextureUnits();let it=he.fog,ct=ye.isMeshStandardMaterial?he.environment:null,Xe=x===null?M.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:Qr,E=(ye.isMeshStandardMaterial?J:w).get(ye.envMap||ct),k=ye.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,X=!!be.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),V=!!be.morphAttributes.position,j=!!be.morphAttributes.normal,we=!!be.morphAttributes.color,Ce=ls;ye.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(Ce=M.toneMapping);let Ae=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,ot=Ae!==void 0?Ae.length:0,Oe=wt.get(ye),Rt=h.state.lights;if(pe===!0&&(Ne===!0||C!==b)){let hn=C===b&&ye.id===v;ze.setState(ye,C,hn)}let Ye=!1;ye.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Rt.state.version||Oe.outputColorSpace!==Xe||le.isBatchedMesh&&Oe.batching===!1||!le.isBatchedMesh&&Oe.batching===!0||le.isBatchedMesh&&Oe.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&Oe.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&Oe.instancing===!1||!le.isInstancedMesh&&Oe.instancing===!0||le.isSkinnedMesh&&Oe.skinning===!1||!le.isSkinnedMesh&&Oe.skinning===!0||le.isInstancedMesh&&Oe.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Oe.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Oe.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Oe.instancingMorph===!1&&le.morphTexture!==null||Oe.envMap!==E||ye.fog===!0&&Oe.fog!==it||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ze.numPlanes||Oe.numIntersection!==ze.numIntersection)||Oe.vertexAlphas!==k||Oe.vertexTangents!==X||Oe.morphTargets!==V||Oe.morphNormals!==j||Oe.morphColors!==we||Oe.toneMapping!==Ce||Oe.morphTargetsCount!==ot)&&(Ye=!0):(Ye=!0,Oe.__version=ye.version);let We=Oe.currentProgram;Ye===!0&&(We=Wt(ye,he,le));let $e=!1,St=!1,ht=!1,pt=We.getUniforms(),Nt=Oe.uniforms;if(nt.useProgram(We.program)&&($e=!0,St=!0,ht=!0),ye.id!==v&&(v=ye.id,St=!0),$e||b!==C){nt.buffers.depth.getReversed()?(De.copy(C.projectionMatrix),rm(De),am(De),pt.setValue(te,"projectionMatrix",De)):pt.setValue(te,"projectionMatrix",C.projectionMatrix),pt.setValue(te,"viewMatrix",C.matrixWorldInverse);let tt=pt.map.cameraPosition;tt!==void 0&&tt.setValue(te,Ze.setFromMatrixPosition(C.matrixWorld)),Ve.logarithmicDepthBuffer&&pt.setValue(te,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&pt.setValue(te,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,St=!0,ht=!0)}if(le.isSkinnedMesh){pt.setOptional(te,le,"bindMatrix"),pt.setOptional(te,le,"bindMatrixInverse");let hn=le.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),pt.setValue(te,"boneTexture",hn.boneTexture,z))}le.isBatchedMesh&&(pt.setOptional(te,le,"batchingTexture"),pt.setValue(te,"batchingTexture",le._matricesTexture,z),pt.setOptional(te,le,"batchingIdTexture"),pt.setValue(te,"batchingIdTexture",le._indirectTexture,z),pt.setOptional(te,le,"batchingColorTexture"),le._colorsTexture!==null&&pt.setValue(te,"batchingColorTexture",le._colorsTexture,z));let dn=be.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&W.update(le,be,We),(St||Oe.receiveShadow!==le.receiveShadow)&&(Oe.receiveShadow=le.receiveShadow,pt.setValue(te,"receiveShadow",le.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(Nt.envMap.value=E,Nt.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&he.environment!==null&&(Nt.envMapIntensity.value=he.environmentIntensity),St&&(pt.setValue(te,"toneMappingExposure",M.toneMappingExposure),Oe.needsLights&&Pn(Nt,ht),it&&ye.fog===!0&&ge.refreshFogUniforms(Nt,it),ge.refreshMaterialUniforms(Nt,ye,N,Te,h.state.transmissionRenderTarget[C.id]),Gr.upload(te,cn(Oe),Nt,z)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Gr.upload(te,cn(Oe),Nt,z),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&pt.setValue(te,"center",le.center),pt.setValue(te,"modelViewMatrix",le.modelViewMatrix),pt.setValue(te,"normalMatrix",le.normalMatrix),pt.setValue(te,"modelMatrix",le.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let hn=ye.uniformsGroups;for(let tt=0,Ut=hn.length;tt<Ut;tt++){let Dt=hn[tt];F.update(Dt,We),F.bind(Dt,We)}}return We}function Pn(C,he){C.ambientLightColor.needsUpdate=he,C.lightProbe.needsUpdate=he,C.directionalLights.needsUpdate=he,C.directionalLightShadows.needsUpdate=he,C.pointLights.needsUpdate=he,C.pointLightShadows.needsUpdate=he,C.spotLights.needsUpdate=he,C.spotLightShadows.needsUpdate=he,C.rectAreaLights.needsUpdate=he,C.hemisphereLights.needsUpdate=he}function Tn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(C,he,be){wt.get(C.texture).__webglTexture=he,wt.get(C.depthTexture).__webglTexture=be;let ye=wt.get(C);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=be===void 0,ye.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,he){let be=wt.get(C);be.__webglFramebuffer=he,be.__useDefaultFramebuffer=he===void 0},this.setRenderTarget=function(C,he=0,be=0){x=C,P=he,q=be;let ye=!0,le=null,it=!1,ct=!1;if(C){let E=wt.get(C);if(E.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(te.FRAMEBUFFER,null),ye=!1;else if(E.__webglFramebuffer===void 0)z.setupRenderTarget(C);else if(E.__hasExternalTextures)z.rebindTextures(C,wt.get(C.texture).__webglTexture,wt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let V=C.depthTexture;if(E.__boundDepthTexture!==V){if(V!==null&&wt.has(V)&&(C.width!==V.image.width||C.height!==V.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(C)}}let k=C.texture;(k.isData3DTexture||k.isDataArrayTexture||k.isCompressedArrayTexture)&&(ct=!0);let X=wt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(X[he])?le=X[he][be]:le=X[he],it=!0):C.samples>0&&z.useMultisampledRTT(C)===!1?le=wt.get(C).__webglMultisampledFramebuffer:Array.isArray(X)?le=X[be]:le=X,T.copy(C.viewport),I.copy(C.scissor),U=C.scissorTest}else T.copy(re).multiplyScalar(N).floor(),I.copy(O).multiplyScalar(N).floor(),U=me;if(nt.bindFramebuffer(te.FRAMEBUFFER,le)&&ye&&nt.drawBuffers(C,le),nt.viewport(T),nt.scissor(I),nt.setScissorTest(U),it){let E=wt.get(C.texture);te.framebufferTexture2D(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,te.TEXTURE_CUBE_MAP_POSITIVE_X+he,E.__webglTexture,be)}else if(ct){let E=wt.get(C.texture),k=he||0;te.framebufferTextureLayer(te.FRAMEBUFFER,te.COLOR_ATTACHMENT0,E.__webglTexture,be||0,k)}v=-1},this.readRenderTargetPixels=function(C,he,be,ye,le,it,ct){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ct!==void 0&&(Xe=Xe[ct]),Xe){nt.bindFramebuffer(te.FRAMEBUFFER,Xe);try{let E=C.texture,k=E.format,X=E.type;if(!Ve.textureFormatReadable(k)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(X)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}he>=0&&he<=C.width-ye&&be>=0&&be<=C.height-le&&te.readPixels(he,be,ye,le,ve.convert(k),ve.convert(X),it)}finally{let E=x!==null?wt.get(x).__webglFramebuffer:null;nt.bindFramebuffer(te.FRAMEBUFFER,E)}}},this.readRenderTargetPixelsAsync=async function(C,he,be,ye,le,it,ct){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=wt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ct!==void 0&&(Xe=Xe[ct]),Xe){let E=C.texture,k=E.format,X=E.type;if(!Ve.textureFormatReadable(k))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(X))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(he>=0&&he<=C.width-ye&&be>=0&&be<=C.height-le){nt.bindFramebuffer(te.FRAMEBUFFER,Xe);let V=te.createBuffer();te.bindBuffer(te.PIXEL_PACK_BUFFER,V),te.bufferData(te.PIXEL_PACK_BUFFER,it.byteLength,te.STREAM_READ),te.readPixels(he,be,ye,le,ve.convert(k),ve.convert(X),0);let j=x!==null?wt.get(x).__webglFramebuffer:null;nt.bindFramebuffer(te.FRAMEBUFFER,j);let we=te.fenceSync(te.SYNC_GPU_COMMANDS_COMPLETE,0);return te.flush(),await sm(te,we,4),te.bindBuffer(te.PIXEL_PACK_BUFFER,V),te.getBufferSubData(te.PIXEL_PACK_BUFFER,0,it),te.deleteBuffer(V),te.deleteSync(we),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,he=null,be=0){C.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),he=arguments[0]||null,C=arguments[1]);let ye=Math.pow(2,-be),le=Math.floor(C.image.width*ye),it=Math.floor(C.image.height*ye),ct=he!==null?he.x:0,Xe=he!==null?he.y:0;z.setTexture2D(C,0),te.copyTexSubImage2D(te.TEXTURE_2D,be,0,0,ct,Xe,le,it),nt.unbindTexture()},this.copyTextureToTexture=function(C,he,be=null,ye=null,le=0){C.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,C=arguments[1],he=arguments[2],le=arguments[3]||0,be=null);let it,ct,Xe,E,k,X,V,j,we,Ce=C.isCompressedTexture?C.mipmaps[le]:C.image;be!==null?(it=be.max.x-be.min.x,ct=be.max.y-be.min.y,Xe=be.isBox3?be.max.z-be.min.z:1,E=be.min.x,k=be.min.y,X=be.isBox3?be.min.z:0):(it=Ce.width,ct=Ce.height,Xe=Ce.depth||1,E=0,k=0,X=0),ye!==null?(V=ye.x,j=ye.y,we=ye.z):(V=0,j=0,we=0);let Ae=ve.convert(he.format),ot=ve.convert(he.type),Oe;he.isData3DTexture?(z.setTexture3D(he,0),Oe=te.TEXTURE_3D):he.isDataArrayTexture||he.isCompressedArrayTexture?(z.setTexture2DArray(he,0),Oe=te.TEXTURE_2D_ARRAY):(z.setTexture2D(he,0),Oe=te.TEXTURE_2D),te.pixelStorei(te.UNPACK_FLIP_Y_WEBGL,he.flipY),te.pixelStorei(te.UNPACK_PREMULTIPLY_ALPHA_WEBGL,he.premultiplyAlpha),te.pixelStorei(te.UNPACK_ALIGNMENT,he.unpackAlignment);let Rt=te.getParameter(te.UNPACK_ROW_LENGTH),Ye=te.getParameter(te.UNPACK_IMAGE_HEIGHT),We=te.getParameter(te.UNPACK_SKIP_PIXELS),$e=te.getParameter(te.UNPACK_SKIP_ROWS),St=te.getParameter(te.UNPACK_SKIP_IMAGES);te.pixelStorei(te.UNPACK_ROW_LENGTH,Ce.width),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ce.height),te.pixelStorei(te.UNPACK_SKIP_PIXELS,E),te.pixelStorei(te.UNPACK_SKIP_ROWS,k),te.pixelStorei(te.UNPACK_SKIP_IMAGES,X);let ht=C.isDataArrayTexture||C.isData3DTexture,pt=he.isDataArrayTexture||he.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let Nt=wt.get(C),dn=wt.get(he),hn=wt.get(Nt.__renderTarget),tt=wt.get(dn.__renderTarget);nt.bindFramebuffer(te.READ_FRAMEBUFFER,hn.__webglFramebuffer),nt.bindFramebuffer(te.DRAW_FRAMEBUFFER,tt.__webglFramebuffer);for(let Ut=0;Ut<Xe;Ut++)ht&&te.framebufferTextureLayer(te.READ_FRAMEBUFFER,te.COLOR_ATTACHMENT0,wt.get(C).__webglTexture,le,X+Ut),C.isDepthTexture?(pt&&te.framebufferTextureLayer(te.DRAW_FRAMEBUFFER,te.COLOR_ATTACHMENT0,wt.get(he).__webglTexture,le,we+Ut),te.blitFramebuffer(E,k,it,ct,V,j,it,ct,te.DEPTH_BUFFER_BIT,te.NEAREST)):pt?te.copyTexSubImage3D(Oe,le,V,j,we+Ut,E,k,it,ct):te.copyTexSubImage2D(Oe,le,V,j,we+Ut,E,k,it,ct);nt.bindFramebuffer(te.READ_FRAMEBUFFER,null),nt.bindFramebuffer(te.DRAW_FRAMEBUFFER,null)}else pt?C.isDataTexture||C.isData3DTexture?te.texSubImage3D(Oe,le,V,j,we,it,ct,Xe,Ae,ot,Ce.data):he.isCompressedArrayTexture?te.compressedTexSubImage3D(Oe,le,V,j,we,it,ct,Xe,Ae,Ce.data):te.texSubImage3D(Oe,le,V,j,we,it,ct,Xe,Ae,ot,Ce):C.isDataTexture?te.texSubImage2D(te.TEXTURE_2D,le,V,j,it,ct,Ae,ot,Ce.data):C.isCompressedTexture?te.compressedTexSubImage2D(te.TEXTURE_2D,le,V,j,Ce.width,Ce.height,Ae,Ce.data):te.texSubImage2D(te.TEXTURE_2D,le,V,j,it,ct,Ae,ot,Ce);te.pixelStorei(te.UNPACK_ROW_LENGTH,Rt),te.pixelStorei(te.UNPACK_IMAGE_HEIGHT,Ye),te.pixelStorei(te.UNPACK_SKIP_PIXELS,We),te.pixelStorei(te.UNPACK_SKIP_ROWS,$e),te.pixelStorei(te.UNPACK_SKIP_IMAGES,St),le===0&&he.generateMipmaps&&te.generateMipmap(Oe),nt.unbindTexture()},this.copyTextureToTexture3D=function(C,he,be=null,ye=null,le=0){return C.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),be=arguments[0]||null,ye=arguments[1]||null,C=arguments[2],he=arguments[3],le=arguments[4]||0),Ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,he,be,ye,le)},this.initRenderTarget=function(C){wt.get(C).__webglFramebuffer===void 0&&z.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?z.setTextureCube(C,0):C.isData3DTexture?z.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?z.setTexture2DArray(C,0):z.setTexture2D(C,0),nt.unbindTexture()},this.resetState=function(){P=0,q=0,x=null,nt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=xn._getDrawingBufferColorSpace(e),n.unpackColorSpace=xn._getUnpackColorSpace()}};var tl=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Kn=class extends pn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Cs=class extends Vs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new un(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new Me,il=new Me,kf=new $n,Aa=new za,Po=new dr,gc=new Me,Pf=new Me,Ws=class extends Ii{constructor(e=new bn,n=new Cs){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)nl.fromBufferAttribute(n,s-1),il.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new Rn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;kf.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(kf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){let h=f.getX(y),R=f.getX(y+1),S=zo(this,e,Aa,l,h,R);S&&n.push(S)}if(this.isLineLoop){let y=f.getX(g-1),m=f.getX(p),h=zo(this,e,Aa,l,y,m);h&&n.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){let h=zo(this,e,Aa,l,y,y+1);h&&n.push(h)}if(this.isLineLoop){let y=zo(this,e,Aa,l,g-1,p);y&&n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zo(t,e,n,i,s,r){let a=t.geometry.attributes.position;if(nl.fromBufferAttribute(a,s),il.fromBufferAttribute(a,r),n.distanceSqToSegment(nl,il,gc,Pf)>i)return;gc.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(gc);if(!(l<e.near||l>e.far))return{distance:l,point:Pf.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var zf=new Me,If=new Me,hs=class extends Ws{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)zf.fromBufferAttribute(n,s),If.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+zf.distanceTo(If);e.setAttribute("lineDistance",new Rn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yh=class extends Vs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new un(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lf=new $n,_h=new za,Io=new dr,Lo=new Me,Na=class extends Ii{constructor(e=new bn,n=new yh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Lf.copy(s).invert(),_h.copy(e.ray).applyMatrix4(Lf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,y=p;g<y;g++){let m=c.getX(g);Lo.fromBufferAttribute(d,m),Nf(Lo,m,l,s,e,n,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,y=p;g<y;g++)Lo.fromBufferAttribute(d,g),Nf(Lo,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nf(t,e,n,i,s,r,a){let o=_h.distanceSqToPoint(t);if(o<n){let l=new Me;_h.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function No(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function Qx(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var jr=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wh=class extends jr{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=e,o=2*n-i;break;case Nu:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:a=e,l=2*i-n;break;case Nu:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),y=g*g,m=y*g,h=-u*m+2*u*y-u*g,R=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,S=(-1-p)*m+(1.5+p)*y+.5*g,M=p*m-p*y;for(let G=0;G!==o;++G)r[G]=h*a[f+G]+R*a[c+G]+S*a[l+G]+M*a[d+G];return r}},Mh=class extends jr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-n)/(s-n),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},Sh=class extends jr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ji=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(n,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Sh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new wh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case Ho:n=this.InterpolantFactoryMethodDiscrete;break;case nh:n=this.InterpolantFactoryMethodLinear;break;case Hl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ho;case this.InterpolantFactoryMethodLinear:return nh;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Qx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Hl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let y=n[d+g];if(y!==n[u+g]||y!==n[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)n[u+p]=n[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=nh;var pr=class extends Ji{constructor(e,n,i){super(e,n,i)}};pr.prototype.ValueTypeName="bool";pr.prototype.ValueBufferType=Array;pr.prototype.DefaultInterpolation=Ho;pr.prototype.InterpolantFactoryMethodLinear=void 0;pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eh=class extends Ji{};Eh.prototype.ValueTypeName="color";var Th=class extends Ji{};Th.prototype.ValueTypeName="number";var Ah=class extends jr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let f=c+o;c!==f;c+=4)cs.slerpFlat(r,0,a,c-o,a,c,l);return r}},sl=class extends Ji{InterpolantFactoryMethodLinear(e){return new Ah(this.times,this.values,this.getValueSize(),e)}};sl.prototype.ValueTypeName="quaternion";sl.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends Ji{constructor(e,n,i){super(e,n,i)}};mr.prototype.ValueTypeName="string";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=Ho;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rh=class extends Ji{};Rh.prototype.ValueTypeName="vector";var Ch=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},eb=new Ch,kh=class{constructor(e){this.manager=e!==void 0?e:eb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};kh.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends bn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=Uf();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function Uf(){return performance.now()}var $h="\\[\\]\\.:\\/",tb=new RegExp("["+$h+"]","g"),Vh="[^"+$h+"]",nb="[^"+$h.replace("\\.","")+"]",ib=/((?:WC+[\/:])*)/.source.replace("WC",Vh),sb=/(WCOD+)?/.source.replace("WCOD",nb),rb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vh),ab=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vh),ob=new RegExp("^"+ib+sb+rb+ab+"$"),lb=["material","materials","bones","map"],Ph=class{constructor(e,n,i){let s=i||Hn.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},Hn=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tb,"")}static parseTrackName(e){let n=ob.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Hn.Composite=Ph;Hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Hn.prototype.GetterByBindingType=[Hn.prototype._getValue_direct,Hn.prototype._getValue_array,Hn.prototype._getValue_arrayElement,Hn.prototype._getValue_toArray];Hn.prototype.SetterByBindingTypeAndVersioning=[[Hn.prototype._setValue_direct,Hn.prototype._setValue_direct_setNeedsUpdate,Hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Hn.prototype._setValue_array,Hn.prototype._setValue_array_setNeedsUpdate,Hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Hn.prototype._setValue_arrayElement,Hn.prototype._setValue_arrayElement_setNeedsUpdate,Hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Hn.prototype._setValue_fromArray,Hn.prototype._setValue_fromArray_setNeedsUpdate,Hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zy=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},cb=new La(-1,1,1,-1,0,1),Wh=class extends bn{constructor(){super(),this.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rn([0,2,0,0,2,0],2))}},hb=new Wh,na=class{constructor(e){this._mesh=new _n(hb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,cb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ia=class extends ji{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof nn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ea.clone(e.uniforms),this.material=new nn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new na(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Da=class extends ji{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends ji{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Jt);this._width=i.width,this._height=i.height,n=new ci(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ia(hl),this.copyPass.material.blending=os,this.clock=new rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Da!==void 0&&(a instanceof Da?i=!0:a instanceof ul&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dl=class extends ji{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new un}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var rd={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new un(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var sa=class t extends ji{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Jt(e.x,e.y):new Jt(256,256),this.clearColor=new un(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ci(r,a,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new ci(r,a,{type:Li});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new ci(r,a,{type:Li});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=rd;this.highPassUniforms=ea.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new nn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Jt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new Me(1,1,1),new Me(1,1,1),new Me(1,1,1),new Me(1,1,1),new Me(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=hl;this.copyUniforms=ea.clone(f.uniforms),this.blendMaterial=new nn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new un,this.oldClearAlpha=1,this.basic=new Yr,this.fsQuad=new na(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Jt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new nn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Jt(.5,.5)},direction:{value:new Jt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new nn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};sa.BlurDirectionX=new Jt(1,0);sa.BlurDirectionY=new Jt(0,1);var ml=`
float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rsch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return rsch(p)*.55+rsch(p*2.13+7.1)*.3+rsch(p*4.31+3.7)*.15; }`,cd="float saat=aDat.w; float m=clamp(uMorph*1.5-saat*.5,0.,1.); m=m*m*(3.-2.*m);",ub=`
attribute vec3 aPos; attribute vec4 aAlt; attribute vec4 aDat; attribute vec2 aZust; attribute float aIdx; attribute vec4 aNah;
uniform float uNahM,uT,uNow,uMorph,uDpr,uDefokus,uSel,uNah,uBlitz,uStern,uLeben,uHiRepo,uMass,uTon,uAndere; uniform vec2 uRes; uniform vec3 uSchatt; uniform vec3 uFarben[64]; uniform vec4 uSchutz[3];
varying vec2 vUv; varying vec3 vFarbe; varying vec4 vP; varying float vKreis;
// age is the axis of warmth: fresh blue-white, then white, gold, orange, old glowing red
vec3 alterFarbe(float a){ float l=log2(1.+a);
  vec3 c=mix(vec3(.5,.72,1.),vec3(1.,.98,.95),smoothstep(.8,3.6,l)); c=mix(c,vec3(1.,.84,.46),smoothstep(4.3,6.4,l));
  c=mix(c,vec3(1.,.5,.16),smoothstep(6.9,8.3,l)); return mix(c,vec3(.96,.2,.08),smoothstep(8.7,9.9,l)); }
void main(){ ${cd}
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
  vFarbe=f*hell*sicht*wahl*teil*schatt*mix(frei,1.,ich); }`,fb=`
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
  gl_FragColor=vec4(mix(vFarbe,vec3(dot(vFarbe,vec3(.33))),kern*.5)*licht,1.); }`,db=`
attribute vec3 aPos; attribute vec4 aAlt; attribute vec3 aEnd; attribute vec3 aMit; attribute vec4 aDat; attribute vec4 aNah;
uniform float uNahM,uLo,uHi,uNow,uMorph,uFluss,uDpr,uSel,uNah,uDefokus,uMenge,uFarbart,uHiTag,uHiQ,uLeben,uBeitrag,uBeitragQ,uMass,uSpaet,uKorn,uKornH;
uniform vec3 uFarben[64]; uniform vec3 uQ[5];
varying vec3 vC; varying float vGross;
void main(){ ${cd}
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
  if(da<.5) gl_Position=vec4(2.,2.,2.,1.); }`,pb="varying vec3 vC; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*smoothstep(1.,.25,r),1.); }",mb=`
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
  vK=da*wahl*nahe*uGas*abs(aInf.w)*(aInf.w<0.?uSchleier*(1.-m):1.)*mix(1.,aAltH,m)*(1.+mn*.8); /* aInf.w below 0: veils above and below the disc, only up close */ vC=f*vK*.085; if(da*uGas<.001||vK<.0004) gl_Position=vec4(2.,2.,2.,1.); }`,gb=`
varying vec2 vUv; varying vec3 vC; varying float vS; varying float vK; uniform float uNow,uLeben,uDunkel,uFein; ${ml}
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
  if(uDunkel>.5) gl_FragColor=vec4(vec3(1.-min(.6,exp(-r*r*3.)*smoothstep(1.,.4,r)*(.1+1.6*n*n)*vK*1.5)),1.); else gl_FragColor=vec4(vC*a,1.); }`,vb=`
varying vec2 vP; uniform float uKern,uNow,uLeben,uMorph,uRand; ${ml}
void main(){ float r=length(vP), w=atan(vP.y,vP.x);
  float sp=fbm(vec2(w*2.2-log(1.+r*.03)*8.+uNow*.004*uLeben,r*.09));
  float I=exp(-r/3.4)*.9+exp(-r/10.)*.34*(.5+.9*sp)+exp(-r/36.)*.06*(.2+1.5*sp*sp);
  vec3 c=mix(vec3(1.,.93,.78),vec3(1.,.5,.2),smoothstep(0.,26.,r)); c=mix(c,vec3(.45,.55,.9),smoothstep(30.,80.,r));
  gl_FragColor=vec4(c*I*uKern*smoothstep(uRand+8.,uRand-6.,r)*(1.-uMorph),1.); }`,xb=`varying vec2 vUv; uniform float uHell; void main(){ float r=length(vUv); if(r>1.) discard;
  float I=exp(-r*r*60.)*1.1+.05/(1.+r*r*30.)*smoothstep(1.,.5,r); gl_FragColor=vec4(mix(vec3(1.,.72,.4),vec3(1.,.93,.8),exp(-r*r*40.))*I*uHell,1.); }`,bb="attribute float aH; uniform float uDpr,uHell; varying float vH; void main(){ vH=aH*uHell; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=(1.+aH*1.1)*uDpr; }",yb="varying float vH; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.5,.56,.7)*vH*smoothstep(1.,.3,r),1.); }",_b=`
attribute vec2 aInfo; uniform float uT,uSel,uMorph,uStark,uNaheL; uniform vec3 uFarben[64]; varying vec3 vC;
void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  float gross=step(50.,aInfo.y), rp=aInfo.y-gross*100.;
  float a=step(aInfo.x,uT)*(abs(uSel-rp)<.5?uStark*(1.-gross*.4):uSel<-.5?uStark*(1.-gross):0.)*(1.-smoothstep(0.,.25,uMorph));
  // up close the chains step back: the coarse strokes of large repositories vanish entirely, they would only be long lines across the picture there
  a*=mix(1.,gross>.5?0.:.4,uNaheL);
  vC=mix(vec3(.85,.9,1.),uFarben[int(rp+.5)],.6)*a; }`,ad="varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }",wb="attribute vec3 aC; uniform float uA; varying vec3 vC; void main(){ vC=aC*uA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",pl="attribute float aRad; attribute float aV; varying float vRad; varying float vV; void main(){ vRad=aRad; vV=aV; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Mb=`
varying float vRad; varying float vV; uniform float uHell,uRadJetzt,uRad0,uDr,uRadA,uRadE; ${ml}
void main(){ float h=(vRad-uRad0)/uDr, f=abs(fract(h+.5)-.5), fw=max(fwidth(h),1e-4);
  float lang=mod(floor(h+.5),3.)<.5?.8:.42, strich=(1.-smoothstep(fw*.7,fw*1.7,f))*step(vV,lang)*smoothstep(0.,.05,vV);
  float kante=smoothstep(.07,0.,vV)*1.25+smoothstep(.94,1.,vV)*.3;
  // brushed like the metal of the time wheel: fine strokes along the rim, some shine on top
  float zug=rsch(vec2(vRad*2.2,vV*52.))*.6+rsch(vec2(vRad*.7+4.,vV*17.))*.4, grund=.03+.055*zug+.07*(1.-vV)*(1.-vV);
  // what has not happened yet is not engraved: only a dashed edge
  float spaeter=smoothstep(uRadJetzt-.02,uRadJetzt+.02,vRad);
  float I=mix(grund+kante+strich*.95,smoothstep(.07,0.,vV)*.55*step(.5,fract(h*6.)),spaeter);
  float ende=smoothstep(uRadA,uRadA+.3,vRad)*smoothstep(uRadE,uRadE-.4,vRad);
  gl_FragColor=vec4(vec3(.8,.87,1.)*I*ende*uHell,1.); }`,Sb="varying float vRad; varying float vV; uniform float uHell; uniform vec4 uK; void main(){ float in1=step(uK.x,vRad)*step(vRad,uK.y), in2=step(uK.z,vRad)*step(vRad,uK.w); if(in1+in2<.5) discard; gl_FragColor=vec4(vec3(.9,.93,1.)*uHell*mix(.55,1.,in2),1.); }",od=`
varying float vRad; varying float vV; uniform float uStufe,uHell,uNow,uRadJetzt,uLeben,uRadK,uDr,uArt; ${ml}
void main(){ float dh=(vRad-uRadK)/uDr; if(dh<0.) discard;
  float fein=pow(rsch(vec2(dh*7.,1.7)),2.2), grob=rsch(vec2(dh*1.3,3.)), zug=rsch(vec2(dh*4.,vV*3.-uNow*.22*uLeben));
  float luecke=uStufe<2.5?smoothstep(.34,.58,grob):1.;
  float aus=exp(-dh*.36)*smoothstep(0.,.1,dh)*smoothstep(uRadJetzt+.06,uRadJetzt-.3,vRad);
  float I;
  if(uArt<.5){ float hoch=smoothstep(0.,.06,vV)*(.55+.45*vV); I=uStufe<1.5?.06*exp(-dh*.5)*hoch:(.03+fein*luecke*(uStufe<2.5?.3:.5)*(.7+.5*zug))*hoch; }
  else { float quer=smoothstep(1.,.05,abs(vV*2.-1.)); I=(uStufe<1.5?.08:(uStufe<2.5?.24:.38)*(.55+.45*luecke)*(.75+.35*zug))*quer; }
  vec3 c=mix(vec3(1.,.93,.8),vec3(.62,.78,1.),smoothstep(0.,4.,dh));
  gl_FragColor=vec4(c*I*aus*uHell,1.); }`,ld="uniform float uGr; varying vec2 vUv; void main(){ vUv=position.xy; vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.); mv.xy+=position.xy*uGr; gl_Position=projectionMatrix*mv; }",Eb=`
varying vec2 vUv; uniform float uScharf,uHell;
void main(){ float r=length(vUv); if(r>1.) discard; float w=mix(.78,.012,uScharf), rho=mix(.12,.2,uScharf);
  float a=mix(exp(-r*r*5.5),1.-smoothstep(rho-w*.25,rho+w,r),smoothstep(0.,.3,uScharf))*smoothstep(1.,.8,r);
  float sp=step(.95,uScharf); vec2 q=abs(vUv);
  float gl=sp*(exp(-q.y*60.)*exp(-q.x*q.x*6.5)+exp(-q.x*60.)*exp(-q.y*q.y*6.5))*.6+sp*.05/(1.+r*r*30.)*smoothstep(1.,.6,r);
  gl_FragColor=vec4(vec3(1.,.92,.78)*(a+gl)*uHell,1.); }`,Tb=`
varying vec2 vUv; uniform float uNow,uHell,uLeben;
void main(){ float r=length(vUv); if(r>1.) discard; float I=0.;
  for(int i=0;i<3;i++){ float ph=fract(uNow*.22*uLeben+float(i)/3.); float w=.01+ph*.025; I+=exp(-pow((r-ph*.96)/w,2.))*(1.-ph)*(1.-ph)*1.4; }
  I+=.1/(1.+r*r*50.)*smoothstep(1.,.5,r); gl_FragColor=vec4(vec3(.62,.82,1.)*I*uHell,1.); }`,Ab=`
uniform sampler2D tDiffuse; uniform float uZeit,uCA,uVig,uBel; varying vec2 vUv;
float hsh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uZeit)*43758.5453); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec2 c=vUv-.5; float d=dot(c,c); vec2 v=c*d*uCA;
  vec3 col=vec3(texture2D(tDiffuse,vUv+v).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-v).b);
  col*=uBel*(1.-uVig*smoothstep(.12,.62,d));
  col=pow(aces(col),vec3(1./2.2)); col+=(hsh(gl_FragCoord.xy)-.5)/255.*1.6;
  gl_FragColor=vec4(col,1.); }`;var yi=(t,e,n)=>Math.min(n,Math.max(e,t));function hd(t,e,n){let i=new el({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!i.capabilities.isWebGL2)throw new Error("kein WebGL 2");i.setClearColor(0,1),i.toneMapping=ls,i.info.autoReset=!1;let s=new tl,r=new xi(38,1,.5,6e3),a={blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0},o=Nn.map(Y=>new Me(...Y)),l=_a.map(Y=>new Me(...Y)),c={uT:{value:0},uNow:{value:0},uMorph:{value:0},uDpr:{value:1},uDefokus:{value:0},uSel:{value:-1},uNah:{value:260},uRes:{value:new Jt(1,1)},uBlitz:{value:1},uStern:{value:-1},uSchutz:{value:[new kn(9,9,9,9),new kn(9,9,9,9),new kn(9,9,9,9)]},uNahM:{value:0},uAndere:{value:.1},uTon:{value:.5},uMass:{value:1},uLeben:{value:1},uHiRepo:{value:-1},uSchatt:{value:new Me(-1,0,0)},uFarben:{value:o}},f=new Gs(2,2),d=new pn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),u=Y=>{let Re=new us;return Re.setAttribute("position",d),Re.setIndex([0,1,2,0,2,3]),Re.instanceCount=Y,Re},p=9,g=()=>(p=p*1664525+1013904223>>>0,p/4294967296),y=()=>Math.sqrt(-2*Math.log(g()+1e-9))*Math.cos(6.2831853*g()),m=e.sterne.length,h=u(m),R=new Float32Array(m*3),S=new Float32Array(m*4),M=new Float32Array(m*4),G=new Float32Array(m*2),P=new Float32Array(m);e.sterne.forEach((Y,Re)=>{R.set(Y.pos,Re*3),S.set([...Y.pos,1],Re*4),M.set([e.tagRel(Y.t),Y.repo,Y.klasse,Y.saat],Re*4),G.set([-99,0],Re*2),P[Re]=Re});let q=new Kn(S,4),x=new Kn(G,2);h.setAttribute("aPos",new Kn(R,3)),h.setAttribute("aAlt",q),h.setAttribute("aDat",new Kn(M,4)),h.setAttribute("aZust",x),h.setAttribute("aIdx",new Kn(P,1));let v=new _n(h,new nn({vertexShader:ub,fragmentShader:fb,uniforms:c,...a}));v.frustumCulled=!1,v.renderOrder=9;let b=e.koerner.length,T=new bn,I=new Float32Array(b*3),U=new Float32Array(b*4),ie=new Float32Array(b*3),ue=new Float32Array(b*3),se=new Float32Array(b*4);e.koerner.forEach((Y,Re)=>{I.set(Y.pos,Re*3),U.set([...Y.pos,1],Re*4),se.set([Y.tag,Y.repo,Y.quelle,Y.saat],Re*4)});let Te=new pn(U,4),N=new pn(ie,3),B=new pn(ue,3);T.setAttribute("position",new pn(I,3)),T.setAttribute("aPos",new pn(I,3)),T.setAttribute("aAlt",Te),T.setAttribute("aEnd",N),T.setAttribute("aMit",B),T.setAttribute("aDat",new pn(se,4));let ee={...c,uLo:{value:0},uHi:{value:0},uFluss:{value:0},uMenge:{value:1},uFarbart:{value:0},uHiTag:{value:-1},uHiQ:{value:-1},uBeitrag:{value:0},uBeitragQ:{value:e.ereignis.kand[0]?e.ereignis.kand[0].quelleNr:-1},uSpaet:{value:0},uKorn:{value:1},uKornH:{value:1},uQ:{value:l}},re=new Na(T,new nn({vertexShader:db,fragmentShader:pb,uniforms:ee,...a}));re.frustumCulled=!1,re.renderOrder=5;let O={uT:c.uT,uNow:c.uNow,uMorph:c.uMorph,uSel:c.uSel,uLeben:c.uLeben,uFarben:c.uFarben,uAndere:c.uAndere,uNahM:c.uNahM,uGas:{value:1},uMenge:{value:1},uDunkel:{value:0},uFein:{value:0},uSchleier:{value:0}};function me(Y,Re){let _e=[],Ge=[],je=[],et=[];for(let Gt of e.repos){if(!Gt.sterne.length)continue;let ui=Math.round(Y(Gt));for(let Fn=0;Fn<ui;Fn++){let zn=Gt.sterne[Math.floor(g()*Gt.sterne.length)],Xn=zn.rad+y()*(Re?1.5:2.5)-(Re?1.2:0),ss=e.punkt(Gt,Math.max(3,Xn),zn.quer*.8+y()*Gt.breite*(Re?.5:.75)-(Re?Gt.breite*.9:0),y()*Gt.breite*(Re?.12:.32)*(1+1.6*Math.exp(-Xn/16))),Qt=Re?4+g()*8:(3.2+g()*g()*12)*(.4+.055*Math.sqrt(Math.min(Gt.n,600)))*(.75+Xn/160);_e.push(...ss),et.push(zn),Ge.push(e.tagRel(zn.t),Gt.i,Qt,Re?.5+g()*.5:.5+g()*.8),je.push(g())}if(!Re)for(let Fn=0;Fn<Math.round(4+.9*Math.sqrt(Gt.n));Fn++){let zn=Gt.sterne[Math.floor(g()*Gt.sterne.length)],Xn=e.punkt(Gt,Math.max(6,zn.rad+y()*4),zn.quer+y()*Gt.breite*1.6,(g()<.5?-1:1)*(5+g()*16));_e.push(...Xn),et.push(zn),Ge.push(e.tagRel(zn.t),Gt.i,12+g()*20,-(.3+g()*.4)),je.push(g())}}let At=u(je.length);At.setAttribute("aPos",new Kn(new Float32Array(_e),3)),At.setAttribute("aInf",new Kn(new Float32Array(Ge),4)),At.setAttribute("aSaat",new Kn(new Float32Array(je),1));let Et=new nn({vertexShader:mb,fragmentShader:gb,uniforms:Re?{...O,uDunkel:{value:1}}:O,depthTest:!1,depthWrite:!1,transparent:!0,...Re?{blending:zh,blendEquation:Ms,blendSrc:Ih,blendDst:Lh}:{blending:Yi}}),Vt=new Float32Array(je.length*4),kt=new Float32Array(je.length).fill(1);for(let Gt=0;Gt<je.length;Gt++)Vt.set([_e[Gt*3],_e[Gt*3+1],_e[Gt*3+2],1],Gt*4);At.setAttribute("aAlt",new Kn(Vt,4)),At.setAttribute("aAltH",new Kn(kt,1));let Ht=new _n(At,Et);return Ht.frustumCulled=!1,Ht.userData={quelle:et,p:_e,alt:Vt,altH:kt},Ht}let H=me(Y=>10+4.4*Math.pow(Math.min(Y.n,2e3),.7),!1);H.renderOrder=2;let pe=me(Y=>Y.n>60?2.4*Math.sqrt(Math.min(Y.n,2e3)):0,!0);pe.renderOrder=3;let Ne={uKern:{value:1},uNow:c.uNow,uLeben:c.uLeben,uMorph:{value:0},uRand:{value:100}},De=new _n(new Gs(260,260),new nn({vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:vb,uniforms:Ne,side:si,...a}));De.rotation.x=-Math.PI/2,De.renderOrder=1,De.frustumCulled=!1;let Qe=new _n(f,new nn({vertexShader:ld,fragmentShader:xb,uniforms:{uGr:{value:26},uHell:{value:1}},...a}));Qe.renderOrder=4,Qe.frustumCulled=!1;let Ze=2600,Ke=new Float32Array(Ze*3),ut=new Float32Array(Ze);for(let Y=0;Y<Ze;Y++){let Re=g()*2-1,_e=g()*6.2831853,Ge=Math.sqrt(1-Re*Re);Ke.set([2400*Ge*Math.cos(_e),2400*Re,2400*Ge*Math.sin(_e)],Y*3),ut[Y]=Math.pow(g(),3)*.75+.1}let _t=new bn;_t.setAttribute("position",new pn(Ke,3)),_t.setAttribute("aH",new pn(ut,1));let Ot={uDpr:c.uDpr,uHell:{value:1}},te=new Na(_t,new nn({vertexShader:bb,fragmentShader:yb,uniforms:Ot,...a}));te.frustumCulled=!1,te.renderOrder=0;let It=[],bt=[];for(let Y of e.repos){let Re=Y.sterne.length<=60,_e=Re?Y.sterne:(()=>{let Ge=[];for(let je=0;je<Y.sterne.length;je+=10){let et=Y.sterne.slice(je,je+10),At=[0,0];for(let kt of et)At[0]+=kt.pos[0]/et.length,At[1]+=kt.pos[2]/et.length;let Et=et[0],Vt=1e9;for(let kt of et){let Ht=(kt.pos[0]-At[0])**2+(kt.pos[2]-At[1])**2;Ht<Vt&&(Vt=Ht,Et=kt)}Ge.push({pos:Et.pos,t:et[et.length-1].t,sprung:Et.sprung})}return Ge})();for(let Ge=1;Ge<_e.length;Ge++){let je=_e[Ge-1],et=_e[Ge];(je.sprung||et.sprung)&&Y.i===e.ereignis.repo||!Re&&Math.hypot(je.pos[0]-et.pos[0],je.pos[2]-et.pos[2])>13||(It.push(...je.pos,...et.pos),bt.push(e.tagRel(et.t),Y.i+(Re?0:100),e.tagRel(et.t),Y.i+(Re?0:100)))}}let Ve=new bn;Ve.setAttribute("position",new Rn(It,3)),Ve.setAttribute("aInfo",new Rn(bt,2));let nt={uT:c.uT,uSel:c.uSel,uMorph:c.uMorph,uFarben:c.uFarben,uStark:{value:.1},uNaheL:{value:0}},Tt=new hs(Ve,new nn({vertexShader:_b,fragmentShader:ad,uniforms:nt,...a}));Tt.frustumCulled=!1,Tt.renderOrder=6;let wt=new bi,z=new Cs({color:12570879,opacity:0,...a}),w=[],J=[...Array.from({length:Math.max(0,new Date(Dn).getUTCFullYear()-new Date(e.E0).getUTCFullYear())},(Y,Re)=>new Date(e.E0).getUTCFullYear()+1+Re).map(Y=>[e.radius(Date.UTC(Y,0,1)),String(Y),1]),...[30,7,2].filter(Y=>Y<e.A/1.5).map(Y=>[e.radiusAlter(Y),ne.kurz(Dn-Y*864e5),0])].map(([Y,Re,_e])=>({rad:Y,name:Re,jahr:_e}));for(let{rad:Y,jahr:Re}of J){let _e=[];for(let Ge=0;Ge<=240;Ge++){let je=Ge/240*6.2831853;_e.push(Y*Math.cos(je),0,Y*Math.sin(je))}wt.add(new Ws(new bn().setAttribute("position",new Rn(_e,3)),Re?w[w.length]=new Cs({color:12570879,opacity:0,...a}):z))}let xe=16e3,Le=24e3,A=new bn,Q=new bn;for(let[Y,Re]of[[A,xe*2],[Q,Le*3]])Y.setAttribute("position",new pn(new Float32Array(Re*3),3)),Y.setAttribute("aC",new pn(new Float32Array(Re*3),3)),Y.setDrawRange(0,0);let ge={uA:{value:0}},Fe={vertexShader:wb,fragmentShader:ad,uniforms:ge,...a},at=new hs(A,new nn(Fe)),ze=new _n(Q,new nn({...Fe,side:si}));at.frustumCulled=ze.frustumCulled=!1,at.renderOrder=8,ze.renderOrder=7;function D(Y){for(let[Re,_e,Ge,je]of[[A,Y?Y.lp:[],Y?Y.lc:[],xe*6],[Q,Y?Y.fp:[],Y?Y.fc:[],Le*9]]){let et=Math.min(_e.length,je);Re.attributes.position.array.set(et<_e.length?_e.slice(0,et):_e),Re.attributes.aC.array.set(et<Ge.length?Ge.slice(0,et):Ge),Re.attributes.position.needsUpdate=Re.attributes.aC.needsUpdate=!0,Re.setDrawRange(0,et/3)}}let ae=e.ereignis,W=ae.da?e.repos[ae.repo]:null,K=new bi,Se=new bi;K.add(Se);let ve=Math.atan2(ae.mitte[2],ae.mitte[0]),He=[Math.cos(ve),Math.sin(ve)],F=30,Ie=96,fe=.45,L=ae.h0,ce=ae.h1,ke=36e5,Je=Y=>(((Y-ae.stunde(0))/ke-L)/(ce-L)*2-1)*fe,Be=Y=>((Y-L)/(ce-L)*2-1)*fe,gt=Be(1)-Be(0),Ue=(Y,Re=0,_e=0)=>{let Ge=F+Re,je=Ge*Math.sin(Y),et=Ie-(Ge*Math.cos(Y)-F);return[et*He[0]+je*He[1],_e,et*He[1]-je*He[0]]},xt=(Y,Re=Se)=>{let _e=new _n(f,new nn({vertexShader:ld,fragmentShader:Eb,uniforms:{uGr:{value:2},uScharf:{value:0},uHell:{value:0}},...a}));return _e.position.set(...Y),_e.frustumCulled=!1,_e.renderOrder=10,Re.add(_e),_e},Z={stern:[0,.45],reifO:[-.1,0],reifU:[-.7,-1.55],klammer:[-1.05,-2.9],marke:[-1.1,-3.05],stunde:[-.82,-1.7]},st={k0:4.7,k1:3.6},rt=new Float32Array(m*4);{let Y=-9,Re=0;for(let _e of W?W.sterne:[]){if(!_e.sprung)continue;let Ge=Je(_e.t);Re=Ge-Y<gt*.3?1-Re:0,Y=Ge,_e.nah=Ue(Ge,Re?.5:0,Z.stern[1]+(Re?.5:0)),rt.set([..._e.nah,1],_e.i*4)}}h.setAttribute("aNah",new Kn(rt,4));{let Y=new Float32Array(b*4),Re=_e=>(e.radius(ae.stunde(0))-_e)/(e.radius(ae.stunde(0))-e.radius(ae.stunde(1)))*ke+ae.stunde(0);e.koerner.forEach((_e,Ge)=>{if(!ae.da||_e.repo!==ae.repo||e.REC0+_e.tag*864e5!==ae.tag)return;let je=Math.min(ae.stunde(ce-.3),Math.max(ae.stunde(L+.2),Re(Math.hypot(_e.pos[0],_e.pos[2])))),et=_e.saat*7.13%1,At=_e.saat*29.3%1;Y.set([...Ue(Je(je),(et-.5)*1.6,.15+At*.6),1],Ge*4)}),T.setAttribute("aNah",new pn(Y,4))}for(let Y of[H,pe]){let Re=Y.userData.quelle,_e=new Float32Array(Re.length*4);Re.forEach((Ge,je)=>{if(!Ge.nah)return;let et=je*.618%1,At=je*.371%1;_e.set([...Ue(Je(Ge.t)+(et-.5)*.12,(At-.4)*9,.3+et*1.6),1],je*4)}),Y.geometry.setAttribute("aNah",new Kn(_e,4))}let Lt=(Y,Re,_e,Ge,je)=>{let et=[],At=[],Et=[],Vt=[];for(let Ht=0;Ht<=je;Ht++){let Gt=_e+(Ge-_e)*Ht/je,ui=Be(Gt);if(et.push(...Ue(ui,Y[0],Y[1]),...Ue(ui,Re[0],Re[1])),At.push(Gt,Gt),Et.push(0,1),Ht<je){let Fn=Ht*2;Vt.push(Fn,Fn+1,Fn+2,Fn+2,Fn+1,Fn+3)}}let kt=new bn;return kt.setAttribute("position",new Rn(et,3)),kt.setAttribute("aRad",new Rn(At,1)),kt.setAttribute("aV",new Rn(Et,1)),kt.setIndex(Vt),kt},Ft={uHell:{value:0},uRadJetzt:{value:200},uRad0:{value:0},uDr:{value:1},uRadA:{value:L},uRadE:{value:ce}},ln=new _n(Lt(Z.reifO,Z.reifU,L,ce,160),new nn({vertexShader:pl,fragmentShader:Mb,uniforms:Ft,side:si,...a}));ln.renderOrder=6,ln.frustumCulled=!1,Se.add(ln);let vn=new bi;Se.add(vn);let mn={uHell:{value:0},uK:{value:new kn(0,0,0,0)}};{let Y=[],Re=[],_e=[];for(let et=0;et<=260;et++){let At=L+(ce-L)*et/260;Y.push(...Ue(Be(At),...Z.klammer)),Re.push(At),_e.push(0)}let Ge=new bn;Ge.setAttribute("position",new Rn(Y,3)),Ge.setAttribute("aRad",new Rn(Re,1)),Ge.setAttribute("aV",new Rn(_e,1));let je=new Ws(Ge,new nn({vertexShader:pl,fragmentShader:Sb,uniforms:mn,...a}));je.renderOrder=6,je.frustumCulled=!1,vn.add(je)}let dt=new bn;dt.setAttribute("position",new pn(new Float32Array(30),3));let Wt=new hs(dt,new Cs({color:15133951,opacity:0,...a}));Wt.renderOrder=6,Wt.frustumCulled=!1,vn.add(Wt);let cn="",rn=[],yn=Y=>(Y-ae.stunde(0))/ke;function Pn(Y,Re,_e){let Ge=Re!=="k1",je=Ge?ae.kand[0]:ae.kand[1],et=!!je&&Y&&Y.stufe!=="offen",At=[et,Ge,_e.toFixed(3)].join("|");if(At===cn)return;cn=At;let Et=yn(ae.start)-.22,Vt=Math.min(_e+.05,ce-.1),kt=je?yn(je.t):0,Ht=.1;rn=et?Ge?[[Et,kt-Ht,"davor"],[kt+Ht,Vt,"danach"]]:[[kt+Ht,Vt,"danach"]]:[];let Gt=rn.find(Xn=>Xn[2]==="davor")||[0,0],ui=rn.find(Xn=>Xn[2]==="danach")||[0,0];mn.uK.value.set(Gt[0],Gt[1],ui[0],ui[1]);let Fn=dt.attributes.position.array;Fn.fill(0);let zn=0;for(let Xn of rn)for(let ss of[Xn[0],Xn[1]])Fn.set([...Ue(Be(ss),...Z.klammer),...Ue(Be(ss),Z.klammer[0],Z.klammer[1]+.42)],zn),zn+=6;dt.attributes.position.needsUpdate=!0,dt.setDrawRange(0,zn/3)}let Tn=new bn;Tn.setAttribute("position",new pn(new Float32Array(9),3));let C=new Ws(Tn,new Cs({color:16777215,opacity:0,...a}));C.renderOrder=7,C.frustumCulled=!1,Se.add(C);let he=-1,be=ae.kand.map(Y=>{let Re=Je(Y.t),_e=yn(Y.t),Ge=Ue(Re,0,st[Y.id]);Y.nah=Ge;let je=new Ws(new bn().setAttribute("position",new Rn([...Ge,...Ue(Re,...Z.reifO),...Ue(Re,...Z.reifU)],3)),new Cs({color:16773336,opacity:0,...a}));je.renderOrder=6,je.frustumCulled=!1,Se.add(je);let et=140,At=[],Et=[],Vt=[],kt=[];for(let zn=0;zn<=et;zn++){let Xn=_e+(ce-_e)*zn/et;if(At.push(...Ge,...Ue(Be(Xn),.2,.05)),Et.push(Xn,Xn),Vt.push(0,1),zn<et){let ss=zn*2;kt.push(ss,ss+1,ss+3)}}let Ht=new bn;Ht.setAttribute("position",new Rn(At,3)),Ht.setAttribute("aRad",new Rn(Et,1)),Ht.setAttribute("aV",new Rn(Vt,1)),Ht.setIndex(kt);let Gt={uStufe:{value:1},uHell:{value:0},uNow:c.uNow,uLeben:c.uLeben,uRadJetzt:{value:200},uRadK:{value:_e},uDr:{value:1},uArt:{value:0}},ui=new _n(Ht,new nn({vertexShader:pl,fragmentShader:od,uniforms:Gt,side:si,...a}));ui.renderOrder=4,ui.frustumCulled=!1,Se.add(ui);let Fn=new _n(Lt([1.5,.02],[-.1,.02],_e,ce,110),new nn({vertexShader:pl,fragmentShader:od,uniforms:{...Gt,uArt:{value:1}},side:si,...a}));return Fn.renderOrder=4,Fn.frustumCulled=!1,Se.add(Fn),{k:Y,lot:je,vorhang:ui,bahn:Fn,UL2:Gt,koerper:xt(Ge),hell:0,scharf:0,fh:0}}),ye=Ue(ae.da?Je(ae.start)-gt*.5:0,0,2.9),le={koerper:xt(ye),hell:0},it=new _n(new Gs(2,2),new nn({vertexShader:"varying vec2 vUv; void main(){ vUv=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Tb,uniforms:{uNow:c.uNow,uLeben:c.uLeben,uHell:{value:0}},side:si,...a}));it.rotation.x=-Math.PI/2,it.position.set(ae.mitte[0],.05,ae.mitte[2]),it.scale.setScalar(15),it.renderOrder=6,it.frustumCulled=!1,K.add(it),s.add(te,De,H,pe,Qe,re,Tt,wt,K,ze,at,v);let ct=new ci(4,4,{type:Li,depthBuffer:!1,samples:4}),Xe=new fl(i,ct),E=new sa(new Jt(4,4),.55,.62,1.15);E.separableBlurMaterials=[3,5,7,9,11].map((Y,Re)=>{E.separableBlurMaterials[Re].dispose();let _e=E.getSeperableBlurMaterial(Y*2),Ge=Y*.6;return _e.uniforms.gaussianCoefficients.value=Array.from({length:Y*2},(je,et)=>Math.exp(-.5*et*et/(Ge*Ge))),_e});let k=new ia({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uCA:{value:.004},uVig:{value:.5},uBel:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Ab});Xe.addPass(new dl(s,r)),Xe.addPass(E),Xe.addPass(k);let X={az:0,pol:.9,dist:260,x:0,y:0,z:0,sx:0,sy:0,fov:38},V={...X},j={...X},we={};for(let Y in X)we[Y]=0;let Ce=1.2,Ae={},ot=4.2,Oe=0,Rt=0,Ye=!1,We=1,$e=1,St=1,ht=2,pt=!1,Nt={az:0,pol:0,saz:0,spol:0},dn=Y=>Math.atan2(Math.sin(Y),Math.cos(Y));function hn(Y,Re,_e=4.2){if(Object.assign(j,Y),j.az=V.az+dn(j.az-V.az),ot=_e,Oe=Rt=0,pt=!1,Re||n()){Object.assign(V,j);for(let Ge in we)we[Ge]=0}}let tt=new $n,Ut=new $n,Dt=new kn,wn=new Me,Un=new Me;function Qn(Y){let Re=!0;if(Math.abs(Oe)+Math.abs(Rt)>1e-4){j.az+=Oe*Y,V.az+=Oe*Y,j.pol=V.pol=yi(V.pol+Rt*Y,.12,Ce);let et=Math.exp(-2.6*Y);Oe*=et,Rt*=et,Re=!1}for(let et in V){let At=j[et]-V[et];if(Math.abs(At)<1e-5&&Math.abs(we[et])<1e-5){V[et]=j[et],we[et]=0;continue}let Et=ot*((et==="x"||et==="y"||et==="z")&&j.dist<V.dist-1?1.8:1);we[et]+=(Et*Et*At-2*Et*we[et])*Y,V[et]+=we[et]*Y,Math.abs(At)>(et==="dist"||et==="sx"||et==="sy"?.05:5e-4)&&(Re=!1)}Nt.az+=(Nt.saz-Nt.az)*Math.min(1,Y*4),Nt.pol+=(Nt.spol-Nt.pol)*Math.min(1,Y*4);let _e=V.az+Nt.az,Ge=yi(V.pol+Nt.pol,.1,1.55),je=Math.sin(Ge);return r.position.set(V.x+V.dist*je*Math.cos(_e),V.y+V.dist*Math.cos(Ge),V.z+V.dist*je*Math.sin(_e)),r.lookAt(V.x,V.y,V.z),r.fov=V.fov,r.setViewOffset(We,$e,-V.sx*We,-V.sy*$e,We,$e),r.updateProjectionMatrix(),r.updateMatrixWorld(),tt.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(s.matrixWorld),Ut.copy(tt).invert(),Re}function wi(Y,Re,_e){return Dt.set(Y,Re,_e,1).applyMatrix4(tt),Dt.w<=0?null:[(Dt.x/Dt.w*.5+.5)*We,(.5-Dt.y/Dt.w*.5)*$e,Dt.w]}function Di(Y,Re){let _e=Y/We*2-1,Ge=1-Re/$e*2;if(wn.set(_e,Ge,-1).applyMatrix4(Ut),Un.set(_e,Ge,1).applyMatrix4(Ut).sub(wn),Un.y>-1e-6)return null;let je=-wn.y/Un.y,et=wn.x+Un.x*je,At=wn.z+Un.z*je,Et=Math.hypot(et,At);return Et>130?[et/Et*130,0,At/Et*130]:[et,0,At]}let Ri=0,oe=0,Ee=0,vt=0,mt=0,Pt=0,Bt=0,Mn=1,tn=1,Yt=1;function Cn(Y,Re,_e){let Ge=!1,je=e.sterne;for(let At=0;At<m;At++){let Et=je[At].t<=Y?1:0;G[At*2+1]!==Et&&(G[At*2+1]=Et,G[At*2]=_e?-99:Re,Ge=!0)}Ge&&(x.needsUpdate=!0);let et=e.zaehle(Y);Ri+=Math.abs(et-Bt),c.uT.value=e.tagRel(Y),Bt=et,Mn=.08+.92*Math.sqrt(Bt/m),Ne.uRand.value=Math.max(14,e.radius(Y))}function $t(Y,Re){e.sterne.forEach((_e,Ge)=>{let je=Y&&Y(_e);S.set(je?[je[0],je[1],je[2],je[3]??1]:[..._e.pos,0],Ge*4),_e.alt=je||null}),q.needsUpdate=!0,e.koerner.forEach((_e,Ge)=>{let je=Re&&Re(_e);if(je){U.set([je[0],je[1],je[2],1],Ge*4);let et=[je[3]??je[0],je[4]??je[1],je[5]??je[2]];ie.set(et,Ge*3),ue.set([je[6]??(je[0]+et[0])/2,je[7]??(je[1]+et[1])/2,je[8]??(je[2]+et[2])/2],Ge*3)}else U.set([..._e.pos,0],Ge*4)}),Te.needsUpdate=!0,N.needsUpdate=!0,B.needsUpdate=!0;for(let _e of[H,pe]){let{quelle:Ge,p:je,alt:et,altH:At}=_e.userData;for(let Et=0;Et<Ge.length;Et++){let Vt=Ge[Et],kt=Y?Vt.alt:Vt.pos,Ht=kt&&Y?kt[4]??Ae.nebelMass??1:1;kt?(et.set([kt[0]+(je[Et*3]-Vt.pos[0])*Ht,kt[1]+(je[Et*3+1]-Vt.pos[1])*Ht,kt[2]+(je[Et*3+2]-Vt.pos[2])*Ht,Ht],Et*4),At[Et]=Y?Math.min(1,kt[3]??1)*(kt[5]??1)*(Ae.nebel??1)*(_e===pe?Ae.dunkel??0:1):1):At[Et]=0}_e.geometry.attributes.aAlt.needsUpdate=_e.geometry.attributes.aAltH.needsUpdate=!0}}function hi(Y,Re,_e){We=Y,$e=Re,St=_e,i.setPixelRatio(_e),i.setSize(Y,Re,!1);{let je=ht===0?0:_e<1.5?4:2;for(let et of[Xe.renderTarget1,Xe.renderTarget2])et.samples!==je&&(et.samples=je,et.dispose())}Xe.setPixelRatio(_e),Xe.setSize(Y,Re);let Ge=ht===2?1:.5;E.resolution.set(Y*_e*Ge,Re*_e*Ge),E.setSize(Y*_e*Ge,Re*_e*Ge),c.uDpr.value=_e,c.uRes.value.set(Y*_e,Re*_e),c.uMass.value=yi(Math.min(Y,Re)/760,.62,1),r.aspect=Y/Re}function gi(Y){ht=Y,E.enabled=Y>0,ee.uMenge.value=Y===0?.5:1,O.uMenge.value=Y===2?1:Y===1?.6:.35,pe.visible=Y>0,te.visible=!0,k.uniforms.uCA.value=Y===0?0:.004}function ms(Y,Re,_e){c.uNow.value=Re,c.uLeben.value=n()?0:1,k.uniforms.uZeit.value=Re*7.13%10,Ri*=Math.exp(-Y*2.2),c.uBlitz.value+=(yi(14/Math.max(Ri,1),.1,1)-c.uBlitz.value)*Math.min(1,Y*8);let Ge=(Qt,js,ya)=>n()?js:Qt+(js-Qt)*Math.min(1,Y*ya);oe=n()||Math.abs(Ee-oe)<.002?Ee:oe+Math.sign(Ee-oe)*Math.min(Math.abs(Ee-oe),Y/1.5),c.uMorph.value=oe,ee.uFluss.value=_e.fluss?1:0,ge.uA.value=Math.max(0,(oe-.72)/.28)**2,vt=Math.abs(mt-vt)<.002?mt:Ge(vt,mt,3.2),c.uDefokus.value=vt,ee.uHi.value=n()||Math.abs(Pt-ee.uHi.value)>3?Pt:ee.uHi.value+Math.sign(Pt-ee.uHi.value)*Math.min(Math.abs(Pt-ee.uHi.value),Y/2.4),ee.uLo.value=_e.staubLo,nt.uStark.value=Ge(nt.uStark.value,_e.stern?0:_e.repo>=0?.5:.13,5),nt.uNaheL.value=yi((150-V.dist)/60,0,1),z.opacity=Ge(z.opacity,_e.ringe?.06:0,4),w.forEach((Qt,js)=>{Qt.opacity=Ge(Qt.opacity,_e.jahre&&J[js].rad<=_e.radJetzt?.085*(1-oe):0,4)});let je=oe*oe*(3-2*oe),et=1-je*(1-(Ae.kern??0)),At=1+je*((Ae.kernMass??1)-1);Ne.uMorph.value=1-et,De.scale.setScalar(At),tn=Ge(tn,Mn,3),Ne.uKern.value=tn*(_e.repo>=0?.35:1),Qe.material.uniforms.uHell.value=tn*et*(_e.repo>=0?.3:1),Qe.material.uniforms.uGr.value=(10+18*tn)*At,Qe.visible=et>.02,Ot.uHell.value=Ge(Ot.uHell.value,oe>.5?Ae.fern??.45:1,3);let Et=1-yi((V.dist-30)/170,0,1),Vt=(1-.88*Et*Et)*(1-c.uNahM.value)+.85*c.uNahM.value;{let Qt=ht===0?0:yi((170-V.dist)/110,0,1)*(1-oe);O.uFein.value=Qt,O.uSchleier.value=Qt*(1-c.uNahM.value*.6)}O.uGas.value=Ge(O.uGas.value,_e.ereignisNah?.46:_e.stern?.3:.62-.26*Et,3);let kt=_e.lage,Ht=_e.ereignisNah,Gt=oe>.01?0:1,ui=-1;c.uAndere.value=Ge(c.uAndere.value,Ht||_e.reich?.5:.1,2.5);for(let Qt of be){let js=Qt.k.id==="k0",ya=kt?ae.stufeVon(Qt.k,_e.T):null,Mi=ya?ya==="gestuetzt"?3:ya==="wahrscheinlich"?2:1:0,Ll=js?_e.kandidat!=="k1":_e.kandidat==="k1",ep=Mi===3?4.2:Mi===2?1.5:Mi===1?.7:0,tp=Mi===3?1:Mi===2?.74:.3;Qt.hell=Ge(Qt.hell,ep*Gt*(Ht?1:0),3),Qt.scharf=Ge(Qt.scharf,tp,2.2),Qt.fh=Ge(Qt.fh,Mi&&Ll&&Ht?(Mi===3?1:Mi===2?.8:.6)*Gt:0,3);let Nl=Qt.koerper.material.uniforms;Nl.uHell.value=Qt.hell,Nl.uScharf.value=Qt.scharf,Nl.uGr.value=yi(V.dist*.05,.34,2.6)*(Mi===3?1.5:Mi===1?1:.9);let mu=(_e.T-ae.stunde(0))/ke;Qt.UL2.uHell.value=Qt.fh,Qt.UL2.uRadJetzt.value=mu,Qt.UL2.uStufe.value=Mi,Qt.bahn.material.uniforms.uHell.value=Qt.fh,Qt.bahn.material.uniforms.uRadJetzt.value=mu,Qt.bahn.material.uniforms.uStufe.value=Mi,Qt.vorhang.visible=Qt.bahn.visible=Qt.fh>.003,Qt.lot.material.opacity=Ge(Qt.lot.material.opacity,Mi&&Ht?(Ll?.6:.2)*Gt:0,4),Qt.lot.visible=Qt.lot.material.opacity>.004,Qt.koerper.visible=Qt.hell>.003,Mi&&Ll&&Ht&&js&&(ui=e.tagRel(Qt.k.t))}c.uSchatt.value.set(ui>=0?ae.repo:-1,ae.da?e.tagRel(ae.start)-.001:0,ui),le.hell=Ge(le.hell,kt&&kt.stufe==="offen"&&Ht?.2*Gt:0,3),le.koerper.visible=le.hell>.003,le.koerper.material.uniforms.uHell.value=le.hell,le.koerper.material.uniforms.uGr.value=yi(V.dist*.16,1.6,7);let Fn=it.material.uniforms;Fn.uHell.value=Ge(Fn.uHell.value,kt?(Ht?0:_e.repo>=0&&_e.repo!==ae.repo?.1:1)*Gt*(1-vt)*(_e.novaDimm??1):0,3),it.visible=Fn.uHell.value>.004,it.scale.setScalar(yi(V.dist*.06,6,17)),c.uNahM.value=n()||Math.abs((Ht&&kt?1:0)-c.uNahM.value)<.002?Ht&&kt?1:0:c.uNahM.value+Math.sign((Ht&&kt?1:0)-c.uNahM.value)*Math.min(Math.abs((Ht&&kt?1:0)-c.uNahM.value),Y/1.3);let zn=(_e.T-ae.stunde(0))/ke,Xn=Gt*yi((c.uNahM.value-.45)/.55,0,1);if(Ft.uHell.value=Xn,Ft.uRadJetzt.value=zn,Se.visible=Xn>.004,Pn(Ht?kt:null,_e.kandidat,zn),mn.uHell.value=Xn*.85,Wt.material.opacity=mn.uHell.value,he!==zn){he=zn;let Qt=Be(Math.min(zn,ce));Tn.attributes.position.array.set([...Ue(Qt,Z.reifU[0],Z.reifU[1]-.25),...Ue(Qt,...Z.reifO),...Ue(Qt,0,2.3)]),Tn.attributes.position.needsUpdate=!0}C.material.opacity=zn<=ce?Xn*.9:0,C.visible=C.material.opacity>.004,ee.uBeitrag.value=Ge(ee.uBeitrag.value,Ht&&kt&&kt.stufe==="gestuetzt"?1:0,2);let ss=Qn(Y);return i.info.reset(),Xe.render(Y),ss&&oe===Ee&&vt===mt&&ee.uHi.value===Pt}function is(Y,Re,_e=16){if(oe>.02&&oe<.98)return null;let Ge=null,je=_e*_e,et=c.uSel.value;for(let At=0;At<m;At++){if(!G[At*2+1])continue;let Et=e.sterne[At],Vt;if(oe>.5){if(!Et.alt||Et.alt[3]===0)continue;Vt=wi(Et.alt[0],Et.alt[1],Et.alt[2])}else{let Gt=c.uNahM.value>.5&&Et.nah?Et.nah:Et.pos;Vt=wi(Gt[0],Gt[1],Gt[2])}if(!Vt)continue;let kt=(Vt[0]-Y)**2+(Vt[1]-Re)**2,Ht=et>=0&&Et.repo!==et?4:1;kt*Ht<je&&(je=kt*Ht,Ge=Et)}return Ge}let Ci=new Float32Array(m);for(let Y=0;Y<m;Y++){let Re=e.sterne[Y].pos;for(let _e=Y+1;_e<m;_e++){let Ge=e.sterne[_e].pos;(Re[0]-Ge[0])**2+(Re[2]-Ge[2])**2<30&&(Ci[Y]++,Ci[_e]++)}}function Sr(Y,Re,_e){let Ge=null,je=1e9;for(let et=0;et<m;et++){if(!G[et*2+1])continue;let At=e.sterne[et],Et=c.uNahM.value>.5&&At.nah?At.nah:At.pos,Vt=Math.hypot(Et[0]-Y,Et[2]-Re);if(Vt>_e)continue;let kt=(Vt+3)/Math.sqrt(2+Ci[et]);kt<je&&(je=kt,Ge=At)}return Ge}return{szene:s,U:c,kam:V,soll:j,flieg:hn,projiziere:wi,boden:Di,setzeZeit:Cn,setzeAlt:$t,setzeZeichnung:D,groesse:hi,qualitaet:gi,bild:ms,greifStern:is,RINGE:J,renderer:i,setzeBuehne:Y=>{Ae=Y||{},c.uTon.value=Ae.ton??.5,ee.uKorn.value=Ae.korn??1,ee.uKornH.value=Ae.kornHell??1},setzeMorph:Y=>{Ee=Y},morph:()=>oe,setzeDefokus:(Y,Re)=>{mt=Y,Re&&(vt=Y)},setzeStaubHi:(Y,Re)=>{Pt=Y,Re&&(ee.uHi.value=Y)},setzeWahl:Y=>{c.uSel.value=Y},setzeStern:Y=>{c.uStern.value=Y},setzeFarbart:Y=>{ee.uFarbart.value=Y},setzeSpaet:Y=>{ee.uSpaet.value=Y},setzeHi:({tag:Y=-1,quelle:Re=-1,repo:_e=-1}={})=>{ee.uHiTag.value=Y,ee.uHiQ.value=Re,c.uHiRepo.value=_e},sperre:Y=>{Ye=Y},naechsterBei:(Y=40)=>Sr(j.x,j.z,Y),istFrei:()=>pt,neige:(Y,Re)=>{Nt.saz=Y,Nt.spol=Re},treib(Y){V.az+=Y,j.az+=Y},dreh(Y,Re){if(Ye&&!Ae.frei)return;let _e=.0052;V.az+=Y*_e,j.az=V.az,V.pol=j.pol=yi(V.pol-Re*_e,.12,Ce),we.az=we.pol=0,Oe=Rt=0,pt=!0},schwung(Y,Re){if(Ye&&!Ae.frei)return;let _e=Ge=>yi(Ge*.0052,-1.6,1.6);Oe=_e(Y),Rt=_e(-Re)*.6},schieb(Y,Re){if(Ye)return;let _e=2*V.dist*Math.tan(V.fov*Math.PI/360)/$e,Ge=Math.cos(V.az),je=Math.sin(V.az),et=Re*_e/Math.max(.3,Math.cos(V.pol)),At=j.x-je*Y*_e-Ge*et,Et=j.z+Ge*Y*_e-je*et,Vt=Math.hypot(At,Et);Vt>120&&(At*=120/Vt,Et*=120/Vt),j.x=V.x=At,j.z=V.z=Et,we.x=we.z=0,pt=!0},zoom(Y,Re,_e){if(Ye)return;let Ge=j.dist,je=yi(Ge*Y,36,620),et=1-je/Ge;if(Math.abs(et)<1e-5)return;if(et>0){let Et=Re==null?null:is(Re,_e,40),Vt=Et?c.uNahM.value>.5&&Et.nah?Et.nah:Et.pos:Re==null?null:Di(Re,_e);if(Vt&&(j.x+=(Vt[0]-j.x)*et,j.y+=(Vt[1]-j.y)*et,j.z+=(Vt[2]-j.z)*et),je<80){let kt=Sr(j.x,j.z,60);if(kt){let Ht=c.uNahM.value>.5&&kt.nah?kt.nah:kt.pos,Gt=Math.min(1,et*(je<30?2.2:1.1));j.x+=(Ht[0]-j.x)*Gt,j.y+=(Ht[1]-j.y)*Gt,j.z+=(Ht[2]-j.z)*Gt}}}else{let Et=Math.min(1,-et*(je>150?1.3:.5));j.x*=1-Et,j.y*=1-Et,j.z*=1-Et}let At=je;if(et>0&&je<140){let Et=[];for(let Vt=0;Vt<m;Vt++){if(!G[Vt*2+1])continue;let kt=e.sterne[Vt],Ht=c.uNahM.value>.5&&kt.nah?kt.nah:kt.pos;Et.push(Math.hypot(Ht[0]-j.x,Ht[2]-j.z))}if(Et.sort((Vt,kt)=>Vt-kt),Et.length){let Vt=Et[Math.min(2,Et.length-1)],kt=Math.tan(V.fov*Math.PI/360)*Math.min(1,We/$e)*.62;At=Math.max(je,Math.min(Ge,yi(Vt/kt,36,220)))}}j.dist=At,V.dist+=(At-V.dist)*.3,ot=7,pt=!0},zahlSichtbar:()=>{let Y=0;for(let Re=0;Re<m;Re++)Y+=G[Re*2+1];return Y},stats:()=>({aufrufe:i.info.render.calls,dreiecke:i.info.render.triangles,stufe:ht,nebel:H.geometry.instanceCount,dunkel:pe.geometry.instanceCount,fern:Ze}),schnitt(){it.material.uniforms.uHell.value=0,tn=Mn;for(let Y of be)Y.hell=Y.fh=0},koerperGr:Y=>be[Y].koerper.material.uniforms.uGr.value,BOGEN:{LAGE:Z,HK:st,RK:F,TH:fe,H0:L,H1:ce,punkt:(Y,Re,_e=0)=>{let Ge=Ue(Be(Y),Re[0],Re[1]+_e);return[Ge[0],Ge[1]*Se.scale.y,Ge[2]]},koerper:Y=>{let Re=be[Y].k.nah;return[Re[0],Re[1]*Se.scale.y,Re[2]]},offen:()=>[ye[0],ye[1]*Se.scale.y,ye[2]],scheitel:Ue(0,0,0),breite:2*F*Math.sin(fe),klammern:()=>rn,tief:()=>-vn.position.y,nahM:()=>c.uNahM.value},setzeBogenHoch:(Y,Re=0)=>{Se.scale.y=Y,vn.position.y=-Re},ort:Y=>c.uNahM.value>.5&&Y.nah?Y.nah:Y.pos,setzeSchutz:Y=>{for(let Re=0;Re<3;Re++){let _e=Y&&Y[Re];_e?c.uSchutz.value[Re].set(_e[0]/We*2-1,1-_e[3]/$e*2,_e[2]/We*2-1,1-_e[1]/$e*2):c.uSchutz.value[Re].set(9,9,9,9)}},standbild:()=>(Xe.render(0),t.toDataURL("image/png"))}}function ud(t,e,n,i){let s=t.getContext("2d"),r=e.ereignis,a=1,o=1,l=1,c=2600,f=44,d=34,u=!1,p=34,g=e.E0-3*de,y=7,m=26,h={T:Gn,v:0,ziel:null,zv:0,greif:null,spiel:null},R=e.repos.length,S=e.spruenge.map(re=>re.gipfel+12*fn),M=()=>[Gn,...r.da?[r.start]:[]],G=()=>[...M(),...h.T>=r.T_FUND?r.kand.map(re=>re.t):[]],P=new Map;for(let re of e.sterne){let O=Math.floor(re.t/de),me=P.get(O);me||P.set(O,me=new Uint16Array(R+1)),me[re.repo]++,me[R]++}function q(re,O,me,H,pe=0){a=re,o=O,l=me,u=H,t.width=re*me,t.height=O*me;let Ne=!H&&O<120;c=H?560:Ne?2200:1500,d=H?40:Ne?26:34,f=O-(H?104+pe:Ne?64:86),p=H||Ne?20:34}let x=()=>a/2,v=()=>f+c,b=(re,O)=>[x()+re*Math.sin(O),v()-re*Math.cos(O)];function T(){h.T>Dn?(h.ziel=Dn,h.v=0):h.T<g&&(h.ziel=g,h.v=0)}function I(re){let O=re?G():[...M(),...S],me=re?28*Jn:1.6*de,H=null,pe=me;for(let Ne of O){let De=Math.abs(Ne-h.T);De<pe&&(pe=De,H=Ne)}H!=null&&H!==h.T?(h.ziel=H,h.zv=h.v,h.klick=!0):re||(h.ziel=Math.round(h.T/fn)*fn)}function U(re){let O=h.T;if(h.spiel){let me=h.spiel;me.p=Math.min(1,me.p+re/me.dauer);let H=me.p;h.T=me.bahn?me.bahn(H):me.von+(me.bis-me.von)*(H*H*(3-2*H)*.35+H*.65),me.p>=1&&(h.T=me.bahn?me.bahn(1):me.bis,h.spiel=null,i("spielEnde"))}else if(!h.greif)if(h.ziel!=null)if(n())h.T=h.ziel,h.ziel=null,h.v=0;else{let pe=h.ziel-h.T;if(h.zv+=(225*pe-2*.62*15*h.zv)*re,h.T+=h.zv*re,Math.abs(pe)<2e4&&Math.abs(h.zv)<6e4&&(h.T=h.ziel,h.ziel=null,h.zv=0,h.v=0,h.klick)){h.klick=!1;try{navigator.vibrate&&navigator.vibrate(6)}catch{}}}else h.v!==0&&(h.T+=h.v*re,h.v*=Math.exp(-(h.fein?3.4:1.9)*re),h.T>Dn||h.T<g?T():Math.abs(h.v)<(h.fein?.5*fn:4*de)&&(h.v=0,I(h.fein)));return h.T!==O||h.ziel!=null||h.v!==0}function ie(re){let O=s;O.setTransform(l,0,0,l,0,0),O.clearRect(0,0,a,o);let me=Math.asin(Math.min(.999,(a/2+20)/c)),H=h.T,pe=re.repo,Ne=pe>=0?pe:R,De=w=>(w-H)/de*y/c,Qe=w=>(w-H)/fn*m/(c-d-6),Ze=Math.floor((H-me*c/y*de)/de),Ke=Math.ceil((H+me*c/y*de)/de);O.lineCap="butt";for(let w=Ze;w<=Ke;w++){let J=P.get(w);if(!J||!J[Ne]||w*de>Dn)continue;let xe=De(w*de+de/2),Le=2+Math.sqrt(J[Ne])*(u?4.2:5),A=w*de>H,[Q,ge]=b(c+3,xe),[Fe,at]=b(c+3+Le,xe);O.strokeStyle=A?"rgba(200,215,255,.22)":J[Ne]>=9?"rgba(235,242,255,1)":"rgba(215,226,255,.78)",O.lineWidth=J[Ne]>=9?2.4:1.4,O.beginPath(),O.moveTo(Q,ge),O.lineTo(Fe,at),O.stroke()}O.beginPath(),O.arc(x(),v(),c,-Math.PI/2-me,-Math.PI/2+me),O.lineTo(a+20,o+4),O.lineTo(-20,o+4),O.closePath();let ut=O.createLinearGradient(0,f,0,o);ut.addColorStop(0,"#25272b"),ut.addColorStop(.1,"#17181b"),ut.addColorStop(.55,"#0f1012"),ut.addColorStop(1,"#08090a"),O.fillStyle=ut,O.fill(),O.save(),O.clip();for(let w=0;w<46;w++){let J=c-2-w*2.3-w*37%5*.3;O.strokeStyle=`rgba(255,255,255,${.012+w*53%7*.004})`,O.lineWidth=.6,O.beginPath(),O.arc(x(),v(),J,-Math.PI/2-me,-Math.PI/2+me),O.stroke()}let _t=O.createLinearGradient(0,0,a,0);_t.addColorStop(0,"rgba(255,255,255,0)"),_t.addColorStop(.42,"rgba(255,255,255,.05)"),_t.addColorStop(.5,"rgba(255,255,255,.085)"),_t.addColorStop(.58,"rgba(255,255,255,.05)"),_t.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=_t,O.fillRect(0,f-4,a,d*2+20),O.restore();let Ot=(w,J,xe)=>{O.strokeStyle=J,O.lineWidth=xe,O.beginPath(),O.arc(x(),v(),w,-Math.PI/2-me,-Math.PI/2+me),O.stroke()};Ot(c-.5,"rgba(255,255,255,.42)",1),Ot(c-d-2.5,"rgba(0,0,0,.9)",2),Ot(c-d-4,"rgba(255,255,255,.16)",1),Ot(c-d*2-8.5,"rgba(0,0,0,.9)",2),Ot(c-d*2-10,"rgba(255,255,255,.1)",1);let te=(w,J,xe,Le,A=1)=>{let[Q,ge]=b(w,J),[Fe,at]=b(w-xe,J);O.strokeStyle="rgba(0,0,0,.8)",O.lineWidth=A,O.beginPath(),O.moveTo(Q+.9,ge+.4),O.lineTo(Fe+.9,at+.4),O.stroke(),O.strokeStyle=`rgba(226,230,238,${Le})`,O.beginPath(),O.moveTo(Q,ge),O.lineTo(Fe,at),O.stroke()},It=(w,J,xe,Le,A)=>{let[Q,ge]=b(w,J);O.save(),O.translate(Q,ge),O.rotate(J),O.font=`${A?600:400} ${u?11.5:11}px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`,O.textAlign="center",O.textBaseline="middle",O.fillStyle="rgba(0,0,0,.85)",O.fillText(xe,.8,.9),O.fillStyle=`rgba(226,230,238,${Le})`,O.fillText(xe,0,0),O.restore()},bt=(w,J,xe,Le)=>{let[A,Q]=b(w,J);O.save(),O.translate(A,Q),O.rotate(J),O.beginPath(),O.moveTo(-xe,-.5),O.lineTo(0,xe*1.5),O.lineTo(xe,-.5),O.closePath(),O.fillStyle="#000",O.fill(),O.strokeStyle=Le?"rgba(255,255,255,.75)":"rgba(255,255,255,.35)",O.lineWidth=1,O.beginPath(),O.moveTo(-xe,0),O.lineTo(0,xe*1.5),O.lineTo(xe,0),O.stroke(),O.restore()};for(let w=Ze;w<=Ke;w++){let J=w*de;if(J>Dn||J<g)continue;let xe=De(J),Le=new Date(J),A=Le.getUTCDate()===1,Q=Le.getUTCDay()===1;te(c-5,xe,A?15:Q?9:5,A?.85:Q?.5:.28),A?It(c-d+7,xe+30/c,ne.monat(J),.72):Le.getUTCDate()===15&&It(c-d+7,xe,Gi==="de"?"15.":"15",.34)}for(let w of[...S,...r.da?[r.tag+12*fn]:[]]){let J=De(w);Math.abs(J)<me&&bt(c,J,5,!0)}let Ve=c-d-6,nt=Math.floor((H-me*Ve/m*fn)/fn),Tt=Math.ceil((H+me*Ve/m*fn)/fn);for(let w=nt;w<=Tt;w++){let J=w*fn;if(J>Dn+fn||J<g)continue;let xe=Qe(J),Le=new Date(J).getUTCHours();te(Ve-4,xe,Le===0?14:Le%6===0?9:4.5,Le===0?.85:Le%6===0?.55:.3),Le===0?It(Ve-d+6,xe+38/Ve,`${ne.wt(J)} ${ne.kurz(J)}`,.78,!0):Le%6===0&&!(H>=r.T_FUND&&r.kand.some(A=>Math.abs(A.t-J)<2.2*fn))&&It(Ve-d+6,xe,String(Le).padStart(2,"0"),.5)}let wt=H-me*Ve/m*fn,z=H+me*Ve/m*fn;for(let w of pe>=0?e.repos[pe].sterne:e.sterne){if(w.t<wt)continue;if(w.t>z)break;let[J,xe]=b(Ve-1.5,Qe(w.t));O.fillStyle=w.t<=H?"rgba(236,242,255,.95)":"rgba(210,222,255,.3)",O.beginPath(),O.arc(J,xe,1.7,0,6.3),O.fill()}if(H>=r.T_FUND)for(let w of r.kand){let J=Qe(w.t);Math.abs(J)<me&&(bt(Ve+1,J,5,!0),(!u||Math.abs(J*Ve)>30)&&It(Ve-d+6,J,ne.uhr(w.t),.95,!0))}for(let w of[Gn]){let J=Qe(w);if(Math.abs(J)<me){let[xe,Le]=b(Ve-13,J);O.save(),O.translate(xe,Le),O.rotate(J+Math.PI/4),O.strokeStyle="rgba(226,230,238,.7)",O.lineWidth=1,O.strokeRect(-2.6,-2.6,5.2,5.2),O.restore()}}O.strokeStyle="rgba(255,255,255,.95)",O.lineWidth=1.5,O.beginPath(),O.moveTo(x(),f-p),O.lineTo(x(),f+d*2+10),O.stroke(),O.fillStyle="#fff",O.beginPath(),O.moveTo(x()-4.5,f-p),O.lineTo(x()+4.5,f-p),O.lineTo(x(),f-p+6),O.closePath(),O.fill()}let ue=(re,O)=>{let me=Math.hypot(re-x(),O-(window.innerHeight-o+v()));return me>c+40?null:me>c-d-3?"grob":"fein"},se=null;function Te(re,O){let me=ue(re,O);return me?(h.greif=me,h.fein=me==="fein",h.ziel=null,h.v=0,h.spiel=null,se={x:re,t:performance.now(),v:0},!0):!1}function N(re){if(!h.greif)return;let O=re-se.x,me=performance.now(),H=h.fein?fn/m:de/y,pe=h.T-O*H;pe>Dn&&(pe=Dn+(pe-Dn)*.25),pe<g&&(pe=g+(pe-g)*.25),h.T=pe;let Ne=Math.max(1,me-se.t);se.v=se.v*.6+-O*H/Ne*1e3*.4,se.x=re,se.t=me}function B(){if(!h.greif)return;h.greif=null;let re=performance.now()-se.t>90;h.v=re?0:se.v,h.T>Dn||h.T<g?T():h.v===0&&I(h.fein)}function ee(re){h.spiel=null,h.ziel=null,h.fein=!0,h.T=Math.min(Dn,Math.max(g,h.T+re*fn/m)),h.v=1e-4}return{Z:h,groesse:q,schritt:U,zeichne:ie,T_MIN:g,sprungTage:S,greif:Te,bewege:N,los:B,rad:ee,bandBei:ue,rastFein:G,geh(re,O){if(h.v=0,re=Math.min(Dn,Math.max(g,re)),O||n())h.spiel=null,h.T=re,h.ziel=null;else if(Math.abs(re-h.T)>3*de)h.ziel=null,h.spiel={von:h.T,bis:re,p:h.spiel&&!h.spiel.bahn?.12:0,dauer:Math.min(2.2,.7+Math.abs(re-h.T)/de/300)};else{let me=h.ziel!=null&&!h.spiel;h.spiel=null,h.ziel=re,me||(h.zv=0),h.klick=!0}},zielT:()=>h.ziel??(h.spiel&&!h.spiel.bahn?h.spiel.bis:null)??h.T,mass:()=>({oben:f,Rr:c,band:d,zeiger:p}),spiele(re,O,me){h.ziel=null,h.v=0,h.T=re,h.spiel={von:re,bis:O,p:0,dauer:me}},spieleBahn(re,O){h.ziel=null,h.v=0,h.T=re(0),h.spiel={bahn:re,p:0,dauer:O}},halt(){h.spiel=null}}}function gl(t){let e=t.RECN,n=t.REC0,i=x=>Math.floor((x-n)/de),s=x=>x?Date.parse(x.length===10?x+"T00:00:00Z":x):null,r=t.repos.map(()=>({stand:new Array(e).fill(null),offen:new Array(e).fill(null),py:new Array(e).fill(null),pyVon:e,pyBis:-1,rel:[],hatPypi:!1,hatRelease:!1}));for(let x of t.roh.snapshots){let v=t.namen.get(x.repo),b=t.tagNr(x.day);v==null||b<0||b>=e||(r[v].stand[b]=x.downloads,(x.open_issues!=null||x.open_prs!=null)&&(r[v].offen[b]=[x.open_issues,x.open_prs]))}for(let x of t.roh.pypi){let v=t.namen.get(x.repo),b=t.tagNr(x.day);v==null||b<0||b>=e||(r[v].py[b]={n:x.downloads,s:x.with_system},r[v].hatPypi=!0,r[v].pyVon=Math.min(r[v].pyVon,b),r[v].pyBis=Math.max(r[v].pyBis,b))}for(let x of r)for(let v=x.pyVon;v<=x.pyBis;v++)x.py[v]||(x.py[v]={n:0,s:0});for(let x of t.roh.releases){let v=t.namen.get(x.repo);v==null||!x.published_at||(r[v].rel.push({tag:Ln(x.tag),t:s(x.published_at)}),r[v].hatRelease=!0)}t.repos.forEach((x,v)=>{r[v].kl=t.klone[v],r[v].rel.sort((b,T)=>b.t-T.t)});let a=Math.max(-1,...r.map(x=>x.pyBis)),o=(()=>{let x=-1;for(let v of r)for(let b=e-1;b>x;b--)if(v.kl[b]){x=b;break}return x})(),l=t.quellen.find(x=>x.name==="pypi"),c=l&&l.state==="failing"?l.seit??t.jetzt:1/0,f=x=>t.repos.filter(v=>x<0||v.i===x),d=x=>Math.min(o,Math.floor((x-t.verzug(o)-n)/de)-1),u=x=>Math.min(a,Math.floor((x-t.verzug(a)-n)/de)-1),p=x=>x>=c,g=(x,v)=>{for(let b=Math.min(v,e-1);b>=0;b--)if(r[x].stand[b]!=null)return r[x].stand[b];return null},y=(x,v)=>v<1||v>=e||r[x].stand[v]==null||r[x].stand[v-1]==null?null:Math.max(0,r[x].stand[v]-r[x].stand[v-1]),m=(x,v)=>{let b=i(v);return b<0?null:g(x,b)};function h(x,v,b,T){let I=n+v*de;if(I>b)return null;if(v<0)return{grund:"vor"};if(x==="kl"&&v>d(b))return{grund:"unterwegs"};if(x==="py"&&v>u(b))return{grund:p(b)&&v>a?"gestoert":"unterwegs"};let U=[],ie=0,ue=0,se=0;for(let Te of f(T)){let N=r[Te.i],B=0,ee=0;if(x==="dl"){if(!N.hatRelease)continue;if(B=y(Te.i,v),B==null){se++;continue}}else if(x==="kl"){if(!N.kl[v]){se++;continue}B=N.kl[v].u,ee=N.kl[v].n-N.kl[v].u}else{if(!N.hatPypi)continue;if(!N.py[v]){se++;continue}B=N.py[v].s,ee=N.py[v].n-N.py[v].s}U.push({repo:Te.i,fest:B,blass:ee}),ie+=B,ue+=ee}return se?{grund:v<(x==="py"?Math.min(...f(T).filter(Te=>r[Te.i].hatPypi).map(Te=>r[Te.i].pyVon)):1)?"vor":"fehlt"}:{fest:ie,blass:ue,teile:U,laeuft:x==="dl"&&b<I+de}}let R=(x,v)=>x==="kl"||f(v).some(b=>x==="dl"?r[b.i].hatRelease:r[b.i].hatPypi),S=(x,v)=>{let b="_max"+x+v;if(r[b]==null){let T=1;for(let I=0;I<e;I++){let U=h(x,I,n+e*de,v);U&&!U.grund&&(T=Math.max(T,U.fest+U.blass))}r[b]=T}return r[b]},M=x=>x.some(v=>v==null)?null:x.reduce((v,b)=>v+b,0);function G(x,v){let b=Math.min(i(x),e-1),T=f(v);if(b<0)return{vor:!0,downloads:null,downloads_7d:null,pypi:null,cloners:{last7:null,previous7:null},clones:{last7:null,previous7:null},open_issues:null,open_prs:null,last_release:null,klBis:-1,offenJe:[]};let I=T.filter(me=>r[me.i].hatRelease),U=T.filter(me=>r[me.i].hatPypi),ie=M(I.map(me=>m(me.i,x))),ue=M(I.map(me=>b-7>=0?g(me.i,b-7):null)),se=d(x),Te=(me,H)=>{let pe=null;for(let Ne=se-H-6;Ne<=se-H;Ne++)for(let De of T){let Qe=Ne>=0?r[De.i].kl[Ne]:null;Qe&&(pe=(pe||0)+Qe[me])}return pe},N=se-13>=0&&T.some(me=>{for(let H=se-13;H<=se-7;H++)if(!r[me.i].kl[H])return!1;return!0}),B=null;if(U.length){let me=u(x),H=(Ne,De,Qe=0)=>{let Ze=0;for(let Ke=me-Qe-De+1;Ke<=me-Qe;Ke++)if(Ke>=0)for(let ut of U)r[ut.i].py[Ke]&&(Ze+=r[ut.i].py[Ke][Ne]);return Ze},pe=Math.min(...U.map(Ne=>r[Ne.i].pyVon));B=me<pe?{until:null,last7:null,previous7:null,last30:null,last30_with_system:null,tage:0,gestoert:p(x),pakete:U.length}:{until:n+me*de,last7:H("n",7),previous7:me-13>=pe?H("n",7,7):null,last30:H("n",30),last30_with_system:H("s",30),tage:Math.min(30,me-pe+1),gestoert:p(x),pakete:U.length}}let ee=[];for(let me of T)for(let H of r[me.i].rel)H.t<=x&&ee.push({...H,repo:me.i});ee.sort((me,H)=>H.t-me.t);let re=me=>{for(let H=b;H>=0;H--)if(r[me].offen[H])return r[me].offen[H];return[null,null]},O=T.map(me=>{let[H,pe]=re(me.i);return{repo:me.i,issues:H,prs:pe}});return{downloads:I.length?ie:0,downloads_7d:I.length?ie!=null&&ue!=null?ie-ue:null:0,hatRelease:I.length>0,releases:I.length,pypi:B,cloners:{last7:se<0?null:Te("u",0),previous7:N?Te("u",7):null},clones:{last7:se<0?null:Te("n",0),previous7:N?Te("n",7):null},klBis:se,open_issues:M(O.map(me=>me.issues)),open_prs:M(O.map(me=>me.prs)),offenJe:O,last_release:ee.length?ee[0]:null}}let P=(x,v,b)=>{let T=[];for(let I of f(v))for(let U of r[I.i].rel)U.t<=x&&U.t>=b&&T.push({...U,repo:I.i});return T};function q(x,v){let b=new Map,T=-1;for(let U of f(v)){let ie=t.seitenJe[U.i];if(!(ie.tag<0||i(x)<ie.tag-13)){T=Math.max(T,ie.tag);for(let ue of ie.zeilen){let se=ue.name.replace(/^\/[^/]+\/[^/]+/,""),Te=se===""?_("zahlen.startseite"):Ln(se),N=b.get(Te)||{name:Te,pfad:se,count:0,uniques:0};N.uniques+=ue.uniques,N.count+=ue.count,b.set(Te,N)}}}if(T<0)return null;let I=[...b.values()].sort((U,ie)=>ie.count-U.count);return I.bis=n+T*de,I}return{N:e,tagVon:i,tag:h,hat:R,groesster:S,summe:G,releases:P,seiten:q,klBis:d,pyBis:u,gestoert:p,je:r,PY_ENDE:a}}var gr=t=>t-Math.floor(t),oa=[.86,.9,1];var fs=6.2831853,fd=t=>{let e=Math.pow(10,Math.floor(Math.log10(t)));return(t/e>=5?5:t/e>=2?2:1)*e},ra=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Fa=t=>`<i style="display:inline-block;width:12px;height:2px;background:${ki(t)};margin-right:7px;vertical-align:middle;position:relative;top:-1px"></i>`,gn=(t,e,n=0)=>[t*Math.sin(e),n,-t*Math.cos(e)];function qh(){let t=[],e=[],n=[],i=[],s=(c,f,d=oa,u=1)=>{t.push(c[0],c[1],c[2],f[0],f[1],f[2]),e.push(d[0]*u,d[1]*u,d[2]*u,d[0]*u,d[1]*u,d[2]*u)},r=(c,f,d=oa,u=1,p=16)=>{for(let g=0;g<p;g+=2){let y=g/p,m=(g+1)/p;s([c[0]+(f[0]-c[0])*y,c[1]+(f[1]-c[1])*y,c[2]+(f[2]-c[2])*y],[c[0]+(f[0]-c[0])*m,c[1]+(f[1]-c[1])*m,c[2]+(f[2]-c[2])*m],d,u)}},a=(c,f,d,u,p,g,y,m)=>{n.push(...c,...f,...d,...c,...d,...u),i.push(...p,...g,...y,...p,...y,...m)};return{lp:t,lc:e,fp:n,fc:i,linie:s,strich:r,flaeche:a,bogen:(c,f,d,u=oa,p=1,g={})=>{let y=g.m||[0,0,0],m=Math.max(2,Math.ceil(Math.abs(d-f)/(g.schritt||.05)));for(let h=0;h<m;h++){if(g.strich&&h%2)continue;let R=f+(d-f)*h/m,S=f+(d-f)*(h+1)/m;s([y[0]+c*Math.sin(R),y[1],y[2]-c*Math.cos(R)],[y[0]+c*Math.sin(S),y[1],y[2]-c*Math.cos(S)],u,p)}},schein:(c,f,d,u,p={})=>{let g=p.n||22,y=f*.3,m=(M,G)=>p.auf?[c[0]+p.auf[0]*M*Math.cos(G),c[1]+M*Math.sin(G),c[2]+p.auf[2]*M*Math.cos(G)]:[c[0]+M*Math.cos(G),c[1],c[2]+M*Math.sin(G)],h=ra(d,u*.3),R=ra(d,u),S=[0,0,0];for(let M=0;M<g;M++){let G=M/g*fs,P=(M+1)/g*fs;n.push(...c,...m(y,G),...m(y,P)),i.push(...R,...h,...h),a(m(y,G),m(f,G),m(f,P),m(y,P),h,S,S,h)}}}}function aa(t,e,n,i,s,r,a=1.06){let o=t-r.l-r.r,l=e-r.t-r.b;return{dist:e/(2*Math.tan(n*Math.PI/360))*Math.max(i/(o/2),s/(l/2))*a,sx:(r.l+o/2-t/2)/t,sy:(r.t+l/2-e/2)/e,fov:n}}function vl(t,{D:e,S:n,T:i,mobil:s,flach:r,W:a=1440,H:o=900,M:l}){let c=e.ereignis,f=n.repo,d=qh(),{fp:u,fc:p}=d,{linie:g,strich:y,flaeche:m,bogen:h,schein:R}=d,S=[],M=a<700,G=W=>W.name+(W.privat?` · ${_("haupt.privat")}`:""),P=f>=0?G(e.repos[f]):_("raum.alleRepos"),q=`${a}x${o}`,x=(W,K,Se,ve="",He={})=>S.push({key:W,p:K,html:Se,cls:ve,...He}),v=[[0,-18],[0,18],[0,-34],[0,34]],b=(W=[14,30,50,76,104],K=1)=>{let Se=[];for(let ve of W)for(let He of[-90,-45,-135,0,180,45,135,90]){let F=He*Math.PI/180,Ie=Math.cos(F),fe=Math.sin(F);Se.push([Math.round(ve*Ie),Math.round(ve*fe*K),Ie>.3?"links":Ie<-.3?"rechts":"mitte"])}return Se},T="",I=W=>{T=W};if(!e.qz){e.qz=e.repos.map(()=>Array.from({length:e.RECN},()=>[0,0,0,0,0]));for(let W of e.koerner)e.qz[W.repo][W.tag][W.quelle]++}let U=W=>{let K=null;for(let Se of e.repos)(f<0||Se.i===f)&&e.bes[Se.i][W]!=null&&(K=(K||0)+e.bes[Se.i][W]);return K},ie=W=>{let K=e.REC0+W*de;return e.zaehle(Math.min(i,K+de-1),f)-e.zaehle(K-1,f)},ue=()=>({lp:d.lp,lc:d.lc,fp:d.fp,fc:d.fc}),se=Math.atan2(c.mitte[2],c.mitte[0])-(M?.62:.95),Te=W=>gr(Math.sin(W*12.9898+4.1)*43758.5453),N=l?l.frei:{l:0,t:M?172:58,r:a,b:M?o-268:o-158},B=N.t,ee=o-N.b,re=M?{l:6,r:6,t:B+6,b:ee+14}:r?{l:N.l+24,r:30,t:B+6,b:ee+10}:{l:60,r:60,t:B+26,b:ee+38};if(t==="verlauf"){let W=f>=0?[e.repos[f]]:e.repos,K=Math.max(12,...W.map(Ue=>Ue.n)),Se=M?150:r?40:58,ve=Se/K,He=M?1.2:1.18,F=Math.max(100,fd(K/8));for(;K/F>8;)F=fd(F*2.5);e._glatt||(e._glatt=e.repos.map(Ue=>Ue.sterne.map((xt,Z,st)=>{let rt=0,Lt=0,Ft=0;for(let ln=Math.max(0,Z-4);ln<=Math.min(st.length-1,Z+4);ln++)rt+=st[ln].pos[0],Lt+=st[ln].pos[2],Ft++;return[rt/Ft,Lt/Ft]})));let Ie=[];for(let Ue of W){if(Ue.start>i)continue;let xt=Nn[Ue.i],Z=e._glatt[Ue.i],st=Ue.sterne,rt=null,Lt=0;for(let mn=0;mn<st.length&&st[mn].t<=i;mn++){let dt=[Z[mn][0],ve*st[mn].nr,Z[mn][1]];Lt=st[mn].nr,rt&&(g(rt,dt,xt,.5),m(rt,dt,[dt[0],0,dt[2]],[rt[0],0,rt[2]],ra(xt,.075),ra(xt,.075),ra(xt,0),ra(xt,0))),rt=dt}if(!rt)continue;g(rt,[rt[0],0,rt[2]],xt,.55),h(1.6,0,fs,xt,.5,{m:[rt[0],0,rt[2]],schritt:.4});let Ft=Math.hypot(rt[0],rt[2])||1,ln=-rt[2]/Ft*1.6,vn=rt[0]/Ft*1.6;for(let mn=F;mn<Lt;mn+=F)g([rt[0]-ln,ve*mn,rt[2]-vn],[rt[0]+ln,ve*mn,rt[2]+vn],xt,.9);Ie.push({r:Ue,p:rt,n:Lt})}let fe=new Date(e.E0).getUTCFullYear(),L=(fe+1+new Date(e.jetzt).getUTCFullYear())/2;for(let Ue=fe;;Ue++){let xt=Date.UTC(Ue,0,1);if(xt>i)break;if(xt<e.E0)continue;let Z=e.radius(xt);h(Z,0,fs,oa,.1);let st=se+(M?.06*(Ue-L):.35);x("j"+Ue,[Z*Math.cos(st),0,Z*Math.sin(st)],String(Ue),"jahr mitte mittig",{aufFigur:!0})}if(h(Math.max(8,e.radius(i)),0,fs,oa,.06,{strich:!0,schritt:.02}),Ie.sort((Ue,xt)=>xt.n-Ue.n).forEach((Ue,xt)=>{if(x("g"+Ue.r.i,[Ue.p[0],Ue.p[1]+1.5,Ue.p[2]],`${Fa(Nn[Ue.r.i])}<b>${Ue.r.name}</b> ${ne.zahl(Ue.n)}`,M?"mittig":"ueber",M?{dx:10,dy:-6,aus:b([14,28,46,68,94,124,156],.8),fuehr:!0,pflicht:!0}:{aus:[[8,14],[-8,-16],[8,30],[-40,-16],[8,-34]]}),xt===0&&!M)for(let Z=F;Z<Ue.n;Z+=F)x("y"+Z,[Ue.p[0],ve*Z,Ue.p[2]],ne.zahl(Z),"jahr rechts mittig",{aus:[],dx:-8})}),f<0&&!M){let Ue={};for(let xt of e.spruenge){let Z=Ue[xt.repo]=(Ue[xt.repo]||0)+1;xt.t<=i&&x("sp"+xt.repo+(Z>1?"_"+Z:""),[xt.pos[0],ve*(xt.vor+xt.n*.6),xt.pos[2]],_("raum.sprungMarke",xt.n,xt.tage),"leise rechts mittig",{dx:-10,aus:v})}}I(M||r?_("raum.verlaufLiesKurz"):_("raum.verlaufLies",F));let ce=f>=0?e.repos[f].leer:!e.sterne.length,ke=Ue=>Ue.leer||Ue.start>i?_("raum.keiner"):ne.tag(Ue.start),Je=e.zaehle(i,f),Be=(Se*Math.sin(He)-100*Math.cos(He))/(2*Math.sin(He))+(M?0:5),gt=(Se-Be)*Math.sin(He);return{name:t,lies:T,key:`verlauf|${f}|${q}`,zeichnung:ue,marken:S,farbart:1,fluss:!1,namen:null,korn:()=>null,pose:{az:se,pol:He,x:0,y:Be,z:0,...aa(a,o,M?40:30,100,gt,M?re:{...re,t:B+62},1.2)},buehne:{kern:1,kernMass:1,nebel:1,nebelMass:1,dunkel:.6,ton:.34,fern:.8,frei:!0},kopf:[ne.zahl(Je),ce?_("raum.verlaufKopfLeer",P):_("raum.verlaufKopf",P,ne.monat(f>=0?e.repos[f].start:e.E0))],stern:Ue=>f>=0&&Ue.repo!==f?[Ue.pos[0],Ue.pos[1],Ue.pos[2],.22,1]:[Ue.pos[0],Ue.pos[1]*.4+ve*Ue.nr,Ue.pos[2],1],zeig:(Ue,xt,Z)=>{let st=null,rt=1600;for(let Lt of W){let Ft=e._glatt[Lt.i],ln=Lt.sterne;for(let vn=0;vn<ln.length&&ln[vn].t<=i;vn+=2){let mn=Z(Ft[vn][0],ve*ln[vn].nr,Ft[vn][1]);if(!mn)continue;let dt=(mn[0]-Ue)**2+(mn[1]-xt)**2;dt<rt&&(rt=dt,st={p:[Ft[vn][0],ve*ln[vn].nr,Ft[vn][1]],repo:Lt.i,html:_("raum.verlaufZeig",Lt.name,ne.tag(ln[vn].t),ln[vn].nr)})}}return st},tabelle:()=>({titel:_("raum.verlaufTitel",ne.tag(i)),kopf:_("raum.verlaufSpalten"),zeilen:e.repos.map(Ue=>{let xt=e.zaehle(i,Ue.i);return[G(Ue),ne.zahl(xt),"+"+ne.zahl(xt-e.zaehle(i-7*de,Ue.i)),"+"+ne.zahl(xt-e.zaehle(i-30*de,Ue.i)),ke(Ue)]}).concat([[_("raum.alle"),ne.zahl(e.zaehle(i)),"+"+ne.zahl(e.zaehle(i)-e.zaehle(i-7*de)),"+"+ne.zahl(e.zaehle(i)-e.zaehle(i-30*de)),e.sterne.length&&e.sterne[0].t<=i?ne.tag(e.sterne[0].t):_("raum.keiner")]]),fuss:_("raum.verlaufFuss")})}}if(t==="anteile"){let W=e.repos.filter(dt=>dt.start<=i).sort((dt,Wt)=>Wt.n-dt.n),K=e.zaehle(i),Se={};for(let dt of e.repos)Se[dt.i]=e.zaehle(i,dt.i);let ve=c.lage(i),He=dt=>K?_("raum.prozent",dt/K*100):_("raum.nochKeinStern"),F=1.5,Ie=dt=>F*Math.sqrt(dt),fe=M||r?.4:.78,L=Math.cos(fe),ce=r&&!M,ke=ce?{...re,l:N.l+10,r:10+a-N.r}:re,Je=a-ke.l-ke.r,Be=o-ke.t-ke.b,gt="_pack"+(M||r?(M?"h":"f")+Math.round(Je/4)+"x"+Math.round(Be/4):"q"),Ue=(dt,Wt,cn)=>{let yn=[...e.repos].sort((Xe,E)=>E.n-Xe.n),Pn=[];if(!yn.length)return{ort:{},hw:10,hz:10};let Tn=Xe=>[Xe.x-dt/2,Xe.z+Xe.R+1,Xe.x+dt/2,Xe.z+Xe.R+1+Wt/L],C=(Xe,E)=>{let k=Xe.x-Math.max(E[0],Math.min(Xe.x,E[2])),X=Xe.z-Math.max(E[1],Math.min(Xe.z,E[3]));return k*k+X*X<(Xe.R+3)**2},he=Xe=>{let E=Tn(Xe);for(let k of Pn){let X=Tn(k);if(Math.hypot(Xe.x-k.x,Xe.z-k.z)<Xe.R+k.R+3||C(Xe,X)||C(k,E)||E[0]<X[2]&&E[2]>X[0]&&E[1]<X[3]&&E[3]>X[1])return!1}return!0};for(let Xe of yn){let E=Ie(Xe.n),k=null,X=1e9;if(!Pn.length)k={x:0,z:0,R:E,r:Xe};else for(let V of Pn)for(let j=0;j<fs;j+=.07)for(let we of[3,3+Wt/L+2,3+dt/2]){let Ce={x:V.x+(V.R+E+we)*Math.cos(j),z:V.z+(V.R+E+we)*Math.sin(j),R:E,r:Xe},Ae=(Ce.x/cn)**2+(Ce.z*L)**2;Ae<X&&he(Ce)&&(X=Ae,k=Ce)}if(!k){let V=0;for(let j of Pn)V=Math.max(V,j.x+j.R);k={x:V+E+3+dt,z:0,R:E,r:Xe}}Pn.push(k)}let be=1e9,ye=-1e9,le=1e9,it=-1e9;for(let Xe of Pn){let E=Tn(Xe);be=Math.min(be,Xe.x-Xe.R,E[0]),ye=Math.max(ye,Xe.x+Xe.R,E[2]),le=Math.min(le,Xe.z-Xe.R),it=Math.max(it,E[3])}let ct={};for(let Xe of Pn)ct[Xe.r.i]=[Xe.x-(be+ye)/2,Xe.z-(le+it)/2];return{ort:ct,hw:(ye-be)/2,hz:(it-le)/2}},xt=Be<170,Z=()=>{let dt=[...e.repos].sort((ct,Xe)=>Xe.n-ct.n);if(!dt.length)return{ort:{},oben:{},hw:10,hz:10,zr:6,ppu:1};let Wt=Math.ceil(dt.length/2),cn=dt.slice(Wt).reverse(),rn=[];dt.slice(0,Wt).forEach((ct,Xe)=>{rn.push(ct),cn[Xe]&&rn.push(cn[Xe])});let yn=xt?128:124,Pn=xt?19:38,Tn=rn.length,C=(Je-yn)/Math.max(1,Tn-1),he=Ie(dt[0].n)+1.2,be=1;for(let ct=0;ct+1<Tn;ct++)be=Math.max(be,Ie(rn[ct].n)+Ie(rn[ct+1].n)+2.4);let ye=Math.max(.5,Math.min((Be-2*(Pn+9))/(2*he*L),(C-8)/be)),le={},it={};return rn.forEach((ct,Xe)=>{le[ct.i]=[(Xe-(Tn-1)/2)*C/ye,0],it[ct.i]=Xe%2===1}),{ort:le,oben:it,hw:Je/(2*ye),hz:Be/(2*ye*L),zr:he+5/ye,ppu:ye}};if(!e[gt])if(ce)e[gt]=Z();else if(!M&&!r)e[gt]=Ue(30,12,1.75);else{let dt=2.4,Wt=null;for(let cn=0;cn<5;cn++){Wt=Ue(122/dt,46/dt,Je/Be);let rn=Math.min(Je/(2*Wt.hw),Be/(2*Wt.hz*L))/1.04;if(Math.abs(rn-dt)<.02)break;dt=(dt+rn)/2}e[gt]=Wt}let{ort:st,hw:rt,hz:Lt}=e[gt],Ft=aa(a,o,M?34:28,rt,Lt*L,M||r?ke:{...re,l:250,r:40,t:B+20,b:ee+56},ce?1:1.03),ln=o/(2*Ft.dist*Math.tan((M?34:28)*Math.PI/360)),vn=dt=>{let Wt=-Math.round((2*Ie(dt.n)+4)*ln*L+40),cn=Math.round((Ie(dt.n)+1.2)*ln)+8,rn=-Math.round((Ie(dt.n)+2.2)*ln*L+20);return[[8,0],[18,0],[30,0],[0,Wt],[20,Wt],[36,Wt],[cn,rn,"links"]]};for(let dt of W){let Wt=st[dt.i],cn=Se[dt.i],rn=Ie(cn)+1.2,yn=Nn[dt.i],Pn=f<0||f===dt.i?1:.4;h(rn,0,fs,yn,.26*Pn,{m:[Wt[0],0,Wt[1]],schritt:.08}),R([Wt[0],0,Wt[1]],Ie(cn)*.62+1.5,[1,.78,.52],.13*Pn),R([Wt[0],0,Wt[1]],Ie(cn)*.2+.8,[1,.9,.74],.5*Pn);let Tn=ve&&dt.i===c.repo?M||r||o<800?` · <b>+${ne.zahl(ve.neu)}</b>`:`<br>${_("raum.plusSeit",ve.neu,ne.uhr(c.start))}`:"";if(ce){let C=e[gt],he=C.oben[dt.i],be=he?-1:1,ye=5/C.ppu;C.zr-rn>ye+2&&g([Wt[0],0,Wt[1]+be*(rn+1)],[Wt[0],0,Wt[1]+be*(C.zr-ye)],yn,.34*Pn),x("n"+dt.i,[Wt[0],0,Wt[1]+be*C.zr],xt?`${Fa(yn)}<b>${dt.name}</b> ${ne.zahl(cn)}`:`${Fa(yn)}<b>${dt.name}</b><br><b>${ne.zahl(cn)}</b> · ${He(cn)}${Tn}`,he?"mitte ueber":"mitte",{aus:[[0,4*be],[0,8*be]],pflicht:!0,klemm:!0});continue}x("n"+dt.i,[Wt[0],0,Wt[1]+Ie(dt.n)+2.2],`${Fa(yn)}<b>${dt.name}</b><br><b>${ne.zahl(cn)}</b> · ${He(cn)}${Tn}`,"mitte",{dy:M||r?5:0,aus:[[0,10],[0,-8],[0,18],...M||r?[]:vn(dt)],pflicht:!0})}I((M||r?_("raum.anteileLiesKurz"):_("raum.anteileLies"))+(K?"":" "+_("haupt.keinStern")));let mn=dt=>{let Wt=st[dt.repo],cn=F*Math.sqrt(dt.nr-.5),rn=e.repos[dt.repo].basis+dt.nr%2*Math.PI+2.6*Math.log(1+cn/5)+(gr(dt.saat*7.3)+gr(dt.saat*3.1)-1)*(.55+1.2*Math.exp(-cn/5));return[Wt[0]+cn*Math.cos(rn),(gr(dt.saat*29)-.5)*2.4*(.4+1.6*Math.exp(-cn/7)),Wt[1]+cn*Math.sin(rn),f<0||f===dt.repo?1:.3]};return{name:t,neig:ce?.1:1,lies:T,key:`anteile|${f}|${q}`,zeichnung:ue,marken:S,farbart:1,fluss:!1,namen:null,korn:()=>null,pose:{az:Math.PI/2,pol:fe,x:0,y:0,z:0,...aa(a,o,M?34:28,rt,Lt*L,M||r?ke:{...re,l:250,r:40,t:B+20,b:ee+56},ce?1:1.03)},buehne:{kern:0,nebel:1.5,nebelMass:.5,dunkel:0,ton:.1,fern:.8,frei:!0},kopf:[ne.zahl(K),_("raum.anteileKopf",W.length)],stern:mn,zeig:(dt,Wt,cn)=>{for(let rn of W){let yn=st[rn.i],Pn=Ie(Se[rn.i])+2,Tn=cn(yn[0],0,yn[1]),C=cn(yn[0]+Pn,0,yn[1]),he=cn(yn[0],0,yn[1]+Pn);if(!Tn||!C||!he)continue;let be=Math.abs(C[0]-Tn[0]),ye=Math.abs(he[1]-Tn[1])||1;if(((dt-Tn[0])/be)**2+((Wt-Tn[1])/ye)**2<=1){let le=Se[rn.i],it=le-e.zaehle(i-30*de,rn.i);return{p:[yn[0],0,yn[1]-Pn],repo:rn.i,html:_("raum.anteileZeig",rn.name,le,K,He(le),it)}}}return null},tabelle:()=>({titel:_("raum.anteileTitel",ne.tag(i)),kopf:_("raum.anteileSpalten"),zeilen:W.map(dt=>[G(dt),ne.zahl(Se[dt.i]),He(Se[dt.i]),"+"+ne.zahl(Se[dt.i]-e.zaehle(i-30*de,dt.i))]).concat([[_("raum.zusammen"),ne.zahl(K),K?_("raum.prozent",100):_("raum.nochKeinStern"),"+"+ne.zahl(K-e.zaehle(i-30*de))]]),fuss:_("raum.anteileFuss")})}}let O=e.bekanntBis(i),me=Math.max(0,O-13),H=e.kornJe||1,pe=H>1,Ne=[0,0,0,0,0],De=e.repos.map(()=>[0,0,0,0,0]);if(O>=0){for(let W of e.repos)if(f<0||W.i===f)for(let K=me;K<=O;K++)for(let Se=0;Se<5;Se++)Ne[Se]+=e.qz[W.i][K][Se],De[W.i][Se]+=e.qz[W.i][K][Se]}let Qe=[0,1,2,3,4].filter(W=>Ne[W]>0&&e.QUELLEN[W]!=null),Ze=Qe.reduce((W,K)=>W+Ne[K],0),Ke=M?1:1.06,ut=se,_t=0,Ot=0,te=0;if(O>=0)for(let W=me;W<=O;W++){let K=U(W);K==null?W>=e.besVon&&Ot++:(_t++,te+=K)}if(!e._kz){e._kz=e.repos.map(()=>[0,0,0,0]);for(let W of e.koerner){let K=e._kz[W.repo];K[0]+=W.pos[0],K[1]+=W.pos[1],K[2]+=W.pos[2],K[3]++}for(let W of e._kz)W[3]&&(W[0]/=W[3],W[1]/=W[3],W[2]/=W[3])}let It=[Math.sin(ut),0,-Math.cos(ut)],bt=[-Math.cos(ut),0,-Math.sin(ut)],Ve=M?[[2,146,50],[-48,112,30],[44,118,30],[86,54,0],[-84,48,0]]:[[-196,30,0],[-104,92,50],[14,112,70],[122,96,50],[172,38,0]],nt={},Tt={};for(let W of Qe){let[K,Se,ve]=Ve[W];nt[W]=[It[0]*K+bt[0]*ve,Se,It[2]*K+bt[2]*ve],Tt[W]=[nt[W][0]*.42,Se*.5+6,nt[W][2]*.42]}let wt=(W,K,Se,ve)=>{let He=1-ve;return[He*He*W[0]+2*He*ve*K[0]+ve*ve*Se[0],He*He*W[1]+2*He*ve*K[1]+ve*ve*Se[1],He*He*W[2]+2*He*ve*K[2]+ve*ve*Se[2]]},z=e.REC0+me*de,w=e.REC0+(O+1)*de,J=O>=0?e.zaehle(Math.min(w-1,i),f)-e.zaehle(z-1,f):0,xe=O-me+1,Le=O>=0&&O+1<e.RECN&&w<=i?ne.kurz(w):null,A=O>=0?_("raum.zeitraum",xe,ne.kurz(w-de)):"",Q=_("raum.bindewort");for(let W of Qe){let K=nt[W],Se=Ve[W][0]<-150?-1:Ve[W][0]>150?1:0,ve=M&&Math.abs(Ve[W][0])>60?Math.sign(Ve[W][0]):0;if(W===4)for(let Ie=0;Ie<24;Ie+=2){let fe=L=>[K[0]+It[0]*4.5*Math.cos(L),K[1]+4.5*Math.sin(L),K[2]+It[2]*4.5*Math.cos(L)];g(fe(Ie/24*fs),fe((Ie+1)/24*fs),oa,.8)}else R(K,9,_a[W],.5,{auf:It}),R(K,2.6,[1,.96,.9],1.6,{auf:It});let He=_("raum.quelleWert",Ne[W]*H,pe,M,_("raum.prozent",Ne[W]/Ze*100)),F=`${Fa(_a[W])}<b>${e.QUELLEN[W]}</b>`;ve?x("q"+W,null,`${W===4?F.replace(Q,"<br>"+Q.trimStart()):F}<br>${He}`,(ve<0?"":"rechts ")+"ueber auflicht",{fest:(Ie,fe,L,ce)=>{let ke=ce(K);return ke&&[ve<0?10:Ie-10,ke[1]-12]},aus:[[0,-14],[0,-30],[0,-48],[0,-66],[0,60],[0,80],[0,96],[0,114]],pflicht:!0}):M||r?x("q"+W,[K[0],K[1]+7,K[2]],`${F}<br>${He}`,"mitte ueber auflicht",{aus:[[0,-10],[24,0,"links"],[-24,0,"rechts"],[0,-24],...b([40,60],.7)],pflicht:M}):x("q"+W,[K[0],K[1]+(Se?-7:8),K[2]],`${F}<br>${He}`,Se?"mitte auflicht":"mitte ueber auflicht",{aus:[[0,-14],[0,14],[-50,0],[50,0],[-90,0],[0,84],[70,84],[-70,84]]})}let ge=Ze?(e.zahlen||(e.zahlen=gl(e))).seiten(i,f):null;if(Ze&&(!ge||ge.length)){let W=K=>ge.slice(0,K).map(Se=>`${Se.name} ${ne.zahl(Se.count)}`).join(" · ");x("seiten",null,ge?M||r?_("raum.seitenKurz",ge.slice(0,2).map(K=>`${K.name} ${ne.zahl(K.count)}`).join(", ")):_("raum.seitenLang",ne.kurz(ge.bis),W(5)):_("raum.seitenUnbekannt"),"mitte ueber leise",{fest:(K,Se,ve,He)=>{let F=He([0,0,0]);return F&&[M?K/2:r?Math.max(F[0],N.l+200):F[0],N.b-(M?8:r?4:20)]},aus:[[0,-8],[0,-18]]})}let Fe=!Ze&&_t>0,at=Ze?"":e.besBis<0?_("raum.liesNie"):O<e.besVon?_("raum.liesVor",ne.tag(e.REC0+e.besVon*de)):_t?te===0?_("raum.liesNull"):_("raum.liesZuWenig",H):_("raum.liesLuecke");Ze?I(M||r?_("raum.herkunftLiesKurz",J):_("raum.herkunftLies",{je:H,tage:xe,von:ne.kurz(z),bis:ne.kurz(w-de),uebrige:e.QUELLEN[4],sterne:J,unbekannt:Ot,unterwegs:Le})):(x("nix",[0,40,0],Fe?te===0?_("raum.nixNull"):_("raum.nixZuWenig"):_("raum.nixUnbekannt"),"mitte auflicht"),I(at));let ze=M?36:30,D=M?104:196,ae=M?100:78;return{name:t,lies:T,key:`herkunft|${f}|${O}|${q}`,zeichnung:ue,marken:S,farbart:2,fluss:!0,namen:null,pose:{az:ut,pol:Ke,x:0,y:ze,z:0,...aa(a,o,M?44:34,D,ae,M?{...re,t:B+54,b:ee+18}:r?{...re,t:B+50,b:ee+12}:{...re,l:250,r:40,t:B+66,b:ee+18},1)},buehne:{kern:.9,kernMass:1,nebel:.9,nebelMass:1,dunkel:1,ton:.16,fern:1,korn:.3,frei:!0},kopf:Ze?[ne.zahl(Ze*H),_("raum.herkunftKopf",A,M,pe)]:Fe?[ne.zahl(te),_("raum.herkunftKopfOhne",A)]:["?",_("raum.herkunftKopfUnbekannt")],korn:W=>{if(f>=0&&W.repo!==f||W.tag<me||W.tag>O||!nt[W.quelle])return null;let K=W.quelle,Se=nt[K],ve=Tt[K],He=.3*Math.sqrt(Ne[K])+.6,F=gr(W.saat*71.7)*fs,Ie=Math.sqrt(gr(W.saat*23.3)),fe=Ie*Math.cos(F),L=Ie*Math.sin(F),ce=(gr(W.saat*41.9)-.5)*1.6;return[Se[0]+fe*.7,Se[1]+L*.7,Se[2]+ce*.7,W.pos[0],W.pos[1],W.pos[2],ve[0]+(It[0]*fe+bt[0]*ce)*He,ve[1]+L*He,ve[2]+(It[2]*fe+bt[2]*ce)*He]},stern:W=>[W.pos[0],W.pos[1],W.pos[2],f>=0&&W.repo!==f?.25:O>=0&&W.t>=z&&W.t<w?1.5:.6,1],zeig:(W,K,Se)=>{if(!Ze)return null;let ve=null,He=676;for(let F of Qe)for(let Ie of e.repos){if(!De[Ie.i][F])continue;let fe=e._kz[Ie.i];for(let L=1;L<12;L++){let ce=wt(nt[F],Tt[F],fe,L/12),ke=Se(...ce);if(!ke)continue;let Je=(ke[0]-W)**2+(ke[1]-K)**2;Je<He&&(He=Je,ve={p:ce,quelle:F,html:L<5?_("raum.zeigQuelle",e.QUELLEN[F],Ne[F]*H,Ze*H,pe):_("raum.zeigRepo",e.QUELLEN[F],Ie.name,De[Ie.i][F]*H,Ne[F]*H,pe)})}}return ve},tabelle:()=>({titel:O>=0?_("raum.herkunftTitel",P,ne.kurz(z),ne.kurz(w-de)):_("raum.herkunftTitelOhne",P),kopf:_("raum.herkunftSpalten"),zeilen:Ze?Qe.map(W=>[e.QUELLEN[W],_("raum.besucherZahl",Ne[W]*H,pe),_("raum.prozent",Ne[W]/Ze*100)]).concat([[_("raum.zusammen"),_("raum.besucherZahl",Ze*H,pe),_("raum.prozent",100)]],ge?ge.map(W=>[_("raum.seiteZeile",W.name),_("raum.aufrufe",W.count),_("raum.besucherN",W.uniques)]):[[_("raum.seitenZeile"),_("raum.unbekannt"),_("raum.unbekannt")]]):[[_("raum.zusammen"),Fe?ne.zahl(te):_("raum.unbekannt"),""]],fuss:Ze?_("raum.herkunftFuss",{je:H,uebrige:e.QUELLEN[4],unbekannt:Ot,seitenBis:ge?ne.kurz(ge.bis):null}):at})}}var dd=`
float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rsch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return rsch(p)*.55+rsch(p*2.13+7.1)*.3+rsch(p*4.31+3.7)*.15; }`,Rb=`
vec3 alterFarbe(float a){ float l=log2(1.+a);
  vec3 c=mix(vec3(.5,.72,1.),vec3(1.,.98,.95),smoothstep(.8,3.6,l)); c=mix(c,vec3(1.,.84,.46),smoothstep(4.3,6.4,l));
  c=mix(c,vec3(1.,.5,.16),smoothstep(6.9,8.3,l)); return mix(c,vec3(.96,.2,.08),smoothstep(8.7,9.9,l)); }`,Cb=`
attribute vec3 aPos; attribute vec4 aInf; attribute vec2 aZt; attribute vec3 aCol;
uniform float uT,uNow,uLeben,uA; varying vec2 vUv; varying vec3 vC; varying float vS;
void main(){ vec4 mv=modelViewMatrix*vec4(aPos,1.); float sa=aInf.z;
  float da=smoothstep(0.,aZt.y,uT-aZt.x), k=da*aInf.y*uA;
  float w=sa*6.283+uNow*.018*uLeben*(sa-.5), c=cos(w), s=sin(w);
  vUv=position.xy; vS=sa; mv.xy+=mat2(c,-s,s,c)*position.xy*aInf.x; gl_Position=projectionMatrix*mv;
  vC=aCol*k*.085; if(k<.002) gl_Position=vec4(2.,2.,2.,1.); }`,kb=`
varying vec2 vUv; varying vec3 vC; varying float vS; uniform float uNow,uLeben; ${dd}
void main(){ float r=length(vUv); if(r>1.) discard;
  vec2 q=vUv*2.3+vS*37.+vec2(uNow*.006*uLeben,0.); float n=fbm(q+fbm(q*2.1+5.)*1.1);
  gl_FragColor=vec4(vC*exp(-r*r*3.8)*smoothstep(1.,.5,r)*(.05+2.6*pow(n,3.5)),1.); }`,Pb=`
attribute vec3 aC; attribute vec2 aUv; attribute vec4 aArt; varying vec3 vC; varying vec2 vUv; varying vec4 vArt;
void main(){ vC=aC; vUv=aUv; vArt=aArt; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,zb=`
varying vec3 vC; varying vec2 vUv; varying vec4 vArt; uniform float uT,uNow,uLeben,uA,uSaum,uGeist; ${dd} ${Rb}
void main(){ float art=vArt.x;
  float da=vArt.y<-1e8?1.:mix(uGeist,1.,smoothstep(uSaum,0.,vArt.y-uT));
  vec3 grund=vArt.z<-1e8?vec3(1.):alterFarbe(max(uT-vArt.z,0.)); float I;
  if(art<.5){ float zug=rsch(vec2(vUv.x*.007+uNow*.01*uLeben,vUv.y*.5)), fein=rsch(vec2(vUv.x*.03,vUv.y*1.7+3.));
    I=(.1+.62*zug*zug+.3*fein*zug)*(.3+.7*pow(vArt.w,4.)); }
  else if(art<1.5){ I=exp(-vUv.x*vUv.x*4.5)*mix(1.,exp(-vUv.y*2.4),vArt.w); }
  else { float zug=rsch(vec2(vUv.x*5.,vUv.y*2.-uNow*.2*uLeben)); I=exp(-vUv.y*2.6)*(1.-vUv.y)*smoothstep(1.,.55,abs(vUv.x))*(.55+.7*zug); }
  gl_FragColor=vec4(grund*vC*I*da*uA,1.); }`,Ib=`
attribute vec3 aC; attribute float aZt; uniform float uT,uA,uSaum; varying vec3 vC;
void main(){ float da=aZt<-1e8?1.:mix(.3,1.,smoothstep(uSaum,0.,aZt-uT)); vC=aC*da*uA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,Lb="varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }",Nb=`
attribute vec3 aPos; attribute vec4 aInf; attribute vec3 aCol; uniform float uA; varying vec2 vUv; varying vec3 vC; varying vec2 vI;
void main(){ vUv=position.xy; vC=aCol*aInf.y*uA; vI=aInf.zw; vec4 mv=modelViewMatrix*vec4(aPos,1.); mv.xy+=position.xy*aInf.x; gl_Position=projectionMatrix*mv; }`,Ub=`
varying vec2 vUv; varying vec3 vC; varying vec2 vI;
void main(){ float r=length(vUv); if(r>1.) discard; vec3 c;
  if(vI.y<.5){ float I=exp(-r*r*60.)*1.1+.05/(1.+r*r*30.)*smoothstep(1.,.5,r); c=mix(vec3(1.,.72,.4),vec3(1.,.93,.8),exp(-r*r*40.))*I; }
  else { float s=vI.x, w=mix(.78,.012,s), rho=mix(.12,.2,s);
    float a=mix(exp(-r*r*5.5),1.-smoothstep(rho-w*.25,rho+w,r),smoothstep(0.,.3,s))*smoothstep(1.,.8,r);
    float sp=step(.95,s); vec2 q=abs(vUv);
    c=vec3(1.,.92,.78)*(a+sp*(exp(-q.y*60.)*exp(-q.x*3.6)+exp(-q.x*60.)*exp(-q.y*3.6))*.6); }
  gl_FragColor=vec4(c*vC,1.); }`,pd=()=>0,md=()=>pd(),Xh=()=>({nebel:{p:[],inf:[],zt:[],c:[]},fl:{p:[],c:[],uv:[],art:[]},li:{p:[],c:[],zt:[]},kern:{p:[],inf:[],c:[]}});function gd(t){let{szene:e,U:n}=t,i={blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0},s={uT:n.uT,uNow:n.uNow,uLeben:n.uLeben,uA:{value:0},uSaum:{value:1},uGeist:{value:.07}},r=new pn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),a=new nn({vertexShader:Cb,fragmentShader:kb,uniforms:s,...i}),o=new nn({vertexShader:Pb,fragmentShader:zb,uniforms:s,side:si,...i}),l=new nn({vertexShader:Ib,fragmentShader:Lb,uniforms:s,...i}),c=new nn({vertexShader:Nb,fragmentShader:Ub,uniforms:s,...i}),f=T=>new Float32Array(T);function d(){let T=new bi,I={},U=(ue,se,Te)=>{se.frustumCulled=!1,se.renderOrder=Te,se.visible=!1,I[ue]=se,T.add(se)};U("nebel",new _n(new us,a),2),U("fl",new _n(new bn,o),7),U("li",new hs(new bn,l),8),U("kern",new _n(new us,c),4);function ie(ue){ue=ue||Xh();for(let ee in I)I[ee].geometry.dispose();let se=ee=>{let re=new us;return re.setAttribute("position",r),re.setIndex([0,1,2,0,2,3]),re.instanceCount=ee,re},Te=(ee,re)=>new Kn(f(ee),re),N=(ee,re)=>new pn(f(ee),re),B=se(ue.nebel.p.length/3);B.setAttribute("aPos",Te(ue.nebel.p,3)),B.setAttribute("aInf",Te(ue.nebel.inf,4)),B.setAttribute("aZt",Te(ue.nebel.zt,2)),B.setAttribute("aCol",Te(ue.nebel.c,3)),I.nebel.geometry=B,I.nebel.visible=ue.nebel.p.length>0,B=new bn,B.setAttribute("position",N(ue.fl.p,3)),B.setAttribute("aC",N(ue.fl.c,3)),B.setAttribute("aUv",N(ue.fl.uv,2)),B.setAttribute("aArt",N(ue.fl.art,4)),I.fl.geometry=B,I.fl.visible=ue.fl.p.length>0,B=new bn,B.setAttribute("position",N(ue.li.p,3)),B.setAttribute("aC",N(ue.li.c,3)),B.setAttribute("aZt",N(ue.li.zt,1)),I.li.geometry=B,I.li.visible=ue.li.p.length>0,B=se(ue.kern.p.length/3),B.setAttribute("aPos",Te(ue.kern.p,3)),B.setAttribute("aInf",Te(ue.kern.inf,4)),B.setAttribute("aCol",Te(ue.kern.c,3)),I.kern.geometry=B,I.kern.visible=ue.kern.p.length>0}return{g:T,setze:ie}}let u=d(),p=d();e.add(u.g),u.g.add(p.g);let g=null,y=0,m=[0,0,0],h=new Me(0,0,1),R=!1,S=new cs,M=new Me,G=new Me;function P(T){R=!!T,T&&(T.key!==g&&(g=T.key,u.setze(T.statisch())),p.setze(T.fest),y=T.dreh||0,m=T.mitte,h.set(...T.achse),s.uSaum.value=T.saum||1,s.uGeist.value=T.geist??.07)}let q=(T,I,U)=>{let ie=Math.min(1,Math.max(0,(U-T)/(I-T)));return ie*ie*(3-2*ie)};function x(){let T=t.morph(),I=R?y*q(.34,.8,T):0;s.uA.value=R?q(.45,1,T):0,u.g.visible=s.uA.value>.001,G.set(...m),S.setFromAxisAngle(h,-I),e.quaternion.copy(S),e.position.copy(G).sub(M.copy(G).applyQuaternion(S)),e.updateMatrix(),e.matrixWorld.copy(e.matrix),S.invert(),p.g.quaternion.copy(S),p.g.position.copy(G).sub(M.copy(G).applyQuaternion(S))}pd=()=>t.morph();let v=t.setzeZeichnung,b=t.bild;return t.setzeZeichnung=T=>{v(T),P(T&&T.bild)},t.bild=(T,I,U)=>(x(),b(T,I,U)),{setze:P}}var vd=t=>Zh(Math.sin(t*12.9898)*43758.5453),Zh=t=>t-Math.floor(t),bl=(t,e,n)=>Math.min(n,Math.max(e,t)),Db=6e4,mi=[.86,.9,1],Ba=[.7,.83,1],Fb=[1,.66,.34];var C_=Math.PI/180,Bb=t=>{let e=Math.pow(10,Math.floor(Math.log10(t)));return(t/e>=5?5:t/e>=2?2:1)*e};function Ob(t,e){let{W:n,H:i}=t,s=n<700,r=!s&&e,a=t.frei,o=t.rad.Rr,l=t.rad.band,c=t.rad.y,f=t.rad.cx,d=t.rad.cy,u=s?46:38,p=s?440:290,g=1.55,y=2*p*Math.tan(u*Math.PI/360)/i,m=Math.sin(g),h=Math.cos(g),R=(x,v,b=0)=>{let T=(p-b)/p*y,I=(x-n/2)*T,U=(i/2-v)*T;return[I,U*m+b*h,-U*h+b*m]},S=(x,v,b)=>R(f+x*Math.sin(v),d-x*Math.cos(v),b),M=a.t+(s?10:r?2:44),G=s?34:r?20:46,P=0;for(let x of t.unten)P=Math.max(P,Math.hypot(d-(x.t-G),Math.min(n/2,Math.max(Math.abs(x.l-f),Math.abs(x.r-f)))));let q=Math.max(P+60,d-M);return{W:n,H:i,M:t,eng:s,fl:r,cx:f,cy:d,Rr:o,band:l,rand:c,u:y,dist:p,welt:R,P:S,r0:P,r1:q,grenze:a.b,achse:[0,h,m],mitte:R(f,d),pose:{az:Math.PI/2,pol:g,dist:p,x:0,y:0,z:0,sx:0,sy:0,fov:u}}}function xl(t){let e=Xh(),n=7,i=()=>(n=n*1664525+1013904223>>>0,n/4294967296),s=(u,p,g,y=1,m=-1e9,h=1)=>{e.nebel.p.push(...u),e.nebel.inf.push(p*t.u,y,i(),0),e.nebel.zt.push(m,h),e.nebel.c.push(...g)},r=(u,p,g=mi,y=1,m=-1e9,h=m,R=y)=>{e.li.p.push(...u,...p),e.li.c.push(g[0]*y,g[1]*y,g[2]*y,g[0]*R,g[1]*R,g[2]*R),e.li.zt.push(m,h)},a=(u,p,g,y,m=mi,h=1,R=null,S=!1)=>{let M=u(p);for(let G=1;G<=y;G++){let P=p+(g-p)*G/y,q=u(P);(!S||G%2)&&r(M,q,m,h,R?R(p+(g-p)*(G-1)/y):-1e9,R?R(P):-1e9),M=q}},o=(u,p,g,y,m,h=null,R=0)=>a(S=>t.P(u,S),p,g,Math.max(1,Math.ceil(Math.abs(g-p)/(R?R/u:.012))),y,m,h,!!R),l=(u,p,g,y,m)=>{for(let h of[0,1,2,0,2,3])e.fl.p.push(...u[h]),e.fl.c.push(p[0]*g,p[1]*g,p[2]*g),e.fl.uv.push(...y[h]),e.fl.art.push(...m[h])};return{d:e,zz:i,nebel:s,linie:r,kurve:a,bogen:o,viereck:l,strahl:(u,p,g,y,m,h,R=0,S=-1e9)=>{let M=[0,S,-1e9,R];l([t.P(p,u-y/p),t.P(p,u+y/p),t.P(g,u+y/g),t.P(g,u-y/g)],m,h,[[-1,0],[1,0],[1,1],[-1,1]],[[1,...M.slice(1)],[1,...M.slice(1)],[1,...M.slice(1)],[1,...M.slice(1)]])},spur:(u,p,g,y,m,h,R,S=.7)=>{let M=Math.max(1,Math.ceil(Math.abs(g-p)/.014));for(let G=0;G<M;G++){let P=G/M,q=(G+1)/M,x=p+(g-p)*P,v=p+(g-p)*q,b=h(x),T=h(v);l([t.P(u-y,x),t.P(u+y,x),t.P(u+y,v),t.P(u-y,v)],[1,1,1],m,[[-1,P],[1,P],[1,q],[-1,q]],[[1,b,R,S],[1,b,R,S],[1,T,R,S],[1,T,R,S]])}},kern:(u,p,g,y,m=0,h=0)=>{e.kern.p.push(...u),e.kern.inf.push(p*t.u,y,m,h),e.kern.c.push(...g)}}}function Hb(t,e,n,i,s,r,a,o,l,c=.012,f=[1,1,1]){for(let d=1;d<=n.length;d++){let u=n[d-1].t,p=d<n.length?n[d].t:o;if(p<=u)continue;let g=Math.max(1,Math.ceil((r(p)-r(u))/c)),y=d*s,m=y<3?[0,1]:y<18?[0,.6,1]:[0,.35,.65,.86,1],h=R=>a(n[bl(Math.round(R*d)-1,0,n.length-1)].t);for(let R=0;R<g;R++){let S=u+(p-u)*R/g,M=u+(p-u)*(R+1)/g,G=r(S),P=r(M),q=a(S),x=a(M);for(let v=0;v+1<m.length;v++){let b=m[v],T=m[v+1],I=h(b),U=h(T);t.viereck([e.P(i+b*y,G),e.P(i+b*y,P),e.P(i+T*y,P),e.P(i+T*y,G)],f,l,[[G*i,b*y],[P*i,b*y],[P*i,T*y],[G*i,T*y]],[[0,q,I,b],[0,x,I,b],[0,x,U,T],[0,q,U,T]])}}}}var vr={name:"",T:0,k:0},xd=(t,e,n)=>((vr.name!==t||md()<.4||Math.abs((vr.T-e)*vr.k)>.45)&&(vr.name=t,vr.T=e,vr.k=n(e)),vr);function Kh(t,{D:e,S:n,T:i,mobil:s,flach:r,M:a}){let o=e.ereignis,l=n.repo>=0&&e.repos[n.repo]?n.repo:-1,c=Ob(a,r),{W:f,H:d,eng:u,cx:p,cy:g,Rr:y,r0:m,r1:h}=c,R=[],S=`${f}x${d}`,M=N=>e.repos[N].name+(e.repos[N].privat?` · ${_("haupt.privat")}`:""),G=l>=0?M(l):_("rad.alle"),P=N=>e.tagRel(N),q="",x=N=>{q=N},v=c.fl,b=(N,B,ee,re="",O={})=>{v&&(N==="ziel"||N==="stand"||N==="yb"||N==="spaeter"||N==="knl"||/^fehlt\d*$/.test(N)||N==="davor"||N==="danach"||/^(y|s|sp|w)\d/.test(N))||R.push({key:N,p:B,html:ee,cls:re,dy:re.includes("achse")&&!re.includes("mittig")&&!re.includes("ueber")?6:re.includes("ueber")?-4:0,...O})};if(!e.qz){e.qz=e.repos.map(()=>Array.from({length:e.RECN},()=>[0,0,0,0,0]));for(let N of e.koerner)e.qz[N.repo][N.tag][N.quelle]++}let T=N=>{let B=null;for(let ee of e.repos)(l<0||ee.i===l)&&e.bes[ee.i][N]!=null&&(B=(B||0)+e.bes[ee.i][N]);return B},I=N=>{let B=e.REC0+N*de;return e.zaehle(Math.min(i,B+de-1),l)-e.zaehle(B-1,l)},U=(N,B)=>({r:Math.hypot(N-p,B-g),a:Math.atan2(N-p,g-B)}),ie=(N,B,ee,re={})=>()=>({lp:[],lc:[],fp:[],fc:[],bild:{key:N,statisch:B,fest:ee.d,mitte:c.mitte,achse:c.achse,...re}}),ue=(N,B,ee)=>{N.strahl(0,B,ee,u?3:4,Ba,.2),N.linie(c.P(B,0),c.P(ee,0),mi,.5,-1e9,-1e9,.2),N.kern(c.P(B,0),u?44:64,[1,1,1],.55);for(let re=0;re<4;re++)N.nebel(c.P(B+(N.zz()-.3)*26,(N.zz()-.5)*60/B),(u?22:34)+N.zz()*26,Fb,.9+N.zz()*.8)},se=(N,B,ee,re,O)=>{let me=c.grenze-6,H=Math.hypot(re-B,O-ee);if(H<14||ee>me)return;let pe=9/H,Ne=O>me?(me-ee)/(O-ee):1;if(Ne<=pe)return;let De=Qe=>c.welt(B+(re-B)*Qe,ee+(O-ee)*Qe);N.linie(De(pe),De(Ne),Ba,.24,-1e9,-1e9,.02),Ne<1&&N.linie(De(Math.max(Ne,1-12/H)),De(1),Ba,.06,-1e9,-1e9,.4)},Te=(N,B=1)=>{let ee=(u?Math.min(78,f*.2):v?64:bl(f*.125,120,190))*B,re=u?f-ee-14+(B-1)*40:f-ee-Math.max(70,f*.08)+(B-1)*60,O=a.frei.t+(u?ee*.46+22:v?ee*.5+6:ee*.42+64),me=-.5,H=.42,pe=ee/104,Ne=-520,De=pe*c.u*(c.dist-Ne)/c.dist,Qe=Ze=>{let Ke=Ze[0]*Math.cos(me)-Ze[2]*Math.sin(me),ut=Ze[0]*Math.sin(me)+Ze[2]*Math.cos(me);return N(re+Ke*pe,O-ut*pe*H-Ze[1]*pe,Ne-ut*De*.9)};return{R:ee,gx:re,gy:O,kipp:H,ms:De,ort:Qe,sperr:[re-ee*.58,O-ee*H*.9,re+ee*.66,O+ee*H*.9],stern:(Ze,Ke)=>[...Qe(Ze.pos),Ke,De,1],unter:()=>[re,O+ee*H+(u?10:16)],zier:(Ze,Ke)=>{Ze.kern(Qe([0,0,0]),ee*.5,[1,1,1],.5);let ut=u?5:9;for(let _t=0;_t<ut;_t++){let Ot=Ze.zz()*6.283,te=(.5+Ze.zz()*1.5)*ee;Ze.nebel(N(re+Math.cos(Ot)*te*1.5,O+Math.sin(Ot)*te*.7+ee*.2,Ne*.6),ee*(.7+Ze.zz()*.9),[Ke[0]*.5+.2,Ke[1]*.5+.24,Ke[2]*.5+.42],.22+Ze.zz()*.3)}}}};if(t==="stunden"){let N=o.lage(i),B=Math.floor(i/de)*de,ee=l>=0?l:B===o.tag&&N?o.repo:-1,re=ee>=0?e.repos[ee].sterne:e.sterne,O=L=>ee>=0?L.nr:L.gnr,me=e.zaehle(B-1,ee),H=re.slice(me,e.zaehle(B+de-1,ee)),pe=H.filter(L=>L.genau),Ne=re.slice(e.zaehle(B-de-1,ee),me).filter(L=>L.genau),De=pe.length,Qe=pe.filter(L=>L.t<=i).length,Ze=H.filter(L=>!L.genau&&L.t<=i).length,Ke=Qe+Ze,ut=ee>=0?M(ee):_("rad.alle"),_t=o.kand[0],Ot=B===o.tag&&ee===o.repo&&N,te=!!(Ot&&_t&&N.stufe!=="offen"),It=L=>L.veroeffentlicht>=B&&L.veroeffentlicht<B+de?ne.uhr(L.veroeffentlicht):`${ne.kurz(L.veroeffentlicht)} ${ne.uhr(L.veroeffentlicht)}`,bt=y-c.band-6,Ve=m+(u?26:v?10:24),nt=Math.min(u?30:44,(h-Ve-(u?50:v?30:88))/(Math.max(De,Ne.length,7)+1)),Tt=Ve+(Math.max(De,3)+1)*nt,wt=L=>{let ce=pe.find(gt=>gt.t<=L),ke=ce?null:Ne[Ne.length-1],Je=Math.min(L-5*fn,ce?ce.t:1/0,ke&&L-ke.t<38*fn?ke.t-1.2*fn:1/0,te?Math.min(...o.kand.map(gt=>gt.t)):1/0),Be=bl(L-Je+(u?.5:.9)*fn,6*fn,40*fn);return Math.asin(Math.min(.9,(f/2-(u?22:v?a.kopf.r+16:96))/(Tt+44)))/Be},z=xd(`stunden|${S}|${B}|${Math.round(m)}`,i,wt),w=z.k,J=z.T,xe=(J-i)*w,Le=w*fn*bt/26,A=L=>(L-J)*w,Q=(L,ce,ke)=>c.P(L,A(ce),ke),ge=(L,ce,ke)=>c.P(L,ce-xe,ke),Fe=(L,ce,ke)=>ge(Math.hypot(L-p,ce-g),Math.atan2(L-p,g-ce),ke),at=L=>P(J+L/w),ze=L=>{let ce=Tt+26-(L.id==="k1"?(u?3.2:2)*nt:0),ke=a.kopf.b+(u?L.id==="k1"?62:26:52);for(let Je=0;Je<4;Je++){let Be=p+ce*Math.sin((L.t-i)*w);(u||Be<a.kopf.r+24)&&(ce=Math.min(ce,Math.hypot(g-ke,p-Be)))}return Math.max(Ve+3*nt,ce)},D=Te(Fe,Qe?1:u?1.3:1.45),ae=[...Ne,...pe].filter(L=>L.t<=i).length,W=e.zaehle(i)-ae,K=ee>=0?Nn[ee]:Ba,Se=[K[0]*.8,K[1]*.95,K[2]*1.2],ve=[1,.9,.72],He=new Map;pe.forEach((L,ce)=>He.set(L,ce+1)),Ne.forEach((L,ce)=>He.set(L,ce+1));let F=`stunden|${B}|${ee}|${te?N.stufe:"-"}|${S}|${J}|${Math.round(m)}|${Math.round(h)}|${Math.round(a.kopf.b)}|${Math.round(a.kopf.r)}|${Qe?1:0}`,Ie=()=>{let L=xl(c);D.zier(L,K);for(let[ce,ke,Je]of[[B-de,Ne,.6],[B,pe,1]]){L.bogen(Ve,A(ce),A(ce+de),mi,.4*Je,at);for(let Be=0;Be<=24;Be++){let gt=ce+Be*fn;L.linie(Q(Ve,gt),Q(Ve-(Be%6===0?11:Be%3===0?7:4),gt),mi,(Be%3===0?.6:.34)*Je)}L.linie(Q(Ve-14,ce),Q(Tt+20,ce),mi,.3,-1e9,-1e9,.06),Hb(L,c,ke,Ve,nt,A,P,ce+de,.55*Je,.02),ke.forEach((Be,gt)=>{L.spur(Ve+(gt+1)*nt,A(Be.t),A(ce+de),u?1.6:2.2,.85*Je,at,P(Be.t),.55);for(let Ue=0;Ue<4;Ue++)L.nebel(Q(Ve+(gt-.4+1.6*L.zz())*nt,Be.t+(L.zz()*3.4-.3)*fn/Le,(L.zz()-.5)*12),(30+L.zz()*60)*(u?.5:1),Se,(1+L.zz()*1.3)*Je*(u?.7:1),P(Be.t),.02)})}if(te){let ce=N.stufe==="wahrscheinlich"?.5:.9,ke=A(_t.t),Je=.2;for(let Be=0;Be<14;Be++){let gt=Be/14,Ue=(Be+1)/14,xt=ke+Je*gt,Z=ke+Je*Ue,st=at(xt),rt=at(Z),Lt=Math.min(Tt+10,ze(_t)-12);L.viereck([c.P(Ve,xt),c.P(Lt,xt),c.P(Lt,Z),c.P(Ve,Z)],ve,.34*ce,[[-1,gt],[1,gt],[1,Ue],[-1,Ue]],[[2,st,-1e9,0],[2,st,-1e9,0],[2,rt,-1e9,0],[2,rt,-1e9,0]])}for(let Be of o.kand){let gt=Be.id==="k1",Ue=A(Be.t),xt=ze(Be);gt?L.kurve(Z=>c.P(Z,Ue),Ve-14,xt,26,ve,.6,null,!0):(L.strahl(Ue,Ve-14,xt,3.5,ve,.4*ce+.1),L.linie(c.P(Ve-14,Ue),c.P(xt,Ue),ve,.8)),L.kern(c.P(xt,Ue),gt?11:15,[1,1,1],gt?.7:N.stufe==="wahrscheinlich"?1.5:4,gt?.3:N.stufe==="wahrscheinlich"?.74:1,1)}}return L.d},fe=xl(c);ue(fe,Ve-16,Tt+20);for(let L=1;L<=Qe;L++)fe.linie(c.P(Ve+L*nt,0),c.P(Ve+L*nt,6/Ve),mi,.8);for(let L of[...Ne,...pe]){if(L.t>i)continue;let ce=(L.t-i)*w,ke=ce/Le,Je=Ve+He.get(L)*nt,Be=p+Je*Math.sin(ce),gt=g-Je*Math.cos(ce),Ue=p+bt*Math.sin(ke),xt=g-bt*Math.cos(ke);if(Be<-40||Be>f+40)continue;let Z=0,st=1;for(let rt=0;rt<14;rt++){let Lt=(Z+st)/2;Math.hypot(Be+(Ue-Be)*Lt-p,gt+(xt-gt)*Lt-g)>y+3?Z=Lt:st=Lt}se(fe,Be,gt,Be+(Ue-Be)*Z,gt+(xt-gt)*Z)}for(let L of[B-de,B])for(let ce=0;ce<24;ce+=3){let ke=L+ce*fn,Je=(ke-i)*w,Be=p+Ve*Math.sin(Je),gt=g-Ve*Math.cos(Je);!u&&Be<430&&gt>d-150||v&&gt>c.rand-78||b(`h${L===B?"":"g"}${ce}`,Q(Ve-13,ke),ce===0?`<b>${ne.wt(ke)} ${ne.kurz(ke)}</b>`:String(ce).padStart(2,"0")+(ce===12?" "+_("haupt.uhr"):""),"achse mitte"+(L===B?"":" leise"))}if(b("yb",ge(Ve,(u?9:12)/Ve),_("rad.umMitternacht",ne.zahl(me),u),"summe mittig"),Qe&&b("yd",ge(Ve+Qe*nt,(u?9:12)/Ve),_("rad.sterneFett",ne.zahl(me+Ke),me+Ke),"mittig hell"),te){for(let L of o.kand){let ce=L.id==="k1",ke=(L.t-i)*w,Je=ze(L),Be=p+Je*Math.sin(ke),gt=g-Je*Math.cos(ke),Ue=_("haupt.stufe")[o.stufeVon(L,i)||"moeglich"];Be<4||(ce?b("knl",Fe(Math.max(u?12:16,Be-(u?26:30)),gt-(u?8:12)),u?`<b>${It(L)}<br>${L.kurz}</b><br>${Ue}`:`<b>${It(L)} ${L.kurz}</b><br>${Ue}`,"ueber",{aus:[[0,-10],[0,10],[10,0]]}):b("khn",Fe(Be+(u?11:16),gt),`<b>${It(L)} ${L.kurz}</b><br>${Ue}`,"mittig",{aus:[[0,-8],[0,8],[0,-18],[6,16]]}))}b("davor",Q(Ve+(u?7:8.5)*nt,_t.t-(u?.45:.18)*fn),_("rad.davor",ne.zahl(N.davor),u),"rechts mittig",{aus:[[0,16],[0,-16],[0,32]]}),N.danach&&b("danach",Q(Math.min(Tt-(u?4:10),ze(_t)-(u?52:64)),_t.t+(u?.5:.18)*fn),_("rad.danach",ne.zahl(N.danach),u),"mittig",{aus:[[0,14],[0,28],[0,-14],[0,44]]})}else if(Ot){let L=(o.start-i)*w;b("offen",Fe(Math.max(u?10:60,p+(Tt+30)*Math.sin(L)-(u?150:0)),g-(Tt+30)*Math.cos(L)),_("rad.offen",u),"ueber",{aus:[[0,20],[0,44],[30,60],[60,90]]})}if(i<B+de-2*fn&&(De||!u)&&b("stand",ge(Ve+(Qe>=1&&Qe<=(u?4:3)?Qe+(u?2.6:1.6):u?2.2:2.6)*nt,(u?14:70)/Ve),_("rad.spaeter",u),"leise mittig"),!Qe){let L=i<B+de-Db,ce=me>0?re[me-1]:null;b("leer",ge(Ve+(u?3.4:2.6)*nt,(u?-12:-22)/Ve),Ze?_("rad.nurOhneZeit",Ze,u):`<b>${L?_("rad.bisKein",ne.uhr(i),u):_("rad.keinAmTag",u)}</b><br>${_("rad.gemessen")}${ce?`<br><span class="lz">${_("rad.letzter",`${ne.wt(ce.t)} ${ne.kurz(ce.t)}`,u?"":e.repos[ce.repo].name)}</span>`:""}`,"rechts mittig",{aus:[[0,-20],[0,20],[0,-44]]})}x(_("rad.liesStd",u||v,`${ne.wt(B)} ${ne.tag(B)}`)+(Ze?" "+_("rad.liesOhneZeit",Ze,Ke):""));{let L=D.unter();b("fern",Fe(L[0],L[1]),_("rad.fern",ne.zahl(W),W,u,ee<0&&!Ze?"aelter":"uebrig"),"mitte leise",{aus:[[0,14],[0,-D.R*D.kipp*2-50]]})}return{name:t,lies:q,key:F,pose:c.pose,sperr:[D.sperr],buehne:{kern:0,nebel:1.15,nebelMass:D.ms,dunkel:0,ton:.3,fern:.9},neig:.12,zeichnung:ie(F,Ie,fe,{dreh:xe,saum:.6/(w*de*Ve),geist:0}),marken:R,farbart:1,fluss:!1,namen:null,korn:()=>null,zeig:(L,ce)=>{let ke=U(L,ce),Je=i+ke.a/w;if(ke.r<Ve-30||ke.r>Tt+30||Je<B||Je>=B+de)return null;if(Je>i)return{p:Q(Ve+Qe*nt,Je),html:_("rad.zeigSpaeter",ne.uhr(Je))};let Be=pe.filter(gt=>gt.t<=Je).length;return{p:Q(Ve+Be*nt,Je),html:_("rad.zeigStd",ne.uhr(Je),ne.zahl(me+Be),me+Be,Be,Ze)}},kopf:[ne.zahl(Ke),_("rad.kopfStd",Ke,`${ne.wt(B)} ${ne.kurz(B)}`,ut)],stern:L=>{let ce=He.get(L);return ce?[...Q(Ve+ce*nt,L.t,(L.saat-.5)*3),L.t<B?.6:te&&L.t>=o.start&&L.t<_t.t?.4:1,1,0]:L.t>=B+de?null:D.stern(L,ee<0||L.repo===ee?.5:.26)},tabelle:()=>({titel:_("rad.tabStdTitel",`${ne.wt(B)} ${ne.tag(B)}`,ut),kopf:[..._("rad.tabStdKopf"),te?_("rad.tabZu",_t.kurz,It(_t)):_("haupt.tabRepo")],zeilen:H.filter(L=>L.t<=i).map(L=>[L.genau?ne.uhr(L.t):L.art==="seen"?_("haupt.gesehen",ne.uhr(L.t)):_("haupt.nurTag"),ne.zahl(O(L)),te?L.t<_t.t&&(L.genau||L.art==="seen")?_("rad.davorWort"):L.genau?_("rad.danachWort"):_("rad.unbekannt"):M(L.repo)]),fuss:H.length?Ze?_("rad.tabOhneZeit",Ze):"":_("rad.keinAmTag",!1)})}}if(t==="besucher"){let N=e.bekanntBis(i),B=e.RECN,ee=e.besBis<0,re=Array.from({length:B},(Z,st)=>T(st)),O=re.map((Z,st)=>st<=N?Z:null),me=Math.max(1,Math.min(B,Math.floor((i-e.REC0)/de)+1)),H=u?14:15,pe=N>=0?O:re,Ne=pe.some(Z=>Z!=null),De=1;for(let Z of pe)Z>De&&(De=Z);let Qe=Z=>!ee&&Z>=e.besVon&&Z<=N&&O[Z]==null,Ze=Z=>!ee&&Z>N&&Z>=e.besVon&&Z<me&&e.REC0+Z*de<=i,Ke=m+(u?28:v?10:22),ut=(h-Ke-(u?56:v?30:92))/De,_t=Math.asin(Math.min(.9,(f/2-(u?10:v?a.kopf.r+14:30))/(Ke+De*ut+20)))/((H+.7)*de),Ot=xd(`besucher|${S}|${Math.round(m)}|${De}`,i,()=>_t),te=Ot.k,It=Ot.T,bt=(It-i)*te,Ve=Z=>(Z-It)*te,nt=(Z,st,rt)=>c.P(Z,Ve(st),rt),Tt=(Z,st,rt)=>c.P(Z,st-bt,rt),wt=(Z,st,rt)=>Tt(Math.hypot(Z-p,st-g),Math.atan2(Z-p,g-st),rt),z=Z=>P(It+Z/te),w=Z=>e.REC0+(Z+.5)*de,J=.31*de,xe=de*te*Ke,Le=Te(wt),A=Math.max(0,me-H),Q=(Math.PI-.5)/te,ge=Math.max(e.REC0,It-Q),Fe=Math.min(e.REC0+B*de,It+Q),at=Math.max(0,Math.ceil((ge-e.REC0)/de)),ze=Math.min(B,Math.floor((Fe-e.REC0)/de)),D=(l>=0?[e.repos[l]]:[...e.repos]).sort((Z,st)=>st.n-Z.n),ae=e.repos.map(()=>new Array(B).fill(0));for(let Z=0;Z<B;Z++){let st=0;for(let rt of D)ae[rt.i][Z]=st,st+=e.bes[rt.i][Z]||0}let W=O.filter(Z=>Z!=null).sort((Z,st)=>Z-st),K=W.length?W[W.length>>1]:De*.7,Se=new Map;for(let Z of e.sterne){if(l>=0&&Z.repo!==l||Z.t<e.REC0||Z.t>=e.REC0+B*de)continue;let st=Math.floor((Z.t-e.REC0)/de),rt=Se.get(st);rt||Se.set(st,rt=[]),Z._bj=rt.length,rt.push(Z)}let ve=Z=>Ke+(O[Z]||0)*ut,He=Z=>Math.min(u?5:7,Math.max(.5,h+(v?-10:16)-ve(Z)-12)/Math.max(1,(Se.get(Z)||[]).length)),F=Math.max(1,Bb(De/2.4)),Ie=`besucher|${l}|${N}|${me}|${S}|${It}|${Math.round(m)}|${Math.round(h)}`,fe=Z=>!(l>=0&&Z.repo!==l||Z.t<e.REC0+A*de||Z.t>=e.REC0+B*de),L=0;for(let Z of e.sterne){if(Z.t>i)break;fe(Z)||L++}let ce=()=>{let Z=xl(c);if(Le.zier(Z,Ba),Fe>ge&&Z.bogen(Ke,Ve(ge),Ve(Fe),mi,.42),e.REC0+B*de<=It+Q&&Z.bogen(Ke,Ve(e.REC0+B*de),Ve(e.REC0+B*de)+.7,mi,.16,null,7),Ne)for(let rt=F;rt<=De;rt+=F)Z.bogen(Ke+rt*ut,-1.4,1.4,mi,.085);for(let rt=at;rt<=ze;rt++){let Lt=e.REC0+rt*de,Ft=new Date(Lt).getUTCDay()===1;Z.linie(nt(Ke,Lt),nt(Ke-(Ft?11:5),Lt),mi,Ft?.6:.3)}let st=rt=>{let Lt=Ve(w(rt)-J),Ft=Ve(w(rt)+J),ln=Ke+K*ut;Z.kurve(vn=>c.P(vn,Lt),Ke,ln,22,mi,.55,null,!0),Z.kurve(vn=>c.P(vn,Ft),Ke,ln,22,mi,.55,null,!0),Z.bogen(ln,Lt,Ft,mi,.55,null,5)};for(let rt=A;rt<B;rt++){if(O[rt]==null){(Qe(rt)||Ze(rt))&&st(rt);continue}Z.bogen(ve(rt),Ve(w(rt)-J),Ve(w(rt)+J),mi,.7);for(let Lt of D){let Ft=e.bes[Lt.i][rt]||0;if(!(Ft*ut<12))for(let ln=0;ln<(Ft*ut>70?2:1);ln++)Z.nebel(nt(Ke+(ae[Lt.i][rt]+Ft*(.15+.7*Z.zz()))*ut,w(rt)+(Z.zz()-.5)*.6*de,(Z.zz()-.5)*14),bl(Ft*ut*.6,20,60)+Z.zz()*22,Nn[Lt.i],.9+Z.zz()*1.1)}}return Z.d},ke=xl(c);if(ue(ke,Ke-16,h+4),Ne)for(let Z=F;Z<=De;Z+=F)ke.linie(c.P(Ke+Z*ut,0),c.P(Ke+Z*ut,7/Ke),mi,.8),b("y"+Z,Tt(Ke+Z*ut,11/Ke),ne.zahl(Z),"summe mittig");for(let Z=A;Z<me;Z++){if(O[Z]==null)continue;let st=(w(Z)-i)*te,rt=(w(Z)-i)/de*7/y;Math.abs(Ke*Math.sin(st))>f/2+20||se(ke,p+(Ke-8)*Math.sin(st),g-(Ke-8)*Math.cos(st),p+(y+3)*Math.sin(rt),g-(y+3)*Math.cos(rt))}for(let Z=at;Z<=ze;Z++){let st=e.REC0+Z*de,rt=Ve(st)+bt,Lt=p+Ke*Math.sin(rt),Ft=g-Ke*Math.cos(rt);new Date(st).getUTCDay()===1&&Z<B&&Lt>-80&&!(Lt<420&&Ft>d-150&&!u)&&b("w"+Z,nt(Ke-13,st),(u?"":ne.wt(st)+" ")+ne.kurz(st),"achse leise")}if(xe>=28)for(let Z=A;Z<=N;Z++)O[Z]!=null&&b("s"+Z,nt(ve(Z)+14+(Se.get(Z)||[]).length*He(Z),w(Z)),ne.zahl(O[Z]),"mitte ueber summe");let Je=[];for(let Z=Math.max(A,e.besVon);Z<=N;Z++)Qe(Z)&&Je.push(Z);let Be=0;for(let Z=e.besVon;Z<=N;Z++)Qe(Z)&&Be++;if(N>=0){Je.length<=3&&Je.forEach((rt,Lt)=>b("fehlt"+(Lt||""),nt(Ke+De*ut+(u?30:44),w(rt)),_("rad.fehlt",ne.kurz(e.REC0+rt*de),u),"mitte ueber",{aus:[[0,-14],[0,14]]}));let Z=Math.max(N+1,e.besVon),st=me-1;Z<=st&&Ze(st)&&b("weg",Tt(Ke+De*ut+(u?24:30),(u?44:58)/Ke),_("rad.weg",ne.kurz(e.REC0+Z*de),st>Z?ne.kurz(e.REC0+st*de):"",u),"ueber",{aus:[[0,16],[0,40],[0,70],[0,110],[0,150]]})}else b("nix",Tt(Ke+(h-Ke)*.45,u?0:-50/Ke),_(ee?"rad.nixNie":"rad.nix",u),u?"mitte mittig auflicht":"rechts mittig");x(ee?_("rad.liesNie"):_("rad.liesBes",u||v,e.kornJe)+(Je.length>3?" "+_("rad.liesFehlt",Je.length):""));let gt=null,Ue=0,xt=Math.max(0,e.besVon,N-13);if(N>=0)for(let Z=xt;Z<=N;Z++)O[Z]!=null?gt=(gt||0)+O[Z]:Ue++;{let Z=Le.unter();b("fern",wt(Z[0],Z[1]),_("rad.fern",ne.zahl(L),L,u,l<0?"frueher":"uebrig"),"mitte leise",{aus:[[0,14],[0,-Le.R*Le.kipp*2-50]]})}return{name:t,lies:q,key:Ie,pose:c.pose,sperr:[Le.sperr],buehne:{kern:0,nebel:1.15,nebelMass:Le.ms,dunkel:0,ton:.3,fern:.9},neig:.12,zeichnung:ie(Ie,ce,ke,{dreh:bt}),marken:R,farbart:1,fluss:!1,nurName:!0,kopf:ee?[_("rad.unbekannt"),_("rad.kopfNie")]:gt==null?["?",_("rad.kopfJetztUnbekannt")]:[ne.zahl(gt),_("rad.kopfBes",N-xt+1,ne.kurz(e.REC0+N*de),G,Ue)],stern:Z=>{if(!fe(Z))return Z.t>=e.REC0+B*de?null:Le.stern(Z,l<0||Z.repo===l?.5:.26);let st=Math.floor((Z.t-e.REC0)/de);return[...nt(ve(st)+12+Z._bj*He(st),w(st),(Z.saat-.5)*3),1,1,0]},korn:Z=>l>=0&&Z.repo!==l||Z.tag>N||Z.tag<A?null:nt(Ke+(ae[Z.repo][Z.tag]+Zh(Z.saat*57.3)*e.bes[Z.repo][Z.tag])*ut,w(Z.tag)+(vd(Z.saat*37.1)+vd(Z.saat*61.7)-1)*J*1.25,(Zh(Z.saat*91.7)-.5)*12),namen:Z=>{if(N<0||l>=0||u)return null;let st=N;for(;st>0&&O[st]==null;)st--;let rt=e.bes[Z.i][st]||0;return rt*ut>24?Tt(Ke+(ae[Z.i][st]+rt/2)*ut,58/Ke):null},zeig:(Z,st)=>{if(N<0)return null;let rt=U(Z,st),Lt=i+rt.a/te,Ft=Math.floor((Lt-e.REC0)/de);if(Ft<0||Ft>=me||rt.r<Ke-24||rt.r>h+30)return null;let ln=e.REC0+Ft*de,vn=`${ne.wt(ln)} ${ne.kurz(ln)} · `,mn=_("rad.neueSterne",I(Ft));return{p:nt(ve(Ft)+2,w(Ft)),tag:Ft,html:vn+(ln>i?_("rad.zeigZukunft"):`${O[Ft]!=null?_("rad.zeigBes",ne.zahl(O[Ft]),O[Ft]):Ft<e.besVon?_("rad.zeigVor"):Ft>N?_("rad.zeigWeg"):_("rad.zeigFehlt")} · ${mn}`)}},tabelle:()=>({titel:_("rad.tabBesTitel",G),kopf:_("rad.tabBesKopf"),zeilen:ee?[]:Array.from({length:Math.min(21,B)},(Z,st)=>B-1-st).map(Z=>{let st=e.REC0+Z*de,rt=st>i;return[`${ne.wt(st)} ${ne.tag(st)}`,O[Z]!=null?ne.zahl(O[Z]):rt?_("rad.nochNicht"):Z<e.besVon?_("rad.tabVor"):Z>N?_("rad.tabWeg"):_("rad.tabFehlt"),rt?_("rad.nochNicht"):ne.zahl(I(Z))]}),fuss:ee?_("rad.tabBesNie"):_("rad.tabBesFuss",ne.tag(e.REC0+e.besVon*de),Be)})}}return null}var $b=t=>{let e=2166136261;for(let n of t)e=Math.imul(e^n.charCodeAt(0),16777619);return(e>>>0).toString(36)},yl=t=>t?Date.parse(t.length===10?t+"T00:00:00Z":t):null;function bd(t){let e=(t.roh.publications||[]).filter(a=>t.namen.has(a.repo)).map(a=>{let o=yl(a.published_at),l=yl(a.found_at);return{id:$b(a.repo+"|"+a.url),repo:t.repos[t.namen.get(a.repo)].name,ri:t.namen.get(a.repo),title:Ln(a.title),rohTitel:a.title,url:Qs(a.url),source:a.source,published_at:o,dated:a.dated,reach:a.reach,comments:a.comments,name:a.source==="website"&&a.site?Ln(a.site):null,rohName:a.source==="website"&&a.site?a.site:null,fundBekannt:l!=null,gefunden:l??o??-1/0,verlauf:(a.history||[]).map(c=>({...c,ab:yl(c.from)}))}}),n=(t.roh.releases||[]).filter(a=>t.namen.has(a.repo)&&a.published_at).map(a=>({repo:t.repos[t.namen.get(a.repo)].name,name:Ln(a.tag),t:yl(a.published_at)})),i=e.filter(a=>a.fundBekannt).map(a=>a.gefunden),s=i.length?Math.min(...i):null;function r(a){let o=Math.floor(a/de),l=t.bekanntBis(a),c=n.filter(d=>d.t<=a),f=e.filter(d=>d.gefunden<=a).map(d=>{let u=d.verlauf[0]||null;for(let g of d.verlauf)g.ab<=a&&(u=g);let p={...d,visitors_sent_14d:u?u.visitors_sent_14d:null,verdict:u?u.verdict:"undated",visitors:u?u.visitors:null,stars:u?u.stars:null,curve:u?u.curve:null,also:u?u.also:0};return u&&u.series&&(p.reihen={besucher:u.series.visitors,sterne:u.series.stars}),p});return{T:a,ende:o,bekanntBis:l,liste:f,releases:c,sucheAb:s}}return{roh:e,releases:n,stand:r,T_START:s}}var Vb=`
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
  if(aDat.x<=.001||uA<=.001||a.w<=0.||b.w<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,Gb=`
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
  gl_FragColor=vec4((vec3(1.,.92,.78)*I+vec3(.45,.62,1.)*schweif*.22)*uA*(vDat.w<0.?.2:1.+.35*vDat.w),1.); }`,Wb="attribute vec3 aC; varying vec3 vC; void main(){ vC=aC; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",qb="varying vec3 vC; uniform float uA; void main(){ gl_FragColor=vec4(vC*uA,1.); }";function yd(t,e){let n={blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0},i={uRes:{value:new Jt(1,1)},uDpr:{value:1},uA:{value:0},uNow:{value:0}},s=new us;s.setAttribute("position",new pn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);let r=new Kn(new Float32Array(e*3),3),a=new Kn(new Float32Array(e*3),3),o=new Kn(new Float32Array(e*4),4);for(let h of[r,a,o])h.setUsage(ll);s.setAttribute("aKopf",r),s.setAttribute("aEnde",a),s.setAttribute("aDat",o),s.instanceCount=0;let l=new _n(s,new nn({vertexShader:Vb,fragmentShader:Gb,uniforms:i,...n}));l.frustumCulled=!1,l.renderOrder=11;let c=9e3,f=new bn,d=new pn(new Float32Array(c*3),3),u=new pn(new Float32Array(c*3),3);d.setUsage(ll),u.setUsage(ll),f.setAttribute("position",d),f.setAttribute("aC",u),f.setDrawRange(0,0);let p=new hs(f,new nn({vertexShader:Wb,fragmentShader:qb,uniforms:{uA:i.uA},...n}));p.frustumCulled=!1,p.renderOrder=8;let g=new bi;g.add(p,l),g.visible=!1,t.szene.add(g);let y=new Jt,m=0;return{sichtbar(h){g.visible=h},beginn(){m=0},linie(h,R,S=1,M=S){if(m+2>c)return;d.array.set(h,m*3),d.array.set(R,m*3+3);let G=u.array,P=m*3;G[P]=G[P+1]=S*.92,G[P+2]=S,G[P+3]=G[P+4]=M*.92,G[P+5]=M,m+=2},strich(h,R,S=1,M=12,G=S){for(let P=0;P<M;P+=2){let q=P/M,x=(P+1)/M,v=S+(G-S)*q;this.linie([h[0]+(R[0]-h[0])*q,h[1]+(R[1]-h[1])*q,h[2]+(R[2]-h[2])*q],[h[0]+(R[0]-h[0])*x,h[1]+(R[1]-h[1])*x,h[2]+(R[2]-h[2])*x],v)}},setze(h,R,S){t.renderer.getDrawingBufferSize(y),i.uRes.value.copy(y),i.uDpr.value=t.renderer.getPixelRatio(),i.uA.value=R,i.uNow.value=S;let M=0;for(let G of h)!(G.licht>0)||M>=e||(r.array.set(G.ort,M*3),a.array.set(G.schein,M*3),o.array.set([G.licht,G.weich?1:0,G.saat,G.matt?-1:G.hi],M*4),M++);s.instanceCount=M,r.needsUpdate=a.needsUpdate=o.needsUpdate=!0,f.setDrawRange(0,m),d.needsUpdate=u.needsUpdate=!0}}}function Yh(t,e=.4,n=!1){let i='fill="none" stroke="#fff" stroke-width="1.3"',s=n?'<circle r="6.3" fill="#000" opacity=".5"/>':"";if(t==="clear")return`<circle r="${n?3.3:4.7}" fill="#fff"/>`;if(t==="shared")return n?'<circle r="3.3" fill="#fff"/>':`<circle cx="-1.5" cy="1.2" r="4" fill="#fff"/><circle cx="4.5" cy="-3.9" r="2.2" ${i}/>`;if(t==="none")return s+`<circle r="4.3" ${i}/>`;if(t==="early"){let r=Math.max(.08,Math.min(.92,e))*6.2831853,a=4.6*Math.sin(r),o=-4.6*Math.cos(r);return s+`<circle r="4.6" ${i}/><path d="M0,0V-4.6A4.6,4.6 0 ${r>Math.PI?1:0} 1 ${a.toFixed(2)},${o.toFixed(2)}Z" fill="#fff"/>`}return t==="no_baseline"?s+`<circle r="4.7" ${i} stroke-dasharray="2.5 2.42"/>`:s+`<path d="M0,-5.8L5.8,0L0,5.8L-5.8,0Z" ${i} stroke-dasharray="2.4 1.7"/>`}var Oa=(t,e)=>`<svg viewBox="-9 -9 18 18" aria-hidden="true">${Yh(t,e)}</svg>`,Jh=t=>`<svg viewBox="-6 -6 12 12" aria-hidden="true">${t===1?'<circle r="4" fill="#fff"/>':t===2?'<circle cx="-1" cy=".8" r="3.3" fill="#fff"/><circle cx="3.2" cy="-3" r="1.7" fill="none" stroke="#fff" stroke-width="1"/>':'<circle r="3.4" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1"/>'}</svg>`;var _d=`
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
`;var jh=6.2831853,Ai=(t,e,n)=>Math.min(n,Math.max(e,t)),la=t=>t-Math.floor(t),Vn=t=>Math.floor(t/de),ft=(t,e,n)=>{let i=document.createElement(t);return e&&(i.className=e),n!=null&&(i.textContent=n),i},Ni=(t,e)=>{let n=ft("button",t,e);return n.type="button",n},ds=(t,e)=>{t.textContent="";for(let n of e)if(n.b!=null)t.append(ft("b","",n.b));else if(n.i!=null){let i=ft("i");i.style.setProperty("--c",n.i),t.append(i)}else n.br?t.append(ft("br")):t.append(n.t);return t},Xb=t=>t.map(e=>e.b??e.t??(e.br?" ":"")).join(""),ri=(t,...e)=>{let n=_(t,...e);return Array.isArray(n)?n:[{t:n}]},Ha=["clear","shared","early","none","no_baseline","undated"],wd={clear:"gestuetzt",shared:"wahrscheinlich",early:"offen"},ks=t=>{let e=_("erw.urteil");return e[t]||e.undated},Zb=["github","hackernews","website","x","reddit","youtube","linkedin"],$a=(t,e=36)=>{let n=[...String(t)];return n.length>e?n.slice(0,e-1).join("")+"…":String(t)};function Kb(t,e,n,i,s,r,a=1.05){let o=Math.max(80,t-r.l-r.r),l=Math.max(60,e-r.t-r.b);return{dist:e/(2*Math.tan(n*Math.PI/360))*Math.max(i/(o/2),s/(l/2))*a,sx:(r.l+o/2-t/2)/t,sy:(r.t+l/2-e/2)/e,fov:n}}function Md(t){let e="",n=[];if(t.url)try{let r=new URL(t.url);e=r.hostname.replace(/^www\./,""),n=r.pathname.split("/").filter(Boolean)}catch{}let i=_("quelle."+(Zb.includes(t.source)?t.source:"website"));if(t.source==="github")return{key:t.url||t.id,name:t.rohName||String(t.rohTitel||"").split("/").pop()||e||i,art:i};let s=t.source==="reddit"?n.slice(0,2).join("/"):(t.source==="youtube"||t.source==="x")&&n[0]||"";return{key:t.url?e+"/"+s:t.id,name:t.rohName||(t.source==="website"?e||i:i+(s?" · "+s:"")),art:i}}function Sd(t){let{D:e,S:n,himmel:i,ruhig:s}=t,r=e.ereignis,a=bd(e),o=E=>document.getElementById(E),l={modus:"liste",urteil:null,sort:"datum",wahl:null,hover:null,gross:!1,filter:!1};document.head.append(Object.assign(ft("style"),{textContent:_d}));let c=E=>e.repos[E].privat?" · "+_("haupt.privat"):"",f=E=>e.repos[E].kurzRoh+c(E),d=E=>_("erw.reich."+(E.source==="github"?"github":E.source==="x"?"x":"punkte"),E.reach),u=new Map((e.roh.releases||[]).map(E=>[Ln(E.tag),String(E.tag)])),p=()=>!!I&&I.sucheAb!=null&&I.T<I.sucheAb&&!U.length,g=26,y=100,m=113,h=150,R=.8,S=g/e.radius(e.REC0),M=E=>E>=e.REC0?g+Math.min(1.03,(E-e.REC0)/Math.max(1,Dn-e.REC0))*(y-g):e.radius(E)*S,G=(E,k)=>k>=g?e.winkel(E,g/S)+R*Math.log(k/g):e.winkel(E,k/S),P=(E,k,X=0,V=0)=>{let j=G(E,k)+X/Math.max(k,8);return[k*Math.cos(j),V,k*Math.sin(j)]},q=E=>M(Ai(E,e.REC0,Dn)),x=E=>q(E)+13,v=e.repos.map(E=>{let k=e.bes[E.i].filter(X=>X!=null);return .7+1.7*.42*Math.sqrt(k.reduce((X,V)=>X+V,0)/Math.max(1,k.length))}),b=new Map,T=new Map;{let E=[];for(let X of e.repos){let V=a.roh.filter(Ce=>Ce.ri===X.i),j=V.filter(Ce=>Ce.published_at!=null).sort((Ce,Ae)=>Ce.published_at-Ae.published_at),we=V.filter(Ce=>Ce.published_at==null);j.forEach((Ce,Ae)=>{let ot=M(Ce.published_at),Oe=ot<g,Rt=Oe?3.4:v[X.i]+4.6,Ye=Oe?3.2:5.6,We=Oe?4.4:7.4,$e=null,St=1;for(let ht=0;ht<5&&!$e;ht++)for(let pt of(Ae+ht)%2?[-1,1]:[1,-1]){let Nt=P(X,ot,pt*(Rt+ht*Ye),.6);if(E.every(dn=>Math.hypot(dn[0]-Nt[0],dn[2]-Nt[2])>=We)){$e=Nt,St=pt;break}}$e=$e||P(X,ot,Rt,.6),E.push($e),b.set(Ce.id,{ziel:$e,fuss:P(X,ot),R:ot,seite:St,r:X})}),we.forEach((Ce,Ae)=>{let ot=G(X,y)+.12+(Ae-(we.length-1)/2)*.09,Oe=[m*Math.cos(ot),.6,m*Math.sin(ot)];E.push(Oe),b.set(Ce.id,{ziel:Oe,fuss:null,R:m,seite:1,r:X,undatiert:!0,w:ot})})}for(let X of a.roh){let V=Md(X),j=T.get(V.key);j||T.set(V.key,j={...V,ids:[],sx:0,sz:0}),j.ids.push(X.id);let we=b.get(X.id).ziel,Ce=Math.hypot(we[0],we[2])||1;j.sx+=we[0]/Ce,j.sz+=we[2]/Ce}let k=[...T.values()];for(let X of k){let V=b.get(X.ids[0]).ziel;X.w=Math.hypot(X.sx,X.sz)>.35*X.ids.length?Math.atan2(X.sz,X.sx):Math.atan2(V[2],V[0])+.6}for(let X=0;X<40;X++){k.sort((V,j)=>V.w-j.w);for(let V=0;V<k.length;V++){let j=k[V],we=k[(V+1)%k.length],Ce=V===k.length-1?we.w+jh-j.w:we.w-j.w;Ce<.3&&(j.w-=(.3-Ce)/2,we.w+=(.3-Ce)/2)}}k.forEach((X,V)=>{X.pos=[h*Math.cos(X.w),30+V%3*9,h*Math.sin(X.w)]})}let I=null,U=[],ie=new Map,ue=[],se="",Te=(E,k)=>E.published_at==null?_("erw.ohneDatum"):E.dated==="exact"&&k-E.published_at<2*de?`${ne.wt(E.published_at)} ${ne.uhr(E.published_at)}`:E.published_at<e.REC0||k-E.published_at>300*de?ne.tag(E.published_at):`${ne.wt(E.published_at)} ${ne.kurz(E.published_at)}`;function N(E,k){let X=E.verdict,V=E.stars,j=E.visitors;if(X==="undated"||E.published_at==null)return{teile:ri("erw.wUndatiert"),kurz:_("erw.ohneDatum")};if(X==="early"){let Ae=ne.dauer(Math.max(0,k-E.published_at)/de);return{teile:ri("erw.wFrueh",Ae),kurz:_("erw.kFrueh",Ae)}}if(X==="no_baseline")return{teile:ri("erw.wOhneVergleich"),kurz:_("erw.kOhneVergleich")};let we=[];if(V&&V.clear&&we.push(_("erw.plusSterne",V.extra)),j&&j.clear&&we.push(_("erw.plusBesucher",j.extra)),X!=="clear"&&X!=="shared"||!we.length)return{teile:ri("erw.wKein",j&&j.extra>=10?j.extra:null),kurz:_("erw.kKein")};let Ce=Math.max(V&&V.clear?V.days:0,j&&j.clear?j.days:0);return{teile:ri("erw.wAnstieg",we,Ce,X==="shared"?"shared":!(V&&V.clear)&&V?"sterne":!(j&&j.clear)&&j?"besucher":"",E.also),kurz:we.join(", ")}}function B(E){I&&I.T===E||(I=a.stand(E),U=I.liste.map(k=>{let X=Md(k),V=b.get(k.id),j=N(k,E),Ce=k.verdict==="clear"||k.verdict==="shared"?Ai(Math.sqrt((k.stars&&k.stars.clear?Math.max(0,k.stars.extra):0)/6+(k.visitors&&k.visitors.clear?Math.max(0,k.visitors.extra):0)/95),.5,1.9):0;return{id:k.id,m:k,q:X,k:V,repoT:f(k.ri),quelle:T.get(X.key),worte:j.teile,kurz:j.kurz,licht:Ce,weich:k.verdict==="shared",datum:Te(k,E),anteil:k.published_at!=null?Ai((E-k.published_at)/(2*de),0,1):0}}),ie=new Map(U.map(k=>[k.id,k])),l.wahl&&!ie.has(l.wahl)&&(l.wahl=null),ue=e.repos.map(k=>{let X=U.filter(We=>We.m.ri===k.i),V=X.filter(We=>We.licht>0),j=V.filter(We=>We.m.stars&&We.m.stars.clear),we=V.filter(We=>We.m.visitors&&We.m.visitors.clear),Ce=k.sterne.filter(We=>We.t>=e.REC0&&We.t<=E),Ae=Ce.map(We=>{let $e=Vn(We.t),St=j.filter(ht=>$e>=Vn(ht.m.published_at)&&$e<=Vn(ht.m.published_at)+6);return St.length?St.length===1&&St[0].m.verdict==="clear"?1:2:0}),ot=new Map;for(let We of we.sort(($e,St)=>$e.m.published_at-St.m.published_at)){let $e=Vn(We.m.published_at)-Vn(e.REC0),St=We.m.reihen&&We.m.reihen.besucher;for(let ht=$e;ht<=$e+6;ht++){let pt=St?St[7+ht-$e]:ht>=0&&ht<e.RECN&&ht<=I.bekanntBis?e.bes[k.i][ht]:null;if(pt==null)continue;let Nt=ee(ot,ht,We.m.visitors.before_per_day);Nt.v=pt,Nt.n++,Nt.gem=Nt.gem||We.m.verdict==="shared"}}let Oe=0,Rt=!1,Ye=!1;for(let We of ot.values())Oe+=We.v-We.basis,We.n>1&&(Rt=!0),We.gem&&(Ye=!0);return{r:k,erw:X,neu:Ce.length,punkte:Ae,einzeln:Ae.filter(We=>We===1).length,geteilt:Ae.filter(We=>We===2).length,rest:Ae.filter(We=>We===0).length,bes:Math.round(Oe),besN:we.length,besRoh:we.reduce((We,$e)=>We+$e.m.visitors.extra,0),doppelt:Rt,gem:Ye,cs:j}}),se=U.map(k=>k.id+k.m.verdict+k.kurz+k.datum+(k.m.visitors_sent_14d??"")).join("|")+"#"+I.bekanntBis+"#"+ue.map(k=>k.neu).join(","))}let ee=(E,k,X)=>{let V=E.get(k);return V||E.set(k,V={basis:X,n:0,gem:!1}),V},re=E=>(n.repo<0||E.m.ri===n.repo)&&(!l.urteil||E.m.verdict===l.urteil);function O(){let E=U.filter(re);return l.sort==="wirkung"?E.sort((k,X)=>Ha.indexOf(k.m.verdict)-Ha.indexOf(X.m.verdict)||X.licht-k.licht||(X.m.published_at||0)-(k.m.published_at||0)):E.sort((k,X)=>(k.m.published_at==null)-(X.m.published_at==null)||(X.m.published_at||0)-(k.m.published_at||0)||k.m.ri-X.m.ri),E}function me(){if(!I)return[];if(p())return ri("erw.fazitVor",ne.tag(I.sucheAb));if(!U.length)return ri(a.roh.length?"erw.fazitNichtsDann":"erw.fazitNichts");let E=U.filter(Ae=>n.repo<0||Ae.m.ri===n.repo);if(!E.length)return ri("erw.fazitRepoLeer");if(!E.some(Ae=>Ae.m.verdict==="clear"||Ae.m.verdict==="shared"||Ae.m.verdict==="none"))return ri("erw.fazitKeinVergleich");let k=E.filter(Ae=>Ae.m.verdict==="clear").sort((Ae,ot)=>ot.licht-Ae.licht),X=E.filter(Ae=>Ae.m.verdict==="shared").length,V=E.filter(Ae=>Ae.m.verdict==="none"),j=Ae=>[{b:Ae.q.name},...n.repo<0&&!D?[{t:_("erw.bei",Ae.repoT)}]:[]],we=!D&&k.length>1,Ce=k.length?ri("erw.fazitKlar",j(k[0]),we?j(k[1]):null,k.length-(we?2:1),D):ri("erw.fazitKeinKlar",X>0,D);if(D)return Ce;if(X&&Ce.push({t:" "},...ri("erw.fazitGeteilt",X,k.length>0)),V.length){let Ae=Oe=>Oe&&Oe.m.reach>=1e3?d(Oe.m):null,ot=V.filter(Oe=>Oe.m.reach).sort((Oe,Rt)=>Rt.m.reach-Oe.m.reach)[0];Ce.push({t:" "},...V.length===1?ri("erw.fazitOhne1",V[0].q.name,Ae(V[0])):ri("erw.fazitOhneN",V.length,Ae(ot)?ot.q.name:null,Ae(ot)))}return Ce}let H=ft("section"),pe=ft("aside"),Ne=document.createElementNS("http://www.w3.org/2000/svg","svg"),De=ft("div");H.id="erw",H.setAttribute("aria-label",_("haupt.ansicht").erw),pe.id="erw-links",pe.setAttribute("aria-label",_("erw.links")),Ne.id="erw-himmel",Ne.setAttribute("aria-hidden","true"),De.id="erw-schrift",De.setAttribute("aria-hidden","true");let Qe=ft("div");Qe.id="erw-decke",Qe.setAttribute("aria-hidden","true");let Ze=ft("div","r"),Ke=ft("div","o"),ut=ft("div","u");Qe.append(Ze,Ke,ut),o("jahr").after(Ne,De,Qe),o("ansichten").after(H),o("anker").after(pe);let _t=E=>r.da&&E.url&&E.ri===r.repo&&r.kand.find(k=>Qs(k.url)===E.url)||null,Ot=r.da?r.kand.map(E=>[E.id,a.roh.find(k=>_t(k)===E)]).filter(E=>E[1]):[],te=(E,k)=>{let X=Ot.filter(j=>j[1].gefunden<=k),V=X.find(j=>j[0]===E)||X[0];return V?V[1].id:null},It=r.da?Ni("",""):null,bt=0;It&&(It.id="erw-weiter",It.hidden=!0,o("anker").append(It),It.addEventListener("click",()=>{l.wahl=te(n.kandidat,t.ring.Z.T),l.modus="liste",l.urteil=null,n.ansicht="erw",n.stern=null,at="",t.zeige()}));let Ve=E=>{let k=_t(E);n.ansicht="himmel",n.nah=!0,n.stern=null,n.repo=-1,k&&(n.kandidat=k.id),l.wahl=null,t.zeige()},nt=E=>r.da&&E.ri===r.repo&&E.published_at!=null&&!!I&&!!r.lage(I.T)&&Vn(r.tag)-Vn(E.published_at)>=0&&Vn(r.tag)-Vn(E.published_at)<=6,Tt=ft("div","erw-kopf"),wt=ft("div","erw-filter"),z=ft("div","erw-lauf");wt.hidden=!0,z.tabIndex=-1,H.append(Tt,z);let w=new Map,J=document.createElementNS(Ne.namespaceURI,"path");J.setAttribute("class","weg"),Ne.append(J);for(let E of a.roh){let k=document.createElementNS(Ne.namespaceURI,"g");k.setAttribute("class","k"),k.style.display="none",Ne.append(k),w.set(E.id,{g:k,sig:""})}let xe=i?yd(i,Math.max(1,a.roh.length)):null;function Le(E,k,X,V){let j=E.m,we=j.curve;if(!we)return`<svg class="kurve" width="${k}" height="${X}" viewBox="0 0 ${k} ${X}" aria-hidden="true"><rect class="leer" x=".5" y="3.5" width="${k-1}" height="${X-7}"/></svg>`;let Ce=we.values,Ae=Math.max(1,...Ce.map($e=>$e||0)),ot=$e=>2+$e*(k-4)/14,Oe=$e=>X-2-$e/Ae*(X-(V?20:5)),Rt=we.of==="visitors"?j.visitors:j.stars,Ye=`<line class="grund" x1="0" y1="${X-1.5}" x2="${k}" y2="${X-1.5}"/>`;if(Ce.slice(0,7).filter($e=>$e!=null).length<4&&(Ye+=`<rect class="leer" x=".5" y="${V?12.5:2.5}" width="${(ot(6.5)-1).toFixed(1)}" height="${X-(V?16:6)}"/>`),Rt&&(Ye+=`<line class="mittel" x1="0" y1="${Oe(Rt.before_per_day).toFixed(1)}" x2="${k}" y2="${Oe(Rt.before_per_day).toFixed(1)}"/>`),Ye+=`<line class="tag" x1="${ot(7)}" y1="${V?10:0}" x2="${ot(7)}" y2="${X-1}"/>`,we.of==="stars"){let $e=Math.max(2,(k-4)/15-2);Ce.forEach((St,ht)=>{St&&(Ye+=`<rect class="${ht<7?"bv":"bn"}" x="${(ot(ht)-$e/2).toFixed(1)}" y="${Oe(St).toFixed(1)}" width="${$e.toFixed(1)}" height="${(X-2-Oe(St)).toFixed(1)}"/>`)})}else for(let[$e,St,ht]of[[0,7,"v"],[7,14,"n"]]){let pt="",Nt=!1;for(let dn=$e;dn<=St;dn++){if(Ce[dn]==null){Nt=!1;continue}pt+=`${Nt?"L":"M"}${ot(dn).toFixed(1)},${Oe(Ce[dn]).toFixed(1)}`,Nt=!0}pt&&(Ye+=`<path class="${ht}" d="${pt}"/>`)}if(V){let $e=Vn(j.published_at)*de;Ye+=`<text x="0" y="9">${ne.kurz($e-7*de)}</text><text class="h" x="${ot(7)}" y="9" text-anchor="middle">${ne.kurz($e)}</text><text x="${k}" y="9" text-anchor="end">${ne.kurz($e+7*de)}</text>`,we.of==="visitors"&&j.reihen&&j.reihen.sterne&&j.reihen.sterne.forEach((St,ht)=>{for(let pt=0;pt<Math.min(St||0,9);pt++)Ye+=`<circle class="bn" cx="${ot(ht).toFixed(1)}" cy="${(X-6-pt*5).toFixed(1)}" r="1.7"/>`});for(let St of A(E)){let ht=Vn(St.t)-Vn(j.published_at)+7,pt=ot(ht);Ye+=`<path class="kerbe" d="M${(pt-4).toFixed(1)},${X+2}L${pt.toFixed(1)},${X+8}L${(pt+4).toFixed(1)},${X+2}"/>`}}return`<svg class="kurve" width="${k}" height="${X}" viewBox="0 0 ${k} ${X}" aria-hidden="true">${Ye}</svg>`}function A(E){let k=E.m;if(k.published_at==null)return[];let X=Vn(k.published_at),V=j=>Vn(j)-X>=-3&&Vn(j)-X<=6;return[...U.filter(j=>j.m.ri===k.ri&&j.id!==E.id&&j.m.published_at!=null&&V(j.m.published_at)).map(j=>({t:j.m.published_at,e:j,name:j.q.name})),...I.releases.filter(j=>j.repo===k.repo&&V(j.t)).map(j=>({t:j.t,name:_("erw.release",u.get(j.name)||"")}))].sort((j,we)=>j.t-we.t)}function Q(E){let k=ft("ul","erw-zeichen");for(let X of Ha){let V=ks(X),j=U.filter(Ae=>(n.repo<0||Ae.m.ri===n.repo)&&Ae.m.verdict===X).length,we=Ni(j?"":"leer");we.dataset.urteil=X,we.setAttribute("aria-pressed",String(l.urteil===X)),we.title=V.lang+": "+V.warum,we.setAttribute("aria-label",_("erw.zeichenAria",V.wort,j,V.lang)),we.insertAdjacentHTML("beforeend",Oa(X)),we.append(ft("b","",V.wort),ft("span","",String(j)));let Ce=ft("li");Ce.append(we),k.append(Ce)}E.append(k)}function ge(E){let k=Ni("erw-z"+(re(E)?"":" fern")),X=E.m;k.dataset.id=E.id,k.insertAdjacentHTML("beforeend",Oa(X.verdict,E.anteil).replace("<svg",'<svg class="z"'));let V=ft("span","n"),j=ft("span","r"),we=ft("i");we.style.setProperty("--c",ki(Nn[X.ri])),j.append(we,E.repoT);let Ce=ft("b","",E.q.name);return Ce.dir="auto",V.append(Ce,j),k.append(V,ft("span","d",E.datum),ds(ft("span","w"),E.worte)),k.insertAdjacentHTML("beforeend",Le(E,92,26)),k.setAttribute("aria-label",`${E.q.name}, ${E.repoT}, ${E.datum}. ${ks(X.verdict).lang}. ${Xb(E.worte)}`),k}function Fe(E){let k=E.m;return l.sort==="wirkung"?ks(k.verdict).lang:k.published_at==null?_("erw.gruppeOhne"):k.published_at<e.REC0?_("erw.gruppeVor"):ne.monat(k.published_at)}let at="",ze=!1,D=!1,ae=!1,W=!1;function K(){let E=[l.modus,l.urteil,l.sort,l.wahl,n.repo,l.filter,l.gross,ze,D,W,ae,se].join("§");if(E===at)return;let k=at.split("§").slice(0,4).join()===E.split("§").slice(0,4).join(),X=z.scrollTop,V=document.activeElement&&H.contains(document.activeElement)?document.activeElement.dataset.id||document.activeElement.dataset.f:null;at=E;let j=O(),we=l.wahl&&ie.get(l.wahl);if(pe.textContent="",ze||(Q(pe),pe.append(ft("p","erw-lies",_("erw.lies")))),Tt.textContent="",z.textContent="",we){let Ce=Ni("rueck",_("erw.zurListe"));Ce.dataset.f="liste";let Ae=j.indexOf(we),ot=Ni("pfeil auf",""),Oe=Ni("pfeil ab","");ot.append(ft("span","",_("erw.vorige"))),Oe.append(ft("span","",_("erw.naechste"))),ot.setAttribute("aria-label",_("erw.vorigeLang")),Oe.setAttribute("aria-label",_("erw.naechsteLang")),ot.dataset.f="vor",Oe.dataset.f="nach",ot.disabled=Ae<=0,Oe.disabled=Ae<0||Ae>=j.length-1,ot.style.opacity=ot.disabled?.4:1,Oe.style.opacity=Oe.disabled?.4:1,Tt.append(Ce,ft("span","weit"),ot,Oe)}else{for(let[ot,Oe,Rt]of[["liste",_("erw.liste"),j.length],["repos",_("erw.jeRepo"),null]]){let Ye=Ni("",Oe);Ye.dataset.f="modus-"+ot,Ye.setAttribute("aria-pressed",String(l.modus===ot)),Rt!=null&&Ye.append(ft("i","",String(Rt))),Tt.append(Ye)}Tt.append(ft("span","weit"));let Ce=[n.repo>=0?f(n.repo):null,l.urteil?ks(l.urteil).wort:null,l.sort==="wirkung"?_("erw.nachWirkung"):null].filter(Boolean),Ae=Ni("klapp",D?_("erw.filter",Ce.length):Ce.length?Ce.join(" · "):_("erw.filtern"));Ae.dataset.f="filter",Ae.setAttribute("aria-expanded",String(l.filter)),Tt.append(Ae)}if(D){let Ce=Ni("klapp",l.gross?_("erw.himmelGroesser"):_("erw.listeGroesser"));Ce.dataset.f="gross",Ce.setAttribute("aria-expanded",String(l.gross)),Tt.append(Ce)}if(wt.textContent="",wt.hidden=!l.filter||!!we,!wt.hidden){let Ce=(Ae,ot)=>{let Oe=ft("div","wahl");for(let[Rt,Ye,We,$e,St]of ot){let ht=Ni("","");if(St&&ht.insertAdjacentHTML("beforeend",Oa(St).replace("<svg",'<svg style="width:16px;height:16px;vertical-align:-3px;margin-right:6px;overflow:visible"')),$e){let pt=ft("i");pt.style.setProperty("--c",$e),ht.append(pt)}ht.append(Ye),ht.dataset.f=Rt,ht.setAttribute("aria-pressed",String(We)),Oe.append(ht)}wt.append(ft("h3","",Ae),Oe)};Ce(_("erw.fRepo"),[["repo--1",_("erw.fAlle"),n.repo<0],...e.repos.filter(Ae=>Ae.start<=I.T).map(Ae=>["repo-"+Ae.i,f(Ae.i),n.repo===Ae.i,ki(Nn[Ae.i])])]),ze&&Ce(_("erw.fWirkung"),[["urteil-",_("erw.fJede"),!l.urteil],...Ha.map(Ae=>["urteil-"+Ae,ks(Ae).wort,l.urteil===Ae,null,Ae])]),Ce(_("erw.fSort"),[["sort-datum",_("erw.fDatum"),l.sort==="datum"],["sort-wirkung",_("erw.fNachWirkung"),l.sort==="wirkung"]])}if(wt.hidden||z.append(wt),we)Se(we);else if(l.modus==="repos")ve();else{!ae&&(!D||l.gross||rt)&&z.append(ds(ft("p","fazit erw-summe"),me())),j.length||z.append(ft("p","erw-leer",p()?_("erw.leerVor",ne.tag(I.sucheAb)):U.length?_("erw.leerFilter"):I.sucheAb==null?_("erw.leerSeitUnbekannt"):_("erw.leerNichts")));let Ce=ft("ol","erw-liste"),Ae=null;for(let ot of j){let Oe=Fe(ot);Oe!==Ae&&(Ae=Oe,!D&&!W&&Ce.append(ft("li","erw-gruppe",Oe)));let Rt=ft("li");Rt.append(ge(ot)),Ce.append(Rt)}z.append(Ce),ae&&j.length&&z.append(ds(ft("p","fazit erw-summe"),me()))}if(z.scrollTop=k?X:0,V){let Ce=H.querySelector(`[data-id="${V}"],[data-f="${V}"]`);Ce&&Ce.focus({preventScroll:!0})}}function Se(E){let k=E.m,X=ft("article","erw-d"),V=ks(k.verdict);X.setAttribute("aria-label",_("erw.artikel",E.q.name,E.repoT));let j=ft("p","urteil");j.insertAdjacentHTML("beforeend",Oa(k.verdict,E.anteil));let we=ft("u",wd[k.verdict]?"st-"+wd[k.verdict]:"",V.lang);we.style.textDecoration="none",j.append(we),X.append(j);let Ce=ft("h2","",E.q.name);Ce.tabIndex=-1,Ce.dir="auto",Ce.style.overflowWrap="anywhere",X.append(Ce);let Ae=k.published_at==null?_("erw.woUnbekannt"):k.dated==="exact"?_("erw.woAm",ne.wt(k.published_at),ne.tag(k.published_at),ne.uhr(k.published_at),_("zeit.utc")):k.dated==="seen"?_("erw.woGesehen",ne.wt(k.published_at),ne.tag(k.published_at)):_("erw.woTag",ne.wt(k.published_at),ne.tag(k.published_at));X.append(ds(ft("p","wo"),_("erw.wo",{i:ki(Nn[k.ri])},E.repoT,Ae)));let ot=ft("p","titel",[E.q.art,k.reach!=null?d(k):null,k.comments?_("erw.kommentare",k.comments):null].filter(Boolean).join(" · "));if(ot.style.overflowWrap="anywhere",k.rohTitel){let We=ft("bdi","",k.rohTitel),$e=We;k.url&&($e=ft("a"),$e.href=k.url,$e.target="_blank",$e.rel="noopener noreferrer",$e.style.color="inherit",$e.append(We)),ot.append(" · "+_("erw.zitatAuf"),$e,_("erw.zitatZu"))}if(X.append(ot),X.append(ds(ft("p","satz"),E.worte)),k.published_at!=null){X.append(ft("h3","",_("erw.hWoche")));let We=ft("dl","erw-mass"),$e=k.verdict==="early"?_("erw.wUnterwegs"):e.besBis<0?_("erw.wNichts"):k.published_at<e.REC0+(e.besVon+4)*de?_("erw.wVor",ne.tag(e.REC0+e.besVon*de)):_("erw.wWenige");for(let[pt,Nt,dn]of[[_("erw.besucherJeTag"),k.visitors,$e],[_("erw.sterneJeTag"),k.stars,k.verdict==="early"?_("erw.wZweiTage"):_("erw.wWenige")]]){let hn=ft("dd");if(We.append(ft("dt","",pt)),!Nt)hn.className="unb",hn.append(ft("u","",_("erw.unbekannt"))," "+dn);else{hn.append(ft("span","zf",ne.komma(Nt.before_per_day)),ft("span","pf"),ft("span","zf",ne.komma(Nt.after_per_day)));let tt=ft("em");ds(tt,_("erw.mass",`${Nt.extra>0?"+":Nt.extra<0?"−":"±"}${ne.zahl(Math.abs(Nt.extra))}`,Nt.days,Nt.clear)),hn.append(tt)}We.append(hn)}X.append(We);let St=Math.max(240,Math.min(430,z.clientWidth-14)),ht=ft("div");ht.style.margin="18px 0 12px",ht.insertAdjacentHTML("beforeend",Le(E,St,78,!0)),X.append(ht),k.curve&&X.append(ft("p","nah",_("erw.kurveText",k.curve.of==="visitors",A(E).length>0,k.curve.values.slice(0,7).filter(pt=>pt!=null).length<4)))}let Oe=A(E);if(k.published_at!=null){X.append(ft("h3","",_("erw.hNah")));let We=ft("ul");Oe.length||We.append(ft("li","",k.also>0?_("erw.nahZaehlt",k.also):_("erw.nahKein")));for(let $e of Oe){let St=ft("li");if(St.append(`${ne.wt($e.t)} ${ne.kurz($e.t)} · `),$e.e){let ht=Ni("",$e.name);ht.dataset.id=$e.e.id,St.append(ht,` · ${ks($e.e.m.verdict).wort}`)}else St.append(ft("b","",$e.name));We.append(St)}X.append(We)}X.append(ft("h3","",_("erw.hNicht")));let Rt=ft("ul"),Ye=We=>Rt.append(ft("li","",We));k.visitors_sent_14d!=null?Ye(_("erw.nSchickte",E.q.name,k.visitors_sent_14d,E.repoT)):Ye(_("erw.nVonDort")),k.reach==null&&Ye(_("erw.nReichweite")),k.dated==="seen"&&Ye(_("erw.nEntstand"));{let We=k.reihen&&k.reihen.besucher,$e=-1;We&&We.forEach((St,ht)=>{St!=null&&($e=ht)}),k.published_at!=null&&$e>=0&&$e<13&&I.T-k.published_at<9*de&&Ye(_("erw.nUnterwegs",ne.kurz((Vn(k.published_at)+$e-7)*de)))}if(Ye(_("erw.nWer")),X.append(Rt),nt(k)){let We=r.lage(I.T),$e=Ni("weg",_("erw.zumEreignis",We.neu,ne.kurz(r.tag)));$e.dataset.f="ereignis",X.append($e)}if(k.url){let We=ft("p","verweis"),$e=ft("span"),St=ft("a","",k.url);St.href=k.url,St.target="_blank",St.rel="noopener noreferrer",St.style.color="inherit",St.style.textDecoration="none",$e.append(St),We.append(_("erw.quelleZeile"),$e),X.append(We)}X.append(ft("p","nah",`${V.warum} ${_("erw.naehe")}`)),z.append(X)}function ve(){let E=ue.filter(we=>we.r.start<=I.T).sort((we,Ce)=>Ce.einzeln+Ce.geteilt-we.einzeln-we.geteilt||Ce.bes-we.bes||Ce.neu-we.neu),k=we=>E.reduce((Ce,Ae)=>Ce+Ae[we],0),X=ft("div","erw-summe"),V=ne.tag(e.REC0);if(p()){z.append(ft("p","erw-leer",_("erw.reposVor",ne.tag(I.sucheAb))));return}if(!E.length){z.append(ft("p","erw-leer",_("haupt.keinRepo")));return}ds(X,_("erw.reposSumme",k("neu"),V,E.length,k("einzeln"),k("geteilt"),k("rest")));let j=ft("div","leg");for(let[we,Ce]of[[1,_("erw.leg1")],[2,_("erw.leg2")],[0,_("erw.leg0")]]){let Ae=ft("span");Ae.insertAdjacentHTML("beforeend",Jh(we)),Ae.append(Ce),j.append(Ae)}X.append(j),z.append(X);for(let we of E){let Ce=Ni("erw-u"+(n.repo>=0&&n.repo!==we.r.i?" fern":""));Ce.dataset.f="repo-"+we.r.i,Ce.dataset.liste="1";let Ae=ft("h3"),ot=ft("i");ot.style.setProperty("--c",ki(Nn[we.r.i])),Ae.append(ot,f(we.r.i),ft("em","",_("erw.nErw",we.erw.length))),Ce.append(Ae);let Oe=ft("div","punkte");Oe.insertAdjacentHTML("beforeend",[...we.punkte].sort((We,$e)=>($e===1)-(We===1)||$e-We).map(Jh).join("")),Ce.append(Oe);let Rt=ri("erw.jeNeu",we.neu);if(!we.neu)Rt=ri("erw.jeKeinStern",V);else if(!we.einzeln&&!we.geteilt)Rt.push({t:we.erw.length?_("erw.jeKeinerNach"):_("erw.jeKeineErw")});else{let We=[],$e=we.cs.find(St=>St.m.verdict==="clear")||we.cs[0];if(we.einzeln&&$e&&We.push(_("erw.jeEinzeln",we.einzeln,$e.q.name)),we.geteilt){let St=[...new Set(we.cs.map(ht=>ht.q.name))];We.push(_("erw.jeGeteilt",we.geteilt,St.slice(0,3),Math.max(0,St.length-3),Math.max(0,...we.cs.map(ht=>ht.m.also||0))))}we.rest&&We.push(_("erw.jeRest",we.rest)),Rt.push({t:We.join(" ")})}Ce.append(ds(ft("p"),Rt));let Ye=we.besN?[...ri("erw.besPlus",Math.max(0,we.bes),we.besN),...we.doppelt?[{t:_("erw.besEinzeln",we.besRoh)}]:[],...we.gem?[{t:_("erw.besGemischt")}]:[]]:ri(we.erw.length?"erw.besKein":"erw.besOhne");Ce.append(ds(ft("p"),Ye)),z.append(Ce)}}let He=()=>{at="",t.zeige()};function F(E,k){if(l.wahl=E,l.hover=null,He(),k){let X=E?z.querySelector("h2"):z.querySelector(".erw-z");X&&X.focus({preventScroll:!0})}}function Ie(E){let k=O();if(!k.length)return;let X=l.wahl?k.findIndex(V=>V.id===l.wahl):E>0?-1:k.length;F(k[Ai(X+E,0,k.length-1)].id,H.contains(document.activeElement))}function fe(E){let k=E.target.closest("button");if(!k)return;if(t.weck(),k.dataset.id)return F(k.dataset.id,!0);if(k.dataset.urteil)return l.urteil=l.urteil===k.dataset.urteil?null:k.dataset.urteil,l.modus="liste",l.wahl=null,He();let X=k.dataset.f;if(X){if(X==="ereignis"){let V=l.wahl&&ie.get(l.wahl);V&&Ve(V.m);return}if(X==="liste"){let V=l.wahl;F(null);let j=V&&H.querySelector(`[data-id="${V}"]`);j&&(j.focus({preventScroll:!0}),j.scrollIntoView({block:"nearest"}))}else if(X==="vor"||X==="nach")Ie(X==="vor"?-1:1);else if(X.startsWith("modus-"))l.modus=X.slice(6),He();else if(X==="filter")l.filter=!l.filter,at="",K();else if(X==="gross")l.gross=!l.gross,He();else if(X.startsWith("repo-")){let V=+X.slice(5);k.dataset.liste&&(l.modus="liste"),l.wahl=null,t.setzeRepo(n.repo===V&&!k.dataset.liste?-1:V)}else X.startsWith("urteil-")?(l.urteil=X.slice(7)||null,He()):X.startsWith("sort-")&&(l.sort=X.slice(5),He())}}H.addEventListener("click",fe),pe.addEventListener("click",fe);let L=0,ce=new Set,ke=E=>{ce.delete(E.pointerId)};H.addEventListener("pointerdown",E=>{E.pointerType==="touch"&&(ce.add(E.pointerId),ce.size>1&&(L=performance.now()))},!0);for(let E of["pointerup","pointercancel"])addEventListener(E,k=>{ce.size>1&&(L=performance.now()),ke(k)},!0);H.addEventListener("click",E=>{performance.now()-L<600&&(E.stopPropagation(),E.preventDefault())},!0);let Je=E=>{if(E.type==="pointerover"&&E.pointerType!=="mouse")return;let k=E.target.closest&&E.target.closest(".erw-z"),X=k?k.dataset.id:null;X!==l.hover&&(l.hover=X,t.weck())};z.addEventListener("pointerover",Je),z.addEventListener("focusin",Je),z.addEventListener("pointerleave",()=>{l.hover&&(l.hover=null,t.weck())}),z.addEventListener("focusout",()=>{l.hover&&(l.hover=null,t.weck())}),H.addEventListener("keydown",E=>{if(E.key!=="ArrowDown"&&E.key!=="ArrowUp"&&E.key!=="Home"&&E.key!=="End")return;let k=[...z.querySelectorAll(".erw-z,.erw-u")];if(l.wahl){(E.key==="ArrowDown"||E.key==="ArrowUp")&&(Ie(E.key==="ArrowUp"?-1:1),E.preventDefault(),E.stopPropagation());return}if(!k.length)return;let X=k.indexOf(document.activeElement),V=E.key==="Home"?0:E.key==="End"?k.length-1:Ai(X+(E.key==="ArrowUp"?-1:1),0,k.length-1);k[V].focus(),E.preventDefault(),E.stopPropagation()});let Be={l:0,t:0,r:1,b:1,W:1,H:1},gt="",Ue=[],xt=!1,Z=E=>Math.round(E)+"px",st=(E,k,X,V,j)=>Object.assign(E.style,{left:Z(k),top:Z(X),width:Z(Math.max(0,V-k)),height:Z(Math.max(0,j-X))}),rt=!1,Lt=()=>{let E=z.querySelectorAll(".erw-z"),k=E[1]||E[0];return k?k.offsetTop+k.offsetHeight:0};function Ft(){let E=t.buehne();if(!E)return!1;let k=E.W,X=E.H;D=E.mobil,xt=E.flach;let V=!D&&xt&&X<=350,j=!D&&xt;(V!==W||j!==ae)&&(W=V,ae=j,at="",K());let we=E.kopf,Ce=E.nav,Ae=E.uhr,ot=E.quelle,Oe=E.werk,Rt=D||xt||k<1e3,Ye,We=null,$e;if(D){let pt=we.b,Nt=E.frei.b,dn=Nt-pt,hn=z.querySelectorAll(".erw-z"),tt=hn[1]||hn[0],Ut=Tt.offsetHeight+(tt?tt.offsetTop-z.offsetTop+tt.offsetHeight:150)+24;{let wn=z.querySelector(".fazit"),Un=46,Qn=z.querySelector(".erw-liste"),wi=Ut-(wn&&Qn?Math.max(0,Qn.offsetTop-wn.offsetTop):0),Di=!l.gross&&!l.wahl&&l.modus==="liste"&&hn.length>1&&dn-(wi+Un)>=140;Di!==rt&&(rt=Di,at="",K(),hn=z.querySelectorAll(".erw-z"),tt=hn[1]||hn[0],Ut=Tt.offsetHeight+(tt?tt.offsetTop-z.offsetTop+tt.offsetHeight:150)+24)}let Dt=Ai(Math.round(l.gross?dn-78:Math.max(Ut,dn*.5)),Math.min(150,dn-40),dn-(l.gross?40:92));Ye={l:0,r:k,t:Nt-Dt,b:Nt},$e={l:4,r:k-4,t:pt+2,b:Ye.t-6}}else{let pt=Ce?Ce.r:k-30,Nt=Math.round(Ai(k*.31,Rt?290:360,450)),dn=pt-Nt,hn=Dt=>Dt&&Dt.l<pt&&Dt.r>dn,tt=12,Ut=E.rad.y-14;for(let Dt of[Ce,Oe,ot,Ae])hn(Dt)&&(Dt.t>X/2?Ut=Math.min(Ut,Dt.t-8):tt=Math.max(tt,Dt.b));if(tt+=4,Ye={l:dn,r:pt,t:tt,b:Math.max(Ut,tt+120)},!Rt){let Dt=(ot?ot.t:E.rad.y)-2,wn=(Ae?Ae.l-26:Ye.l-30)-we.l,Un=wn<396;pe.classList.toggle("schmal",Un);let Qn=pe.offsetHeight||98;We={l:we.l,r:we.l+Ai(wn,250,400),t:Dt-Qn,b:Dt}}$e={l:14,r:Ye.l-22,t:(xt?Math.max(we.b,tt):we.b)+6,b:Math.min(E.frei.b,We?We.t:X)-10}}V&&(Ye.l=Math.min(Ye.l,we.r+26),$e.l=Ye.l+20,$e.r=Ye.r-20,$e.t=Ye.t+10,$e.b=Ye.b-10),$e.b<$e.t+50&&($e.b=$e.t+50),$e.r<$e.l+80&&($e.r=$e.l+80),$e.W=k,$e.H=X;let St=[E.key,Rt,V,!D&&xt,l.gross,D&&Lt(),Ye.l,Ye.t,Ye.r,Ye.b,We&&We.t,We&&We.b,$e.l,$e.t,$e.r,$e.b].map(pt=>typeof pt=="number"?Math.round(pt):pt).join("|");if(Ue=[we,Ce,Ae,ot,Oe].filter(Boolean).map(pt=>[pt.l-6,pt.t-2,pt.r+6,pt.b+2]),Ue.push([Ye.l-8,Ye.t,Ye.r+8,Ye.b]),We&&Ue.push([We.l-6,We.t-4,We.r+8,We.b+6]),Ue.push([0,E.rad.zeiger-4,k,X]),St===gt)return!1;gt=St,Be=$e,ze=Rt,document.body.classList.toggle("erw-quer",ae),document.body.classList.toggle("erw-eng",ze),document.body.classList.toggle("erw-hoch",D),document.body.classList.toggle("erw-ohne",W),st(H,Ye.l,Ye.t,Ye.r,Ye.b),We&&Object.assign(pe.style,{left:Z(We.l),bottom:Z(X-We.b),width:Z(We.r-We.l)});let ht=(pt,Nt,dn,hn,tt)=>{pt.dataset.dicht=[Nt,dn,hn,tt].map(Math.round).join(",")};if(D)st(Ze,0,0,0,0),st(Ke,0,0,0,0),st(ut,0,Ye.t-22,k,X),ht(ut,0,Ye.t,k,X),ht(Ze,0,0,0,0),ht(Ke,0,0,0,0);else if(W)st(Ze,-120,0,k,X),ht(Ze,0,0,k,X),st(Ke,0,0,0,0),st(ut,0,0,0,0),ht(Ke,0,0,0,0),ht(ut,0,0,0,0);else{st(Ze,Ye.l-110,0,k,X),ht(Ze,Ye.l-10,0,k,X);let pt=Ce?Math.min(Ce.l,Ye.l):Ye.l;st(Ke,pt-200,0,k,Ce?Ce.b+30:0),ht(Ke,pt-70,0,k,Ce?Ce.b+4:0),st(ut,0,$e.b-8,k,X),ht(ut,0,$e.b+30,k,X)}return!0}let ln=r.da?e.repos[r.repo]:[...e.repos].sort((E,k)=>k.start-E.start||k.i-E.i)[0],vn=ln?G(ln,y)-.75:0,mn=3;function dt(){let E={l:Be.l,r:Be.W-Be.r,t:Be.t,b:Be.H-Be.b+(D?4:16)},k=l.wahl&&ie.get(l.wahl),X=D?40:30,V=[0,0,0],j,we,Ce,Ae,ot=Be.r-Be.l,Oe=Be.b-Be.t;if(k){if(V=k.k.fuss||k.k.ziel,j=k.k.R<g?22:D?30:44,(D||xt)&&k.k.fuss){let Ye=k.k.fuss,We=k.k.ziel,$e=Math.hypot(Ye[0]-We[0],Ye[2]-We[2]);V=[(Ye[0]+We[0])/2,0,(Ye[2]+We[2])/2],j=Math.max(j,$e/2+16)}Ce=D?1.08:.95,we=Math.min(j*.5,j*Oe/ot),Ae=Math.atan2(V[2],V[0])-(k.k.undatiert?.15:.8)}else if(n.repo>=0){let Rt=P(e.repos[n.repo],72),Ye=D?4:8;j=(I?x(I.T):m)+(D?-9:1),Ce=Math.acos(Ai((Oe*j/ot-Ye)/j,Math.cos(D?1.34:1.16),Math.cos(.72))),we=j*Math.cos(Ce)+Ye,Ae=Math.atan2(Rt[2],Rt[0])+.2}else{j=(I?x(I.T):m)+(D?-5:7);let Rt=D?4:8;Ce=Math.acos(Ai((Oe*j/ot-Rt)/j,Math.cos(D?1.34:1.16),Math.cos(.72))),we=j*Math.cos(Ce)+Rt,Ae=vn}return mn=Math.min((Be.r-Be.l)/(2*j),(Be.b-Be.t)/(2*we)),{az:Ae,pol:Ce,x:V[0],y:k?1:0,z:V[2],...Kb(Be.W,Be.H,X,j,we,E,k||n.repo>=0?1:1.05)}}function Wt({T:E}){B(E),K(),Ft()&&(at="",K());let k=[],X=[],V=[],j=[],we=I.bekanntBis,Ce=n.repo,Ae=(tt,Ut,Dt,wn=180)=>{for(let Un=0;Un<wn;Un++){if(Dt&&Un%2)continue;let Qn=Un/wn*jh,wi=(Un+1)/wn*jh;k.push(tt*Math.cos(Qn),0,tt*Math.sin(Qn),tt*Math.cos(wi),0,tt*Math.sin(wi)),X.push(.86*Ut,.9*Ut,Ut,.86*Ut,.9*Ut,Ut)}},ot=[];if(E>=e.REC0){Ae(g,.34),ot.push({R:g,name:ne.kurz(e.REC0)});for(let tt=e.REC0+de;tt<=Math.min(E,Dn);tt+=de){let Ut=new Date(tt);Ut.getUTCDate()===1?(Ae(M(tt),.17),ot.push({R:M(tt),name:Ut.getUTCMonth()===0?ne.monat(tt):ne.kurz(tt)})):Ut.getUTCDay()===1&&Ae(M(tt),.07)}if(Ae(M(Math.min(E,Dn)),.3),ot.push({R:M(Math.min(E,Dn)),name:ne.kurz(E),hell:!0}),e.repos.length){let tt=Math.min(we,e.RECN-1),Ut=-1,Dt=0;for(let wn=Math.max(0,e.besVon);wn<=tt+1&&Dt<80;wn++){let Un=wn<=tt&&e.bes.every(Qn=>Qn[wn]==null);Un&&Ut<0&&(Ut=wn),!Un&&Ut>=0&&(wn-Ut===1?Ae(M(e.REC0+(Ut+.5)*de),.16,!0,240):(Ae(M(e.REC0+Ut*de),.16,!0,240),Ae(M(e.REC0+wn*de),.16,!0,240)),Dt++,Ut=-1)}}}U.filter(tt=>tt.k.undatiert).length&&Ae(x(E),.13,!0,200);let Rt=e.repos.map(()=>new Set);for(let tt of U){if(!(tt.licht>0))continue;let Ut=tt.m,Dt=tt.k.r,wn=Vn(Ut.published_at),Un=Math.max(Ut.stars&&Ut.stars.clear?Ut.stars.days:0,Ut.visitors&&Ut.visitors.clear?Ut.visitors.days:0),Qn=M(wn*de),wi=M((wn+Un)*de),Di=v[Dt.i]*1.25,Ri=8,oe=Ce>=0&&Ce!==Dt.i?.25:1;for(let Ee=wn;Ee<wn+Un;Ee++)Rt[Dt.i].add(Ee);for(let Ee=0;Ee<Ri;Ee++){let vt=Qn+(wi-Qn)*Ee/Ri,mt=Qn+(wi-Qn)*(Ee+1)/Ri,Pt=tt.licht*.05*oe*Math.min(1,Ee*2)*(1-Ee/Ri*.85),Bt=tt.licht*.05*oe*(1-(Ee+1)/Ri*.85),Mn=Yt=>[Yt,Yt*.9,Yt*.72],tn=[0,0,0];for(let Yt of[-1,1]){let Cn=P(Dt,vt),$t=P(Dt,mt),hi=P(Dt,vt,Yt*Di*1.15),gi=P(Dt,mt,Yt*Di*1.15);V.push(...Cn,...hi,...gi,...Cn,...gi,...$t),j.push(...Mn(Pt),...tn,...tn,...Mn(Pt),...tn,...Mn(Bt))}}}let Ye=U.filter(re).length,We=U.filter(tt=>re(tt)&&tt.m.verdict==="clear").length,$e=new Set(U.map(tt=>tt.m.ri)).size,St=Ce>=0?e.repos[Ce].name+c(Ce):null,ht=l.urteil?ks(l.urteil).wort:null,pt=p(),Nt=pt?_("erw.kopfVor"):D?_("erw.kopfHoch",Ye,St,ht,We,U.filter(tt=>re(tt)&&tt.m.verdict==="shared").length):_("erw.kopfBreit",Ye,I.sucheAb!=null?ne.tag(I.sucheAb):null,St,$e,ht,We),dn=_("erw.unbekannt"),hn=tt=>tt?(tt.extra>0?"+":tt.extra<0?"−":"")+ne.zahl(Math.abs(tt.extra)):dn;return{name:"erw",key:`erw|${we}|${Math.floor(E/de)}|${[...Rt].map(tt=>[...tt].join(".")).join("/")}`,zeichnung:()=>({lp:k,lc:X,fp:V,fc:j}),marken:[],farbart:1,fluss:!1,namen:null,ringe:ot,get pose(){return dt()},buehne:{kern:.9,kernMass:S,nebel:1.4,nebelMass:S*1.7,dunkel:0,ton:.3,fern:.85,korn:.35,kornHell:.42,frei:!0},kopf:[pt?"?":ne.zahl(Ye),Nt],stern:tt=>{if(tt.t<e.REC0)return[tt.pos[0]*S,tt.pos[1]*S,tt.pos[2]*S,.8,S*1.7];let Ut=e.repos[tt.repo],Dt=P(Ut,M(tt.t),Ai(tt.quer*.28,-2.6,2.6)+(la(tt.saat*13.7)-.5)*2.6,(tt.saat-.5)*1.4);return[Dt[0],Dt[1],Dt[2],Rt[tt.repo].has(Vn(tt.t))?1.9:1.15,1.1]},korn:tt=>{if(tt.tag>we)return null;let Ut=e.repos[tt.repo],Dt=Math.max(.7,.42*Math.sqrt(e.bes[tt.repo][tt.tag]||0));return P(Ut,M(e.REC0+(tt.tag+la(tt.saat*57.3))*de),(la(tt.saat*37.1)+la(tt.saat*11.3)-1)*Dt*1.7,(la(tt.saat*91.7)-.5)*1.6)},zeig:()=>null,zeiger:it,tipp:ct,tabelle:()=>({titel:_("erw.tabTitel",ne.tag(E),St),kopf:_("erw.tabKopf"),zeilen:O().map(tt=>[Ln(tt.q.name),tt.m.repo+c(tt.m.ri),tt.m.published_at==null?dn:ne.tag(tt.m.published_at),ks(tt.m.verdict).wort,hn(tt.m.visitors),hn(tt.m.stars),tt.m.published_at==null?dn:ne.zahl(tt.m.also||0),tt.m.reach==null?dn:Ln(d(tt.m))]),fuss:_("erw.tabFuss")})}}let cn=new Map,rn=new Map,yn=!0,Pn="",Tn=[],C=[],he=(E,k,X)=>[E[0]+(k[0]-E[0])*X,E[1]+(k[1]-E[1])*X,E[2]+(k[2]-E[2])*X];function be(E,k){let X=n.ansicht==="erw",V=t.angewandt(),j=X&&V&&V.name==="erw",we=i?i.morph():1,Ce=j?Ai((we-.72)/.28,0,1)**2:0;if(document.body.classList.toggle("erw",X),document.body.classList.toggle("erw-da",X&&j&&we>.86),It){let oe=t.ring.Z.T,Ee=n.ansicht==="himmel"&&n.nah&&!n.stern?r.lage(oe):null,vt=Ee&&Ee.stufe!=="offen"&&oe>=r.T_FUND?Ot.filter(mt=>mt[1].gefunden<=oe).length:0;It.hidden===vt>0&&(It.hidden=!vt),vt&&vt!==bt&&(bt=vt,It.textContent=_("erw.weiter",vt))}if(!X){if(Pn==="erw"){xe&&xe.sichtbar(!1);for(let oe of w.values())oe.g.style.display="none";cn.clear(),yn=!0}Pn=n.ansicht;return}if(Pn="erw",Ft()&&(at="",K(),t.stelle?t.stelle():i&&i.flieg(dt(),s(),3.6)),!i||!I)return;C=V&&V.ringe?V.ringe:[],xe.sichtbar(Ce>.001);let Ae=l.wahl&&ie.get(l.wahl),ot=l.hover&&ie.get(l.hover),Oe=Ae||ot,Rt=Ae?Ae.m.ri:n.repo;i.setzeWahl(j?Rt:-1),xe.beginn();let Ye=[],We=x(I.T);Tn=[];for(let oe of U)oe.k.undatiert&&(oe.k.ziel=[We*Math.cos(oe.k.w),.6,We*Math.sin(oe.k.w)]);if(yn&&!s()&&we<.9){let oe=[...U].sort((Ee,vt)=>(Ee.m.published_at||Ee.m.gefunden)-(vt.m.published_at||vt.m.gefunden));oe.forEach((Ee,vt)=>cn.set(Ee.id,-.55-vt/Math.max(1,oe.length)*1.5))}for(let oe of U){let Ee=cn.get(oe.id);Ee==null&&(Ee=yn||s()?1:0),(Ce>.5||Ee>=0)&&(Ee=Math.min(1,Ee+E/1.15)),cn.set(oe.id,Ee);let vt=Math.max(0,Ee),mt=1-(1-vt)**3,Pt=oe.quelle.pos,Bt=oe.k,Mn=Math.hypot(Pt[0]-Bt.ziel[0],Pt[1]-Bt.ziel[1],Pt[2]-Bt.ziel[2])||1,tn=[(Pt[0]-Bt.ziel[0])/Mn,(Pt[1]-Bt.ziel[1])/Mn,(Pt[2]-Bt.ziel[2])/Mn],Yt=oe.m.verdict==="early",Cn=Yt?[Bt.ziel[0]+tn[0]*(1-oe.anteil)*15,Bt.ziel[1]+tn[1]*(1-oe.anteil)*15,Bt.ziel[2]+tn[2]*(1-oe.anteil)*15]:Bt.ziel,$t=he(Pt,Cn,mt),hi=Ae&&Ae!==oe&&Ae.m.repo===oe.m.repo&&Ae.m.published_at!=null&&oe.m.published_at!=null&&Vn(oe.m.published_at)-Vn(Ae.m.published_at)>=-3&&Vn(oe.m.published_at)-Vn(Ae.m.published_at)<=6,gi=Ae?Ae!==oe&&Ae.quelle!==oe.quelle&&!hi:!re(oe),ms=oe===Ae?1:oe===ot?.7:0,is=Oe&&Oe.quelle===oe.quelle,Ci=gi?.22:1,Sr=oe.m.reach?5+4.6*Math.log10(oe.m.reach):7,Y=he($t,[$t[0]+tn[0],$t[1]+tn[1],$t[2]+tn[2]],1.5),Re=[$t[0]+tn[0]*Sr,$t[1]+tn[1]*Sr,$t[2]+tn[2]*Sr];if(Ee<=0){Ye.push({e:oe,ort:$t,weg:!0,licht:0,schein:$t,hi:0,matt:gi,saat:0});continue}if(Bt.undatiert||(oe.m.reach?xe.linie(Y,Re,1.05*Ci,.1*Ci):xe.strich(Y,Re,.8*Ci,8,.2*Ci)),Bt.fuss&&mt>.98){Yt?(xe.strich($t,Bt.ziel,.5*Ci,10),xe.strich(Bt.ziel,Bt.fuss,.3*Ci,6)):xe.linie($t,Bt.fuss,.34*Ci,.16*Ci);let je=Bt.r;xe.linie(P(je,Bt.R,-v[je.i]*1.1),P(je,Bt.R,v[je.i]*1.1),(ms?.9:.5)*Ci)}is&&mt>.98&&xe.strich(Bt.undatiert?$t:Re,Pt,ms?.34:.2,Math.max(8,Math.round(Mn/3)));let _e=(6+12*oe.licht)*(1+5*(1-mt)),Ge={e:oe,ort:$t,weg:Ee<=0,schein:[$t[0]+tn[0]*_e,$t[1]+tn[1]*_e,$t[2]+tn[2]*_e],licht:Ee<=0?0:oe.licht*(gi?.5:1)*Ai(mn/2.3,.4,1),weich:oe.weich,saat:la(parseInt(oe.id,36)/977),hi:ms,matt:gi,fam:is};Ye.push(Ge)}let $e=[],St=[];if(Ae&&Ae.k.fuss&&Ae.k.R>=g){let oe=Ae.k,Ee=oe.r,vt=Vn(Ae.m.published_at),mt=-oe.seite,Pt=mt*(v[Ee.i]*1.15+1.8),Bt=Ae.m.stars&&Ae.m.stars.clear?Ae.m.stars:Ae.m.visitors||Ae.m.stars,Mn=Bt?Bt.days:0,tn=Math.max(Vn(e.REC0),vt-7),Yt=Math.min(I.ende+1,vt+7),Cn=($t,hi,gi)=>{let ms=Math.max(2,(hi-$t)*2);for(let is=0;is<ms;is++)xe.linie(P(Ee,M(($t+(hi-$t)*is/ms)*de),Pt),P(Ee,M(($t+(hi-$t)*(is+1)/ms)*de),Pt),gi)};tn<vt&&Cn(tn,vt,.5),Yt>vt&&Cn(vt,Math.min(Yt,vt+Math.max(Mn,1)),1.2);for(let $t=tn;$t<=Yt;$t++){let hi=M($t*de),gi=$t===vt?3.4:($t-vt)%7===0?2:1.1;xe.linie(P(Ee,hi,Pt+($t===vt?-mt*1.4:0)),P(Ee,hi,Pt+mt*gi),$t<vt?.5:$t<=vt+Mn?1.2:.3)}Bt&&tn<vt&&$e.push(["davor",P(Ee,M((tn+vt)/2*de),Pt+mt*3.6),Bt]),Bt&&$e.push(["danach",P(Ee,M((vt+Math.max(1,Mn)/2)*de),Pt+mt*3.6),Bt]);for(let $t of A(Ae))$t.e||St.push([$t.name+" · "+ne.kurz($t.t),P(Ee,M($t.t),0,.3)])}if(xe.setze(Ye,Ce,k),yn=!1,!(j&&we>.86))return;let ht=oe=>i.projiziere(oe[0],oe[1],oe[2]),pt=Ai(.42+.26*mn,.56,D?.92:1.05),Nt=Ue.map(oe=>oe.slice()),dn=new Set,hn="";for(let oe of Ye){let Ee=oe.e,vt=w.get(Ee.id),mt=oe.weg?null:ht(oe.ort);if(dn.add(Ee.id),!mt||mt[0]<-30||mt[0]>Be.W+30){vt.g.style.display="none";continue}let Pt=[Ee.m.verdict,Ee.m.verdict==="early"?Math.round(Ee.anteil*12):0,Ee.m.also,oe.hi,oe.matt].join();if(vt.sig!==Pt){vt.sig=Pt;let Bt=Yh(Ee.m.verdict,Ee.anteil,!0);if(Ee.m.verdict==="shared")for(let Mn=0;Mn<Math.min(Ee.m.also,8);Mn++){let tn=-.9+Mn*.7;Bt+=`<circle cx="${(8.6*Math.cos(tn)).toFixed(1)}" cy="${(8.6*Math.sin(tn)).toFixed(1)}" r="1.5" fill="none" stroke="#fff" stroke-width="1"/>`}oe.hi===1?Bt+='<circle class="ring" r="15"/><path class="ring" d="M-25,0h-8M25,0h8M0,-25v-8M0,25v8"/>':oe.hi&&(Bt+='<circle class="ring" r="12.5"/>'),vt.g.innerHTML=Bt,vt.g.setAttribute("class","k"+(oe.matt?" matt":""))}vt.g.style.display="",vt.g.setAttribute("transform",`translate(${mt[0].toFixed(1)},${mt[1].toFixed(1)}) scale(${oe.hi===1?pt*1.25:pt})`),oe.p=mt,Tn.push([mt[0],mt[1],Ee,oe.matt]),Nt.push([mt[0]-10,mt[1]-10,mt[0]+10,mt[1]+10])}for(let[oe,Ee]of w)!dn.has(oe)&&Ee.g.style.display!=="none"&&(Ee.g.style.display="none");let tt=[];for(let oe of e.repos){if(oe.start>I.T)continue;let Ee=null;for(let vt=g;vt<=q(I.T)+.01;vt+=2.5){let mt=ht(P(oe,vt));if(mt&&Ee){let Pt=Math.max(7,Math.hypot(mt[0]-Ee[0],mt[1]-Ee[1])/2.5*v[oe.i]*.85);mt[0]>-Pt&&mt[0]<Be.W+Pt&&mt[1]>-Pt&&mt[1]<Be.H+Pt&&tt.push([mt[0]-Pt,mt[1]-Pt*.8,mt[0]+Pt,mt[1]+Pt*.8])}Ee=mt}}{let oe=ht([0,0,0]),Ee=ht([g,0,0]),vt=ht([0,0,g]);if(oe&&Ee&&vt){let mt=Math.max(Math.hypot(Ee[0]-oe[0],Ee[1]-oe[1]),Math.hypot(vt[0]-oe[0],vt[1]-oe[1]))*.8;tt.push([oe[0]-mt,oe[1]-mt*.6,oe[0]+mt,oe[1]+mt*.6])}}let Ut=ht([0,0,0])||[Be.W/2,Be.H/2],Dt=[],wn=[[14,-9,0],[-14,-9,1],[0,15,.5],[0,-34,.5],[14,12,0],[-14,12,1]];for(let oe of Ye){if(!oe.p||!oe.hi)continue;let Ee=oe.e,vt=ht(oe.schein),mt=vt&&vt[0]>oe.p[0],Pt=oe.hi===1?24:16;Dt.push({key:"k"+Ee.id,p2:oe.p,cls:"hell",teile:[{b:$a(Ee.q.name)},{br:1},{i:ki(Nn[Ee.m.ri])},{t:`${$a(Ee.repoT)} · ${Ee.datum} · ${Ee.kurz}`}],wahl:mt?[[-Pt,-18,1],[-Pt,6,1],[0,Pt,.5],[Pt,8,0],[0,-Pt-36,.5]]:[[Pt,-18,0],[Pt,6,0],[0,Pt,.5],[-Pt,8,1],[0,-Pt-36,.5]],hart:!0})}if(Oe){let oe=ht(Oe.quelle.pos);if(oe&&oe[0]>Be.l-20&&oe[0]<Be.r+20&&oe[1]>50&&oe[1]<Be.b){let Ee=new Set(Oe.quelle.ids.filter(vt=>ie.has(vt)).map(vt=>ie.get(vt).m.ri)).size;hn=`M${(oe[0]-5).toFixed(1)},${oe[1].toFixed(1)}h10M${oe[0].toFixed(1)},${(oe[1]-5).toFixed(1)}v10`,Dt.push({key:"quelle",p2:oe,cls:"",teile:[{t:_("erw.skyQuelle",Oe.q.art,Ee)}],wahl:[[9,-8,0],[-9,-8,1],[0,9,.5],[0,-24,.5]]})}}for(let[oe,Ee,vt]of $e){let mt=ht(Ee);mt&&Dt.push({key:oe,p2:mt,cls:oe==="danach"?"hell":"",teile:_("erw.klammer",oe==="davor",ne.komma(oe==="davor"?vt.before_per_day:vt.after_per_day),vt===Ae.m.visitors),wahl:[[10,-8,0],[-10,-8,1],[0,10,.5],[0,-26,.5],[40,12,.5],[-40,12,.5]]})}St.forEach(([oe,Ee],vt)=>{let mt=ht(Ee);mt&&(hn+=`M${(mt[0]-5).toFixed(1)},${(mt[1]-8).toFixed(1)}L${mt[0].toFixed(1)},${mt[1].toFixed(1)}L${(mt[0]+5).toFixed(1)},${(mt[1]-8).toFixed(1)}`,Dt.push({key:"rel"+vt,p2:mt,cls:"",teile:[{t:oe}],wahl:[[0,-28,.5],[10,-22,0],[-10,-22,1],[0,8,.5]]}))});let Un=I.T;for(let oe of e.repos){if(oe.start>Un||Un<e.REC0||D&&Rt!==oe.i)continue;let Ee=ht(P(oe,q(Un)+6));if(!Ee)continue;let vt=Ee[0]<Ut[0];Dt.push({kurzTeile:[{i:ki(Nn[oe.i])},{b:$a(oe.kurzRoh)}],key:"r"+oe.i,p2:Ee,cls:"repo"+(Rt===oe.i?" wahl":Rt>=0?" fern":""),teile:[{i:ki(Nn[oe.i])},{b:$a(oe.kurzRoh)},...l.modus==="repos"&&!Ae&&!D&&ue[oe.i]?[{t:_("erw.bahnZahl",ue[oe.i].einzeln+ue[oe.i].geteilt,ue[oe.i].neu,ue[oe.i].besN?Math.max(0,ue[oe.i].bes):null)}]:[]],wahl:(()=>{let mt=Math.hypot(Ee[0]-Ut[0],Ee[1]-Ut[1])||1,Pt=(Ee[0]-Ut[0])/mt,Bt=(Ee[1]-Ut[1])/mt,Mn=vt?1:0,tn=[];for(let Yt of[0,12,24,38,54])for(let Cn of[0,-14,14,-28,28])tn.push([Pt*Yt-Bt*Cn+(vt?-4:4),Bt*Yt+Pt*Cn-9,Mn]);for(let Yt of[10,26])tn.push([Pt*Yt,Bt*Yt+(Bt>0?2:-20),.5]);return tn})(),repo:oe.i})}if(!Ae&&l.modus!=="repos"){let oe=Ye.filter(Ee=>Ee.p&&Ee.licht>0&&!Ee.hi&&!Ee.matt).sort((Ee,vt)=>vt.licht-Ee.licht);for(let Ee of oe.slice(0,D?1:7)){let vt=Ee.e.k.fuss&&ht(Ee.e.k.fuss),mt=!vt||Ee.p[0]>=vt[0],Pt=ht(Ee.schein)||Ee.p,Bt=Pt[0]-Ee.p[0],Mn=Pt[1]-Ee.p[1],tn=[[Bt+(Bt>=0?7:-7),Mn-10,Bt>=0?0:1],[Bt,Mn-24,.5],[Bt*1.5,Mn*1.5-22,.5]];Dt.push({key:"l"+Ee.e.id,p2:Ee.p,cls:"",leise:!0,teile:[{b:$a(Ee.e.q.name)},{t:" "+Ee.e.kurz}],wahl:mt?[[13,-9,0],[13,5,0],[13,-22,0],...tn,[0,14,.5],[-13,-9,1]]:[[-13,-9,1],[-13,5,1],[-13,-22,1],...tn,[0,14,.5],[13,-9,0]]})}}for(let[oe,Ee]of C.entries())for(let vt of[-2.15,-1.2,2.3,1.2,-2.8,-1.7,1.75,2.8,-.6,.6,0]){let mt=i.kam.az+vt,Pt=ht([Ee.R*Math.cos(mt),0,Ee.R*Math.sin(mt)]);Pt&&Dt.push({key:"j"+oe,p2:Pt,cls:"jahr",teile:Ee.hell?[{b:Ee.name}]:[{t:Ee.name}],wahl:[[0,-8,.5]],gruppe:"j"+oe,leise:!0})}if(U.some(oe=>oe.k.undatiert))for(let oe of U.filter(Ee=>Ee.k.undatiert).slice(0,3)){let Ee=ht([oe.k.ziel[0]*1.03,0,oe.k.ziel[2]*1.03]);Ee&&Dt.push({key:"ohne",p2:Ee,cls:"jahr",teile:[{t:_("erw.ohneDatum")}],wahl:[[12,-8,0],[-12,-8,1],[0,12,.5]],gruppe:"ohne"})}let Qn=gt+l.modus+n.repo,wi=new Set,Di=new Set,Ri=(oe,Ee)=>oe[0]<Ee[2]&&oe[2]>Ee[0]&&oe[1]<Ee[3]&&oe[3]>Ee[1];for(let oe of Dt){if(oe.gruppe&&wi.has(oe.gruppe))continue;let Ee=rn.get(oe.key);Ee||(Ee={el:ft("div","erw-m"),sig:"",w:0,h:0},De.append(Ee.el),rn.set(oe.key,Ee)),oe.kurzTeile&&Ee.kurz===Qn&&(oe.teile=oe.kurzTeile);let vt=oe.cls+"|"+oe.teile.map(Yt=>Yt.b??Yt.t??Yt.i??"/").join("|");Ee.sig!==vt&&(Ee.sig=vt,Ee.el.className="erw-m "+oe.cls,ds(Ee.el,oe.teile),Ee.w=Ee.el.offsetWidth,Ee.h=Ee.el.offsetHeight);let mt=null,Pt=oe.key[0]==="k"||oe.key[0]==="l",Bt=Yt=>{let Cn=oe.p2[0]+Yt[0]-Ee.w*Yt[2],$t=oe.p2[1]+Yt[1];return[Cn-3,$t-1,Cn+Ee.w+3,$t+Ee.h+1]},Mn=Yt=>Yt[0]>=Math.max(1,Be.l-12)&&Yt[2]<=Be.r&&Yt[1]>=46&&Yt[3]<=Be.b,tn=Yt=>tt.some(Cn=>Ri(Yt,Cn));for(let Yt of Ee.platz&&!oe.gruppe?[Ee.platz,...oe.wahl]:oe.wahl){let Cn=Bt(Yt);if(!(!Mn(Cn)||tn(Cn)||Nt.some($t=>Ri(Cn,$t)&&!(Pt&&Math.abs(($t[0]+$t[2])/2-oe.p2[0])<1&&Math.abs(($t[1]+$t[3])/2-oe.p2[1])<1)))){mt=Yt;break}}if(!mt&&oe.kurzTeile&&oe.teile!==oe.kurzTeile){Ee.kurz=Qn,oe.teile=oe.kurzTeile,Dt.splice(Dt.indexOf(oe)+1,0,oe);continue}if(!mt&&oe.hart){let Yt=(Cn,$t)=>{let hi=Bt(Cn);return Mn(hi)&&!Ue.some(gi=>Ri(hi,gi))&&!($t&&tn(hi))};mt=oe.wahl.find(Cn=>Yt(Cn,!0))||oe.wahl.find(Cn=>Yt(Cn,!1))||null}if(mt){let Yt=Bt(mt);Nt.push(Yt),Ee.ort=[Yt[0]+3,Yt[1]+1]}if(!mt){(!oe.gruppe||!Di.has(oe.key))&&(Ee.el.style.visibility="hidden");continue}oe.gruppe&&wi.add(oe.gruppe),Di.add(oe.key),oe.gruppe||(Ee.platz=mt),Ee.repo=oe.repo,Ee.el.style.visibility="visible",Ee.el.style.transform=`translate(${Math.round(Ee.ort[0])}px,${Math.round(Ee.ort[1])}px)`}for(let[oe,Ee]of rn)Di.has(oe)||(Ee.el.style.visibility="hidden",Ee.ort=null);J.getAttribute("d")!==hn&&J.setAttribute("d",hn)}function ye(E,k,X){let V=null,j=X*X;for(let[we,Ce,Ae,ot]of Tn){let Oe=((we-E)**2+(Ce-k)**2)*(ot?3:1);Oe<j&&(j=Oe,V=Ae)}return V}function le(E,k){for(let[X,V]of rn)if(X[0]==="r"&&V.ort&&E>=V.ort[0]-6&&E<=V.ort[0]+V.w+6&&k>=V.ort[1]-8&&k<=V.ort[1]+V.h+8)return V.repo;return null}function it(E,k){if(W)return!1;let X=ye(E,k,17),V=X?X.id:null;if(V!==l.hover){l.hover=V;for(let j of z.querySelectorAll(".erw-z.hi"))j.classList.remove("hi");if(V){let j=z.querySelector(`.erw-z[data-id="${V}"]`);j&&(j.classList.add("hi"),j.scrollIntoView({block:"nearest"}))}t.weck()}return!!X||le(E,k)!=null}function ct(E,k,X){if(W)return!0;let V=ye(E,k,X?26:17);if(V)return F(V.id===l.wahl?null:V.id),!0;let j=le(E,k);return j!=null?(l.wahl=null,t.setzeRepo(n.repo===j?-1:j),!0):!1}o("himmel").addEventListener("pointerleave",()=>{if(l.hover){l.hover=null;for(let E of z.querySelectorAll(".erw-z.hi"))E.classList.remove("hi");t.weck()}});let Xe={plan:Wt,bild:be,schritt:Ie,zeige(E){document.body.classList.toggle("erw",E),E&&(gt="",at="")},zurueck(){if(l.wahl){let E=l.wahl;F(null);let k=H.contains(document.activeElement)||document.activeElement===document.body?H.querySelector(`[data-id="${E}"]`):null;return k&&k.focus({preventScroll:!0}),!0}return l.filter?(l.filter=!1,at="",K(),!0):l.urteil?(l.urteil=null,He(),!0):!1},adresse(){let E=[];return n.ansicht!=="erw"||(l.wahl&&E.push("m="+l.wahl),l.urteil&&E.push("w="+l.urteil),l.sort!=="datum"&&E.push("o="+l.sort),l.modus!=="liste"&&E.push("l="+l.modus),l.gross&&E.push("gr=1")),E},lies(E){E.get("m")&&(l.wahl=E.get("m")),Ha.includes(E.get("w"))&&(l.urteil=E.get("w")),E.get("o")==="wirkung"&&(l.sort="wirkung"),E.get("l")==="repos"&&(l.modus="repos"),E.get("gr")&&(l.gross=!0),E.get("f")&&(l.filter=!0)},zustand:()=>({Z:l,B:Be,E:U,einflussJe:ue,treffer:Tn})};return t.P&&t.P.get("probe")==="1"&&(window.__erw=Xe),Xe}var Qi=[.86,.9,1],Yb=6.2831853,qs=1.5*Math.PI,_l=30,Ed=qs/_l,Ga=20,ca=.34,Jb=[{id:"dl",R:60},{id:"kl",R:88},{id:"py",R:116}],Qh=42,Td=47.5,Va=116+Ga,jb=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Ad=40,Rd=20,Cd=.7;function kd(t,e){let n=t.map(()=>0),i=e,s=t.map((r,a)=>a).filter(r=>t[r]>0);for(;i>0&&s.length;){let r=Math.max(1,Math.floor(i/s.length));for(let a of s){let o=Math.min(r,t[a]-n[a],i);n[a]+=o,i-=o}s=s.filter(a=>n[a]<t[a])}return n}var Qb=t=>t.zahlen||(t.zahlen=gl(t));function Pd({D:t,S:e,T:n,mobil:i,flach:s,W:r=1440,H:a=900,M:o}){let l=Qb(t),c=e.repo,f=qh(),{linie:d,strich:u,flaeche:p,bogen:g}=f,y=[],m=[],h=[],R=r<700,S=R||s,M=c>=0?t.repos[c]:null,G=M?M.name+(M.privat?` · ${_("haupt.privat")}`:""):_("umlauf.alle"),P=l.summe(n,c),q=l.tagVon(n),x=t.REC0,v=l.klBis(1/0),b=v<0,T=D=>Math.max(1,l.groesster(D,c)||1),I=o?o.frei:{l:0,t:R?172:58,r,b:R?a-268:a-158},U=I.t,ie=a-I.b,ue=R?.3:s?.5:.52,se=Math.cos(ue),Te=Va+(S?14:16),N=(R?13:14)*1.35,B=s&&I.b-I.t<190,ee=0,re=s,O=Math.max(4,400-r);if(R){let D=Math.min((r-4-O)/(2*Te),(I.b-I.t-16)/(2*Te*se))*se,ae=108*D+N,W=2*N+1,K=N+1;ee=ae>=4*W+6?0:ae>=3*W+K+6?1:ae>=2*W+2*K+6?2:3,re=ee===3}let me=D=>-((n-D)/de)*Ed,H=D=>(c>=0?Nn[c]:Nn[D])||Qi,pe=[];for(let D of Jb){let ae=l.hat(D.id,c),W=P.vor||D.id==="kl"&&b;if(!ae||W){g(D.R,-qs,0,Qi,W?.16:.1,{schritt:.03,strich:!!W});continue}let K=Ga/T(D.id),Se=Ga*.42;g(D.R,-qs,0,Qi,.3,{schritt:.03});for(let ve=q;ve>q-_l-1;ve--){let He=x+ve*de,F=me(He),Ie=Math.min(0,me(He+de)),fe=(F+Ie)/2,L=Math.min(.2*Ed,(Ie-F)/2);if(fe-L<-qs)break;let ce=l.tag(D.id,ve,n,c);if(!ce)continue;let ke=fe-L,Je=fe+L;if(pe.push({bahn:D,d:ve,w:fe,x:ce}),ce.grund==="vor")continue;if(ce.grund){let Z=D.R+.8,st=D.R+Se;u(gn(Z,ke),gn(st,ke),Qi,.42,6),u(gn(Z,Je),gn(st,Je),Qi,.42,6),d(gn(st,ke),gn(st,Je),Qi,.42),h.push(gn(st,fe));continue}let Be=D.R+.8,gt=[...ce.teile.map(Z=>[Z.repo,Z.fest,.95]),...ce.teile.map(Z=>[Z.repo,Z.blass,.24])],Ue=ce.fest+ce.blass,xt=Ue>0&&Ue*K<Cd?Cd/Ue:K;for(let[Z,st,rt]of gt){if(!(st>0))continue;let Lt=Be+st*xt,Ft=jb(H(Z),rt);p(gn(Be,ke),gn(Lt,ke),gn(Lt,Je),gn(Be,Je),Ft,Ft,Ft,Ft),Be=Lt}ce.fest+ce.blass===0&&d(gn(D.R+.8,ke),gn(D.R+.8,Je),Qi,.5);for(let Z=D.R+3;Z<Be;Z+=4)h.push(gn(Z,fe));h.push(gn(Be,fe))}if(D.id==="dl")for(let ve of l.releases(n,c,n-_l*de)){let He=me(ve.t);He<-qs||(d(gn(D.R-.6,He),gn(D.R-4.4,He),Qi,.95),d(gn(D.R-4.4,He-.012),gn(D.R-4.4,He+.012),Qi,.95),pe.push({bahn:D,w:He,rel:ve,r:D.R-3}))}}for(let D=q;D>q-_l-1;D--){let ae=x+D*de;if(new Date(ae).getUTCDay()!==1)continue;let W=me(ae);W<-qs+.02||W>-.16||(d(gn(54,W),gn(57.5,W),Qi,.5),re||m.push({key:"w"+D,p:gn(Va+(S?9:7),W),html:ne.kurz(ae),cls:"jahr mitte mittig",aufFigur:!0}))}d(gn(51,0),gn(Va+3,0),[1,1,1],.95);let Ne=P.offenJe.map(D=>D.issues??0),De=P.offenJe.map(D=>D.prs??0),Qe=kd(Ne,Ad),Ze=kd(De,Rd),Ke=D=>D.reduce((ae,W)=>ae+W,0),ut={issues:{bek:P.offenJe.filter(D=>D.issues!=null).length,n:Ke(Ne),gez:Ke(Qe),summe:P.offenJe.length?P.open_issues:null},prs:{bek:P.offenJe.filter(D=>D.prs!=null).length,n:Ke(De),gez:Ke(Ze),summe:P.offenJe.length?P.open_prs:null}},_t=!ut.issues.bek&&!ut.prs.bek,Ot=ut.issues.gez<ut.issues.n||ut.prs.gez<ut.prs.n;if(_t)g(Qh,-qs,-.2,Qi,.3,{schritt:.035,strich:!0});else{let D=[];P.offenJe.forEach((K,Se)=>{for(let ve=0;ve<Qe[Se];ve++)D.push([K.repo,0]);for(let ve=0;ve<Ze[Se];ve++)D.push([K.repo,1])});let ae=Math.min(.125,(qs-.5)/Math.max(1,D.length)),W=-.24;for(let[K,Se]of D){let ve=Se?Td:Qh,He=gn(ve,W),F=H(K),Ie=1.35;if(Se){let fe=[gn(ve+Ie*1.25,W),gn(ve,W+Ie*1.05/ve),gn(ve-Ie*1.25,W),gn(ve,W-Ie*1.05/ve)];for(let L=0;L<4;L++)d(fe[L],fe[(L+1)%4],F,1)}else g(Ie,0,Yb,F,.95,{m:He,schritt:.7});h.push(He),W-=ae}}let te=ne.zahl,It=(D,ae)=>ae?Math.round(100*D/ae):0,bt=[],Ve=`<u class="st-offen">${_("umlauf.unbekannt")}</u>`,nt=(D,ae)=>`<b>${_("umlauf.bahn")[D]}</b> · ${ae}`;{let D=P.pypi,ae=l.hat("py",c),W,K;if(P.vor)W=K=[nt("py",Ve),_("umlauf.nichtAufgezeichnet")];else if(!ae||!D)W=K=[nt("py",_("umlauf.keinPaket")),c>=0?_("umlauf.keinPaketMehr"):""];else if(D.last30==null||D.until==null)W=K=[nt("py",Ve),_(D.gestoert?"umlauf.pypiGestoert":"umlauf.ersteTage")];else{let Se=It(D.last30_with_system,D.last30),ve=ne.kurz(D.until);W=[nt("py",_("umlauf.pyLang1",D.last30,D.tage)),_("umlauf.pyLang2",D.last30_with_system,Se),_("umlauf.pyLang3",ve,D.gestoert)],K=[nt("py",_("umlauf.pyKurz1",D.last30,ve)),_("umlauf.pyKurz2",Se)]}bt.push({key:"py",R:130,lang:W,kurz:K})}{let D,ae,W=P.cloners;if(W.last7==null||P.clones.last7==null)D=ae=[nt("kl",Ve),_(P.vor?"umlauf.nichtAufgezeichnet":b||P.klBis>=0?"umlauf.keinAbruf":"umlauf.ersteTage")];else{let K=ne.kurz(x+P.klBis*de);D=[nt("kl",_("umlauf.klLang1",W.last7)),_("umlauf.klLang2",P.clones.last7),_("umlauf.klLang3",K)],ae=[nt("kl",_("umlauf.klKurz1",W.last7)),_("umlauf.klKurz2",K)]}bt.push({key:"kl",R:102,lang:D,kurz:ae})}{let D,ae;P.vor?D=ae=[nt("dl",Ve),_("umlauf.nichtAufgezeichnet")]:P.hatRelease?P.downloads==null?D=ae=[nt("dl",Ve),_("umlauf.keinAbruf")]:(ae=[nt("dl",_("umlauf.dl",P.downloads)),P.downloads_7d==null?_("umlauf.keinVergleich"):_("umlauf.dl7",P.downloads_7d)],D=[...ae,_("umlauf.dlNur")]):(D=[nt("dl",_("umlauf.relKeines")),_("umlauf.relKeinesLang")],ae=[D[0],_("umlauf.relKeinesKurz")]),bt.push({key:"dl",R:74,lang:D,kurz:ae})}{let D=(W,K)=>{let Se=ut[W];return Se.bek?_(`umlauf.${W}${Se.summe==null?"Mind":""}`,Se.summe==null?Se.n:Se.summe,K,Ve)+(Se.gez<Se.n?_(`umlauf.${W}Mehr`,Se.gez,Se.n-Se.gez):""):`<b>${_(`umlauf.${W}Titel`)}</b> · ${Ve}`},ae=_t?[`<b>${_("umlauf.issuesTitel")}</b> · ${Ve}`,_(P.vor?"umlauf.nichtAufgezeichnet":"umlauf.keinAbruf")]:[D("issues",!1),D("prs",!1)];bt.push({key:"is",R:(Qh+Td)/2,lang:ae,kurz:ae,ein:_t?[ae[0]]:[`${ae[0]} · ${D("prs",R)}`]})}let Tt=D=>D.ein||(D.key==="dl"&&R?[D.kurz[0]]:[D.kurz.filter(Boolean).join(", ")]);for(let D of bt)D.l=(S?D.kurz:D.lang).filter(Boolean);if(B)for(let D of bt)D.l=Tt(D);else if(R){let D=ee;if(re){D=0;let ae=I.b-I.t-20;for(;D<2&&(4-D)*(2*N+1)+D*(N+1)+6>ae;)D++}D>=1&&(bt[3].l=Tt(bt[3])),D>=2&&(bt[2].l=Tt(bt[2]))}for(let D of bt)D.h=Math.ceil(D.l.length*N)+1;let wt=D=>{let ae=bt.map(fe=>D(gn(fe.R,0)));if(ae.some(fe=>!fe))return null;let W=D(gn(Va+2,Math.PI/2)),K=re&&W?W[0]+(R?8:16):ae[0][0]+(R?9:14),Se=[],ve=-1e9;bt.forEach((fe,L)=>{let ce=Math.max(ae[L][1]-fe.h/2,ve+2);Se.push(ce),ve=ce+fe.h});let He=Math.max(0,Se[Se.length-1]+bt[bt.length-1].h/2-ae[ae.length-1][1])/2,F=Math.max(0,ve-He-(I.b-6)),Ie=Math.max(0,I.t+8-(Se[0]-He-F));return bt.map((fe,L)=>({p:ae[L],dx:K-ae[L][0],dy:Se[L]-He-F+Ie+fe.h/2-ae[L][1]}))};bt.forEach((D,ae)=>y.push({key:"z"+D.key,html:D.l.join("<br>"),cls:"mittig auflicht",klemm:!0,pflicht:!0,fuehr:!0,aus:[],fest(W,K,Se,ve){let He=wt(F=>ve(F));return He?(this.dx=He[ae].dx,this.dy=He[ae].dy,He[ae].p):null}}));{let D=pe.filter(ae=>ae.bahn.id==="py"&&ae.x&&ae.x.grund==="gestoert");D.length&&!re&&l.gestoert(n)&&l.PY_ENDE>=0&&y.push({key:"stoer",p:gn(Va+4,(D[D.length-1].w+D[0].w)/2),html:`${_("umlauf.stoerAb",ne.kurz(x+(l.PY_ENDE+1)*de))}${R?"":"<br>"+_("umlauf.pypiGestoert")}`,cls:R?"mitte ueber":"rechts ueber",dx:R?0:-6,dy:-4,klemm:R,fuehr:!0,aus:R?[[-10,-4],[-20,-4],[-30,-6],[-40,-8],[-20,-16],[-50,-10],[-60,-18],[-80,-26],[-100,-30],[-80,-44],[-110,-44],[-60,-60]]:[[-6,-14],[-20,-4],[-34,-10],[-48,-18],[-10,-30],[-60,-6]]})}y.push(...m);let z=!M&&(c>=0||!t.repos.length)?["?",_("umlauf.kopfLeer")]:P.vor?["?",_("umlauf.kopfVor",G,ne.tag(x))]:P.hatRelease?P.downloads==null?["?",_("umlauf.kopfDlUnb",G,S)]:[te(P.downloads),_("umlauf.kopfDl",G,S)]:[P.cloners.last7==null?"?":te(P.cloners.last7),_("umlauf.kopfKloner",G,S)],w=P.vor?_("umlauf.liesVor",ne.tag(x)):_(S?"umlauf.liesEng":"umlauf.liesLang"),J=B&&o&&o.uhr&&o.rad,xe=J?Math.max(I.b,o.rad.zeiger-6):I.b,Le=a-xe,A=J?Math.max(I.l+14,o.uhr.r+8):I.l+14,Q=Math.max(120,Math.min(I.b-I.t-16,r-8-196)),ge=R?re?{l:4,r:r-4-Q,t:U+8,b:ie+8}:{l:4,r:O,t:U+8,b:ie+8}:s?{l:A,r:B?r-A-(xe-I.t-6):Math.max(300,(r-I.l)*.5),t:U+3,b:Le+3}:{l:390,r:Math.max(300,r*.24),t:U+34,b:ie+30},Fe=_("umlauf.unbekannt"),at=D=>D==null?Fe:te(D),ze=D=>{let ae=l.summe(n,D?D.i:-1),W=ae.pypi,K=!ae.vor&&ae.hatRelease&&ae.downloads!=null,Se=ae.last_release;return[D?D.name+(D.privat?` · ${_("haupt.privat")}`:""):_("haupt.tabAlle"),ae.vor?Fe:ae.hatRelease?at(ae.downloads):_("umlauf.keinRelease"),K?ae.downloads_7d==null?_("umlauf.keinVergleich"):_("umlauf.dl7Tab",ae.downloads_7d):"",ae.vor?Fe:W?W.last30==null?Fe:te(W.last30)+(W.gestoert&&W.until!=null?_("umlauf.pyGestoertBis",ne.kurz(W.until)):""):_("umlauf.keinPaket"),!W||W.last30==null||W.last30_with_system==null?"":_("umlauf.anteil",W.last30_with_system,It(W.last30_with_system,W.last30)),at(ae.cloners.last7),at(ae.clones.last7),ae.offenJe.length?at(ae.open_issues):Fe,ae.offenJe.length?at(ae.open_prs):Fe,Se?`${Se.tag}, ${ne.tag(Se.t)}`:ae.vor?Fe:_("umlauf.keines")]};return{name:"umlauf",neig:R?.25:.5,lies:w,key:`umlauf|${c}|${r}x${a}|${P.vor?1:0}|${Math.round(I.t)}|${Math.round(I.b)}|${ee}`,zeichnung:()=>({lp:f.lp,lc:f.lc,fp:f.fp,fc:f.fc}),marken:y,figur:()=>h,farbart:1,fluss:!1,namen:null,korn:()=>null,kopf:z,pose:{az:Math.PI/2,pol:ue,x:0,y:0,z:0,...aa(r,a,R?34:28,Te,Te*se,ge,1)},buehne:{kern:re?.22:.55,kernMass:ca,nebel:.9,nebelMass:ca,dunkel:0,ton:.16,fern:.8,frei:!0},stern:D=>[D.pos[0]*ca,D.pos[1]*ca,D.pos[2]*ca,c>=0&&D.repo!==c?.2:B||re&&R?.45:.85,ca,B||re&&R?.4:1],zeig:(D,ae,W)=>{let K=null,Se=484;for(let ce of pe){let ke=ce.r??ce.bahn.R+(ce.x&&!ce.x.grund?Math.max(3,Math.min(Ga,(ce.x.fest+ce.x.blass)*Ga/T(ce.bahn.id))/2):4),Je=gn(ke,ce.w),Be=W(...Je);if(!Be)continue;let gt=(Be[0]-D)**2+(Be[1]-ae)**2;gt<Se&&(Se=gt,K={q:ce,P:Je})}if(!K)return null;let{q:ve,P:He}=K,F=`<b>${ve.rel?ne.wt(ve.rel.t)+" "+ne.kurz(ve.rel.t):ne.wt(x+ve.d*de)+" "+ne.kurz(x+ve.d*de)}</b> · `,Ie=ve.x,fe=ve.rel?t.repos[ve.rel.repo]:null,L=ve.rel?`${F}${_("umlauf.zeigRelease",ve.rel.tag,fe?fe.name:"")}`:Ie.grund?`${F}${_("umlauf.bahn")[ve.bahn.id]}: <b>${_("umlauf.grund")[Ie.grund]||Fe}</b>`:ve.bahn.id==="dl"?`${F}${_("umlauf.zeigDl",Ie.fest,Ie.laeuft)}`:ve.bahn.id==="kl"?`${F}${_("umlauf.zeigKl",Ie.fest,Ie.fest+Ie.blass)}`:`${F}${_("umlauf.zeigPy",Ie.fest+Ie.blass,Ie.fest)}`;return{p:He,html:L,repo:c}},tabelle:()=>({titel:_("umlauf.tabTitel",ne.tag(n),ne.uhr(n)),kopf:_("umlauf.tabKopf"),zeilen:[...t.repos.filter(D=>D.start<=n).map(ze),ze(null)],fuss:_("umlauf.fuss",P.klBis>=0?ne.kurz(x+P.klBis*de):null)+(Ot?_("umlauf.fussGekappt",Ad,Rd):"")})}}var es=[];function Zs(t){let e=es.findIndex(n=>n.id===t.id);return e>=0?es[e]=t:es.push(t),t}var zd=(t,e)=>{let n=es.find(i=>i.id===t);return n&&n.bau?n.bau(e):null};Zs({id:"himmel",taste:"g"});Zs({id:"verlauf",taste:"v",bau:t=>vl("verlauf",t)});Zs({id:"anteile",taste:"c",bau:t=>vl("anteile",t)});Zs({id:"stunden",taste:"s",bau:t=>Kh("stunden",t)});Zs({id:"besucher",taste:"b",bau:t=>Kh("besucher",t)});Zs({id:"herkunft",taste:"h",bau:t=>vl("herkunft",t)});Zs({id:"umlauf",taste:"u",bau:t=>Pd(t)});var Xs;Zs({id:"erw",taste:"w",start:t=>{Xs=Sd(t),Xs.lies(t.P)},bau:t=>Xs.plan(t),zeige:t=>Xs.zeige(t),adresse:()=>Xs.adresse(),zurueck:()=>Xs.zurueck(),bild:(t,e)=>Xs.bild(t,e),schritt:t=>Xs.schritt(t)});var Ks=t=>document.getElementById(t),Wa=t=>{if(!t)return null;let e=t.getBoundingClientRect();return e.width>0&&e.height>0?{l:e.left,t:e.top,r:e.right,b:e.bottom}:null};function Id(t,e,n){let i=innerWidth,s=innerHeight,r=Ks("ring").getBoundingClientRect(),a=t.mass(),o=Wa(Ks("kopf"))||{l:0,t:0,r:0,b:60},l=Wa(Ks("ansichten")),c=Wa(Ks("qknopf")),f=Wa(Ks("uhrzeile")),d=Wa(Ks("werk")),u=Ks("rand").getBoundingClientRect(),p={cx:i/2,y:r.top+a.oben,cy:r.top+a.oben+a.Rr,Rr:a.Rr,band:a.band,zeiger:r.top+a.oben-a.zeiger},g=Math.min(p.zeiger,f?f.t:s,e&&l?l.t:s,e&&c?c.t:s),y=e?{l:0,t:o.b,r:i,b:g}:n?{l:o.r,t:l?l.b:0,r:i-(parseFloat(getComputedStyle(Ks("rand")).paddingRight)||0),b:g}:{l:0,t:l?l.b:0,r:i,b:g};y.b<y.t+60&&(y.b=y.t+60);let m=(e?[{l:0,r:i,t:y.b,b:s}]:[f,c,d]).filter(R=>R&&R.t>s*.5),h={W:i,H:s,mobil:e,flach:n,kopf:o,nav:l,quelle:c,uhr:f,werk:d,rad:p,frei:y,unten:m,rand:{o:u.height-0,l:u.width-0}};return h.key=[i,s,e,n,y.r,o.r,o.b,l&&l.t,l&&l.b,f&&f.t,c&&c.t,p.y,p.Rr].map(R=>typeof R=="number"?Math.round(R):R).join("|"),h}var Mt=qe.ereignis,lt=t=>document.getElementById(t);{document.documentElement.lang=Gi;for(let e of document.querySelectorAll("[data-t]"))e.textContent=_(e.dataset.t);for(let e of document.querySelectorAll("[data-t-aria]"))e.setAttribute("aria-label",_(e.dataset.tAria));lt("legende").innerHTML=_("haupt.legende")+(qe.kornJe>1?_("haupt.kornJe",qe.kornJe):""),lt("spiel").textContent=_("haupt.vonAnfang"),lt("stoertext").textContent=_("seite.angehalten"),lt("stoermehr").textContent=_("seite.kommtZurueck"),lt("neu").textContent=_("seite.neuLaden"),lt("tasten").innerHTML=`<button class="zu" data-zu="tasten" aria-label="${_("haupt.hilfeZu")}">${_("haupt.schliessen")}</button>${_("haupt.hilfe",!0)}<p><button id="sprache">${_("haupt.sprache")}</button></p>`;let t=lt("demo");t.hidden=!qe.demo,qe.demo&&(t.innerHTML=_("haupt.demoKnopf"))}var Wn=new URLSearchParams(location.hash.slice(1)),iu=matchMedia("(prefers-reduced-motion: reduce)"),ai=iu.matches||Wn.get("still")==="1";iu.addEventListener?.("change",()=>{ai=iu.matches,qn()});var hu=()=>ai,oi=(t,e,n)=>Math.min(n,Math.max(e,t)),$={ansicht:"himmel",repo:-1,nah:!1,stern:null,kandidat:"k0",tabelle:!1,vorspiel:!1,spielt:!1},ja=matchMedia("(max-width:700px),(max-width:900px) and (orientation:portrait)"),zl=matchMedia("(max-height:480px) and (min-width:701px)"),Xt=innerWidth,qt=innerHeight,zt=ja.matches,En=!zt&&zl.matches,ga=150,Pe=null,Zt=null,ni=null,$i=null,ey=0,jt=null,Sl=!1,uu=es.filter(t=>t.sichtbar!==!1||Wn.get("nav7")==="1").map(t=>[t.id,_("haupt.ansicht."+t.id),t.taste,t.id==="himmel"||!!t.bau]),Ld=_("haupt.stufe"),qa=t=>_("haupt.neueSterne",t);var Qa=(()=>{if(!Mt.da)return{};let t=Mt.kand[0],e={ruhig:Mt.start-2*de,offen:Math.min(Mt.start+140*Jn,t?t.ab-5*Jn:Gn)};t&&t.stufen.forEach((n,i)=>{e[i?"spaeter":"jetzt"]=Math.min(Gn,Math.max(n.ab+5*Jn,i?n.ab:Mt.ende+9*Jn))});for(let n in e)(e[n]>Gn||e[n]<Mt.start-3*de)&&delete e[n];return e})(),eu=t=>t.privat?` · ${_("haupt.privat")}`:"",xr=t=>`<span class="rn">${t.name}</span>`;lt("dtafel").innerHTML=`<button class="zu" data-zu="dtafel" aria-label="${_("haupt.demoZu")}">${_("haupt.schliessen")}</button><h2>${_("haupt.demoTitel")}</h2><p class="zeiten">${Object.entries(Qa).sort((t,e)=>t[1]-e[1]).map(([t,e])=>`<button data-zeit="${t}"><b>${ne.wt(e)} ${ne.kurz(e)} ${ne.uhr(e)}</b>${_("haupt.moment."+t)}</button>`).join("")}</p><p>${_("haupt.demoText")}</p>`;var Ct=ud(lt("ring"),qe,hu,()=>{});try{if(Wn.get("ohnegl"))throw new Error("Test");Pe=hd(lt("himmel"),qe,hu),gd(Pe)}catch(t){Pe=null,Wn.get("ohnegl")||console.error(t)}var _r=Math.atan2(Mt.mitte[2],Mt.mitte[0]),l1=_r+Math.PI/2,Od=()=>{let t=$.ansicht==="verlauf",e=zt?48:En?70:104,n=zt?t?112:24:En?150:$.ansicht==="herkunft"?250:170,i=zt?qt<700?150:196:En?124:196,s=zt?ga+108:En?ga+48:ga+58;return{l:e,r:n,t:i,b:s,aw:Math.max(120,Xt-e-n),ah:Math.max(100,qt-i-s)}},ty=()=>{let t=Od();return zt?{w:Math.round(oi(t.aw/t.ah*150,100,150)),h:124}:En?{w:420,h:62}:{w:Math.round(oi(t.aw/t.ah*158,250,400)),h:132}},Mr=null,tu=(t=0,e=0)=>{if(!Mr){let s=lt("kopf").getBoundingClientRect(),r=lt("anker"),a=r.style.display!=="none"?r.getBoundingClientRect():null;Mr=[s.bottom,a&&a.height?a.top:Tl()-100]}let n=Mr[0]+t,i=Math.max(n+80,Mr[1]-e);return{sy:((n+i)/2-qt/2)/qt,hoch:i-n}};function Vi(t){if(t==="diagramm"&&ni&&ni.pose)return ni.pose;let e=qt/Xt/2.164,n=Math.max(1,1048/Math.max(300,Xt-392)*(qt/900));if(t==="diagramm"){let i=ty(),s=Od(),r=30,a=Math.max(i.w/s.aw,(i.h+26)/s.ah),o=qt*a/(2*Math.tan(r*Math.PI/360));return{az:Math.PI/2+(zt?.05:.1),pol:zt?1.4:1.33,dist:o*(zt?1.03:1.08),x:0,y:i.h/2+3,z:0,sx:(s.l+s.aw/2-Xt/2)/Xt,sy:(s.t+s.ah/2-qt/2)/qt,fov:r}}if(t==="ereignis"){let i=Pe.BOGEN,s=zt?46:40,r=zt?1.04:1.15,a=lt("anker"),o=a.style.display!=="none"?a.getBoundingClientRect():null,l=zt?.7:0,c=En?.8:1,f=zt?10:Math.max(jt.kopf.r,o?o.right:0)+(En?10:44),d=zt?10:En?20:48,u=zt?jt.kopf.b+38:En?Math.max(jt.frei.t,jt.werk?jt.werk.b:0)+2:jt.frei.t+16,p=zt?o&&o.height?o.top-6:jt.frei.b-6:jt.frei.b-(En?2:10);if(zt){let G=Math.sin(r),P=(Xt-f-d)/(i.breite+1.2),q=2.2+1.2+i.RK*(1-Math.cos(i.TH))*Math.cos(r);c=oi(((p-u-54)/P-q)/((i.HK.k0+l-i.LAGE.klammer[1])*G),.55,1)}Pe.setzeBogenHoch(c,l);let g=Math.sin(r),y=i.HK.k0*c*g+2.2,m=(l-i.LAGE.klammer[1])*c*g+1.2+i.RK*(1-Math.cos(i.TH))*Math.cos(r),h=zt?54:En?46:96,R=Math.max(6,Math.min((Xt-f-d)/(i.breite+1.2),(p-u-h)/(y+m))),S=qt/(2*Math.tan(s*Math.PI/360)*R),M=u+(zt?44:En?30:66)+y*R+Math.max(0,(p-u-h-(y+m)*R)*.5);return{az:_r,pol:r,dist:S,x:i.scheitel[0],y:0,z:i.scheitel[2],sx:((f+Xt-d)/2-Xt/2)/Xt,sy:(M-qt/2)/qt,fov:s}}if(t==="stern"){let i=$.nah&&$.stern.nah?$.stern.nah:$.stern.pos;return{...Pe.soll,dist:12,x:i[0],y:i[1],z:i[2],sx:zt?0:.1,sy:zt?tu(20).sy:0,fov:zt?46:38}}if(t==="repo"){let i=qe.repos[$.repo],s=i.sterne,r=s.length?[0,0,0]:qe.punkt(i,i.radStart);for(let o of s)for(let l=0;l<3;l++)r[l]+=o.pos[l]/s.length;let a=s.length?0:12;for(let o of s)a=Math.max(a,Math.hypot(o.pos[0]-r[0],o.pos[2]-r[2]));return{az:Math.atan2(r[2],r[0])+.55,pol:.74,dist:a*(zt?3.6*Math.max(.8,e):2.2)+40,x:r[0],y:0,z:r[2],sx:zt?0:.09,sy:zt?tu(20).sy:-.02,fov:zt?46:38}}if(zt){let i=tu();return{az:_r-.62,pol:1.02,dist:Math.max(470*e,470*250*(qt/844)/i.hoch),x:0,y:0,z:0,sx:0,sy:i.sy,fov:46}}return En?qt<=350?{az:_r-.95,pol:1.12,dist:330,x:0,y:0,z:0,sx:.29,sy:-.1,fov:38}:{az:_r-.95,pol:1.08,dist:300,x:0,y:0,z:0,sx:.18,sy:-.08,fov:38}:{az:_r-.95,pol:.9,dist:286*n*(1+oi((900-qt)/900,0,.4)*.5),x:0,y:-2,z:0,sx:oi(151/Xt,.07,.19),sy:-.095-oi((900-qt)/900,0,.4)*.1,fov:38}}var no=()=>Ct.zielT(),eo=()=>$.ansicht!=="himmel"?"diagramm":$.stern?"stern":$.nah?"ereignis":$.repo>=0?"repo":"ueber",su=t=>zd(t,{D:qe,S:$,T:Ct.Z.T,mobil:zt||En,flach:En,W:Xt,H:qt,M:jt}),Hd=(t=$.ansicht)=>es.find(e=>e.id===t)||{},to=()=>Id(Ct,zt,En);function Il(){if($.ansicht==="himmel"){ni=null,Ui(),jt=to();return}ni=su($.ansicht),Ui();let t=to();t.key!==jt.key&&(jt=t,ni=su($.ansicht),Ui())}function ny(){let t=to();if(!(jt&&t.key===jt.key)&&(jt=t,Mr=null,!!Pe)){if($.ansicht!=="himmel")$i||(Il(),io(),Pe.flieg(Vi("diagramm"),ai,3.6));else if(!Pe.istFrei()&&!$.vorspiel){let e=Vi(eo());Pe.soll.sx=e.sx,Pe.soll.sy=e.sy,!$.spielt&&eo()!=="ueber"&&(Pe.soll.dist=e.dist)}}}function _i(t){document.body.classList.toggle("diagramm",$.ansicht!=="himmel");for(let e of es)e.zeige&&e.zeige($.ansicht===e.id);for(let e of lt("ansichten").children){let n=e.dataset.a===$.ansicht;e.setAttribute("aria-current",n),n&&jd(e)}if(document.body.classList.toggle("nah",$.nah&&$.ansicht==="himmel"),Ka={},Il(),Mr=null,Pe)if(Pe.setzeWahl($.ansicht==="himmel"?$.nah?Mt.repo:$.stern?$.stern.repo:$.repo:-1),Pe.setzeStern($.ansicht==="himmel"&&$.stern?$.stern.i:-1),Pe.sperre($.ansicht!=="himmel"),Pe.setzeHi(),Is(),$.ansicht==="himmel")Pe.setzeMorph(0),Pe.neige(0,0),$i=null,Pe.flieg(Vi(eo()),t,$.nah||$.stern?3.4:3.9);else{let e=()=>{io(),Pe.setzeMorph(1),Pe.flieg(Vi("diagramm"),t,3.6)};Pe.morph()>.3&&Zt&&Zt.name!==$.ansicht&&!ai?(Pe.setzeMorph(0),$i=e):e()}Ya=!0,xa(),Ui(),qn()}function io(){Zt=ni,Zt&&(Pe.setzeBuehne(Zt.buehne),Pe.setzeAlt(Zt.stern,Zt.korn),Pe.setzeZeichnung(Zt.zeichnung()),Pe.setzeFarbart(Zt.farbart),Pe.setzeSpaet(Zt.spaet||0),$.tabelle&&ba(!0))}function xa(){let t=[];$.ansicht!=="himmel"&&t.push("a="+$.ansicht),$.nah&&t.push("e=1"),$.repo>=0&&t.push("repo="+encodeURIComponent(qe.repos[$.repo].roh));let e=no();e!==Gn&&t.push("t="+Math.round(e/Jn));for(let n of es)n.adresse&&t.push(...n.adresse()||[]);try{history.replaceState(null,"",t.length?"#"+t.join("&"):location.pathname+location.search)}catch{}}var li={ereignis(){Mt.da&&($.ansicht="himmel",$.nah=!0,$.stern=null,$.repo=-1,no()<Mt.start&&Ct.geh(Gn),_i())},repo(t){$.ansicht==="himmel"&&($.nah=!1,$.stern=null),$.repo=t,_i()},sprung(t){let e=qe.spruenge[t];Js(),$.ansicht="himmel",$.nah=!1,$.stern=null,$.repo=e.repo,Ct.geh(e.ende+de),_i()},stern(t){$.stern=t,_i()},zurueck(){if($.tabelle)return ba(!1);{let t=Hd();if(t.zurueck&&t.zurueck())return}$.ansicht!=="himmel"?$.ansicht="himmel":$.stern?$.stern=null:Pe&&Pe.istFrei()&&!$.nah&&$.repo<0||($.nah?$.nah=!1:$.repo=-1),_i()},ansicht(t){$.ansicht=t,$.stern=null,_i()}},ts=new Map,Hi=(t,e)=>{ts.get(t)!==e&&(ts.set(t,e),t.innerHTML=e)},Ys=qe.sterne.length?qe.sterne[0]:null,Nd=qe.sterne[999],iy=[...qe.repos.filter(t=>!t.leer).map(t=>({t:t.start,dauer:115*de,satz:_(Ys&&Ys.repo===t.i?"haupt.kapitelErster":"haupt.kapitelRepo",t.name),stufe:_(Ys&&Ys.repo===t.i?"haupt.kapitelInnen":"haupt.kapitelArm")})),...qe.spruenge.map(t=>({t:t.t,dauer:80*de,satz:_("haupt.sprungSatz",qe.repos[t.repo].name,t.n,t.tage),stufe:$d(t)})),...Nd?[{t:Nd.t,dauer:50*de,satz:_("haupt.kapitelTausend")}]:[],...qe.besVon<qe.RECN?[{t:qe.REC0+qe.besVon*de,dauer:40*de,satz:_("haupt.kapitelBesucher"),stufe:_("haupt.kapitelDavor")}]:[],...Mt.da?[{t:Mt.start,dauer:9*de,satz:_("haupt.kapitelSprung",qe.repos[Mt.repo].name,Mt.vorher,Mt.vorher+qe.repos[Mt.repo].sterne.filter(t=>t.sprung).length),stufe:_("haupt.kapitelWarum")}]:[]].sort((t,e)=>t.t-e.t);function $d(t){let e=qe.repos[t.repo].roh;if(qe.T_ERW==null||t.ende<qe.T_ERW)return _("haupt.offenDamals");let n=qe.roh.publications.filter(i=>i.repo===e&&i.published_at&&Date.parse(i.published_at)>=t.t-2*de&&Date.parse(i.published_at)<=t.ende).length;return n?_("haupt.offenNahe",n):_("haupt.offenNichts")}var nu={critical:0,warning:1,notice:2,chance:3};function Ui(){let t=Ct.Z.T,e=Mt.lage(t),n=qe.zaehle(t),i=Mt.da?qe.repos[Mt.repo]:null,s=qe.repos.filter(x=>x.start<=t).length,r=!qe.repos.length&&!qe.roh.listed_at?"?":ne.zahl(n),a=_("haupt.unterAlle",s),o="",l="",c="",f="",d="",u=qe.bekanntBis(t),p=x=>{if(u<0)return null;let v=null;for(let b=Math.max(0,u-13);b<=u;b++)for(let T of qe.repos)(x<0||T.i===x)&&qe.bes[T.i][b]!=null&&(v=(v||0)+qe.bes[T.i][b]);return v},g=(x,v,b)=>{let T=ne.uhr(x.veroeffentlicht),I=x===Mt.kand[0]?e.danach:qe.repos[Mt.repo].sterne.filter(ie=>ie.sprung&&ie.t<=t&&ie.t>=x.t).length,U=e.neu-I;return v==="gestuetzt"?_("haupt.gestuetzt",x.geschickt,x.besucher14,x.kurz,T):v==="wahrscheinlich"?_(b?"haupt.wahrscheinlichNah":"haupt.wahrscheinlich",x.kurz,T,I,U):_("haupt.moeglich",x.kurz,T,I,U)+(x.reichweite==null&&x.geschickt==null?" "+_("haupt.dagegenReichweite"):"")},y=()=>{o=$.nah?_("haupt.sprungNah",Mt.vorher,e.gesamt,Mt.ueblich):_("haupt.sprungFern",i.name,e.neu,`${ne.wt(Mt.start)} ${ne.uhr(Mt.start)}`);let x=$.nah&&$.kandidat==="k1"&&Mt.kand[1]&&Mt.stufeVon(Mt.kand[1],t)?Mt.kand[1]:Mt.kand[0];e.stufe==="offen"?l=qe.T_ERW==null?_("haupt.offenNie"):_("haupt.offenJetzt"):l=g(x,x===Mt.kand[0]?e.stufe:Mt.stufeVon(x,t),$.nah),f=e.stufe==="offen"?"":_("haupt.naehe"),Mt.ohneZeit&&(f=(f?f+" ":"")+_("haupt.ohneZeit",Mt.ohneZeit))},m=e?null:qe.auffaellig(t),h=x=>{let v=qe.repos[x.repo];o=_("haupt.sprungSatz",v.name,x.n,x.sprung.tage)+" "+_("haupt.ueblichWaren",x.m),l=$d(x.sprung)};if($.ansicht!=="himmel")ni&&(r=ni.kopf[0],a=ni.kopf[1]);else if($.spielt){let x=[...iy].reverse().find(b=>b.t<=t&&t-b.t<b.dauer),v=n-qe.zaehle(t-30*de);o=x?x.satz:n?`${ne.monat(t)}.`:_("haupt.keinStern"),l=x&&x.stufe?x.stufe:n?_("haupt.in30",qa(v)):Ys?_("haupt.ersterZuendet",ne.tag(Ys.t)):""}else if($.stern){let x=$.stern,v=qe.repos[x.repo],b=(t-x.t)/de;r=ne.zahl(x.nr),a=_("haupt.sternNr",x.nr,xr(v))+eu(v),o=b>=0?_("haupt.lichtAlt",ne.dauer(b)):_("haupt.nochNicht"),l=`${ne.wt(x.t)} ${ne.tag(x.t)}${Vd(x)} · ${_("haupt.sternKonto",ne.zahl(x.gnr))}${x.klasse?" · "+_("haupt.meilenstein"):""}. ${x.login?_("haupt.sternVon",x.login):_("haupt.sternNamenlos")}`,f=zt?"":_("haupt.sternTasten")}else if($.nah&&e)r=String(e.neu),a=_("haupt.unterSprung",xr(i),`${ne.wt(Mt.start)} ${ne.uhr(Mt.start)}`),y();else if($.repo>=0&&!($.repo===Mt.repo&&e)){let x=qe.repos[$.repo],v=qe.zaehle(t,x.i),b=p(x.i);if(r=ne.zahl(v),a=(x.leer?_("haupt.unterRepoLeer",xr(x)):zt&&x.roh.length>12?_("haupt.unterRepoKurz",xr(x)):_("haupt.unterRepo",xr(x),ne.tag(x.start)))+eu(x),m&&m.repo===x.i)h(m);else{let T=qe.woche(t,x.i),I=qe.median8(t,x.i);o=x.leer?_("haupt.repoLeer"):v?I==null?_("haupt.wocheJung",qa(T)):_("haupt.woche",qa(T),I):_("haupt.repoNochNicht"),l=b==null?_("haupt.besucherNichts"):_("haupt.besucher14",ne.zahl(b),ne.kurz(qe.REC0+u*de))+(I!=null&&T<=2*I+3?" "+_("haupt.nichtsUngewoehnlich"):"")}}else if(e)$.repo===Mt.repo&&(r=String(e.gesamt),a=(zt&&i.roh.length>12?_("haupt.unterRepoKurz",xr(i)):_("haupt.unterRepo",xr(i),ne.tag(i.start)))+eu(i)),y();else if(m)h(m);else{let x=qe.woche(t,-1),v=qe.median8(t,-1),b=v!=null&&x<=2*v+3;o=qe.repos.length?n?_(v==null?"haupt.ersteWochen":b?"haupt.ruhig":"haupt.mehrLicht"):_("haupt.keinStern"):_("haupt.keinRepo"),l=qe.repos.length?n?v==null?_("haupt.wocheJung",qa(x)):_("haupt.woche",qa(x),v)+" "+_(b?"haupt.nichtsZuTun":"haupt.keinsStichtHeraus"):Ys?_("haupt.ersterZuendet",ne.tag(Ys.t)):_("haupt.keinSternMehr"):_("haupt.keinRepoMehr")}Hi(lt("jahr"),$.spielt&&t>=qe.E0?String(new Date(t).getUTCFullYear()):""),Hi(lt("zahl"),r),Hi(lt("unter"),a),Hi(lt("lese"),$.ansicht!=="himmel"&&ni&&ni.lies||""),Hi(lt("satz"),o),Hi(lt("stufe"),l),Hi(lt("folge"),f);let R=lt("tat");Hi(R,c),R.className=c?"da":"",R.dataset.id=d,lt("hin").disabled=!(e&&!$.nah&&!$.stern&&$.ansicht==="himmel"&&!$.spielt),lt("hin").tabIndex=lt("hin").disabled?-1:0,lt("anker").style.display=o&&$.ansicht==="himmel"?"":"none";{let x=Math.abs(t-Gn)<Jn?_("haupt.jetzt"):_("haupt.zurueck",ne.dauer((Gn-t)/de));Hi(lt("uhr"),zt||En?`${ne.wt(t)} ${ne.kurz(t)} · ${ne.uhr(t)}<span>${new Date(t).getUTCFullYear()} · ${x}${Math.abs(t-Gn)<Jn?" · "+_("zeit.utc"):""}</span>`:`${ne.wt(t)} ${ne.tag(t)} · ${ne.uhr(t)} ${_("zeit.utc")}<span>${x}</span>`)}let S=qe.quellenStand(),M=qe.hinweise.filter(x=>$.repo<0||!x.repo||x.repo===qe.repos[$.repo].roh).sort((x,v)=>nu[x.severity]-nu[v.severity]),G=S.map(x=>x.kurz+x.zustand).join("|")+"|"+M.length+"|"+$.repo;if(ts.get("q")!==G){ts.set("q",G);let x=S.filter(B=>B.zustand==="frisch").length,v=S.filter(B=>B.zustand!=="frisch").map(B=>B.zustand==="gestoert"?`<b>${_("haupt.qGestoert",B.name)}</b>`:`${B.name} ${B.kurz}`),b=M.length,T=M.filter(B=>nu[B.severity]<2).length,I=b?T?`<b>${_("haupt.hinweise",b)}</b>`:_("haupt.hinweise",b):"",U=lt("qknopf"),ie=S.find(B=>B.zustand==="gestoert")||S.find(B=>B.zustand!=="frisch"),ue=`${_("haupt.quellen")}: ${_("haupt.qFrisch",x)} · ${v.join(" · ")||_("haupt.qAlleFrisch")}${I?" · "+I:""}`,se=S.filter(B=>B.zustand==="gestoert"),Te=se.length?`<b>${se.length===1&&se[0].name.length<=9?_("haupt.qGestoert",se[0].name):_("haupt.qGestoertN",se.length)}</b>`:T?I:ie?_("haupt.qNichtFrisch",S.length-x):I||_("haupt.qKurzFrisch");U.innerHTML=zt||En?Te:`${_("haupt.quellen")}: ${_("haupt.qFrisch",x)} · ${v.join(" · ")||_("haupt.qAlleFrisch")}${I?" · "+I:""}`,U.setAttribute("aria-label",ue.replace(/<[^>]+>/g,"")),document.documentElement.style.setProperty("--qb",Math.ceil(U.getBoundingClientRect().width)+"px");let N=B=>{let ee=Qs(B.url),re=Ln(B[Gi].title);return ee?`<a href="${Ln(ee)}" target="_blank" rel="noopener noreferrer">${re}</a>`:re};lt("qtafel").innerHTML=`<button class="zu" data-zu="qtafel" aria-label="${_("haupt.qSchliessen")}">${_("haupt.schliessen")}</button><h2>${_("haupt.qTitel")}</h2>`+S.map(B=>`<p data-z="${B.zustand}">${B.text}</p>`).join("")+(qe.roh.synced_at?`<p>${_("haupt.qStand",`${ne.wt(Date.parse(qe.roh.synced_at))} ${ne.tag(Date.parse(qe.roh.synced_at))}, ${ne.uhr(Date.parse(qe.roh.synced_at))} ${_("zeit.utc")}`)}</p>`:"")+`<h2>${_("haupt.hTitel")}</h2>`+(b?M.map(B=>`<p data-h="${B.severity}"><b>${_("haupt.schwere."+B.severity)}</b> · ${N(B)}<br>${Ln(B[Gi].action)}</p>`).join(""):`<p>${_("haupt.hKeine")}</p>`)}let P=`${r} ${a.replace(/<[^>]+>/g,"")}. ${o.replace(/<[^>]+>/g,"")} ${l.replace(/<[^>]+>/g,"")}`;!Ct.Z.greif&&!Ct.Z.spiel&&Ct.Z.ziel==null&&Ct.Z.v===0&&Hi(lt("lies"),P);{let x=no();for(let v of document.querySelectorAll("[data-zeit]"))v.setAttribute("aria-current",String(Math.abs(Qa[v.dataset.zeit]-x)<Jn))}let q=`${ne.wt(t)} ${ne.tag(t)}, ${ne.uhr(t)}`;if(ts.get("ar")!==q){ts.set("ar",q);let x=lt("ring");x.setAttribute("aria-valuetext",q),x.setAttribute("aria-valuenow",Math.round((t-Ct.T_MIN)/Jn))}}var Vd=t=>t.genau?", "+ne.uhr(t.t):t.art==="seen"?", "+_("haupt.gesehen",ne.uhr(t.t)):", "+_("haupt.nurTag"),Gd=qe.repos.map(t=>{let e=document.createElement("button");return e.className="name",e.dataset.repo=t.i,e.dataset.treffer="",e.style.setProperty("--c",ki(Nn[t.i])),lt("namen").appendChild(e),{r:t,b:e,w:0,text:""}}),va=new Map,ru=0,Ka={},El=1;function Xa(t,e,n,i,s="",r=null){let a=va.get(t);if(!a){if(a={el:document.createElement(r?"button":"div")},a.el.dataset.key=t,r){a.el.dataset.treffer="";for(let o in r)a.el.dataset[o]=r[o]}lt("marken").appendChild(a.el),va.set(t,a)}return(a.html!==i||a.cls!==s)&&(a.html=i,a.el.innerHTML=i,a.cls=s,a.el.className="marke "+s,a.w=a.el.offsetWidth,a.h=a.el.offsetHeight),a.el.style.transform=`translate(${Math.round(e)}px,${Math.round(n)}px) translate(${s.includes("rechts")?"-100%":/ mitte|^mitte/.test(s)?"-50%":"0"},${s.includes("ueber")?"-100%":s.includes("mittig")?"-50%":"0"})`,a.lauf=ru,a.el}var ha=(t,e)=>t[0]<e[2]&&t[2]>e[0]&&t[1]<e[3]&&t[3]>e[1],Tl=()=>qt-ga,br=null;function sy(t,e){if(!(zt||En)||!Pe)return br=null;let n=$.ansicht==="himmel"&&$.nah&&Pe.BOGEN.nahM()>.8,i=$.ansicht!=="himmel"&&Zt&&Zt.name===$.ansicht&&Pe.morph()>.9;if(!n&&!i)return br=null;let s=Pe.kam,r=[n?"nah":Zt.key,Xt,qt,Math.round(e/6e4),s.dist.toFixed(1),s.az.toFixed(3),s.pol.toFixed(3),s.sx.toFixed(3),s.sy.toFixed(3),s.x.toFixed(1),s.z.toFixed(1)].join("|");if(br&&br.sig===r)return br;let a=8,o=Math.ceil(Xt/a),l=Math.ceil(qt/a),c=new Uint8Array(o*l),f=[],d=(g,y)=>{g<0||y<0||g>=Xt||y>=qt||(c[(y/a|0)*o+(g/a|0)]=1,f.push(g,y))},u=g=>{let y=t(g);y&&d(y[0],y[1])},p=(g,y)=>{let m=t(g),h=t(y);if(!m||!h)return;let R=Math.max(1,Math.ceil(Math.hypot(h[0]-m[0],h[1]-m[1])/6));if(!(R>400))for(let S=0;S<=R;S++)d(m[0]+(h[0]-m[0])*S/R,m[1]+(h[1]-m[1])*S/R)};if(n){let g=Pe.BOGEN;for(let y of qe.repos[Mt.repo].sterne)y.nah&&y.t<=e&&u(y.nah);for(let y=g.H0+.3;y<g.H1-.3;y+=.12)u(g.punkt(y,g.LAGE.reifO)),u(g.punkt(y,g.LAGE.reifU)),u(g.punkt(y,g.LAGE.reifO,-.75))}else{for(let h of qe.sterne){if(h.t>e)break;h.alt&&h.alt[3]>0&&u(h.alt)}if(Zt.korn){let h=0;for(let R of qe.koerner){if(++h%2)continue;let S=Zt.korn(R);if(S)if(S.length>5&&Zt.fluss)for(let M of[.1,.3,.5,.7,.9]){let G=1-M;u([G*G*S[0]+2*G*M*(S[6]??(S[0]+S[3])/2)+M*M*S[3],G*G*S[1]+2*G*M*(S[7]??(S[1]+S[4])/2)+M*M*S[4],G*G*S[2]+2*G*M*(S[8]??(S[2]+S[5])/2)+M*M*S[5]])}else u(S)}}let g=Zt.zeichnung(),y=g.lp||[],m=g.lc||[];for(let h=0;h+5<y.length;h+=6)Math.max(m[h],m[h+1],m[h+2])>.2&&p([y[h],y[h+1],y[h+2]],[y[h+3],y[h+4],y[h+5]]);if(Zt.figur)for(let h of Zt.figur())u(h)}return br={sig:r,z:a,cols:o,rows:l,c,pk:f}}function ry(){ru++;let t=Ct.Z.T,e=Mt.lage(t),n=[],i=x=>Pe.projiziere(x[0],x[1],x[2]),s=Pe.morph(),r=$.ansicht==="himmel"&&s<.15,a=$.ansicht!=="himmel"&&s>.9&&Zt&&Zt.name===$.ansicht,o=lt("kopf").getBoundingClientRect(),l=x=>{x.sperr=!0,n.push(x)};if(l([o.left-10,o.top,o.right+10,o.bottom+6]),En){let x=lt("werk").getBoundingClientRect();l([x.left-6,0,Xt,x.bottom+2])}let c=lt("anker");if(zt?c.style.top&&(c.style.top=""):c.style.top=Math.round(o.bottom+(En?8:26))+"px",document.body.classList.contains("tief"))for(let x of["zurueck","blaettern"]){let v=lt(x).getBoundingClientRect();v.width&&l(zt?[v.left-14,v.top-8,v.right+14,v.bottom+12]:[v.left-6,v.top+4,v.right+6,v.bottom-4])}if(c.style.display!=="none"){let x=c.getBoundingClientRect();l([x.left-8,x.top-8,x.right+8,x.bottom+8]);let v=e&&!$.nah?i(Mt.mitte):null;El+=((v&&v[0]>x.left-30&&v[0]<x.right+30&&v[1]>x.top-24&&v[1]<x.bottom+24?.12:1)-El)*.12}else El=1;{let x=(v,b=6,T=4)=>{v&&n.push([v.l-b,v.t-T,v.r+b,v.b+T])};if(zt)n.push([0,jt.frei.b-2,Xt,qt]);else{En&&n.push([0,Tl()-40,Xt,qt]),x(jt.nav,10,4),x(jt.uhr,10,2),x(jt.werk,8,4),n.push([0,jt.rad.zeiger-4,Xt,qt]);let v=lt("fuss").getBoundingClientRect();n.push([v.left-8,v.top-6,v.right+8,v.bottom+6])}}{let x=[];if($.ansicht==="himmel"&&!$.vorspiel){if(x.push([o.left,o.top,o.right,o.bottom]),c.style.display!=="none"){let v=c.getBoundingClientRect();x.push([v.left,v.top,v.right,v.bottom])}jt.nav&&x.push([jt.nav.l+6,jt.nav.t+8,jt.nav.r-6,jt.nav.b-8])}Pe.setzeSchutz(x)}if(zt)document.body.classList.remove("ohnelegende","ohnefolge");else{let x=c.style.display!=="none"?c.getBoundingClientRect().bottom:0,v=document.body,b=lt("legende").getBoundingClientRect(),T=v.classList.contains("ohnefolge"),I=lt("folge").offsetHeight||28,U=x-(T?0:I),ie=jt.quelle?jt.quelle.t:qt;v.classList.toggle("ohnelegende",b.height>0&&U+6>b.top&&U>0),v.classList.toggle("ohnefolge",U+I+4>(v.classList.contains("ohnelegende")||!b.height?ie:b.top))}let f=[];if(r&&!$.nah&&!$.stern)for(let x of qe.sterne){if(x.t>t)break;let v=i(x.pos);v&&f.push(v[0],v[1])}let d=x=>{for(let v=0;v<f.length;v+=2)if(f[v]>x[0]-5&&f[v]<x[2]+5&&f[v+1]>x[1]-4&&f[v+1]<x[3]+4)return!0;return!1},u="",p="",g=sy(i,t),y=x=>{if(!g)return 0;let v=0,b=Math.max(0,(x[0]+5)/g.z|0),T=Math.min(g.cols-1,(x[2]-5)/g.z|0),I=Math.max(0,(x[1]+3)/g.z|0),U=Math.min(g.rows-1,(x[3]-3)/g.z|0);for(let ie=I;ie<=U;ie++)for(let ue=b;ue<=T;ue++)v+=g.c[ie*g.cols+ue];return v},m=(x,v,b,T,I={})=>{let U=Xa(x,v[0],v[1],b,T,I.knopf||null),ie=va.get(x),ue=O=>O[2]?T.replace(/\b(rechts|mitte)\b ?/g,"").trim()+(O[2]==="links"?"":" "+O[2]):T,se=O=>O.includes("rechts")?-ie.w:/ mitte|^mitte/.test(O)?-ie.w/2:0,Te=T.includes("ueber")?-ie.h:T.includes("mittig")?-ie.h/2:0,N=[[I.dx||0,I.dy||0],...I.aus||[]];ie.platz&&N.unshift(ie.platz);let B=null,ee=null,re=null;for(let O of N){let me=se(ue(O)),H=v[0]+O[0]+me,pe=v[1]+O[1]+Te;I.klemm?H=oi(H,I.xmin??8,da()-ie.w-8):En&&H+ie.w>da()&&(H=da()-ie.w-1);let Ne=[H-3,pe-1,H+ie.w+3,pe+ie.h+1];if(I.hart){B=[H-me-v[0],O[1],O[2]],ee=Ne;break}if(!(H>4&&H+ie.w<Xt-4&&pe>4&&pe+ie.h<qt-4&&!n.some(Ze=>ha(Ne,Ze))))continue;let De=I.aufFigur?0:y(Ne),Qe={ok:[H-me-v[0],O[1],O[2]],bx:Ne,nf:De};if(!De){re=Qe;break}(!re||De<re.nf)&&(re=Qe)}if(!B&&re&&(re.nf<=(I.figurMax??0)||I.pflicht)&&(B=re.ok,ee=re.bx),ee&&n.push(ee),ie.platz=B&&!I.klemm?B:null,U.style.visibility=B?"visible":"hidden",I.aufFigur?U.dataset.af="1":U.dataset.af&&delete U.dataset.af,B&&(B[0]||B[1]||B[2])&&Xa(x,v[0]+B[0],v[1]+B[1],b,ue(B),I.knopf||null),B&&I.fuehr){let O=oi(v[0],ee[0],ee[2]),me=oi(v[1],ee[1],ee[3]),H=Math.hypot(O-v[0],me-v[1]);H>16&&(u+=`M${(v[0]+(O-v[0])/H*5).toFixed(1)},${(v[1]+(me-v[1])/H*5).toFixed(1)}L${(O-(O-v[0])/H*3).toFixed(1)},${(me-(me-v[1])/H*3).toFixed(1)}`)}return ee};if(r&&$.nah&&e&&Pe.BOGEN.nahM()>.8&&Pe.kam.dist<140){let x=Pe.BOGEN,v=zt||En||Xt<1100,b=qt/(2*Math.tan(Pe.kam.fov*Math.PI/360)*Pe.kam.dist),T=$.kandidat!=="k1",I=c.style.display!=="none"&&!zt?c.getBoundingClientRect().right+12:8;if(e.stufe==="offen"){let U=i(x.offen()),ie=b*2.2;U&&m("offen",zt?[U[0]+ie+12,U[1]-6]:[U[0],U[1]-ie-14],`<b><u class="st-offen">${Ld.offen}</u></b><br>${_("haupt.offenMarke")}`,zt?"mittig auflicht":"mitte ueber auflicht",{klemm:!0,xmin:I,aus:zt?[[0,-14],[0,14],[20,-28],[40,0]]:[[0,-12],[0,14],[0,-26],[60,0],[120,0]]})}else Mt.kand.forEach((U,ie)=>{let ue=i(x.koerper(ie));if(!ue)return;let se=U.id==="k1",Te=Mt.stufeVon(U,t)||"moeglich",N=$.kandidat===U.id?" wahl":"",B=b*Pe.koerperGr(ie)*(se?.55:.3)+8,ee=qe.repos[Mt.repo].sterne.filter(De=>De.sprung&&De.t<=t&&De.t>=U.t).length,re=e.neu-ee,O=Te==="gestuetzt"?_("haupt.argGestuetzt",U.geschickt,U.besucher14,re):_("haupt.argZeit",ee,re)+"<br>"+_(U.geschickt==null?"haupt.argOhneBesucher":"haupt.argWenigBesucher",U.geschickt),me=De=>`<b>${ne.uhr(U.veroeffentlicht)} ${U.kurz}</b>${zt&&se?"<br>":" · "}<u class="st-${Te}">${Ld[Te]}</u>${v||De?"":`<span class="arg"><br>${O}</span>`}`,H=(se?"rechts ":"")+"ueber auflicht"+N,pe=[ue[0]+(se?14:-14),ue[1]-B],Ne={knopf:{k:U.id},klemm:!0,xmin:I,pflicht:!0,aus:[[0,-10],[0,10],[0,-22],[se?40:30,0],[se?90:60,8],[se?140:0,14]]};!m("k-"+U.id,pe,me(Ka[U.id]),H,Ne)&&!v&&!Ka[U.id]&&(Ka[U.id]=!0,m("k-"+U.id,pe,me(!0),H,Ne))});if(e.stufe!=="offen")for(let[U,ie,ue]of x.klammern()){let se=i(x.punkt((U+ie)/2,x.LAGE.marke,-x.tief()));if(!se)continue;let Te=ue==="davor"?e.davor:T?e.danach:e.neu;m(ue,[se[0],se[1]+2],ue==="davor"?`<b>${_("haupt.davor",Te)}</b>${zt?"":"<br>"+_("haupt.imSchatten")}`:`<b>${_("haupt.danach",Te)}</b>${zt?"":"<br>"+_("haupt.imLicht")}`,"mitte"+(ue==="danach"?" auflicht":""),{klemm:!0,aus:[[0,8],[0,18],[0,30]],pflicht:!0})}{let U=[];for(let ie=Math.ceil((Mt.h0+.6)/3)*3;ie<=Mt.h1-.6;ie+=3)U.push(ie);U.forEach((ie,ue)=>{let se=i(x.punkt(ie,x.LAGE.stunde));se&&m("st"+ie,se,String(ie).padStart(2,"0")+(ue===U.length>>1?" "+_("haupt.uhr"):""),"mitte "+(zt?"jahr":"leise"),{aufFigur:!0})})}}if(a&&Zt.sperr)for(let x of Zt.sperr)n.push(x);if(a)for(let x of Zt.marken){let v=x.fest?x.fest(Xt,qt,o,i):i(x.p);v&&m("a-"+x.key,v,x.html,x.cls,x)}if(r&&!$.nah&&!$.stern&&!$.spielt&&!document.body.classList.contains("vorspiel")&&qe.spruenge.forEach((x,v)=>{if(x.t>t||$.repo>=0&&$.repo!==x.repo||zt&&$.repo<0)return;let b=qe.repos[x.repo],T=i(x.pos);if(!T)return;let I=null,U=!1,ie=null;for(let se of[1,-1,1.6,-1.6,2.3,-2.3])for(let Te of[2,-5,9]){if(I)break;let N=i(qe.punkt(b,x.rad+Te,se*(b.breite*1.4+5),0));if(!N)continue;let B=N[0]<T[0],ee=B?[N[0]-124,N[1]-10,N[0]-4,N[1]+10]:[N[0]+4,N[1]-10,N[0]+124,N[1]+10];ee[0]<4||ee[2]>Xt-4||ee[1]<58||ee[3]>Tl()-30||n.some(re=>ha(ee,re))||d(ee)||(I=N,U=B,ie=ee)}if(!I)return;n.push(ie),Xa("sp"+v,I[0]+(U?-6:6),I[1],`<b>+${x.n}</b> ${ne.monat(x.t)}`,(U?"rechts ":"")+"mittig leise",{sprung:v});let ue=Math.hypot(I[0]-T[0],I[1]-T[1]);ue>26&&(u+=`M${(T[0]+(I[0]-T[0])/ue*14).toFixed(1)},${(T[1]+(I[1]-T[1])/ue*14).toFixed(1)}L${I[0].toFixed(1)},${I[1].toFixed(1)}`)}),r&&($.nah||$.repo>=0)&&!$.stern){let x=qe.repos[$.nah?Mt.repo:$.repo];Pe.RINGE.forEach((v,b)=>{if(v.rad<x.radStart-4||$.nah&&v.jahr||v.rad>qe.radius(t)+1)return;let T=i(qe.punkt(x,v.rad,-(x.breite*2.4+3),0));T&&T[0]>20&&T[0]<Xt-80&&T[1]>70&&T[1]<Tl()-40&&!n.some(I=>ha([T[0],T[1]-18,T[0]+64,T[1]+6],I))&&(n.push([T[0],T[1]-18,T[0]+64,T[1]+6]),Xa("ring"+b,T[0]+4,T[1]-17,v.name,"leise"))})}let h=r&&!$.nah&&!$.stern||a&&Zt.namen,R=i([0,0,0]),S=Math.max(16,Math.min(100,qe.radius(t))),M=[...Gd].sort((x,v)=>(v.r.i===$.repo)-(x.r.i===$.repo)||(e&&v.r.i===Mt.repo?1:0)-(e&&x.r.i===Mt.repo?1:0)||v.r.n-x.r.n);for(let x of M){let v=h&&x.r.start<=t&&!document.body.classList.contains("vorspiel"),b=0,T=0,I="",U=qe.zaehle(t,x.r.i),ie=r&&e&&x.r.i===Mt.repo?`<em>${_("haupt.seit",e.neu,ne.uhr(Mt.start))}</em>`:"",ue=`<b>${x.r.name}</b>${a&&Zt.nurName?"":`<i>${ne.zahl(U)}</i>`}${ie}`;if(x.text!==ue&&(x.text=ue,x.b.innerHTML=ue,x.w=x.b.offsetWidth),v&&a){let se=Zt.namen(x.r,U),Te=se&&i(se);if(Te){b=Math.min(Te[0],da()-x.w-6),v=!1;for(let N of[0,18,-18,36,-36])if(T=Te[1]-12+N,!n.some(B=>ha([b,T+3,b+x.w,T+21],B))){v=!0;break}}else v=!1}else if(v){let se=x.r.sterne[Math.max(0,Math.floor(U*.88)-1)],Te=Math.min(S,se?se.rad:S);v=!1;let N=[];for(let B of[7,11,16,22,29,36])for(let ee of[0,.08,-.08,.17,-.17,.28,-.28,.4,-.4])N.push([ee,B,B+Math.abs(ee)*Te*1.1]);N.sort((B,ee)=>B[2]-ee[2]),x.platz&&x.platz[2]<=16&&N.unshift(x.platz);for(let[B,ee]of N){let re=qe.winkel(x.r,Te)+B,O=Math.cos(re),me=Math.sin(re),H=i([(Te+ee)*O,0,(Te+ee)*me]),pe=i([(Te+3)*O,0,(Te+3)*me]);if(!H||!pe||!R)break;b=H[0]<R[0]?H[0]-x.w-5:H[0]+5,T=H[1]-12,(zt||En)&&(b=oi(b,6,da()-x.w-6));let De=[b,T+2,b+x.w,T+22];if(b<6||b+x.w>Xt-6||T<56||T>qt-30||n.some(Ze=>ha(De,Ze))||d(De))continue;v=!0,x.platz=[B,ee,ee+Math.abs(B)*Te*1.1];let Qe=Math.hypot(H[0]-pe[0],H[1]-pe[1]);Qe>14&&Qe<120&&(I=`M${pe[0].toFixed(1)},${pe[1].toFixed(1)}L${(pe[0]+(H[0]-pe[0])*.82).toFixed(1)},${(pe[1]+(H[1]-pe[1])*.82).toFixed(1)}`);break}}v&&(n.push([b-4,T-2,b+x.w+4,T+26]),u+=I),x.b.style.visibility=v?"visible":"hidden",x.b.tabIndex=v?0:-1,v&&(x.b.style.transform=`translate(${Math.round(b)}px,${Math.round(T)}px)`),x.b.classList.toggle("wahl",x.r.i===$.repo),x.b.classList.toggle("fern",r&&$.repo>=0&&x.r.i!==$.repo)}r&&!$.nah&&!$.stern&&$.repo<0&&!document.body.classList.contains("vorspiel")&&Pe.RINGE.forEach((x,v)=>{if(!(!x.jahr||x.rad>qe.radius(t)))for(let b of[.5,.2,.8,-.1,1.1,-.4,1.5,-.8]){let T=Pe.kam.az+b,I=i([x.rad*Math.cos(T),0,x.rad*Math.sin(T)]);if(!I)continue;let U=[I[0]-20,I[1]-10,I[0]+20,I[1]+10];if(!(U[0]<8||U[2]>Xt-8||n.some(ie=>ha(U,ie))||d(U))){n.push(U),Xa("jr"+v,I[0],I[1],x.name,"mitte mittig jahr");break}}});for(let[x,v]of va)v.lauf!==ru&&(v.el.remove(),va.delete(x));ts.get("klammer")!==p&&(ts.set("klammer",p),lt("klammer").setAttribute("d",p)),ts.get("fuehr")!==u&&(ts.set("fuehr",u),lt("fuehr").setAttribute("d",u));let G=lt("kreuz"),P=r&&$.stern?i(Pe.ort($.stern)):null;G.classList.toggle("da",!!P),P&&G.setAttribute("transform",`translate(${P[0].toFixed(1)},${P[1].toFixed(1)})`),document.body.classList.toggle("tief",$.ansicht==="himmel"&&($.nah||$.repo>=0||!!$.stern||Pe.istFrei()&&!$.spielt)),document.body.classList.toggle("amrepo",$.ansicht==="himmel"&&($.repo>=0||$.nah)&&!$.stern);let q=_($.stern?"haupt.zurueckKnopf":"haupt.ganzerHimmel");lt("zurueck").textContent!==q&&(lt("zurueck").textContent=q)}function ba(t=!$.tabelle){$.tabelle=t;let e=lt("tabelle");if(e.hidden=!t,!t){fy(),lt("tab").focus({preventScroll:!0});return}let n=ni&&$.ansicht!=="himmel"?ni.tabelle():ay();e.innerHTML=`<button id="tzu">${_("haupt.tabelleZu")}</button><table><caption>${n.titel}</caption><thead><tr>${n.kopf.map((i,s)=>`<th scope="col" class="${s?"z":""}">${i}</th>`).join("")}</tr></thead><tbody>${n.zeilen.map(i=>`<tr>${i.map((s,r)=>r?`<td class="z">${s}</td>`:`<th scope="row">${s}</th>`).join("")}</tr>`).join("")}</tbody></table><p class="tfuss">${n.fuss||""}${qe.demo?" "+_("haupt.demodaten")+".":""}</p>`,lt("tzu").focus()}function ay(){let t=r=>r==null?"–":ne.zahl(r),e=(r,a)=>r==null||a==null||r===a?"":r>a?" ▲":" ▼",n=!!qe.roh.total.pypi,i=(r,a)=>[r,t(a.stars),t(a.stars_7d)+e(a.stars_7d,a.stars_previous7),t(a.visitors.last7)+e(a.visitors.last7,a.visitors.previous7),t(a.views.last7),t(a.cloners.last7),t(a.downloads),...n?[a.pypi?t(a.pypi.last30):"–"]:[],a.conversion14==null?"–":ne.komma(a.conversion14)+" %",t(a.open_issues),t(a.open_prs),t(a.forks),t(a.watchers),a.last_release?ne.tag(Date.parse(a.last_release)):"–"],s=[...qe.repos].sort((r,a)=>a.n-r.n||(a.summe.visitors.last7||0)-(r.summe.visitors.last7||0));return{titel:_("haupt.tabTitel"),kopf:[_("haupt.tabRepo"),..._("haupt.tabKopf").filter((r,a)=>n||a!==6)],zeilen:[...s.map(r=>{let a=Qs(r.url),o=(a?`<a href="${Ln(a)}" target="_blank" rel="noopener noreferrer">${r.voll}</a>`:r.voll)+(r.privat?` <small>${_("haupt.privat")}</small>`:"")+(r.ci?` <small>${_("haupt.ciRot",Ln(r.ci))}</small>`:"");return i(o,r.summe)}),...qe.repos.length>1?[i(_("haupt.tabAlle"),qe.roh.total)]:[]],fuss:_("haupt.tabFuss",ne.kurz(Date.parse(qe.roh.window_end)))}}var pa={tasten:"hilfe",qtafel:"qknopf",dtafel:"demo"};function fa(t,e){let n=lt(t);e==null&&(e=n.hidden);for(let s in pa)s!==t&&(lt(s).hidden=!0,lt(pa[s]).setAttribute("aria-expanded","false"));let i=!n.hidden;n.hidden=!e,lt(pa[t]).setAttribute("aria-expanded",String(e)),e?(n.scrollTop=0,n.querySelector(".zu").focus({preventScroll:!0})):i&&n.contains(document.activeElement)&&lt(pa[t]).focus({preventScroll:!0})}var Wd=()=>{let t=!1;for(let e in pa)lt(e).hidden||(t=!0,fa(e,!1));return t},Za=0,Cl=!1,qd=-9,au=NaN,Ya=!0,yr=[],fu=Wn.get("q")!=null,zs=fu?+Wn.get("q"):2,ua={n:0,sum:0},wl=null,oy=0,ma=0,kl=0,Ml=!1,ps=0,ou=0,lu=!1,wr=null,Pl=!1,ly=+(Wn.get("lupe")||1),Ud=Wn.has("wiege")?+Wn.get("wiege"):null;function qn(){qd=performance.now()/1e3,!Cl&&!document.hidden&&(Cl=!0,Za=performance.now(),requestAnimationFrame(Al))}function so(){Ka={},Mr=null;for(let e of va.values())e.platz=null;for(let e of Gd)e.platz=null;Xt=innerWidth,qt=innerHeight,zt=ja.matches,En=!zt&&zl.matches,ga=lt("ring").getBoundingClientRect().height||150;let t=Math.min(devicePixelRatio||1,zs===2?2:zs===1?1.5:1);Pe&&(Pe.qualitaet(zs),Pe.groesse(Xt,qt,t)),Ct.groesse(Xt,ga,Math.min(devicePixelRatio||1,2),zt,parseFloat(getComputedStyle(lt("rand")).paddingBottom)||0),lt("zeichnung").setAttribute("viewBox",`0 0 ${Xt} ${qt}`),Ya=!0,ts.delete("q"),jt=to(),cy(),jt=to(),pu()}function cy(){let t=lt("fuss"),e=lt("werk");if(zt||En||!jt){t.style.bottom=e.style.bottom="";return}let n=jt.rad,i=a=>n.cy-Math.sqrt(Math.max(0,n.Rr*n.Rr-(a-n.cx)**2)),s=t.getBoundingClientRect(),r=e.getBoundingClientRect();t.style.bottom=Math.round(Math.max(52,qt-i(Math.min(s.right,n.cx))+14))+"px",e.style.bottom=Math.round(Math.max(10,qt-i(Math.max(r.left,n.cx))+2))+"px"}function Al(t){if(document.hidden){Cl=!1;return}if((innerWidth!==Xt||innerHeight!==qt||ja.matches!==zt||(!ja.matches&&zl.matches)!==En)&&dispatchEvent(new Event("resize")),!Xt||!qt){Za=t,requestAnimationFrame(Al);return}if((Sl||ma&&t>ma)&&(Sl||(ma=kl>t?kl:0),Sl=!1,ny()),Pe&&$.ansicht!=="himmel"&&!$i&&Zt&&Zt===ni&&ni.pose&&!Pe.istFrei()){let o=ni.pose,l=Pe.soll;["dist","pol","x","y","z","sx","sy","fov"].some(c=>Math.abs(o[c]-l[c])>1e-4*Math.max(1,Math.abs(o[c])))&&Pe.flieg(o,ai,3.6)}let e=t-Za,n=t/1e3-qd;if(!ai&&n>40&&!$.spielt&&++oy%2){requestAnimationFrame(Al);return}let i=Math.min(.05,(t-Za)/1e3)*ly;Za=t,ey=t/1e3,ps+=i;let s=Ct.schritt(i),r=Ct.Z.T;if($.vorspiel&&(!lu&&ps>ou+.5&&(lu=!0,Ct.spiele(Xd,Gn,2)),ps>ou+2.9&&ro()),r!==au){au=r,wr||Is(),Pe&&Pe.setzeZeit(r,ps,ai),Ya=!0;let o=qe.bekanntBis(r);if(o!==wl&&(Pe&&Pe.setzeStaubHi(o,wl==null||Math.abs(o-wl)>1),wl=o),$.ansicht!=="himmel"&&ni&&!$i){let l=su($.ansicht);ni=l,Zt&&l.key!==Zt.key?io():Pe&&(Zt=l,Pe.setzeZeichnung(l.zeichnung()))}Ui()}if($i&&Pe.morph()<.34){let o=$i;$i=null,o()}let a=!0;if(Pe){let o=ai||Pl?0:oi((n-1.6)/3,0,1);if($.ansicht==="himmel"&&!$.vorspiel&&Pe.treib(i*o*($.spielt?.05:$.nah?0:$.stern?.02:.014)),$.ansicht==="himmel")Pe.neige($.nah&&!ai?Math.sin(ps*.21)*.035*o:0,0);else{let f=wr?wr[0]/Xt-.5:0,d=wr?wr[1]/qt-.5:0,u=Zt&&Zt.neig!=null?Zt.neig:1;Pe.neige(Ud!=null?Ud*.07*u:ai?0:(Math.sin(ps*.16)*.07+f*.16)*u,ai?0:-d*.1*u)}if($.ansicht==="himmel"&&eo()==="ueber"&&!$.vorspiel&&!Pe.istFrei()){let f=Vi("ueber"),d=oi((qe.radius(r)+6)/104,.2,1);Pe.soll.dist=f.dist*(.14+.86*d),$.spielt&&(Pe.soll.pol=f.pol-(1-d)*.22)}if($.ansicht==="himmel"&&!$.nah&&!$.stern&&!$.spielt&&Pe.istFrei()){let f=Pe.soll.dist;if(f<80&&$.repo<0){let d=Pe.naechsterBei();d&&($.repo=d.repo,Ml=!0,Pe.setzeWahl($.repo),xa(),Ui())}else f>135&&Ml&&$.repo>=0&&($.repo=-1,Pe.setzeWahl(-1),xa(),Ui());$.repo<0&&(Ml=!1)}let l=Mt.lage(r),c=qe.bekanntBis(r);a=Pe.bild(i,ai?1e3:ps,{T:r,repo:$.ansicht==="himmel"?$.nah?Mt.repo:$.repo:-1,stern:!!$.stern,lage:l,radJetzt:Math.min(qe.radius(r),qe.radius(Gn)+.9),ereignisNah:$.nah&&$.ansicht==="himmel",kandidat:$.nah?$.kandidat:"k0",ringe:$.ansicht==="himmel"&&($.nah||$.repo>=0),jahre:$.ansicht==="himmel"&&!$.nah&&!$.stern&&!$.vorspiel,reich:Ml&&Pe.istFrei(),fluss:!!(Zt&&Zt.fluss)&&$.ansicht==="herkunft"&&!$i,staubLo:$.ansicht!=="himmel"&&!$i?0:c-13,novaDimm:El}),ry()}for(let o of es)o.bild&&o.bild(i,ai?1e3:ps);if((Ya||s)&&(Ct.zeichne({repo:$.nah?Mt.repo:$.repo}),Ya=!1),yr.push(e),yr.length>240&&yr.shift(),!fu&&e<200&&n<=40&&(ua.n++,ua.sum+=e,ua.n>=90)){let o=ua.sum/ua.n;ua={n:0,sum:0},o>26&&zs>0&&(zs--,so())}if(!lt("diag").hidden&&Pe){let o=[...yr].sort((c,f)=>c-f),l=Pe.stats();lt("diag").textContent=_("haupt.diag",(yr.reduce((c,f)=>c+f,0)/yr.length).toFixed(1),o[Math.floor(o.length*.95)].toFixed(1),zs,l.aufrufe,Pe.zahlSichtbar(),qe.zaehle(r),l.nebel,l.dunkel,l.fern)}!ai||!a||s||Ct.Z.greif||$i||ma||n<1.5?requestAnimationFrame(Al):Cl=!1}document.addEventListener("visibilitychange",()=>{document.hidden||qn()});addEventListener("resize",()=>setTimeout(()=>{let t=lt("ansichten").querySelector("[aria-current=page],[aria-current=true],[aria-selected=true],[aria-pressed=true]");t&&jd(t),pu()},260));addEventListener("resize",()=>{so(),$.ansicht!=="himmel"&&Pe?(Il(),io(),Pe.flieg(Vi("diagramm"),!0)):Pe&&Pe.flieg(Vi(eo()),!0),Ui(),ma=performance.now()+220,kl=performance.now()+700,qn()});for(let t of[ja,zl])t.addEventListener?.("change",()=>dispatchEvent(new Event("resize")));addEventListener("orientationchange",()=>{ma=performance.now()+120,kl=performance.now()+600,qn()});{let t=()=>{Sl=!0,qn()};if(window.visualViewport&&visualViewport.addEventListener("resize",()=>{innerWidth!==Xt||innerHeight!==qt?dispatchEvent(new Event("resize")):t()}),window.ResizeObserver){let e=new ResizeObserver(t);for(let n of["kopf","ansichten","fuss","uhrzeile","ring","rand","anker"])e.observe(lt(n))}}var Xd=Math.max(qe.E0,Mt.da&&Gn-Mt.start<3*de?Mt.start-25*Jn:Gn-2*de);function hy(){$.vorspiel=!0;let t=Vi("ueber");Pe.flieg({...t,az:t.az-.55,dist:t.dist*.5,pol:1.28,sx:t.sx*.4,sy:0},!0),Pe.setzeDefokus(.4,!0),Ct.Z.T=Xd,Pe.setzeZeit(Ct.Z.T,0,!0),requestAnimationFrame(()=>{Pe.flieg(t,!1,1.7),Pe.setzeDefokus(0)}),ou=ps,lu=!1}function ro(t){$.vorspiel&&($.vorspiel=!1,document.body.classList.remove("vorspiel"),t&&(Ct.geh(Gn,!0),Pe.setzeDefokus(0,!0),Pe.flieg(Vi("ueber"),!0)))}function uy(){let t=[...qe.repos.filter(s=>!s.leer&&s.start>qe.E0).slice(0,12).map(s=>[s.start-4*de,s.start+24*de,1]),...qe.spruenge.map(s=>[s.t-2*de,s.ende+3*de,2.3]),...qe.besVon<qe.RECN?[[qe.REC0+qe.besVon*de-2*de,qe.REC0+qe.besVon*de+12*de,1.2]]:[],...Mt.da?[[Mt.start-3*de,Gn,2.8]]:[]].filter(s=>s[1]<=Gn+1).sort((s,r)=>s[0]-r[0]),e=[],n=qe.E0-2*de;for(let[s,r,a]of t)s<=n||(e.push([n,s,Math.max(.3,(s-n)/de/110)]),e.push([s,r,a]),n=r);let i=e.reduce((s,r)=>s+r[2],0);return{dauer:i,bahn:s=>{let r=s*i;for(let[a,o,l]of e){if(r<=l)return a+(o-a)*(r/l);r-=l}return Gn}}}function Js(){$.spielt&&($.spielt=!1,document.body.classList.remove("reise"),lt("spiel").classList.remove("laeuft"),lt("spiel").textContent=_("haupt.vonAnfang"),Ui())}function du(){if($.spielt){Ct.halt(),Js(),$.ansicht==="himmel"&&_i();return}$.ansicht==="himmel"&&($.nah=!1,$.stern=null,$.repo=-1,_i()),$.spielt=!0,document.body.classList.add("reise"),lt("spiel").classList.add("laeuft"),lt("spiel").textContent=_("haupt.anhalten");let t=uy();if(Ct.spieleBahn(t.bahn,t.dauer),Pe&&(Pe.setzeZeit(Ct.Z.T,ps,!0),Pe.schnitt(),au=Ct.Z.T,$.ansicht==="himmel")){let n=Vi("ueber");Pe.flieg({...n,dist:n.dist*.2,pol:n.pol-.2},!0)}Ui();let e=()=>{if($.spielt)if(Ct.Z.spiel)setTimeout(e,300);else{let n=$.ansicht==="himmel";Js(),n&&Mt.lage(Ct.Z.T)&&li.ereignis()}};setTimeout(e,400),qn()}for(let t of["gesturestart","gesturechange","gestureend"])document.addEventListener(t,e=>{(!e.target.closest||!e.target.closest("#tabelle"))&&e.preventDefault()},{passive:!1});document.addEventListener("touchmove",t=>{t.touches.length>1&&!(t.target.closest&&t.target.closest("#tabelle"))&&t.preventDefault()},{passive:!1});function fy(){let t=window.visualViewport,e=document.querySelector('meta[name="viewport"]');if(!t||!e||t.scale<1.02)return;let n=e.getAttribute("content");e.setAttribute("content",n+",minimum-scale=1,maximum-scale=1"),setTimeout(()=>e.setAttribute("content",n),350)}function Zd(t,e,n){for(let i of document.querySelectorAll("[data-treffer]")){if(i.disabled||i.style.visibility==="hidden")continue;let s=i.getBoundingClientRect();if(s.width&&t>=s.left-n&&t<=s.right+n&&e>=s.top-n&&e<=s.bottom+n)return i}return null}function Kd(t){t.dataset.repo!=null&&+t.dataset.repo===Mt.repo&&$.ansicht==="himmel"&&!$.nah&&Mt.lage(Ct.Z.T)?li.ereignis():t.dataset.repo!=null?li.repo(+t.dataset.repo===$.repo&&$.ansicht==="himmel"?-1:+t.dataset.repo):t.dataset.k?($.kandidat=t.dataset.k,Ui()):t.dataset.sprung!=null?li.sprung(+t.dataset.sprung):t.id==="hin"&&li.ereignis()}var Yn=lt("himmel"),ns=new Map,Sn=null,Ja=0,Rl=null;Yn.addEventListener("contextmenu",t=>t.preventDefault());Yn.addEventListener("pointerdown",t=>{if(qn(),Pl=!0,$.vorspiel&&ro(!0),Wd(),Ct.greif(t.clientX,t.clientY)){Yn.setPointerCapture(t.pointerId),Sn={ring:!0},Js();return}if(ns.set(t.pointerId,[t.clientX,t.clientY]),Yn.setPointerCapture(t.pointerId),ns.size===1)Sn={x:t.clientX,y:t.clientY,t:performance.now(),vx:0,vy:0,weg:0,schieb:t.button===2||t.shiftKey};else{let[e,n]=[...ns.values()];Ja=Math.hypot(e[0]-n[0],e[1]-n[1]),Rl=[(e[0]+n[0])/2,(e[1]+n[1])/2],Sn=null}Yn.classList.add("zieht")});Yn.addEventListener("pointermove",t=>{if(Sn&&Sn.ring){Ct.bewege(t.clientX),qn();return}if(ns.has(t.pointerId)){if(ns.set(t.pointerId,[t.clientX,t.clientY]),qn(),ns.size>=2){let[e,n]=[...ns.values()],i=Math.hypot(e[0]-n[0],e[1]-n[1]),s=[(e[0]+n[0])/2,(e[1]+n[1])/2];Pe&&Ja&&(Pe.zoom(Ja/i,s[0],s[1]),Pe.schieb(s[0]-Rl[0],s[1]-Rl[1])),Ja=i,Rl=s}else if(Sn){let e=t.clientX-Sn.x,n=t.clientY-Sn.y,i=performance.now(),s=Math.max(1,i-Sn.t);Sn.weg+=Math.abs(e)+Math.abs(n),Sn.vx=Sn.vx*.5+e/s*500,Sn.vy=Sn.vy*.5+n/s*500,Sn.x=t.clientX,Sn.y=t.clientY,Sn.t=i,Sn.weg>5&&Pe&&(Ps(),Sn.schieb?Pe.schieb(e,n):Pe.dreh(e,n),Is())}return}t.pointerType==="mouse"&&(wr=[t.clientX,t.clientY],Jd(t.clientX,t.clientY),ai&&qn())});var Yd=t=>{if(Sn&&Sn.ring){Ct.los(),Sn=null,Pl=!1,xa(),qn();return}ns.has(t.pointerId)&&(ns.delete(t.pointerId),Yn.classList.remove("zieht"),Ja=0,ns.size===0&&(Pl=!1),Sn&&ns.size===0&&(Sn.weg<=6?dy(t.clientX,t.clientY,t.pointerType!=="mouse"):!Sn.schieb&&performance.now()-Sn.t<80&&Pe&&Pe.schwung(Sn.vx,Sn.vy)),Sn=null,qn())};Yn.addEventListener("pointerup",Yd);Yn.addEventListener("pointercancel",Yd);Yn.addEventListener("wheel",t=>{if(t.preventDefault(),qn(),$.vorspiel&&ro(!0),Ct.bandBei(t.clientX,t.clientY)){Ct.rad(Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:t.deltaY),Js();return}Pe&&$.ansicht==="himmel"&&(Ps(),Pe.zoom(Math.exp(oi(t.deltaY,-160,160)*.0022),t.clientX,t.clientY))},{passive:!1});Yn.addEventListener("dblclick",t=>{Pe&&$.ansicht==="himmel"&&!Ct.bandBei(t.clientX,t.clientY)&&!Pe.greifStern(t.clientX,t.clientY,14)&&Pe.zoom(.45,t.clientX,t.clientY)});Yn.addEventListener("pointerleave",t=>{t.pointerType==="mouse"&&(Is(),wr=null,Pe&&Pe.setzeHi())});Yn.addEventListener("webglcontextlost",t=>{t.preventDefault(),lt("stoer").hidden=!1,lt("schicht").style.visibility=lt("zeichnung").style.visibility="hidden"});Yn.addEventListener("webglcontextrestored",()=>{lt("stoer").hidden=!0,lt("schicht").style.visibility=lt("zeichnung").style.visibility="",so(),_i(!0),qn()});var da=()=>jt?jt.frei.r:Xt;function Is(){lt("tipp").classList.remove("da"),lt("lese").classList.remove("weicht"),lt("unter").classList.remove("weicht")}function Ps(){$.spielt&&(Ct.halt(),Js())}var cu=" · "+_("haupt.licht")+" ";function Dd(t){let e=Ct.Z.T;return`<b>${qe.repos[t.repo].name}</b> · ${_("haupt.sternKurz",t.nr)} · ${ne.tag(t.t)}${Vd(t)}${cu}${_("haupt.alt",ne.dauer(Math.max(0,(e-t.t)/de)))}`}function Jd(t,e){let n=lt("tipp"),i=null,s=t,r=e,a={},o=!1;if(Ct.bandBei(t,e)){Yn.style.cursor="ew-resize",Is();return}if(Yn.style.cursor="",Pe&&$.ansicht!=="himmel"){if(Zt&&Zt.zeiger&&Pe.morph()>.95&&Zt.zeiger(t,e)){Is(),Pe.setzeHi(),Yn.classList.add("zeigt");return}if(Zt&&Pe.morph()>.95){let l=Pe.greifStern(t,e,9);if(l&&l.alt){i=Dd(l);let c=Pe.projiziere(l.alt[0],l.alt[1],l.alt[2]);c&&(s=c[0],r=c[1]),a={repo:$.ansicht==="verlauf"?l.repo:-1}}else{let c=Zt.zeig(t,e,Pe.projiziere);if(c){let f=Pe.projiziere(...c.p);i=c.html,f&&(s=f[0],r=f[1]),a={tag:c.tag??-1,quelle:c.quelle??-1,repo:c.repo??-1}}}}}else if(Pe){let l=$.stern?null:Pe.greifStern(t,e,12),c=l?null:Zd(t,e,3);if(l){i=Dd(l);let f=Pe.projiziere(...Pe.ort(l));f&&(s=f[0],r=f[1]),o=!0}else if(c)o=!0,c.dataset.repo!=null&&$.repo<0&&!$.nah&&(a={repo:+c.dataset.repo});else if(!$.nah&&!$.stern){let f=Pe.projiziere(0,0,0);f&&Math.hypot(f[0]-t,f[1]-e)<Math.min(30,4e3/Pe.kam.dist)&&(i=_("haupt.kern",ne.zahl(qe.zaehle(Ct.Z.T))),s=f[0],r=f[1])}}if(Pe&&Pe.setzeHi(a),Yn.classList.toggle("zeigt",o),i){Hi(n,i);let l=lt("lese"),c=$.ansicht!=="himmel",f=Xt<700&&c&&l.textContent?l.getBoundingClientRect():null,d=En&&c&&jt&&jt.uhr,u=!!(f&&f.height>20||d);n.classList.toggle("zeile",u),n.classList.toggle("quer",!!d),n.classList.toggle("schmal",!u&&Xt<700),l.classList.toggle("weicht",u&&!d);let p=lt("unter");if(p.classList.remove("weicht"),u){let g,y;if(d){g=Math.round(jt.kopf.l),n.style.width=Math.round(Math.max(200,jt.kopf.r-jt.kopf.l))+"px";let m=n.offsetHeight,h=jt.uhr.t;m>36&&i.includes(cu)&&(Hi(n,i.slice(0,i.lastIndexOf(cu))),m=n.offsetHeight);for(let R of document.querySelectorAll(".marke")){if(R.style.visibility==="hidden")continue;let S=R.getBoundingClientRect();S.left<jt.kopf.r+6&&S.top>jt.kopf.b-20&&(h=Math.min(h,S.top))}y=Math.round(Math.min(jt.kopf.b+6,h-m-4)),y<jt.kopf.b-1&&p.classList.add("weicht")}else g=Math.round(f.left),y=Math.round(f.top),n.style.width=Math.round(Math.min(f.width,Xt-2*g))+"px";n.style.setProperty("--mx",Math.round(s-g)+"px"),n.style.setProperty("--my",Math.round(r-y)+"px"),n.style.transform=`translate(${g}px,${y}px)`}else{n.style.width="";let g=n.offsetWidth,y=n.offsetHeight,m=Xt<700;n.style.transform=`translate(${Math.round(Math.max(12,Math.min(m?s-g/2:s+14,da()-g-12)))}px,${Math.round(Math.max(60,m?r-y-22:r-32))}px)`}n.classList.add("da")}else Is()}function dy(t,e,n){if(!Pe)return;if($.ansicht!=="himmel"){if(Zt&&Zt.tipp&&Zt.tipp(t,e,n))return;Jd(t,e);return}let i=Pe.greifStern(t,e,n?24:14),s=i&&!n?null:Zd(t,e,n?12:4);if(s&&!(n&&Pe.greifStern(t,e,10)))return Is(),Kd(s);if(!i){Is();return}if(Ps(),Mt.lage(Ct.Z.T)&&i.repo===Mt.repo&&i.sprung&&!$.nah)return li.ereignis();$.nah||$.repo===i.repo||$.stern?li.stern(i):li.repo(i.repo)}function py(t){let e=$.stern?$.stern.repo:$.nah?Mt.repo:$.repo,n=(e>=0?qe.repos[e].sterne:qe.sterne).filter(s=>s.t<=Ct.Z.T);if(!n.length)return;let i=$.stern?n.indexOf($.stern):t>0?-1:n.length;$.ansicht="himmel",li.stern(n[oi(i+t,0,n.length-1)])}for(let[t,e,,n]of uu){let i=document.createElement("button");i.dataset.a=t,i.textContent=e,n||i.setAttribute("aria-disabled","true"),lt("ansichten").appendChild(i)}function pu(){let t=lt("ansichten"),e=t.scrollWidth-t.clientWidth;t.classList.toggle("mehr-l",t.scrollLeft>4),t.classList.toggle("mehr-r",t.scrollLeft<e-4)}function jd(t){let e=lt("ansichten");if(e.scrollWidth<=e.clientWidth+1)return;let n=oi(t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,0,e.scrollWidth-e.clientWidth);Math.abs(n-e.scrollLeft)>2&&e.scrollTo({left:n,behavior:ai?"auto":"smooth"})}lt("ansichten").addEventListener("scroll",pu,{passive:!0});document.addEventListener("click",t=>{qn();let e=t.target.closest("button");if(e)if($.vorspiel&&ro(!0),e.dataset.a){if(e.getAttribute("aria-disabled")==="true")return;Ps(),li.ansicht(e.dataset.a)}else e.dataset.treffer!=null?Kd(e):e.dataset.zu?fa(e.dataset.zu,!1):e.id==="qknopf"?fa("qtafel"):e.id==="zurueck"?(Ps(),li.zurueck()):e.id==="spiel"?du():e.id==="tab"?ba():e.id==="tzu"?ba(!1):e.id==="hilfe"?fa("tasten"):e.id==="demo"?fa("dtafel"):e.id==="neu"?location.reload():e.id==="sprache"?Dl():e.id==="bild"||e.id==="pzu"?(Ps(),document.body.classList.toggle("aufnahme")):e.id==="png"?Fd(!1):e.id==="png2"?Fd(!0):e.dataset.zeit&&Qa[e.dataset.zeit]!=null?(Ps(),fa("dtafel",!1),Ct.geh(Qa[e.dataset.zeit]),$.ansicht!=="himmel"?(xa(),qn()):e.dataset.zeit!=="ruhig"?li.ereignis():($.nah=!1,$.stern=null,$.repo=-1,$.ansicht="himmel",_i())):e.dataset.blatt&&Qd(+e.dataset.blatt)});function Qd(t){let e=qe.repos.filter(s=>s.start<=Ct.Z.T).sort((s,r)=>s.basis-r.basis),n=$.nah?Mt.repo:$.repo,i=e.findIndex(s=>s.i===n);e.length&&(Ps(),$.ansicht="himmel",li.repo(e[(i+t+e.length)%e.length].i))}addEventListener("keydown",t=>{if(t.metaKey||t.ctrlKey)return;if(qn(),$.tabelle){let i=lt("tabelle"),s=t.key;return s==="Escape"||s==="t"||s==="T"?ba(!1):s==="Tab"?(lt("tzu").focus(),t.preventDefault()):s==="ArrowDown"||s==="ArrowUp"||s==="PageDown"||s==="PageUp"||s===" "?(i.scrollBy(0,s==="ArrowDown"?60:s==="ArrowUp"?-60:s==="PageUp"?-.8*qt:.8*qt),t.preventDefault()):s==="Home"?i.scrollTop=0:s==="End"&&(i.scrollTop=i.scrollHeight),void 0}{let i=Object.keys(pa).find(s=>!lt(s).hidden);if(i&&t.key==="Tab"){let s=[...lt(i).querySelectorAll("button")],r=s.indexOf(document.activeElement);s[(r+(t.shiftKey?-1:1)+s.length)%s.length].focus(),t.preventDefault();return}}$.vorspiel&&ro(!0);let e=t.key.length===1?t.key.toLowerCase():t.key,n=no();if(e==="ArrowLeft"||e==="ArrowRight"){let i=e==="ArrowLeft"?-1:1;if(Js(),t.altKey){let s=[...Ct.rastFein(),...Ct.sprungTage].sort((a,o)=>a-o),r=i>0?s.find(a=>a>n+Jn):s.reverse().find(a=>a<n-Jn);r!=null&&Ct.geh(r)}else Ct.geh(n+i*(t.shiftKey?fn:de));t.preventDefault(),setTimeout(xa,50)}else if(e==="Home")Ct.geh(qe.E0);else if(e==="End"||e==="j")Js(),Ct.geh(Gn);else if(e==="Escape"||e==="0")document.body.classList.contains("aufnahme")?document.body.classList.remove("aufnahme"):Wd()||(Ps(),li.zurueck());else if(e>="1"&&e<="9")qe.repos[+e-1]&&li.repo(+e-1);else if(e==="l")Dl();else if(e==="e")li.ereignis();else if(e==="n"||e==="p")py(e==="n"?1:-1);else if(e==="ArrowUp"||e==="ArrowDown"){let i=Hd(),s=e==="ArrowUp"?-1:1;i.schritt?i.schritt(s):Qd(s),t.preventDefault()}else if(e===" "&&t.target.tagName!=="BUTTON")du(),t.preventDefault();else if((e==="+"||e==="-")&&Pe)Pe.zoom(e==="+"?.75:1.33,Xt/2,qt/2);else if(e==="t")ba();else if(e==="a")document.body.classList.toggle("aufnahme");else if(e==="d")lt("diag").hidden=!lt("diag").hidden;else if(e==="q")zs=(zs+2)%3,fu=!0,so();else{let i=uu.find(s=>s[2]===e&&s[3]);i&&li.ansicht(i[0])}});function Fd(t){if(!Pe)return;let e=Pe.standbild(),n=new Image;n.onload=()=>{let i=document.createElement("canvas"),s=n.width/Xt,r=Pe.projiziere(Pe.kam.x,0,Pe.kam.z)||[Xt/2,qt/2],a=Mt.lage(Ct.Z.T)&&!$.nah&&$.repo<0?Pe.projiziere(...Mt.mitte):null,o=a?[r[0]*.74+a[0]*.26,r[1]]:r,l=t?Math.min(n.width,Math.round(n.height*.8)):n.width,c=t?Math.round(l*1.25):n.height,f=0;i.width=l,i.height=c;let d=i.getContext("2d"),u=t?l/(430*s):1;if(t){let R=Math.min(n.width,Math.round(l*1.24)),S=Math.round(oi(o[0]*s-R/2,0,n.width-R)),M=l/R,G=Math.round(n.height*M);if(d.fillStyle="#000",d.fillRect(0,0,l,c),G<=c){let P=Math.round((c-G)*.56);d.drawImage(n,S,0,R,n.height,0,P,l,G);for(let[q,x]of[[P,P+G*.14],[P+G,P+G*.86]]){let v=d.createLinearGradient(0,q,0,x);v.addColorStop(0,"#000"),v.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=v,d.fillRect(0,Math.min(q,x)-1,l,Math.abs(x-q)+2)}}else{let P=Math.round(c/M),q=Math.round(oi(o[1]*s-P*.52,0,n.height-P));d.drawImage(n,S,q,R,P,0,0,l,c)}}else d.drawImage(n,f,0,l,c,0,0,l,c);let p=s*Math.min(1,u),g=48*p;d.fillStyle="#eef0f5",d.font=`200 ${Math.round(104*p)}px ${getComputedStyle(lt("zahl")).fontFamily}`,d.fillText(lt("zahl").textContent,g,148*p),d.font=`400 ${Math.round(16*p)}px -apple-system,system-ui,sans-serif`,d.fillStyle="rgba(238,240,245,.82)",d.fillText(lt("unter").textContent,g+3*p,182*p);let y=g+13*p,m=c-44*p;d.lineWidth=3*p,d.strokeStyle="#6b717c",d.beginPath(),d.arc(y,m,11*p,0,6.2832),d.stroke(),d.fillStyle="#fff3dc",d.beginPath(),d.arc(y,m,2.6*p,0,6.2832),d.fill(),d.strokeStyle="#ffb326",d.lineWidth=2.4*p,d.beginPath(),d.moveTo(y,m-15*p),d.lineTo(y,m-7*p),d.stroke(),d.fillStyle="#eef0f5",d.font=`600 ${Math.round(13*p)}px -apple-system,system-ui,sans-serif`;try{d.letterSpacing=`${(3*p).toFixed(1)}px`}catch{}d.fillText("STERNWARTE",y+24*p,m+5*p);try{d.letterSpacing="0px"}catch{}d.fillStyle="rgba(238,240,245,.82)",d.font=`400 ${Math.round(13*p)}px -apple-system,system-ui,sans-serif`,d.textAlign="right",d.fillText(`${ne.wt(Ct.Z.T)} ${ne.tag(Ct.Z.T)}${qe.demo?" · "+_("haupt.demodaten"):""}`,l-g,m+5*p);let h=document.createElement("a");h.download=t?"sternwarte-4x5.png":"sternwarte.png",h.href=i.toDataURL("image/png"),window.__aufnahme={w:i.width,h:i.height},Wn.get("probe")!=="1"?h.click():window.__aufnahme.url=h.href},n.src=e}function Bd(){let t=Yn.getContext("2d")||document.createElement("canvas").getContext("2d");if(Yn.width=Xt*2,Yn.height=qt*2,!t)return;t.setTransform(2,0,0,2,0,0),t.globalCompositeOperation="source-over",t.fillStyle="#000",t.fillRect(0,0,Xt,qt);let e=_r+(zt?.2:.74),n=zt?Math.min(1.6,Xt/250):Math.min(3.4,qt/265,(Xt-420)/250),i=Xt*(zt?.5:.58),s=zt?qt*.36:qt*.45,r=Ct.Z.T,a=Math.sin(e),o=Math.cos(e),l=u=>[i+(u[0]*a-u[2]*o)*n,s-(u[0]*o+u[2]*a)*n*.55-u[1]*n],c=(u,p,g,y,m)=>{let h=t.createRadialGradient(u,p,0,u,p,g);h.addColorStop(0,y.replace("A",m)),h.addColorStop(1,y.replace("A",0)),t.fillStyle=h,t.fillRect(u-g,p-g,2*g,2*g)};t.globalCompositeOperation="lighter";let f=0;for(let u of qe.sterne){if(u.t>r||(f++,u.gnr%5))continue;let[p,g]=l(u.pos),y=Nn[u.repo];c(p,g,20*n,`rgba(${Math.round(y[0]*255)},${Math.round(y[1]*255)},${Math.round(y[2]*255)},A)`,.014)}if(f){let[u,p]=l([0,0,0]);c(u,p,26*n,"rgba(255,226,180,A)",.3),c(u,p,7*n,"rgba(255,250,240,A)",.8)}for(let u of qe.sterne){if(u.t>r)continue;let[p,g]=l(u.pos),y=(r-u.t)/de,m=y<1.5?"170,205,255":y<60?"255,246,234":y<400?"255,214,140":"250,130,70",h=y<1.5?2.1:1+u.klasse*.45;c(p,g,h*3.4,`rgba(${m},A)`,.2),t.fillStyle=`rgb(${m})`,t.beginPath(),t.arc(p,g,h,0,6.3),t.fill()}if(Mt.lage(r)){let[u,p]=l(Mt.mitte);t.strokeStyle="rgba(190,215,255,.7)",t.lineWidth=1.2;for(let g of[14,22])t.beginPath(),t.ellipse(u,p,g,g*.55,0,0,6.3),t.stroke()}t.globalCompositeOperation="source-over"}{let t={D:qe,S:$,ring:Ct,himmel:Pe,ruhig:hu,P:Wn,weck:()=>qn(),zeige:()=>_i(),angewandt:()=>Zt,setzeRepo:e=>{$.repo=e,_i()},buehne:()=>jt,stelle:()=>{$.ansicht!=="himmel"&&Pe&&!$i&&(Il(),io(),Pe.flieg(Vi("diagramm"),ai,3.6),qn())}};for(let e of es)e.start&&e.start(t)}lt("ring").setAttribute("aria-valuemax",Math.round((Dn-Ct.T_MIN)/Jn));so();{let t=Wn.get("t");if(t){let e=Qa[t]??(/^\d+$/.test(t)?+t*Jn:NaN);Number.isFinite(e)&&(Ct.Z.T=oi(e,Ct.T_MIN,Dn))}Wn.get("repo")&&($.repo=qe.repos.findIndex(e=>e.roh===Wn.get("repo"))),Wn.get("a")&&uu.some(e=>e[0]===Wn.get("a")&&e[3])&&($.ansicht=Wn.get("a")),Wn.get("e")==="1"&&$.ansicht==="himmel"&&Mt.lage(Ct.Z.T)&&($.nah=!0,$.repo=-1),Wn.get("k")==="k1"&&Mt.kand[1]&&($.kandidat="k1"),Wn.get("diag")&&(lt("diag").hidden=!1)}Pe?ai||Wn.get("intro")==="0"||location.hash.length>1&&!Wn.get("lupe")&&Wn.get("intro")!=="1"?(document.body.classList.remove("vorspiel"),Pe.setzeZeit(Ct.Z.T,0,!0),_i(!0)):(_i(!0),hy()):(document.body.classList.remove("vorspiel"),lt("namen").style.display="none",Ui(),zt||(lt("anker").style.top=Math.round(lt("kopf").getBoundingClientRect().bottom+26)+"px"),Bd(),Ct.zeichne({repo:-1}),lt("legende").textContent=_("haupt.ohneGl"),setInterval(()=>{Ct.schritt(.05)&&(Ui(),Bd(),Ct.zeichne({repo:-1}))},50));qn();Cu(()=>Math.abs(no()-Gn)<Jn&&!$.spielt&&!$.tabelle);window.__sternwarte={D:qe,S:$,ring:Ct,himmel:Pe,geh:li,zeige:_i,weck:qn,spiele:du,pose:Vi,buehne:()=>jt,ansicht:()=>Zt,figur:()=>br,zahlen:()=>({gezeichnet:Pe?Pe.zahlSichtbar():null,daten:qe.zaehle(Ct.Z.T),lage:Mt.lage(Ct.Z.T),zeiten:[...yr],stufe:zs})};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
