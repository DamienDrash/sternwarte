var sp={de:{himmel:"Galaxie: jeder helle Punkt ist ein GitHub-Stern. Ziehen dreht, Rad oder zwei Finger fahren hinein, rechte Taste oder zwei Finger verschieben.",voriges:"Voriges Repo",naechstes:"Nächstes Repo",lage:"Lage",ansichten:"Ansichten",repos:"Repos",tabelle:"Tabelle",hilfe:"Hilfe",aufnahme:"Aufnahme",ring:"Zeitring. Pfeiltasten: ein Tag, mit Umschalt eine Stunde.",png:"Als PNG sichern",hochformat:"Hochformat 4:5",zumInstrument:"Zurück zum Instrument",ladefehler:"Die Daten konnten nicht geladen werden.",ladehinweis:"Läuft der Dienst? Die Seite versucht es beim Neuladen noch einmal.",neuLaden:"Neu laden",angehalten:"Die Grafik wurde vom Gerät angehalten.",kommtZurueck:"Der Himmel kommt gleich zurück. Sätze, Ring und Tabelle gelten weiter."},en:{himmel:"Galaxy: every bright point is a GitHub star. Drag to turn, wheel or two fingers to move in, right button or two fingers to shift.",voriges:"Previous repository",naechstes:"Next repository",lage:"Situation",ansichten:"Views",repos:"Repositories",tabelle:"Table",hilfe:"Help",aufnahme:"Capture",ring:"Time wheel. Arrow keys: one day, with Shift one hour.",png:"Save as PNG",hochformat:"Portrait 4:5",zumInstrument:"Back to the instrument",ladefehler:"The data could not be loaded.",ladehinweis:"Is the service running? The page tries again when reloaded.",neuLaden:"Reload",angehalten:"The device has paused the graphics.",kommtZurueck:"The sky will be back in a moment. Sentences, wheel and table still hold."}},rp={de:{dauer:t=>t<1?`${Math.max(1,Math.round(t*24))} Std.`:t<1.5?"1 Tag":t<60?`${Math.round(t)} Tage`:t<730?`${Math.round(t/30.4)} Monate`:`${(t/365).toFixed(1).replace(".",",")} Jahre`,utc:"UTC"},en:{dauer:t=>t<1?`${Math.max(1,Math.round(t*24))} h`:t<1.5?"1 day":t<60?`${Math.round(t)} days`:t<730?`${Math.round(t/30.4)} months`:`${(t/365).toFixed(1)} years`,utc:"UTC"}},ap={de:{uebrige:"übrige und unbekannt"},en:{uebrige:"others and unknown"}},op={de:{github:"GitHub-Liste",hackernews:"Hacker News",x:"X",reddit:"Reddit",linkedin:"LinkedIn",youtube:"YouTube",website:"Website",postVon:t=>`der Post von @${t} auf X`},en:{github:"GitHub list",hackernews:"Hacker News",x:"X",reddit:"Reddit",linkedin:"LinkedIn",youtube:"YouTube",website:"Website",postVon:t=>`the post by @${t} on X`}},lp={de:{name:{stars:"Sterne",traffic:"Besucher und Klone",releases:"Downloads",issues:"Issues",publications:"Erwähnungen",pypi:"PyPI"},nie:"keine Daten",gestoert:"gestört",bis:t=>`Stand ${t}`,textNie:t=>`${t}: noch kein Abruf gelungen. Was fehlt, gilt als unbekannt, nicht als null.`,textGestoert:(t,e,n,i,s)=>`${t}: gestört${e?" seit "+e:""}${n?" ("+n+")":""}, bei ${i} von ${s} Abrufen. Werte fehlen seither und gelten als unbekannt.`,textAlt:(t,e)=>`${t}: letzter Abruf ${e}. Das ist länger her als üblich.`,textFrisch:(t,e)=>`${t}: letzter Abruf ${e}.`,verkehrBis:t=>`Tage bis ${t} sind bekannt; etwa ein Tag Verzug ist normal, das Licht ist noch unterwegs.`},en:{name:{stars:"Stars",traffic:"Visitors and clones",releases:"Downloads",issues:"Issues",publications:"Mentions",pypi:"PyPI"},nie:"no data",gestoert:"failing",bis:t=>`as of ${t}`,textNie:t=>`${t}: no fetch has succeeded yet. What is missing counts as unknown, not as zero.`,textGestoert:(t,e,n,i,s)=>`${t}: failing${e?" since "+e:""}${n?" ("+n+")":""}, for ${i} of ${s} requests. Figures have been missing since then and count as unknown.`,textAlt:(t,e)=>`${t}: last fetched ${e}. That is longer ago than usual.`,textFrisch:(t,e)=>`${t}: last fetched ${e}.`,verkehrBis:t=>`Days up to ${t} are known; a delay of about a day is normal, the light is still on its way.`}},cp={de:{startseite:"Startseite"},en:{startseite:"Front page"}},hp={seite:sp,zeit:rp,daten:ap,quelle:op,quellen:lp,zahlen:cp},xu=Object.fromEntries(Object.entries(hp).map(([t,e])=>[t,e]));var Fn=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),bu={de:{ansicht:{himmel:"Galaxie",verlauf:"Verlauf",anteile:"Anteile",stunden:"Stunden",besucher:"Besucher",herkunft:"Herkunft",umlauf:"Umlauf",erw:"Erwähnungen"},stufe:{offen:"Ursache offen",moeglich:"möglich",wahrscheinlich:"wahrscheinlich",gestuetzt:"stark gestützt"},neueSterne:t=>t===1?"Ein neuer Stern":t===0?"Kein neuer Stern":`${Fn(t,"de")} neue Sterne`,etwa:t=>t<.75?"weniger als einer":"etwa "+Fn(t,"de"),privat:"privat",demodaten:"Demodaten",demoKnopf:"Demo<span>: alle Daten erfunden</span>",demoCode:"Code und Anleitung auf GitHub",unterDemo:t=>`erfundene Sterne · ${t} erfundene Repos`,unterAlle:t=>`Sterne auf GitHub · ${t===1?"1 Repo":t+" Repos"}`,unterRepo:(t,e)=>`Sterne · ${t} · erster Stern ${e}`,unterRepoKurz:t=>`Sterne · ${t}`,unterRepoLeer:t=>`Sterne · ${t} · noch keiner`,unterSprung:(t,e)=>`neue Sterne · ${t} · seit ${e}`,kapitelErster:t=>`<b>${t}</b> bekommt den ersten Stern.`,kapitelRepo:t=>`<b>${t}</b> kommt dazu.`,kapitelInnen:"Innen liegt der Anfang, außen wächst das Heute.",kapitelArm:"Ein neuer Arm, ein neues Repo.",kapitelTausend:"Der <b>tausendste</b> Stern.",kapitelBesucher:"Ab hier zählt die Sternwarte auch <b>Besucher</b>.",kapitelDavor:"Davor: unbekannt, nicht null.",kapitelSprung:(t,e,n)=>`<b>${t} leuchtet auf:</b> ${e} auf ${n} an einem Tag.`,kapitelWarum:"Warum wohl? Die Szene zeigt es.",sprungSatz:(t,e,n)=>`<b>${t}:</b> ${e} neue Sterne in ${n===1?"einem Tag":n+" Tagen"}.`,ueblichWaren:t=>`Üblich ${t===1?"war etwa einer":"waren etwa "+t} je Woche.`,offenDamals:'<b class="st-offen">Ursache offen.</b> Erwähnungen wurden damals noch nicht aufgezeichnet, das lässt sich nicht mehr nachprüfen.',offenNahe:t=>`<b class="st-offen">Ursache offen.</b> ${t===1?"Eine Erwähnung stammt":t+" Erwähnungen stammen"} aus diesen Tagen: zeitliche Nähe, kein Beweis.`,offenNichts:'<b class="st-offen">Ursache offen.</b> Keine Erwähnung aus diesen Tagen gefunden.',offenNie:'<b class="st-offen">Ursache offen.</b> Bisher ist keine Erwähnung aufgezeichnet.',offenJetzt:'<b class="st-offen">Ursache offen.</b> Keine Erwähnung aus diesen Stunden gefunden.',offenMarke:"ein Schein ohne Körper,<br>keine Quelle gefunden",sprungNah:(t,e,n)=>`${t} auf ${e} an einem Tag. Üblich ${n<=1?"war höchstens einer":"waren etwa "+Math.round(n)} je Woche.`,sprungFern:(t,e,n)=>`<b>${t}:</b> ${e===1?"ein neuer Stern":e+" neue Sterne"} seit ${n}.`,gestuetzt:(t,e,n,i)=>`<b class="st-gestuetzt">Stark gestützt:</b> ${Fn(t,"de")} von ${Fn(e,"de")} Besuchern in 14 Tagen kamen über ${n}, veröffentlicht ${i}.`,wahrscheinlich:(t,e,n,i)=>`<b class="st-wahrscheinlich">Wahrscheinlich</b> ${t}, ${e}. ${n} ${n===1?"Stern kam":"Sterne kamen"} danach, ${i} davor.`,wahrscheinlichNah:(t,e)=>`<b class="st-wahrscheinlich">Wahrscheinlich</b> ${t}, ${e}. Kein Beweis, aber eine Spur.`,moeglich:(t,e,n,i)=>`<b class="st-moeglich">Möglich:</b> ${t}, ${e}. ${n} ${n===1?"Stern kam":"Sterne kamen"} danach, ${i} davor.`,dagegenReichweite:"Dagegen: Reichweite unbekannt.",naehe:"Zeitliche Nähe, kein Beweis. Bestätigen kannst nur du.",spurWahrscheinlich:(t,e,n,i)=>`<b class="st-wahrscheinlich">Wahrscheinlich</b> ${t}, ${e}. ${n} ${n===1?"Stern":"Sterne"} danach erfasst, ${i} davor.`,spurMoeglich:(t,e,n,i)=>`<b class="st-moeglich">Möglich:</b> ${t}, ${e}. ${n} ${n===1?"Stern":"Sterne"} danach erfasst, ${i} davor.`,spurGestuetzt:(t,e,n,i,s)=>`<b class="st-gestuetzt">Stark gestützt:</b> ${t}, ${e}. ${Fn(n,"de")} von ${Fn(i,"de")} Besuchern in 14 Tagen kamen über ${s}.`,spurKanal:(t,e,n,i)=>`<b class="st-offen">Ursache offen.</b> Über ${t} kamen ${Fn(e,"de")} Besucher in 14 Tagen, durch welchen Beitrag ist unbekannt. Möglich ist auch ${n}, ${i}.`,zumPost:"Zum Post",zurErwaehnung:"Zur Erwähnung",ohneZeit:t=>`${t===1?"Ein weiterer Stern":t+" weitere Sterne"} des Tages ohne bekannte Uhrzeit.`,argGestuetzt:(t,e,n)=>`${Fn(t,"de")} von ${Fn(e,"de")} Besuchern kamen über ihn.<br>Dagegen: ${n===1?"ein Stern war":n+" Sterne waren"} schon da.`,argZeit:(t,e)=>`${t} ${t===1?"Stern":"Sterne"} danach, ${e} davor.`,argOhneBesucher:"Dagegen: Besucher von dort sind nicht belegt.",argWenigBesucher:t=>`Dagegen: nur ${Fn(t,"de")} Besucher von dort in 14 Tagen.`,davor:t=>`${t} davor`,danach:t=>`${t} danach`,imSchatten:"im Schatten",imLicht:"im Licht · zeitliche Nähe, kein Beweis",uhr:"Uhr",seit:(t,e)=>`+${t} seit ${e}`,keinStern:"Noch kein Stern.",keinSternMehr:"Sobald der erste kommt, zündet er hier.",keinRepo:"Noch kein Repo.",keinRepoMehr:"Die Sternwarte hat noch keine Liste von GitHub. Der Stand der Quellen steht unten.",ersterZuendet:t=>`Der erste Stern zündet am ${t}.`,in30:t=>`${t} in 30 Tagen.`,sternNr:(t,e)=>`Stern Nr. ${t} von ${e}`,sternKurz:t=>`Stern Nr. ${t}`,sternKonto:t=>`Stern Nr. ${t} des Kontos`,meilenstein:"Meilenstein, deshalb heller",sternVon:t=>`Von ${t}.`,sternNamenlos:"Von wem er kam, nennt GitHub der Sternwarte nicht.",sternTasten:"N und P: nächster und voriger Stern.",lichtAlt:t=>`Dieses Licht ist ${t} alt.`,nochNicht:"Dieser Stern ist noch nicht entzündet.",licht:"Licht",alt:t=>`${t} alt`,gesehen:t=>`zuerst gesehen ${t}`,nurTag:"nur der Tag ist bekannt",kern:t=>`<b>Kern</b> · die Summe: ${t} Sterne. Zier, kein einzelner Stern.`,repoLeer:"Dieses Repo hat noch keinen Stern.",repoNochNicht:"Dieses Repo gibt es zu diesem Zeitpunkt noch nicht.",woche:(t,e)=>`${t} in 7 Tagen, üblich ${e<.75?"ist weniger als einer":e<1.5?"ist etwa einer":"sind etwa "+Fn(e,"de")} je Woche.`,wocheJung:t=>`${t} in 7 Tagen. Was üblich ist, zeigt sich erst nach ein paar Wochen.`,ersteWochen:"Die ersten Wochen.",besucherNichts:"Besucher: für diesen Zeitpunkt nichts aufgezeichnet.",besucher14:(t,e)=>`${t} Besucher in 14 Tagen (bis ${e}), als Staub um den Arm.`,nichtsUngewoehnlich:"Nichts Ungewöhnliches.",ruhig:"Ruhiger Himmel.",mehrLicht:"Etwas mehr Licht als sonst.",nichtsZuTun:"Nichts zu tun.",keinsStichtHeraus:"Kein einzelnes Repo sticht heraus.",meisteBei:(t,e)=>`Die meisten bei ${t}: ${Fn(e,"de")}.`,jetzt:"jetzt",zurueck:t=>`${t} zurück`,quellen:"Quellen",qFrisch:t=>`${t} frisch`,qAlleFrisch:"alle frisch",qKurzFrisch:"Quellen frisch",qGestoert:t=>`${t} gestört`,qGestoertN:t=>`${t} gestört`,qNichtFrisch:t=>`${t} nicht frisch`,hinweise:t=>t===1?"1 Hinweis":`${t} Hinweise`,qSchliessen:"Quellen und Hinweise schließen",schliessen:"Schließen",qTitel:"Stand der Quellen",qStand:t=>`Letzter gelungener Abruf überhaupt: ${t}.`,hTitel:"Hinweise",hKeine:"Nichts Auffälliges. Alle Frühwarnregeln sind ruhig.",schwere:{critical:"Dringend",warning:"Handeln",notice:"Hinweis",chance:"Chance"},zurueckKnopf:"Zurück",ganzerHimmel:"Ganzer Himmel",vonAnfang:"Von Anfang an",anhalten:"Anhalten",tabelleZu:"Tabelle schließen",tabTitel:"Repos im Vergleich, Stand jetzt",tabRepo:"Repo",tabAlle:"Alle zusammen",tabKopf:["Sterne","neu in 7 T.","Besucher, 7 T.","Aufrufe, 7 T.","Kloner, 7 T.","Downloads","PyPI, 30 T.","Stern-Quote, 14 T.","Issues","PRs","Forks","Beobachter","letztes Release"],tabFuss:t=>`Besucher, Aufrufe und Kloner: Summe der 7 Tage bis ${t} (UTC); wer an zwei Tagen kommt, zählt zweimal. Pfeile: gegenüber den 7 Tagen davor. Klone enthalten CI und Bots. Stern-Quote: neue Sterne je 100 Besucher. Ein Strich heißt unbekannt, nicht null.`,ciRot:t=>`CI rot: ${t}`,diag:(t,e,n,i,s,r,a,o,l)=>`Bildzeit ${t} ms · p95 ${e} ms
Stufe ${n} · ${i} Zeichenaufrufe
${s} Sterne gezeichnet · ${r} in den Daten
Zier: ${a} Nebelwolken, ${o} Dunkelwolken, ${l} ferne Punkte`,ohneGl:"Dieses Gerät bietet kein WebGL 2. Du siehst ein gezeichnetes Standbild; Sätze, Ring und Tabelle gelten unverändert.",legende:"Punkt = ein GitHub-Stern · frisch<i></i>alt<br>Staub = Besucher · Nebel und Kern sind Zier",kornJe:t=>` · 1 Korn = ${t} Besucher`,sprache:"English",demoTitel:"Demo: der Sprung von gestern",demoText:"Alle Repos und Zahlen hier sind erfunden. Die echte Sternwarte läuft auf deinem eigenen Server: Sie bewahrt die Besucherzahlen deiner GitHub-Repos länger auf als die 14 Tage von GitHub, zeigt jeden Stern und sucht, was einen Sprung ausgelöst hat.",demoZu:"Demo-Zeitpunkte schließen",moment:{ruhig:"ruhiger Tag",offen:"Ursache offen",jetzt:"erste Spur",spaeter:"letzter Stand"},hilfeZu:"Hilfe schließen",hilfe:t=>`<h2>Was man sieht</h2>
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
 <p>Pfeile: ein Tag · mit Umschalt: eine Stunde · mit Alt: nächste Kerbe · J: jetzt<br>1 bis 9: Repo · Pfeil auf und ab: blättern · E: Sprung aus der Nähe · N und P: Stern vor, zurück · Esc: zurück<br>G V C S B H U W: Ansichten (U Umlauf, W Erwähnungen) · T: Tabelle · Leertaste: Zeitreise · A: Aufnahme · L: Sprache · Q: Qualität · D: Messwerte</p></div>`:""}`},en:{ansicht:{himmel:"Galaxy",verlauf:"Growth",anteile:"Shares",stunden:"Hours",besucher:"Visitors",herkunft:"Origin",umlauf:"Orbit",erw:"Mentions"},stufe:{offen:"cause open",moeglich:"possible",wahrscheinlich:"probable",gestuetzt:"well supported"},neueSterne:t=>t===1?"One new star":t===0?"No new star":`${Fn(t,"en")} new stars`,etwa:t=>t<.75?"less than one":"about "+Fn(t,"en"),privat:"private",demodaten:"Demo data",demoKnopf:"Demo<span>: all data invented</span>",demoCode:"Code and guide on GitHub",unterDemo:t=>`invented stars · ${t} invented repositories`,unterAlle:t=>`stars on GitHub · ${t===1?"1 repository":t+" repositories"}`,unterRepo:(t,e)=>`stars · ${t} · first star ${e}`,unterRepoKurz:t=>`stars · ${t}`,unterRepoLeer:t=>`stars · ${t} · none yet`,unterSprung:(t,e)=>`new stars · ${t} · since ${e}`,kapitelErster:t=>`<b>${t}</b> gets the first star.`,kapitelRepo:t=>`<b>${t}</b> joins.`,kapitelInnen:"The beginning lies inside, today grows outside.",kapitelArm:"A new arm, a new repository.",kapitelTausend:"The <b>thousandth</b> star.",kapitelBesucher:"From here on Sternwarte counts <b>visitors</b> too.",kapitelDavor:"Before that: unknown, not zero.",kapitelSprung:(t,e,n)=>`<b>${t} lights up:</b> from ${e} to ${n} in one day.`,kapitelWarum:"Why? The scene shows it.",sprungSatz:(t,e,n)=>`<b>${t}:</b> ${e} new stars in ${n===1?"one day":n+" days"}.`,ueblichWaren:t=>`About ${t} a week ${t===1?"was":"were"} usual.`,offenDamals:'<b class="st-offen">Cause open.</b> Mentions were not recorded then, so it can no longer be checked.',offenNahe:t=>`<b class="st-offen">Cause open.</b> ${t===1?"One mention dates":t+" mentions date"} from these days: nearness in time, no proof.`,offenNichts:'<b class="st-offen">Cause open.</b> No mention from these days was found.',offenNie:'<b class="st-offen">Cause open.</b> No mention has been recorded so far.',offenJetzt:'<b class="st-offen">Cause open.</b> No mention from these hours was found.',offenMarke:"a glow without a body,<br>no source found",sprungNah:(t,e,n)=>`From ${t} to ${e} in one day. ${n<=1?"One a week at most was":"About "+Math.round(n)+" a week were"} usual.`,sprungFern:(t,e,n)=>`<b>${t}:</b> ${e===1?"one new star":e+" new stars"} since ${n}.`,gestuetzt:(t,e,n,i)=>`<b class="st-gestuetzt">Well supported:</b> ${Fn(t,"en")} of ${Fn(e,"en")} visitors in 14 days came through ${n}, published ${i}.`,wahrscheinlich:(t,e,n,i)=>`<b class="st-wahrscheinlich">Probably</b> ${t}, ${e}. ${n} ${n===1?"star":"stars"} came after it, ${i} before.`,wahrscheinlichNah:(t,e)=>`<b class="st-wahrscheinlich">Probably</b> ${t}, ${e}. No proof, but a trace.`,moeglich:(t,e,n,i)=>`<b class="st-moeglich">Possible:</b> ${t}, ${e}. ${n} ${n===1?"star":"stars"} came after it, ${i} before.`,dagegenReichweite:"Against it: reach unknown.",naehe:"Nearness in time, no proof. Only you can confirm it.",spurWahrscheinlich:(t,e,n,i)=>`<b class="st-wahrscheinlich">Probably</b> ${t}, ${e}. ${n} ${n===1?"star":"stars"} recorded after it, ${i} before.`,spurMoeglich:(t,e,n,i)=>`<b class="st-moeglich">Possible:</b> ${t}, ${e}. ${n} ${n===1?"star":"stars"} recorded after it, ${i} before.`,spurGestuetzt:(t,e,n,i,s)=>`<b class="st-gestuetzt">Well supported:</b> ${t}, ${e}. ${Fn(n,"en")} of ${Fn(i,"en")} visitors in 14 days came through ${s}.`,spurKanal:(t,e,n,i)=>`<b class="st-offen">Cause open.</b> ${Fn(e,"en")} visitors came through ${t} in 14 days, from which post is unknown. ${n} is possible too, ${i}.`,zumPost:"Show the post",zurErwaehnung:"Show the mention",ohneZeit:t=>`${t===1?"One more star":t+" more stars"} that day without a known time.`,argGestuetzt:(t,e,n)=>`${Fn(t,"en")} of ${Fn(e,"en")} visitors came through it.<br>Against it: ${n===1?"one star was":n+" stars were"} already there.`,argZeit:(t,e)=>`${t} ${t===1?"star":"stars"} after, ${e} before.`,argOhneBesucher:"Against it: no visitors from there are on record.",argWenigBesucher:t=>`Against it: only ${Fn(t,"en")} visitors from there in 14 days.`,davor:t=>`${t} before`,danach:t=>`${t} after`,imSchatten:"in the shadow",imLicht:"in the light · nearness in time, no proof",uhr:"h",seit:(t,e)=>`+${t} since ${e}`,keinStern:"No star yet.",keinSternMehr:"As soon as the first one comes, it lights up here.",keinRepo:"No repository yet.",keinRepoMehr:"Sternwarte has no list from GitHub yet. The state of the sources is below.",ersterZuendet:t=>`The first star lights up on ${t}.`,in30:t=>`${t} in 30 days.`,sternNr:(t,e)=>`star no. ${t} of ${e}`,sternKurz:t=>`star no. ${t}`,sternKonto:t=>`star no. ${t} of the account`,meilenstein:"a milestone, hence brighter",sternVon:t=>`By ${t}.`,sternNamenlos:"GitHub does not tell Sternwarte who gave it.",sternTasten:"N and P: next and previous star.",lichtAlt:t=>`This light is ${t} old.`,nochNicht:"This star has not lit up yet.",licht:"light",alt:t=>`${t} old`,gesehen:t=>`first seen ${t}`,nurTag:"only the day is known",kern:t=>`<b>Core</b> · the sum: ${t} stars. Decoration, not a single star.`,repoLeer:"This repository has no star yet.",repoNochNicht:"This repository does not exist yet at this moment.",woche:(t,e)=>`${t} in 7 days; ${e<.75?"less than one":e<1.5?"about one":"about "+Fn(e,"en")} a week is usual.`,wocheJung:t=>`${t} in 7 days. What is usual shows only after a few weeks.`,ersteWochen:"The first weeks.",besucherNichts:"Visitors: nothing recorded for this moment.",besucher14:(t,e)=>`${t} visitors in 14 days (up to ${e}), as dust around the arm.`,nichtsUngewoehnlich:"Nothing unusual.",ruhig:"A quiet sky.",mehrLicht:"A little more light than usual.",nichtsZuTun:"Nothing to do.",keinsStichtHeraus:"No single repository stands out.",meisteBei:(t,e)=>`Most of them at ${t}: ${Fn(e,"en")}.`,jetzt:"now",zurueck:t=>`${t} back`,quellen:"Sources",qFrisch:t=>`${t} fresh`,qAlleFrisch:"all fresh",qKurzFrisch:"Sources fresh",qGestoert:t=>`${t} failing`,qGestoertN:t=>`${t} failing`,qNichtFrisch:t=>`${t} not fresh`,hinweise:t=>t===1?"1 warning":`${t} warnings`,qSchliessen:"Close sources and warnings",schliessen:"Close",qTitel:"State of the sources",qStand:t=>`Last successful fetch of all: ${t}.`,hTitel:"Warnings",hKeine:"Nothing unusual. All early-warning rules are quiet.",schwere:{critical:"Urgent",warning:"Act",notice:"Notice",chance:"Chance"},zurueckKnopf:"Back",ganzerHimmel:"Whole sky",vonAnfang:"From the start",anhalten:"Stop",tabelleZu:"Close table",tabTitel:"Repositories compared, as of now",tabRepo:"Repository",tabAlle:"All together",tabKopf:["Stars","new in 7 d","Visitors, 7 d","Views, 7 d","Cloners, 7 d","Downloads","PyPI, 30 d","Star rate, 14 d","Issues","PRs","Forks","Watchers","Last release"],tabFuss:t=>`Visitors, views and cloners: sum of the 7 days up to ${t} (UTC); someone who comes on two days counts twice. Arrows: against the 7 days before. Clones include CI and bots. Star rate: new stars per 100 visitors. A dash means unknown, not zero.`,ciRot:t=>`CI failing: ${t}`,diag:(t,e,n,i,s,r,a,o,l)=>`Frame time ${t} ms · p95 ${e} ms
Level ${n} · ${i} draw calls
${s} stars drawn · ${r} in the data
Decoration: ${a} nebulae, ${o} dark clouds, ${l} distant points`,ohneGl:"This device offers no WebGL 2. You see a drawn still image; sentences, wheel and table hold as they are.",legende:"Point = one GitHub star · fresh<i></i>old<br>Dust = visitors · nebula and core are decoration",kornJe:t=>` · 1 grain = ${t} visitors`,sprache:"Deutsch",demoTitel:"Demo: yesterday's jump",demoText:"All repositories and figures here are invented. The real Sternwarte runs on your own server: it keeps the traffic of your GitHub repositories longer than the 14 days GitHub does, shows every star, and looks for what set off a jump.",demoZu:"Close the demo moments",moment:{ruhig:"a quiet day",offen:"cause open",jetzt:"first trace",spaeter:"latest state"},hilfeZu:"Close help",hilfe:t=>`<h2>What you see</h2>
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
 <p>Arrows: one day · with Shift: one hour · with Alt: next notch · J: now<br>1 to 9: repository · arrow up and down: browse · E: the jump up close · N and P: next and previous star · Esc: back<br>G V C S B H U W: views (U orbit, W mentions) · T: table · space: time travel · A: capture · L: language · Q: quality · D: measurements</p></div>`:""}`}};var Bn=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),yu={de:{alle:"alle Repos",unbekannt:"unbekannt",nochNicht:"noch nicht",neueSterne:t=>t===1?"1 neuer Stern":`${Bn(t,"de")} neue Sterne`,umMitternacht:(t,e)=>`<b>${t}</b>${e?"":" um Mitternacht"}`,sterneFett:(t,e)=>`<b>${t}</b> ${e===1?"Stern":"Sterne"}`,davor:(t,e)=>`<b>${t} davor</b>${e?"":"<br>im Schatten"}`,danach:(t,e)=>`<b>${t} danach</b>${e?"":" im Licht<br>zeitliche Nähe, kein Beweis"}`,offen:t=>`<b>Ursache offen.</b>${t?"<br>":" "}Noch keine Erwähnung${t?"<br>":" "}gefunden.`,spaeter:t=>t?"später:<br>noch nicht<br>geschehen":"später: noch nicht geschehen",bisKein:(t,e)=>`Bis ${t}${e?"<br>":" "}kein neuer Stern.`,keinAmTag:t=>`Kein neuer Stern${t?"<br>":" "}an diesem Tag.`,gemessen:"Gemessen, nicht geschätzt.",letzter:(t,e)=>`Der letzte kam ${t}${e?", "+e:""}.`,nurOhneZeit:(t,e)=>`<b>${t===1?"1 neuer Stern":Bn(t,"de")+" neue Sterne"}${e?"<br>":" "}ohne bekannte Uhrzeit.</b><br>GitHub nennt nur den Tag.`,liesStd:(t,e)=>t?`<b>${e}.</b> Jede Stufe ist ein Stern.`:"<b>Der Tag über dem Rad.</b> Jeder Stern steht über seiner Uhrzeit, jeder neue eine Stufe weiter außen. Seine Spur läuft bis zum Ablesestrich.",liesOhneZeit:(t,e)=>(t===e?t===1?"Seine Uhrzeit ist nicht bekannt":`Alle ${Bn(t,"de")} ohne bekannte Uhrzeit`:`${Bn(t,"de")} der ${Bn(e,"de")} neuen Sterne ohne bekannte Uhrzeit`)+": GitHub nennt nur den Tag.",fern:(t,e,n,i)=>n?`Dahinter: die Galaxie,<br>${t} ${e===1?"Stern":"Sterne"}`:e===0?"Dahinter, fern: die Galaxie":i==="frueher"?`Dahinter, fern: die Galaxie<br>mit ${e===1?"einem Stern":t+" Sternen"} von früher`:e===1?`Dahinter, fern: die Galaxie<br>mit einem ${i==="aelter"?"älteren":"übrigen"} Stern`:`Dahinter, fern: die Galaxie<br>mit ihren ${t} ${i==="aelter"?"älteren":"übrigen"} Sternen`,zeigSpaeter:t=>`${t} · noch nicht geschehen`,zeigStd:(t,e,n,i,s)=>`${t} · <b>${e}</b> ${n===1?"Stern":"Sterne"} · ${i?"+"+Bn(i,"de")+" seit Mitternacht":"noch kein neuer"}${s?` · ${Bn(s,"de")} ohne Uhrzeit nicht mitgezählt`:""}`,kopfStd:(t,e,n)=>`${t===1?"neuer Stern":"neue Sterne"} am ${e} · ${n}`,tabStdTitel:(t,e)=>`Neue Sterne am ${t}, ${e}`,tabStdKopf:["Uhrzeit","Stern Nr."],tabZu:(t,e)=>`zu ${t}, ${e}`,davorWort:"davor",danachWort:"danach",tabOhneZeit:t=>`${t===1?"1 Stern":Bn(t,"de")+" Sterne"} ohne bekannte Uhrzeit: GitHub nennt nur den Tag.`,fehlt:(t,e)=>`<b>${t} unbekannt</b>${e?"":"<br>kein Abruf"}`,weg:(t,e,n)=>`<b>${t}${e?" bis "+e:""}${n?"<br>":" "}noch unterwegs</b><br>${n?"kommt am Folgetag":"erwartet am Folgetag"}`,nix:t=>`<b>Für diesen Zeitpunkt sind keine${t?"<br>":" "}Besucher aufgezeichnet.</b><br>Unbekannt, nicht null.`,nixNie:t=>`<b>Noch keine Besucher${t?"<br>":" "}aufgezeichnet.</b><br>Unbekannt, nicht null.`,liesBes:(t,e)=>t?`<b>Ein Strahl je Tag,</b> ein Korn je ${e===1?"Besucher":Bn(e,"de")+" Besucher"}.`:`<b>Ein Strahl je Tag, ein Korn je ${e===1?"Besucher":Bn(e,"de")+" Besucher"}.</b> Die Farbe ist das Repo. Die Punkte an der Spitze sind die neuen Sterne des Tages.`,liesFehlt:t=>`${Bn(t,"de")} der gezeigten Tage sind unbekannt: kein Abruf, nicht null.`,liesNie:"<b>Noch keine Besucherzahlen aufgezeichnet.</b> Die Sternwarte hat von GitHub noch keine erhalten. Das ist keine Null: Es wurde nichts gezählt, also ist die Zahl unbekannt.",kopfJetztUnbekannt:"Besucher: für diesen Zeitpunkt unbekannt",kopfNie:"Besucher: noch nichts aufgezeichnet",kopfBes:(t,e,n,i)=>`${t===1?"Besucher am "+e:`Besucher in ${t} Tagen bis ${e}`}${i?`, ${i===1?"1 Tag":i+" Tage"} davon unbekannt`:""} · ${n}`,zeigFehlt:"<b>unbekannt</b>, kein Abruf",zeigVor:"vor der Aufzeichnung",zeigZukunft:"liegt in der Zukunft",zeigWeg:"<b>noch unterwegs</b>",zeigBes:(t,e)=>`<b>${t}</b> Besucher`,tabBesTitel:t=>`Besucher je Tag, ${t}`,tabBesKopf:["Tag","Besucher","neue Sterne"],tabWeg:"noch unterwegs",tabFehlt:"unbekannt, kein Abruf",tabVor:"vor der Aufzeichnung",tabBesFuss:(t,e)=>`Aufgezeichnet seit ${t}, davor unbekannt. Tagessummen eindeutiger Besucher laut GitHub, keine Einzelpersonen über mehrere Tage. Unbekannte Tage sind nie 0.${e?` Seither ${e===1?"ist 1 Tag":"sind "+Bn(e,"de")+" Tage"} unbekannt: kein Abruf.`:""}`,tabBesNie:"Noch keine Besucherzahlen aufgezeichnet: Die Sternwarte hat von GitHub noch keine erhalten. Das ist unbekannt, nicht null."},en:{alle:"all repositories",unbekannt:"unknown",nochNicht:"not yet",neueSterne:t=>t===1?"1 new star":`${Bn(t,"en")} new stars`,umMitternacht:(t,e)=>`<b>${t}</b>${e?"":" at midnight"}`,sterneFett:(t,e)=>`<b>${t}</b> ${e===1?"star":"stars"}`,davor:(t,e)=>`<b>${t} before</b>${e?"":"<br>in the shadow"}`,danach:(t,e)=>`<b>${t} after</b>${e?"":" in the light<br>nearness in time, no proof"}`,offen:t=>`<b>Cause open.</b>${t?"<br>":" "}No mention${t?"<br>":" "}found yet.`,spaeter:t=>t?"later:<br>has not<br>happened yet":"later: has not happened yet",bisKein:(t,e)=>`No new star${e?"<br>":" "}up to ${t}.`,keinAmTag:t=>`No new star${t?"<br>":" "}on this day.`,gemessen:"Measured, not estimated.",letzter:(t,e)=>`The last one came on ${t}${e?", "+e:""}.`,nurOhneZeit:(t,e)=>`<b>${t===1?"1 new star":Bn(t,"en")+" new stars"}${e?"<br>":" "}without a known time of day.</b><br>GitHub names only the day.`,liesStd:(t,e)=>t?`<b>${e}.</b> Each step is one star.`:"<b>The day above the wheel.</b> Each star stands above its time of day, each new one a step further out. Its trace runs to the reading line.",liesOhneZeit:(t,e)=>(t===e?t===1?"Its time of day is not known":`All ${Bn(t,"en")} without a known time of day`:`${Bn(t,"en")} of the ${Bn(e,"en")} new stars without a known time of day`)+": GitHub names only the day.",fern:(t,e,n,i)=>n?`Behind: the galaxy,<br>${t} ${e===1?"star":"stars"}`:e===0?"Behind, far away: the galaxy":i==="frueher"?`Behind, far away: the galaxy<br>with ${e===1?"one star":t+" stars"} from earlier`:e===1?`Behind, far away: the galaxy<br>with one ${i==="aelter"?"older":"other"} star`:`Behind, far away: the galaxy<br>with its ${t} ${i==="aelter"?"older":"other"} stars`,zeigSpaeter:t=>`${t} · has not happened yet`,zeigStd:(t,e,n,i,s)=>`${t} · <b>${e}</b> ${n===1?"star":"stars"} · ${i?"+"+Bn(i,"en")+" since midnight":"no new one yet"}${s?` · ${Bn(s,"en")} without a time of day not counted`:""}`,kopfStd:(t,e,n)=>`${t===1?"new star":"new stars"} on ${e} · ${n}`,tabStdTitel:(t,e)=>`New stars on ${t}, ${e}`,tabStdKopf:["Time","Star no."],tabZu:(t,e)=>`relative to ${t}, ${e}`,davorWort:"before",danachWort:"after",tabOhneZeit:t=>`${t===1?"1 star":Bn(t,"en")+" stars"} without a known time of day: GitHub names only the day.`,fehlt:(t,e)=>`<b>${t} unknown</b>${e?"":"<br>not fetched"}`,weg:(t,e,n)=>`<b>${t}${e?" to "+e:""}${n?"<br>":" "}still on ${e?"their":"its"} way</b><br>${n?"comes the next day":"expected the following day"}`,nix:t=>`<b>No visitors are recorded${t?"<br>":" "}for this moment.</b><br>Unknown, not zero.`,nixNie:t=>`<b>No visitors${t?"<br>":" "}recorded yet.</b><br>Unknown, not zero.`,liesBes:(t,e)=>t?`<b>One ray per day,</b> one grain per ${e===1?"visitor":Bn(e,"en")+" visitors"}.`:`<b>One ray per day, one grain per ${e===1?"visitor":Bn(e,"en")+" visitors"}.</b> The colour is the repository. The points at the tip are the new stars of that day.`,liesFehlt:t=>`${Bn(t,"en")} of the days shown are unknown: not fetched, not zero.`,liesNie:"<b>No visitor figures recorded yet.</b> Sternwarte has not received any from GitHub so far. That is not zero: nothing was counted, so the figure is unknown.",kopfJetztUnbekannt:"visitors: unknown for this moment",kopfNie:"visitors: nothing recorded yet",kopfBes:(t,e,n,i)=>`${t===1?"visitors on "+e:`visitors in ${t} days up to ${e}`}${i?`, ${i===1?"1 day":i+" days"} of them unknown`:""} · ${n}`,zeigFehlt:"<b>unknown</b>, not fetched",zeigVor:"before recording began",zeigZukunft:"lies in the future",zeigWeg:"<b>still on its way</b>",zeigBes:(t,e)=>`<b>${t}</b> ${e===1?"visitor":"visitors"}`,tabBesTitel:t=>`Visitors per day, ${t}`,tabBesKopf:["Day","Visitors","New stars"],tabWeg:"still on its way",tabFehlt:"unknown, not fetched",tabVor:"before recording began",tabBesFuss:(t,e)=>`Recorded since ${t}, unknown before that. Daily sums of unique visitors as GitHub reports them, not individual people across several days. Unknown days are never 0.${e?` Since then ${e===1?"1 day is":Bn(e,"en")+" days are"} unknown: not fetched.`:""}`,tabBesNie:"No visitor figures recorded yet: Sternwarte has not received any from GitHub so far. That is unknown, not zero."}};var an=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),_u={de:{alleRepos:"alle Repos",alle:"alle",zusammen:"zusammen",unbekannt:"unbekannt",keiner:"noch keiner",nochKeinStern:"noch kein Stern",prozent:t=>t===0?"0 %":t<1?"unter 1 %":Math.round(t)+" %",sprungMarke:(t,e)=>`<b>+${an(t,"de")}</b> in ${e===1?"einem Tag":e+" Tagen"}`,verlaufLiesKurz:"<b>Höhe = Sterne.</b> Abstand von der Mitte = Zeit. Jeder Arm steigt mit jedem Stern um eine Stufe.",verlaufLies:t=>`<b>Die Scheibe bleibt liegen.</b> Der Abstand von der Mitte ist die Zeit, wie in der Galaxie. Jeder Arm steigt mit jedem Stern um eine Stufe. Am Ende steht das Lot mit der Zahl${t?`, jede Kerbe sind ${an(t,"de")} Sterne`:""}.`,verlaufKopf:(t,e)=>`Sterne · ${t} · Verlauf seit ${e}`,verlaufKopfLeer:t=>`Sterne · ${t} · noch keiner`,verlaufZeig:(t,e,n)=>`<b>${t}</b> · ${e} · ${an(n,"de")} ${n===1?"Stern":"Sterne"}`,verlaufTitel:t=>`Sterne je Repo am ${t}`,verlaufSpalten:["Repo","Sterne","7 Tage","30 Tage","erster Stern"],verlaufFuss:"Die Zahlen sind die gezeichneten Punkte.",plusSeit:(t,e)=>`<b>+${an(t,"de")}</b> seit ${e}`,anteileLiesKurz:"<b>Fläche = Anzahl.</b> Jedes Repo ist eine eigene kleine Galaxie. Innen alt, außen frisch.",anteileLies:"<b>Jedes Repo ballt sich zu einer eigenen Galaxie.</b> Die Fläche ist die Zahl der Sterne, der Kreis misst sie. Innen liegen die ältesten, außen die frischen. Die Zahl steht darunter.",anteileKopf:t=>t===0?"Sterne · noch kein Repo":`Sterne · ${t===1?"1 Repo":t+" Repos"} · wem sie gehören`,anteileZeig:(t,e,n,i,s)=>`<b>${t}</b> · ${an(e,"de")} von ${n===1?"einem Stern":an(n,"de")+" Sternen"} · ${i} · ${s?"+"+an(s,"de"):"kein neuer"} in 30 Tagen`,anteileTitel:t=>`Anteile am ${t}`,anteileSpalten:["Repo","Sterne","Anteil","30 Tage"],anteileFuss:"Jede Zahl ist die Zahl der gezeichneten Punkte.",bindewort:" und ",zeitraum:(t,e)=>t===1?`am ${e}`:`in ${t} Tagen bis ${e}`,quelleWert:(t,e,n,i)=>`${e?"etwa ":""}${an(t,"de")}${n?"":" Besucher"} · ${i}`,besucherZahl:(t,e)=>`${e?"etwa ":""}${an(t,"de")}`,seitenKurz:t=>`<b>Meist angesehen:</b> ${t} Aufrufe`,seitenLang:(t,e)=>`<b>Wohin sie gingen</b> · Aufrufe je Seite, Liste der 14 Tage bis ${t}<br>${e}`,seitenUnbekannt:"<b>Wohin sie gingen:</b> für diesen Zeitpunkt unbekannt",seitenZeile:"Beliebte Seiten",seiteZeile:t=>`Beliebte Seite: ${t}`,aufrufe:t=>`${an(t,"de")} ${t===1?"Aufruf":"Aufrufe"}`,besucherN:t=>`${an(t,"de")} Besucher`,herkunftLiesKurz:t=>`<b>Je dicker der Strom, desto mehr Besucher.</b> Verteilt nach GitHubs 14-Tage-Liste je Repo; wer woher kam, ist nicht bekannt. ${t===0?"Dazu kein neuer Stern.":t===1?"Dazu ein neuer Stern. Von wem, ist nicht bekannt.":`Dazu ${an(t,"de")} neue Sterne. Von wem, ist nicht bekannt.`}`,herkunftLies:({je:t,sterne:e,unbekannt:n,unterwegs:i})=>`<b>Lichtströme laufen in die Arme ein.</b> Jedes Korn steht für ${t===1?"einen":"etwa "+an(t,"de")} Besucher. Je dicker der Strom, desto mehr kamen von dort. Verteilt nach GitHubs 14-Tage-Liste je Repo; wer woher kam, ist nicht bekannt.<br><br>`+(e===0?"In derselben Zeit kam kein neuer Stern.":e===1?"<b>Ein neuer Stern</b> aus derselben Zeit leuchtet heller. Von wem, ist nicht bekannt.":`<b>${an(e,"de")} neue Sterne</b> aus derselben Zeit leuchten heller. Von wem, ist nicht bekannt.`)+(n?n===1?" Ein Tag in diesem Zeitraum ist unbekannt (kein Abruf).":` ${n} Tage in diesem Zeitraum sind unbekannt (kein Abruf).`:"")+(i?` Der ${i} ist noch unterwegs.`:""),nixUnbekannt:"<b>Für diesen Zeitpunkt sind keine Besucher aufgezeichnet.</b><br>Unbekannt, nicht null.",nixNull:"<b>In diesen Tagen kam kein Besucher.</b><br>Gezählt, nicht unbekannt.",nixZuWenig:"<b>Zu wenige Besucher für einen Strom.</b><br>Die Zahl steht oben.",liesNie:"<b>Herkunft unbekannt.</b> Die Sternwarte hat bisher keine Besucher aufgezeichnet.",liesVor:t=>`<b>Herkunft unbekannt.</b> Die Sternwarte zählt Besucher erst seit dem ${t}.`,liesLuecke:"<b>Herkunft unbekannt.</b> Für diese Tage liegt kein Abruf vor.",liesNull:"<b>Kein Besucher in diesen Tagen.</b> Das ist gezählt, nicht unbekannt. Ohne Besucher gibt es keine Herkunft zu zeigen.",liesZuWenig:t=>`<b>Kein Strom zu zeichnen.</b> Ein Korn steht für etwa ${an(t,"de")} Besucher, hier waren es weniger. Woher sie kamen, lässt sich so nicht zeigen.`,herkunftKopf:(t,e,n)=>`Besucher${n?", gerundet,":""} ${t}${e?"<br>":" · "}woher sie kamen`,herkunftKopfOhne:t=>`Besucher ${t}`,herkunftKopfUnbekannt:"Herkunft: für diesen Zeitpunkt unbekannt",zeigQuelle:(t,e,n,i)=>`<b>${t}</b> · ${i?"etwa ":""}${an(e,"de")} von ${an(n,"de")} Besuchern`,zeigRepo:(t,e,n,i,s)=>`<b>${t}</b> nach ${e} · ${s?"etwa ":""}${an(n,"de")} von ${an(i,"de")} Besuchern`,herkunftTitel:(t,e,n)=>`Herkunft der Besucher, ${t}, ${e} bis ${n}`,herkunftTitelOhne:t=>`Herkunft der Besucher, ${t}`,herkunftSpalten:["Quelle","Besucher","Anteil"],herkunftFuss:({je:t,uebrige:e,unbekannt:n,seitenBis:i})=>`GitHub nennt Verweise als Liste über 14 Tage je Repo, nicht je Besucher. Die Tabelle verteilt die Besucher dieser Tage nach den Anteilen dieser Liste; wer woher kam, ist nicht bekannt. Besucher von Tagen außerhalb der Liste stehen bei »${e}«.`+(t===1?"":` Die Zahlen sind gerundet: Ein Korn im Bild steht für etwa ${an(t,"de")} Besucher.`)+(n?n===1?" Ein Tag im Zeitraum ist unbekannt (kein Abruf) und nicht mitgezählt.":` ${n} Tage im Zeitraum sind unbekannt (kein Abruf) und nicht mitgezählt.`:"")+(i?` Beliebte Seiten: GitHubs Liste der 14 Tage bis ${i} mit Aufrufen und Besuchern je Seite. Welche Quelle zu welcher Seite führte, ist nicht bekannt.`:" Beliebte Seiten: für diesen Zeitpunkt unbekannt.")},en:{alleRepos:"all repositories",alle:"all",zusammen:"together",unbekannt:"unknown",keiner:"none yet",nochKeinStern:"no star yet",prozent:t=>t===0?"0%":t<1?"under 1%":Math.round(t)+"%",sprungMarke:(t,e)=>`<b>+${an(t,"en")}</b> in ${e===1?"one day":e+" days"}`,verlaufLiesKurz:"<b>Height = stars.</b> Distance from the centre = time. Each arm rises one step with every star.",verlaufLies:t=>`<b>The disc stays flat.</b> The distance from the centre is time, as in the galaxy. Each arm rises one step with every star. At its end stands the plumb line with the figure${t?`; each notch is ${an(t,"en")} stars`:""}.`,verlaufKopf:(t,e)=>`stars · ${t} · growth since ${e}`,verlaufKopfLeer:t=>`stars · ${t} · none yet`,verlaufZeig:(t,e,n)=>`<b>${t}</b> · ${e} · ${an(n,"en")} ${n===1?"star":"stars"}`,verlaufTitel:t=>`Stars per repository on ${t}`,verlaufSpalten:["Repository","Stars","7 days","30 days","First star"],verlaufFuss:"The figures are the points drawn.",plusSeit:(t,e)=>`<b>+${an(t,"en")}</b> since ${e}`,anteileLiesKurz:"<b>Area = count.</b> Each repository is a small galaxy of its own. Old inside, fresh outside.",anteileLies:"<b>Each repository gathers into a galaxy of its own.</b> The area is the number of stars, the circle measures it. The oldest lie inside, the fresh ones outside. The figure stands below.",anteileKopf:t=>t===0?"stars · no repository yet":`stars · ${t===1?"1 repository":t+" repositories"} · whose they are`,anteileZeig:(t,e,n,i,s)=>`<b>${t}</b> · ${an(e,"en")} of ${an(n,"en")} ${n===1?"star":"stars"} · ${i} · ${s?"+"+an(s,"en"):"no new one"} in 30 days`,anteileTitel:t=>`Shares on ${t}`,anteileSpalten:["Repository","Stars","Share","30 days"],anteileFuss:"Each figure is the number of points drawn.",bindewort:" and ",zeitraum:(t,e)=>t===1?`on ${e}`:`in ${t} days up to ${e}`,quelleWert:(t,e,n,i)=>`${e?"about ":""}${an(t,"en")}${n?"":t===1?" visitor":" visitors"} · ${i}`,besucherZahl:(t,e)=>`${e?"about ":""}${an(t,"en")}`,seitenKurz:t=>`<b>Most viewed:</b> ${t} views`,seitenLang:(t,e)=>`<b>Where they went</b> · views per page, list of the 14 days up to ${t}<br>${e}`,seitenUnbekannt:"<b>Where they went:</b> unknown for this moment",seitenZeile:"Popular pages",seiteZeile:t=>`Popular page: ${t}`,aufrufe:t=>`${an(t,"en")} ${t===1?"view":"views"}`,besucherN:t=>`${an(t,"en")} ${t===1?"visitor":"visitors"}`,herkunftLiesKurz:t=>`<b>The thicker the stream, the more visitors.</b> Spread by GitHub's 14-day list per repository; which visitor came from where is not known. ${t===0?"No new star with them.":t===1?"One new star with them. From whom is not known.":`${an(t,"en")} new stars with them. From whom is not known.`}`,herkunftLies:({je:t,sterne:e,unbekannt:n,unterwegs:i})=>`<b>Streams of light run into the arms.</b> Each grain stands for ${t===1?"one visitor":"about "+an(t,"en")+" visitors"}. The thicker the stream, the more came from there. Spread by GitHub's 14-day list per repository; which visitor came from where is not known.<br><br>`+(e===0?"No new star came in the same time.":e===1?"<b>One new star</b> from the same time shines brighter. From whom is not known.":`<b>${an(e,"en")} new stars</b> from the same time shine brighter. From whom is not known.`)+(n?n===1?" One day in this period is unknown (not fetched).":` ${n} days in this period are unknown (not fetched).`:"")+(i?` ${i} is still on its way.`:""),nixUnbekannt:"<b>No visitors are recorded for this moment.</b><br>Unknown, not zero.",nixNull:"<b>No visitor came in these days.</b><br>Counted, not unknown.",nixZuWenig:"<b>Too few visitors for a stream.</b><br>The figure stands above.",liesNie:"<b>Origin unknown.</b> Sternwarte has not recorded any visitors so far.",liesVor:t=>`<b>Origin unknown.</b> Sternwarte has counted visitors only since ${t}.`,liesLuecke:"<b>Origin unknown.</b> These days were never fetched.",liesNull:"<b>No visitor in these days.</b> That is counted, not unknown. Without visitors there is no origin to show.",liesZuWenig:t=>`<b>No stream to draw.</b> One grain stands for about ${an(t,"en")} visitors, and there were fewer here. Where they came from cannot be shown this way.`,herkunftKopf:(t,e,n)=>`visitors${n?", rounded,":""} ${t}${e?"<br>":" · "}where they came from`,herkunftKopfOhne:t=>`visitors ${t}`,herkunftKopfUnbekannt:"Origin: unknown for this moment",zeigQuelle:(t,e,n,i)=>`<b>${t}</b> · ${i?"about ":""}${an(e,"en")} of ${an(n,"en")} visitors`,zeigRepo:(t,e,n,i,s)=>`<b>${t}</b> to ${e} · ${s?"about ":""}${an(n,"en")} of ${an(i,"en")} visitors`,herkunftTitel:(t,e,n)=>`Origin of visitors, ${t}, ${e} to ${n}`,herkunftTitelOhne:t=>`Origin of visitors, ${t}`,herkunftSpalten:["Source","Visitors","Share"],herkunftFuss:({je:t,uebrige:e,unbekannt:n,seitenBis:i})=>`GitHub names referrers as a list over 14 days per repository, not per visitor. The table spreads the visitors of those days by the shares of that list; which visitor came from where is not known. Visitors of days outside the list are in “${e}”.`+(t===1?"":` The figures are rounded: one grain in the picture stands for about ${an(t,"en")} visitors.`)+(n?n===1?" One day in the period is unknown (not fetched) and not counted.":` ${n} days in the period are unknown (not fetched) and not counted.`:"")+(i?` Popular pages: views and visitors per page according to GitHub, list of the 14 days up to ${i}. Which source led to which page is not known.`:" Popular pages: unknown for this moment.")}};var en=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),ao=(t,e)=>t<0?"−"+en(-t,e):"+"+en(t,e),wu={de:{bahn:{dl:"Releases",kl:"Klone",py:"PyPI"},grund:{vor:"nicht aufgezeichnet",fehlt:"unbekannt, kein Abruf",unterwegs:"noch unterwegs",gestoert:"unbekannt, PyPI ist gestört"},unbekannt:"unbekannt",alle:"alle Repos",nichtAufgezeichnet:"nicht aufgezeichnet",keinAbruf:"kein Abruf gelungen",ersteTage:"die ersten Tage sind noch unterwegs",pypiGestoert:"PyPI ist gestört",keinPaket:"kein Paket",keinPaketMehr:"also keine Zahl, nicht null",pyLang1:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Abruf":"Abrufe"} ${e===1?"an einem Tag":`in ${e} Tagen`}`,pyLang2:(t,e)=>`davon <b>${en(t,"de")}</b> (${e} %) mit bekanntem Betriebssystem`,pyLang3:(t,e)=>`Abrufe sind keine Menschen. Bis ${t}${e?' <u class="st-offen">Seither gestört.</u>':""}`,pyKurz1:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Abruf":"Abrufe"} bis ${e}`,pyKurz2:t=>`${t} % mit Betriebssystem`,klLang1:t=>`<b>${en(t,"de")}</b> Kloner in 7 Tagen`,klLang2:t=>`<b>${en(t,"de")}</b> ${t===1?"Klon":"Klone"}, einschließlich CI und Bots`,klLang3:t=>`Bis ${t} Etwa ein Tag Verzug ist normal.`,klKurz1:t=>`<b>${en(t,"de")}</b> Kloner in 7 T.`,klKurz2:t=>`mit CI und Bots · bis ${t}`,relKeines:"noch keines",relKeinesLang:"also keine Downloads zu zählen",relKeinesKurz:"also keine Downloads",dl:t=>`<b>${en(t,"de")}</b> ${t===1?"Download":"Downloads"}`,keinVergleich:"noch kein Vergleich",dl7:t=>`<b>${ao(t,"de")}</b> in 7 Tagen`,dl7Tab:t=>ao(t,"de"),dlNur:"Nur Installationsdateien. Nicht zu PyPI addieren.",issuesTitel:"Issues",prsTitel:"Pull Requests",issues:t=>`<b>${en(t,"de")}</b> ${t===1?"offenes Issue":"offene Issues"}`,issuesMind:(t,e,n)=>`mindestens <b>${en(t,"de")}</b> ${t===1?"offenes Issue":"offene Issues"}, Rest ${n}`,issuesMehr:(t,e)=>`, ${en(t,"de")} ${t===1?"Ring":"Ringe"} und ${en(e,"de")} weitere`,prs:(t,e)=>`<b>${en(t,"de")}</b> ${e?t===1?"PR":"PRs":t===1?"Pull Request":"Pull Requests"}`,prsMind:(t,e,n)=>`mindestens <b>${en(t,"de")}</b> ${e?t===1?"PR":"PRs":t===1?"Pull Request":"Pull Requests"}, Rest ${n}`,prsMehr:(t,e)=>`, ${en(t,"de")} ${t===1?"Raute":"Rauten"} und ${en(e,"de")} weitere`,stoerAb:t=>`<b>ab ${t} unbekannt</b>`,kopfLeer:"Umlauf · noch kein Repo",kopfVor:(t,e)=>`Umlauf · ${t} · vor dem ${e} nicht aufgezeichnet`,kopfKloner:(t,e)=>e?`Kloner in 7 Tagen · ${t}<br>mit CI und Bots · noch kein Release`:`Kloner in 7 Tagen · ${t} · mit CI und Bots · noch kein Release`,kopfDl:(t,e)=>e?`Downloads · ${t}<br>nur Installationsdateien`:`Downloads der Releases · ${t}`,kopfDlUnb:(t,e)=>e?`Downloads · ${t}<br>unbekannt, kein Abruf gelungen`:`Downloads der Releases · ${t} · unbekannt`,liesVor:t=>`<b>Unbekannt, nicht null.</b> Downloads, PyPI und Klone zeichnet die Sternwarte erst seit dem ${t} auf.`,liesEng:"<b>Drei Bahnen, drei Wege, das Projekt zu holen.</b> 30 Tage, ein Strich je Tag. Nichts wird addiert.",liesLang:"<b>Drei Bahnen, drei Wege, das Projekt zu holen.</b> Ein Strich je Tag, 30 Tage, oben am weißen Strich ist jetzt. Jede Bahn zählt etwas anderes und hat ihren eigenen Maßstab. Nichts wird addiert.<br><br><b>Hell</b> ist der engere Teil: Downloads, Kloner, Abrufe mit bekanntem Betriebssystem. <b>Blass</b> ist der Rest, oft CI, Scanner und Bots. Gestrichelt und leer heißt unbekannt. Die kleinen Ringe am Kern sind offene Issues, die Rauten Pull Requests.",zeigRelease:(t,e)=>`Release <b>${t}</b> von ${e}`,zeigDl:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Download":"Downloads"} der Releases${e?", bis jetzt":""}`,zeigKl:(t,e)=>`<b>${en(t,"de")}</b> Kloner, ${en(e,"de")} ${e===1?"Klon":"Klone"} · mit CI und Bots`,zeigPy:(t,e)=>`<b>${en(t,"de")}</b> ${t===1?"Abruf":"Abrufe"} von PyPI, ${en(e,"de")} mit bekanntem Betriebssystem`,tabTitel:(t,e)=>`Umlauf am ${t}, ${e}`,tabKopf:["Repo","Downloads der Releases","in 7 Tagen","PyPI, Abrufe in 30 Tagen","davon mit bekanntem Betriebssystem","Kloner in 7 Tagen","Klone in 7 Tagen","offene Issues","Pull Requests","letztes Release"],anteil:(t,e)=>`${en(t,"de")} (${e} %)`,keinRelease:"kein Release",keines:"keines",pyGestoertBis:t=>` (gestört, bis ${t})`,fuss:t=>`Downloads zählen nur Installationsdateien der Releases (ohne Prüfsummen und Signaturen) und sind nicht mit PyPI zu addieren. Abrufe von PyPI sind keine Menschen, ohne Betriebssystem sind es oft Scanner und Bots. Klone enthalten CI und Bots. Kloner sind Summen täglicher eindeutiger Werte. Klone hinken etwa einen Tag nach${t?` (Stand ${t})`:""}. Unbekannt ist nie 0.`,fussGekappt:(t,e)=>` Im Bild ist jeder Ring ein Issue und jede Raute ein Pull Request; gezeichnet sind höchstens ${t} Ringe und ${e} Rauten, die übrigen stehen nur als Zahl da.`},en:{bahn:{dl:"Releases",kl:"Clones",py:"PyPI"},grund:{vor:"not recorded",fehlt:"unknown, not fetched",unterwegs:"still on its way",gestoert:"unknown, PyPI is failing"},unbekannt:"unknown",alle:"all repositories",nichtAufgezeichnet:"not recorded",keinAbruf:"no fetch has succeeded",ersteTage:"the first days are still on their way",pypiGestoert:"PyPI is failing",keinPaket:"no package",keinPaketMehr:"so no figure, not zero",pyLang1:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"request":"requests"} in ${e===1?"one day":`${e} days`}`,pyLang2:(t,e)=>`<b>${en(t,"en")}</b> of them (${e}%) with a known operating system`,pyLang3:(t,e)=>`Requests are not people. Up to ${t}.${e?' <u class="st-offen">Failing since then.</u>':""}`,pyKurz1:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"request":"requests"} up to ${e}`,pyKurz2:t=>`${t}% with a known system`,klLang1:t=>`<b>${en(t,"en")}</b> ${t===1?"cloner":"cloners"} in 7 days`,klLang2:t=>`<b>${en(t,"en")}</b> ${t===1?"clone":"clones"}, including CI and bots`,klLang3:t=>`Up to ${t}. A delay of about a day is normal.`,klKurz1:t=>`<b>${en(t,"en")}</b> ${t===1?"cloner":"cloners"} in 7 d`,klKurz2:t=>`with CI and bots · up to ${t}`,relKeines:"none yet",relKeinesLang:"so there are no downloads to count",relKeinesKurz:"so no downloads",dl:t=>`<b>${en(t,"en")}</b> ${t===1?"download":"downloads"}`,keinVergleich:"no comparison yet",dl7:t=>`<b>${ao(t,"en")}</b> in 7 days`,dl7Tab:t=>ao(t,"en"),dlNur:"Installable files only. Do not add to PyPI.",issuesTitel:"Issues",prsTitel:"Pull requests",issues:t=>`<b>${en(t,"en")}</b> ${t===1?"open issue":"open issues"}`,issuesMind:(t,e,n)=>`at least <b>${en(t,"en")}</b> ${t===1?"open issue":"open issues"}, the rest ${n}`,issuesMehr:(t,e)=>`, ${en(t,"en")} ${t===1?"ring":"rings"} and ${en(e,"en")} more`,prs:(t,e)=>`<b>${en(t,"en")}</b> ${e?t===1?"PR":"PRs":t===1?"pull request":"pull requests"}`,prsMind:(t,e,n)=>`at least <b>${en(t,"en")}</b> ${e?t===1?"PR":"PRs":t===1?"pull request":"pull requests"}, the rest ${n}`,prsMehr:(t,e)=>`, ${en(t,"en")} ${t===1?"diamond":"diamonds"} and ${en(e,"en")} more`,stoerAb:t=>`<b>unknown from ${t}</b>`,kopfLeer:"Orbit · no repository yet",kopfVor:(t,e)=>`Orbit · ${t} · not recorded before ${e}`,kopfKloner:(t,e)=>e?`cloners in 7 days · ${t}<br>with CI and bots · no release yet`:`cloners in 7 days · ${t} · with CI and bots · no release yet`,kopfDl:(t,e)=>e?`downloads · ${t}<br>installable files only`:`downloads of the releases · ${t}`,kopfDlUnb:(t,e)=>e?`downloads · ${t}<br>unknown, no fetch has succeeded`:`downloads of the releases · ${t} · unknown`,liesVor:t=>`<b>Unknown, not zero.</b> Sternwarte has recorded downloads, PyPI and clones only since ${t}.`,liesEng:"<b>Three lanes, three ways to get the project.</b> 30 days, one stroke a day. Nothing is added up.",liesLang:"<b>Three lanes, three ways to get the project.</b> One stroke a day, 30 days, now is at the white line on top. Each lane counts something else and has its own scale. Nothing is added up.<br><br><b>Bright</b> is the narrower part: downloads, cloners, requests with a known operating system. <b>Pale</b> is the rest, often CI, scanners and bots. Dashed and empty means unknown. The small rings at the core are open issues, the diamonds pull requests.",zeigRelease:(t,e)=>`release <b>${t}</b> of ${e}`,zeigDl:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"download":"downloads"} of the releases${e?", so far":""}`,zeigKl:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"cloner":"cloners"}, ${en(e,"en")} ${e===1?"clone":"clones"} · with CI and bots`,zeigPy:(t,e)=>`<b>${en(t,"en")}</b> ${t===1?"request":"requests"} to PyPI, ${en(e,"en")} with a known operating system`,tabTitel:(t,e)=>`Orbit on ${t}, ${e}`,tabKopf:["Repository","Downloads of the releases","in 7 days","PyPI, requests in 30 days","of them with a known operating system","Cloners in 7 days","Clones in 7 days","Open issues","Pull requests","Last release"],anteil:(t,e)=>`${en(t,"en")} (${e}%)`,keinRelease:"no release",keines:"none",pyGestoertBis:t=>` (failing, up to ${t})`,fuss:t=>`Downloads count only the installable files of the releases (without checksums and signatures) and must not be added to PyPI. Requests to PyPI are not people; those without an operating system are often scanners and bots. Clones include CI and bots. Cloners are sums of daily unique values. Clones lag about a day behind${t?` (as of ${t})`:""}. Unknown is never 0.`,fussGekappt:(t,e)=>` In the picture each ring is one issue and each diamond one pull request; at most ${t} rings and ${e} diamonds are drawn, the others appear only as a figure.`}};var Kt=(t,e)=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,e==="de"?".":","),In=t=>({b:String(t)}),On=(t,...e)=>{let n=[];return t.forEach((i,s)=>{if(i&&n.push({t:i}),s>=e.length)return;let r=e[s];r==null||r===""||r===!1||(Array.isArray(r)?n.push(...r):typeof r=="object"?n.push(r):n.push({t:String(r)}))}),n},Mu={de:{links:"Zusammenfassung und Zeichen",lies:"Licht = gemessene zusätzliche Sterne und Besucher · Schweif = Reichweite · zeitliche Nähe, kein Beweis",urteil:{clear:{wort:"deutlich",lang:"Deutlicher Anstieg",warum:"Mehr, als der Zufall üblicherweise erklärt, und kein anderer bekannter Anlass von 3 Tagen davor bis 6 Tage danach."},shared:{wort:"geteilt",lang:"Anstieg, mehrere Anlässe",warum:"Mehr als üblich, aber von 3 Tagen davor bis 6 Tage danach gab es weitere Veröffentlichungen oder ein Release."},none:{wort:"kein Anstieg",lang:"Kein Anstieg erkennbar",warum:"Der Unterschied liegt im Rahmen der üblichen Schwankung."},early:{wort:"zu früh",lang:"Noch zu früh",warum:"Es fehlen noch Tage nach der Veröffentlichung."},no_baseline:{wort:"kein Vergleich",lang:"Kein Vergleich möglich",warum:"Zu wenige bekannte Tage davor, etwa weil das Repo zu jung war."},undated:{wort:"ohne Datum",lang:"Datum unbekannt",warum:"Der Eintrag bestand schon, als die Sternwarte zum ersten Mal suchte."}},zeichenAria:(t,e,n)=>`${t}, ${e}. ${n}. Als Filter setzen.`,ohneDatum:"ohne Datum",gruppeOhne:"Ohne Datum",gruppeVor:"Vor der Aufzeichnung",unbekannt:"unbekannt",wUndatiert:"Zeitpunkt unbekannt, deshalb kein Vergleich.",wFrueh:t=>`Noch zu früh: ${t} alt, es fehlen Tage danach.`,kFrueh:t=>`zu früh, ${t} alt`,wOhneVergleich:"Kein Vergleich möglich: zu wenige bekannte Tage davor oder danach.",kOhneVergleich:"kein Vergleich",wKein:t=>t==null?"Kein Anstieg erkennbar.":`Kein Anstieg erkennbar: +${Kt(t,"de")} Besucher liegen im üblichen Schwanken.`,kKein:"kein Anstieg",plusSterne:t=>`+${Kt(t,"de")} ${t===1?"Stern":"Sterne"}`,plusBesucher:t=>`+${Kt(t,"de")} Besucher`,wAnstieg:(t,e,n,i)=>On`${In(t.join(" und "))} in ${e===1?"einem Tag":e+" Tagen"}${n==="shared"?`, aber ${i===1?"ein anderes Ereignis":i+" andere Ereignisse"} in der Nähe.`:n==="sterne"?", Sterne im Üblichen.":n==="besucher"?", Besucher im Üblichen.":"."}`,reich:{github:t=>`${Kt(t,"de")} ${t===1?"Stern":"Sterne"} der Liste`,x:t=>`${Kt(t,"de")}-mal angezeigt`,punkte:t=>`${Kt(t,"de")} ${t===1?"Punkt":"Punkte"}`},kommentare:t=>t===1?"1 Kommentar":`${Kt(t,"de")} Kommentare`,fazitVor:t=>On`${In("Für diesen Zeitpunkt ist nichts bekannt.")} Die Sternwarte sucht Erwähnungen erst seit dem ${t}. Was davor geschah, lässt sich nicht nachprüfen.`,fazitNichts:"Noch keine Erwähnung gefunden.",fazitNichtsDann:"Für diesen Zeitpunkt ist keine Erwähnung bekannt.",fazitRepoLeer:"Für dieses Repo ist noch keine Erwähnung gefunden.",fazitKeinVergleich:"Für keine ist ein Vergleich möglich: ohne Datum, zu früh oder zu wenige bekannte Tage.",bei:t=>` bei ${t}`,fazitKlar:(t,e,n,i)=>On`${i?"Deutlicher Anstieg: ":"Ein deutlicher Anstieg folgte auf "}${t}${e?n?", ":" und ":""}${e}${n?` und ${n===1?"eine weitere":n+" weitere"}`:""}.`,fazitKeinKlar:(t,e)=>e?t?"Keine zeigt allein einen deutlichen Anstieg.":"Keine zeigt einen deutlichen Anstieg.":"Auf keine Erwähnung allein folgte ein deutlicher Anstieg.",fazitGeteilt:(t,e)=>`Bei ${t===1?"einer":t} ${e?"weiteren ":""}stieg etwas, aber mehrere Anlässe kommen in Frage.`,fazitOhne1:(t,e)=>On`Ohne erkennbaren Anstieg blieb ${In(t)}${e?` (${e})`:""}.`,fazitOhneN:(t,e,n)=>On`Ohne erkennbaren Anstieg blieben ${t}${e?On`, darunter ${In(e)} (${n})`:""}.`,zurListe:"Zur Liste",vorige:"Vorige",naechste:"Nächste",vorigeLang:"Vorige Erwähnung",naechsteLang:"Nächste Erwähnung",liste:"Liste",jeRepo:"Je Repo",filter:t=>t?`Filter · ${t}`:"Filter",filtern:"Filtern und sortieren",nachWirkung:"nach Wirkung",himmelGroesser:"Himmel größer",listeGroesser:"Liste größer",fRepo:"Repo",fAlle:"alle",fWirkung:"Wirkung",fJede:"jede",fSort:"Sortiert nach",fDatum:"Datum",fNachWirkung:"Wirkung",leerVor:t=>`Erwähnungen sucht die Sternwarte erst seit dem ${t}. Für diesen Zeitpunkt ist nichts bekannt, nicht null.`,leerFilter:"Kein Eintrag passt zu diesem Filter.",leerNichts:"Sobald die Sternwarte eine findet, steht sie hier.",leerSeitUnbekannt:"Seit wann die Sternwarte nach Erwähnungen sucht, ist nicht bekannt.",artikel:(t,e)=>`Erwähnung: ${t} nennt ${e}`,wo:(t,e,n)=>On`nennt ${t}${In(e)}${n}`,woUnbekannt:", Zeitpunkt unbekannt",woAm:(t,e,n,i)=>` am ${t} ${e}, ${n} ${i}`,woTag:(t,e)=>` am ${t} ${e}`,woGesehen:(t,e)=>` am ${t} ${e} (zuerst gesehen)`,zitatAuf:"„",zitatZu:"“",hWoche:"Woche davor und Tage danach",besucherJeTag:"Besucher je Tag",sterneJeTag:"Sterne je Tag",wUnterwegs:"noch unterwegs",wNichts:"keine Besucherzahlen aufgezeichnet",wVor:t=>`vor dem ${t} nicht aufgezeichnet`,wWenige:"zu wenige bekannte Tage",wZweiTage:"erst nach zwei vollständigen Tagen",mass:(t,e,n)=>On`${In(t)} in ${e===1?"einem Tag":e+" Tagen"} gegenüber der Woche davor · ${n?"mehr, als der Zufall meist bringt":"im üblichen Schwanken"}`,kurveText:(t,e,n)=>`${t?"Linie: Besucher je Tag. Punkte: Sterne.":"Balken: Sterne je Tag."} Senkrechter Strich: Tag der Erwähnung. Gepunktet: Mittel der Woche davor.${n?" Gestrichelter Rahmen: zu wenige bekannte Tage davor.":""}${e?" Kerben: andere Ereignisse.":""}`,hNah:"Auch in der Nähe",nahKein:"Kein anderes bekanntes Ereignis von 3 Tagen davor bis 6 Tage danach.",nahZaehlt:t=>`Die Auswertung zählt ${t===1?"ein anderes Ereignis":t+" andere Ereignisse"} von 3 Tagen davor bis 6 Tage danach.`,release:t=>`Release ${t}`,hNicht:"Nicht messbar",nSchickte:(t,e,n)=>`Wie viele Besucher dieser eine Eintrag brachte. ${t} schickte in 14 Tagen ${Kt(e,"de")} Besucher zu ${n}, alle Seiten dort zusammen.`,nVonDort:"Wie viele Besucher von dort kamen. GitHub nennt diese Quelle nicht einzeln.",nReichweite:"Die Reichweite der Quelle.",nEntstand:"Wann der Eintrag entstand. Bekannt ist, wann die Sternwarte ihn zuerst sah.",nUnterwegs:t=>`Besucher nach dem ${t}: noch unterwegs.`,nWer:"Wer von den Besuchern einen Stern gab.",zumEreignis:(t,e)=>`Zum Ereignis: ${t===1?"ein neuer Stern":Kt(t,"de")+" neue Sterne"} am ${e}`,quelleZeile:"Quelle: ",naehe:"Zeitliche Nähe, kein Beweis.",weiter:t=>t===1?"Die Erwähnung ansehen":t===2?"Beide Erwähnungen ansehen":"Die Erwähnungen ansehen",reposVor:t=>`Erwähnungen sucht die Sternwarte erst seit dem ${t}. Davor ist nichts bekannt.`,reposSumme:(t,e,n,i,s,r)=>On`${In(t===1?"1 neuer Stern":Kt(t,"de")+" neue Sterne")} seit dem ${e} in ${n===1?"einem Repo":n+" Repos"}: ${In(Kt(i,"de"))} nach genau einer Erwähnung, ${In(Kt(s,"de"))} mit mehreren möglichen Anlässen, ${In(Kt(r,"de"))} ohne Erwähnung in der Nähe.`,leg1:"nach einer Erwähnung",leg2:"mehrfach beansprucht, einmal gezählt",leg0:"ungeklärt",nErw:t=>t===1?"1 Erwähnung":`${Kt(t,"de")} Erwähnungen`,jeKeinStern:t=>`Kein neuer Stern seit dem ${t}.`,jeNeu:t=>On`${In(t===1?"1 neuer Stern":Kt(t,"de")+" neue Sterne")}: `,jeKeinerNach:"keiner in der Woche nach einer Erwähnung mit deutlichem Anstieg. Alle ungeklärt.",jeKeineErw:"keine Erwähnung bekannt. Alle ungeklärt.",jeEinzeln:(t,e)=>`${Kt(t,"de")} in der Woche nach ${e}.`,jeGeteilt:(t,e,n,i)=>`${Kt(t,"de")} in der Woche nach ${e.join(" und ")}${n?` und ${n===1?"einer weiteren":n+" weiteren"}`:""}${i?`, aber ${i===1?"ein weiteres Ereignis":i+" weitere Ereignisse"} im selben Zeitraum`:""}. Einmal gezählt.`,jeRest:t=>`${Kt(t,"de")} ungeklärt.`,besPlus:(t,e)=>On`Besucher: etwa ${In("+"+Kt(t,"de"))} über dem Üblichen in den Tagen nach ${e===1?"einer Erwähnung":e+" Erwähnungen"}.`,besEinzeln:t=>` Einzeln gerechnet wären es +${Kt(t,"de")}, überlappende Tage zählen einmal.`,besGemischt:" Darunter Tage mit mehreren möglichen Anlässen.",besKein:"Besucher: kein deutlicher Anstieg nach einer Erwähnung.",besOhne:"Besucher: keine Erwähnung, kein Vergleich.",skyQuelle:(t,e)=>`${t}${e>1?` · nennt ${e} Repos`:""}`,klammer:(t,e,n)=>On`${t?"Woche davor ":"danach "}${In(e)} ${n?"Besucher":"Sterne"} je Tag`,bahnZahl:(t,e,n)=>` ${Kt(t,"de")} von ${e===1?"1 Stern":Kt(e,"de")+" Sternen"}${n==null?"":`, +${Kt(n,"de")} Besucher`}`,kopfVor:"Erwähnungen: für diesen Zeitpunkt unbekannt",kopfHoch:(t,e,n,i,s)=>`${t===1?"Erwähnung":"Erwähnungen"}${e?" · "+e:""}${n?" · "+n:` · ${i} deutlich · ${s} geteilt`}`,kopfBreit:(t,e,n,i,s,r)=>`${t===1?"Erwähnung":"Erwähnungen"}${e?", gesucht seit dem "+e:""} · ${n||(i===1?"1 Repo":i+" Repos")}${s?" · nur "+s:` · ${r} mit deutlichem Anstieg`}`,tabTitel:(t,e)=>`Erwähnungen am ${t}${e?", "+e:""}`,tabKopf:["Quelle","Repo","Datum","Urteil","Besucher zusätzlich","Sterne zusätzlich","andere Ereignisse","Reichweite"],tabFuss:"Verglichen wird mit der Woche davor. Zeitliche Nähe, kein Beweis. Unbekannt ist nie 0."},en:{links:"Summary and signs",lies:"Light = extra stars and visitors measured · Tail = reach · nearness in time, no proof",urteil:{clear:{wort:"clear",lang:"Clear rise",warum:"More than chance usually explains, and no other known event from 3 days before to 6 days after."},shared:{wort:"shared",lang:"Rise, several events",warum:"More than usual, but there were other publications or a release from 3 days before to 6 days after."},none:{wort:"no rise",lang:"No rise visible",warum:"The difference is within the usual fluctuation."},early:{wort:"too early",lang:"Too early",warum:"Days after the publication are still missing."},no_baseline:{wort:"no comparison",lang:"No comparison possible",warum:"Too few known days before, for example because the repository was too young."},undated:{wort:"undated",lang:"Date unknown",warum:"The entry already existed when Sternwarte looked for the first time."}},zeichenAria:(t,e,n)=>`${t}, ${e}. ${n}. Set as filter.`,ohneDatum:"undated",gruppeOhne:"Undated",gruppeVor:"Before recording",unbekannt:"unknown",wUndatiert:"Moment unknown, so no comparison.",wFrueh:t=>`Too early: ${t} old, days after it are still missing.`,kFrueh:t=>`too early, ${t} old`,wOhneVergleich:"No comparison possible: too few known days before or after.",kOhneVergleich:"no comparison",wKein:t=>t==null?"No rise visible.":`No rise visible: +${Kt(t,"en")} ${t===1?"visitor is":"visitors are"} within the usual fluctuation.`,kKein:"no rise",plusSterne:t=>`+${Kt(t,"en")} ${t===1?"star":"stars"}`,plusBesucher:t=>`+${Kt(t,"en")} ${t===1?"visitor":"visitors"}`,wAnstieg:(t,e,n,i)=>On`${In(t.join(" and "))} in ${e===1?"one day":e+" days"}${n==="shared"?`, but ${i===1?"one other event":i+" other events"} nearby.`:n==="sterne"?", stars as usual.":n==="besucher"?", visitors as usual.":"."}`,reich:{github:t=>`${Kt(t,"en")} ${t===1?"star":"stars"} of the list`,x:t=>`shown ${Kt(t,"en")} ${t===1?"time":"times"}`,punkte:t=>`${Kt(t,"en")} ${t===1?"point":"points"}`},kommentare:t=>t===1?"1 comment":`${Kt(t,"en")} comments`,fazitVor:t=>On`${In("Nothing is known for this moment.")} Sternwarte has only been looking for mentions since ${t}. What happened before can no longer be checked.`,fazitNichts:"No mention found yet.",fazitNichtsDann:"No mention is known for this moment.",fazitRepoLeer:"No mention has been found for this repository yet.",fazitKeinVergleich:"None of them can be compared: undated, too early or too few known days.",bei:t=>` of ${t}`,fazitKlar:(t,e,n,i)=>On`${i?"Clear rise: ":"A clear rise followed "}${t}${e?n?", ":" and ":""}${e}${n?` and ${n===1?"one more":n+" more"}`:""}.`,fazitKeinKlar:(t,e)=>e?t?"None shows a clear rise on its own.":"None shows a clear rise.":"No mention alone was followed by a clear rise.",fazitGeteilt:(t,e)=>`After ${t===1?"one":t}${e?" more":""}, something rose, but several events come into question.`,fazitOhne1:(t,e)=>On`No rise was visible after ${In(t)}${e?` (${e})`:""}.`,fazitOhneN:(t,e,n)=>On`No rise was visible after ${t} of them${e?On`, among them ${In(e)} (${n})`:""}.`,zurListe:"To the list",vorige:"Previous",naechste:"Next",vorigeLang:"Previous mention",naechsteLang:"Next mention",liste:"List",jeRepo:"By repo",filter:t=>t?`Filter · ${t}`:"Filter",filtern:"Filter and sort",nachWirkung:"by verdict",himmelGroesser:"Larger sky",listeGroesser:"Larger list",fRepo:"Repository",fAlle:"all",fWirkung:"Verdict",fJede:"any",fSort:"Sorted by",fDatum:"Date",fNachWirkung:"Verdict",leerVor:t=>`Sternwarte has only been looking for mentions since ${t}. Nothing is known for this moment, which is not zero.`,leerFilter:"No entry matches this filter.",leerNichts:"As soon as Sternwarte finds one, it appears here.",leerSeitUnbekannt:"Since when Sternwarte has been looking for mentions is not known.",artikel:(t,e)=>`Mention: ${t} names ${e}`,wo:(t,e,n)=>On`names ${t}${In(e)}${n}`,woUnbekannt:", moment unknown",woAm:(t,e,n,i)=>` on ${t} ${e}, ${n} ${i}`,woTag:(t,e)=>` on ${t} ${e}`,woGesehen:(t,e)=>` on ${t} ${e} (first seen)`,zitatAuf:"“",zitatZu:"”",hWoche:"The week before and the days after",besucherJeTag:"Visitors per day",sterneJeTag:"Stars per day",wUnterwegs:"still on its way",wNichts:"no visitor figures recorded",wVor:t=>`not recorded before ${t}`,wWenige:"too few known days",wZweiTage:"only after two complete days",mass:(t,e,n)=>On`${In(t)} in ${e===1?"one day":e+" days"} compared with the week before · ${n?"more than chance usually gives":"within the usual fluctuation"}`,kurveText:(t,e,n)=>`${t?"Line: visitors per day. Points: stars.":"Bars: stars per day."} Vertical stroke: day of the mention. Dotted: mean of the week before.${n?" Dashed frame: too few known days before.":""}${e?" Notches: other events.":""}`,hNah:"Also nearby",nahKein:"No other known event from 3 days before to 6 days after.",nahZaehlt:t=>`The evaluation counts ${t===1?"one other event":t+" other events"} from 3 days before to 6 days after.`,release:t=>`Release ${t}`,hNicht:"Cannot be measured",nSchickte:(t,e,n)=>`How many visitors this one entry brought. ${t} sent ${Kt(e,"en")} ${e===1?"visitor":"visitors"} to ${n} in 14 days, all its pages together.`,nVonDort:"How many visitors came from there. GitHub does not name this source on its own.",nReichweite:"The reach of the source.",nEntstand:"When the entry was made. What is known is when Sternwarte first saw it.",nUnterwegs:t=>`Visitors after ${t}: still on their way.`,nWer:"Which of the visitors gave a star.",zumEreignis:(t,e)=>`To the jump: ${t===1?"one new star":Kt(t,"en")+" new stars"} on ${e}`,quelleZeile:"Source: ",naehe:"Nearness in time, no proof.",weiter:t=>t===1?"See the mention":t===2?"See both mentions":"See the mentions",reposVor:t=>`Sternwarte has only been looking for mentions since ${t}. Nothing is known before that.`,reposSumme:(t,e,n,i,s,r)=>On`${In(t===1?"1 new star":Kt(t,"en")+" new stars")} since ${e} in ${n===1?"one repository":n+" repositories"}: ${In(Kt(i,"en"))} after exactly one mention, ${In(Kt(s,"en"))} with several possible events, ${In(Kt(r,"en"))} with no mention nearby.`,leg1:"after one mention",leg2:"claimed more than once, counted once",leg0:"unexplained",nErw:t=>t===1?"1 mention":`${Kt(t,"en")} mentions`,jeKeinStern:t=>`No new star since ${t}.`,jeNeu:t=>On`${In(t===1?"1 new star":Kt(t,"en")+" new stars")}: `,jeKeinerNach:"none in the week after a mention with a clear rise. All unexplained.",jeKeineErw:"no mention known. All unexplained.",jeEinzeln:(t,e)=>`${Kt(t,"en")} in the week after ${e}.`,jeGeteilt:(t,e,n,i)=>`${Kt(t,"en")} in the week after ${e.join(" and ")}${n?` and ${n===1?"one more":n+" more"}`:""}${i?`, but ${i===1?"one more event":i+" more events"} in the same period`:""}. Counted once.`,jeRest:t=>`${Kt(t,"en")} unexplained.`,besPlus:(t,e)=>On`Visitors: about ${In("+"+Kt(t,"en"))} above the usual in the days after ${e===1?"one mention":e+" mentions"}.`,besEinzeln:t=>` Counted one by one it would be +${Kt(t,"en")}; overlapping days count once.`,besGemischt:" Among them days with several possible events.",besKein:"Visitors: no clear rise after a mention.",besOhne:"Visitors: no mention, no comparison.",skyQuelle:(t,e)=>`${t}${e>1?` · names ${e} repositories`:""}`,klammer:(t,e,n)=>On`${t?"week before ":"after "}${In(e)} ${n?"visitors":"stars"} per day`,bahnZahl:(t,e,n)=>` ${Kt(t,"en")} of ${e===1?"1 star":Kt(e,"en")+" stars"}${n==null?"":`, +${Kt(n,"en")} ${n===1?"visitor":"visitors"}`}`,kopfVor:"mentions: unknown for this moment",kopfHoch:(t,e,n,i,s)=>`${t===1?"mention":"mentions"}${e?" · "+e:""}${n?" · "+n:` · ${i} clear · ${s} shared`}`,kopfBreit:(t,e,n,i,s,r)=>`${t===1?"mention":"mentions"}${e?", looked for since "+e:""} · ${n||(i===1?"1 repository":i+" repositories")}${s?" · only "+s:` · ${r} with a clear rise`}`,tabTitel:(t,e)=>`Mentions on ${t}${e?", "+e:""}`,tabKopf:["Source","Repository","Date","Verdict","Extra visitors","Extra stars","Other events","Reach"],tabFuss:"The comparison is with the week before. Nearness in time, no proof. Unknown is never 0."}};var up={...xu,haupt:bu,rad:yu,raum:_u,umlauf:wu,erw:Mu},oo={de:{},en:{}};for(let[t,e]of Object.entries(up))oo.de[t]=e.de,oo.en[t]=e.en;var fp=(()=>{try{return localStorage.getItem("lang")}catch{return null}})(),dp=new URLSearchParams(location.hash.slice(1)).get("lang")||fp||navigator.language||"en",Gi=dp.toLowerCase().startsWith("de")?"de":"en";function Bl(){try{localStorage.setItem("lang",Gi==="de"?"en":"de")}catch{}let t=new URLSearchParams(location.hash.slice(1));t.delete("lang"),location.hash=t.toString(),location.reload()}function _(t,...e){let n=oo[Gi];for(let i of t.split("."))n=n==null?n:n[i];return n==null?t:typeof n=="function"?n(...e):n}var pp={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},bn=t=>String(t??"").replace(/[&<>"']/g,e=>pp[e]),er=t=>{try{let e=new URL(String(t));return e.protocol==="http:"||e.protocol==="https:"?e.href:null}catch{return null}},Er=t=>String(t).padStart(2,"0"),mp={de:["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."],en:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]}[Gi],Fl={de:["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"]}[Gi],lo=Gi==="de",ie={tag:t=>{let e=new Date(t);return lo?`${Er(e.getUTCDate())}.${Er(e.getUTCMonth()+1)}.${e.getUTCFullYear()}`:`${e.getUTCDate()} ${Fl[e.getUTCMonth()]} ${e.getUTCFullYear()}`},kurz:t=>{let e=new Date(t);return lo?`${Er(e.getUTCDate())}.${Er(e.getUTCMonth()+1)}.`:`${e.getUTCDate()} ${Fl[e.getUTCMonth()]}`},wt:t=>mp[new Date(t).getUTCDay()],uhr:t=>{let e=new Date(t);return`${Er(e.getUTCHours())}:${Er(e.getUTCMinutes())}`},monat:t=>{let e=new Date(t);return`${Fl[e.getUTCMonth()]} ${e.getUTCFullYear()}`},zahl:t=>String(Math.round(t)).replace(/\B(?=(\d{3})+(?!\d))/g,lo?".":","),komma:(t,e=1)=>t.toFixed(e).replace(".",lo?",":"."),dauer:t=>_("zeit.dauer",t)};var Su=[[.3,.55,1],[1,.64,.2],[1,.3,.48],[.14,.9,.72],[.66,.42,1],[.6,.86,1],[.54,1,.4]],Eu=64,Ln=[],_a=[[1,.52,.14],[.36,.6,1],[.18,.9,.74],[1,.36,.58],[.4,.42,.5]],ki=(t,e=1)=>`rgba(${t.map(n=>Math.round(Math.pow(n,.6)*255)).join(",")},${e})`,de=864e5,hn=36e5,jn=6e4;var Gn=t=>t?Date.parse(t.length===10?t+"T00:00:00Z":t):null;function Tu(t){return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var $l=t=>{let e=0;for(;e<1e-9;)e=t();return Math.sqrt(-2*Math.log(e))*Math.cos(6.2831853*t())},Au=$l,Ol=t=>{let e=2166136261;for(let n of t)e=Math.imul(e^n.charCodeAt(0),16777619);return e>>>0};function gp(t){if(t<Su.length)return Su[t];let e=t*.618034%1,n=i=>{let s=(i+e*6)%6;return 1-.72*Math.max(0,Math.min(s,4-s,1))};return[n(5),n(3),n(1)]}var Ru=t=>t.length>24?t.slice(0,14)+"…"+t.slice(-9):t,vp=36e3;function xp(t){let e=Gn(t.generated_at),n=Math.floor(e/de)*de,i="sternwarte",s=new Map,r=t.repos.slice(0,Eu).map((T,Q)=>(s.set(T.name,Q),Ln[Q]=gp(T.slot??Q),{i:Q,name:bn(Ru(T.name)),voll:bn(T.name),roh:T.name,kurzRoh:Ru(T.name),slot:T.slot,privat:!!T.private,url:T.url,sprache:T.language,beschreibung:T.description,ci:T.ci_failing,geboren:Gn(T.created_at),summe:T.summary,n:0,sterne:[],spruenge:[]}));for(;Ln.length<Eu;)Ln.push([.5,.55,.7]);let a=r.map(()=>[]);for(let T of t.stars){let Q=s.get(T.repo);if(Q==null)continue;let ge=Gn(T.at);ge>e||a[Q].push([ge,T.precision,T.login])}for(let T of r)a[T.i].sort((Q,ge)=>Q[0]-ge[0]),T.n=a[T.i].length,T.leer=!T.n,T.start=T.n?a[T.i][0][0]:Math.min(T.geboren??e,e);let o=e,l=r.length?Math.min(...r.map(T=>T.start)):e-30*de,c=Math.floor(l/de)*de,f=Math.max(1,(o-l)/de),d=[[0,100],...[[2,80],[7,75],[30,68],[365,41]].filter(([T])=>T<f/1.5),[f,7]],u=T=>{if(T<=0)return 100+Math.min(8,-T*10);for(let Q=1;Q<d.length;Q++)if(T<=d[Q][0]){let[ge,De]=d[Q-1],[rt,ze]=d[Q];return De+(T-ge)/(rt-ge)*(ze-De)}return 7},p=T=>u((o-T)/de),g=[...r].sort((T,Q)=>T.start-Q.start||T.i-Q.i);g.forEach((T,Q)=>{T.basis=Q/Math.max(1,r.length)*6.2831853+(Ol(i+T.roh)%1e3/1e3-.5)*.12,T.breite=(1.6+.3*Math.sqrt(Math.min(T.n,900)))*Math.min(1,9/Math.max(9,r.length)+.35)});let y=(T,Q)=>T.basis+2.5*Math.log(1+3*Q/100),m=(T,Q,ge=0,De=0)=>{let rt=y(T,Q)+ge/Math.max(Q,2.5);return[Q*Math.cos(rt),De,Q*Math.sin(rt)]},h=t.event&&s.has(t.event.repo)?t.event:null,C=h?r[s.get(h.repo)]:null,E=h?Gn(h.day):-1,M=h?Gn(h.start):1/0,W=h?Gn(h.end):-1/0,P=(T,Q=0)=>E+T*hn+Q*jn,X=h?p((M+W)/2):100,x=(T,Q=0,ge=0)=>{let De=y(C,X)+Q/X;return[T*Math.cos(De),ge,T*Math.sin(De)]},v=(T,Q,ge)=>h&&T===C&&ge&&Q>=M&&Q<=W,b=[],A=t.stars.length>3e3;for(let T of r){let Q=Tu(Ol(i+"/"+T.roh)),ge=a[T.i],De=new Map,rt=new Map,ze=A?D=>Math.max(-2.3,Math.min(2.3,$l(D))):$l;for(let[D]of ge){let ee=Math.floor(D/de);De.set(ee,(De.get(ee)||0)+1)}ge.forEach(([D,ee,G],K)=>{let Se=Math.floor(D/de),ve=De.get(Se),He=p(D),F=Math.pow(Math.max(He,4)/100,.35),Fe=ee==="exact";rt.has(Se)||rt.set(Se,[ze(Q)*T.breite*F,ze(Q)*T.breite*.42*(.6+2.2*Math.exp(-He/16))]);let[he,L]=rt.get(Se),le=ve>8?.2*Math.sqrt(ve):ve>1?.36*Math.sqrt(ve):0,ke=v(T,D,Fe),Ye=he+ze(Q)*(ke?.26:le),Be=ke?ze(Q)*.06:L*(ve>8?.3:1)+ze(Q)*(ve>8?.5:le*.5),mt=K+1,Ie={t:D,genau:Fe,art:ee,sprung:ke,login:G?bn(G):null,repo:T.i,nr:mt,quer:Ye,rad:He,pos:ke?x(He,Ye,Be):m(T,He,Ye,Be),klasse:mt===1||mt%100===0?3:mt%50===0?2:mt%10===0?1:0,saat:Q()};T.sterne.push(Ie),b.push(Ie)}),T.radStart=p(T.start)}b.sort((T,Q)=>T.t-Q.t||T.repo-Q.repo),b.forEach((T,Q)=>{T.i=Q,T.gnr=Q+1,T.gnr%1e3===0&&(T.klasse=4)});let I=(T,Q=-1)=>{let ge=Q<0?b:r[Q].sterne,De=0,rt=ge.length;for(;De<rt;){let ze=De+rt>>1;ge[ze].t<=T?De=ze+1:rt=ze}return De},U=[...t.traffic.map(T=>T.day),...t.snapshots.map(T=>T.day),...t.pypi.map(T=>T.day)].sort(),se=U.length?Math.min(Gn(U[0]),n):n,fe=Math.round((n-se)/de)+1,re=T=>Math.round((Gn(T)-se)/de),Ae=()=>new Array(fe).fill(null),N=r.map(Ae),B=r.map(Ae),te=r.map(Ae),ae=-1,O=fe;for(let T of t.traffic){let Q=s.get(T.repo),ge=re(T.day);Q==null||ge<0||ge>=fe||(T.kind==="views"?(N[Q][ge]=T.uniques,B[Q][ge]=T.count,ae=Math.max(ae,ge),O=Math.min(O,ge)):te[Q][ge]={n:T.count,u:T.uniques})}let me=T=>Math.min(36*hn,Math.max(0,e-(se+(T+1)*de))),$=T=>Math.min(ae,Math.floor((T-me(ae)-se)/de)-1),pe=T=>{let Q=r.map(()=>({tag:-1,zeilen:[]}));for(let ge of T){let De=s.get(ge.repo);De!=null&&(Q[De].tag=re(ge.day),Q[De].zeilen.push(ge))}return Q},Ne=pe(t.referrers),Ue=pe(t.paths),je=new Map;for(let T of Ne)for(let Q of T.zeilen)je.set(Q.name,(je.get(Q.name)||0)+Q.uniques);let Xe=[...je].sort((T,Q)=>Q[1]-T[1]||(T[0]<Q[0]?-1:1)).slice(0,4).map(([T])=>T),Ze=[...Xe.map(bn),...Array(4-Xe.length).fill(null),_("daten.uebrige")],ht=T=>{let Q=Xe.indexOf(T);return Q<0?4:Q},yt=0;for(let T of N)for(let Q of T)yt+=Q||0;let Ot=Math.max(1,Math.ceil(yt/vp)),ne=[],It=(T,Q)=>p(se+(T+Q)*de);for(let T of r){let Q=Tu(Ol(i+"#"+T.roh)),ge=Ne[T.i],De=[0,0,0,0,0],rt=0;for(let ee of ge.zeilen)De[ht(ee.name)]+=ee.uniques,rt+=ee.uniques;let ze=0,D=0;for(let ee=0;ee<fe;ee++){let G=N[T.i][ee];if(G==null){Q();continue}let K=rt>0&&ee<=ge.tag&&ee>ge.tag-14,Se=h&&T===C&&se+ee*de===E;ze+=G/Ot;let ve=Math.floor(ze);ze-=ve;for(let He=0;He<ve;He++){let F=4;if(K){let he=D++*.6180339887%1*rt,L=0;for(let le=0;le<5;le++)if(L+=De[le],he<L){F=le;break}}let Fe=It(ee,Q());ne.push({repo:T.i,tag:ee,quelle:F,bekannt:K,saat:Q(),pos:(Se?x:(he,L,le)=>m(T,he,L,le))(Fe,Au(Q)*T.breite*(Se?1.1:2.1)+(Se?vt():0),Au(Q)*T.breite*.45)})}}}function vt(){let T=C.sterne.filter(Q=>Q.sprung);return T.length?T.reduce((Q,ge)=>Q+ge.quer,0)/T.length:0}let Ge=(T,Q)=>I(T,Q)-I(T-7*de,Q),nt=(T,Q)=>{let ge=Q>=0?r[Q].start:l,De=Math.min(8,Math.floor((T-7*de-ge)/(7*de)));if(De<2)return null;let rt=[];for(let ze=1;ze<=De;ze++)rt.push(Ge(T-ze*7*de,Q));return rt.sort((ze,D)=>ze-D),De%2?rt[(De-1)/2]:(rt[De/2-1]+rt[De/2])/2},Tt=[];for(let T of t.jumps||[]){let Q=s.get(T.repo);if(Q==null)continue;let ge=r[Q],De=Gn(T.from),rt=Gn(T.to)+de-1,ze=ge.sterne.filter(ee=>ee.t>=De&&ee.t<=rt);if(!ze.length||h&&ge===C&&Gn(T.peak_day)===E)continue;let D=[0,0,0];for(let ee of ze)for(let G=0;G<3;G++)D[G]+=ee.pos[G]/ze.length;Tt.push({repo:Q,t:ze[0].t,ende:ze[ze.length-1].t,n:ze.length,tage:Math.round((Gn(T.to)-De)/de)+1,vor:I(ze[0].t-1,Q),pos:D,rad:p((ze[0].t+ze[ze.length-1].t)/2),ueblich:Math.max(1,Math.round(T.usual_per_week)),gipfel:Gn(T.peak_day),offen:T.undated_channel&&{besucher:T.undated_channel.visitors_sent_14d,kanal:T.undated_channel.source==="website"&&T.undated_channel.site?bn(T.undated_channel.site):_("quelle."+T.undated_channel.source)},kand:(T.candidates||[]).map(ee=>({roh:ee,t:Gn(ee.published_at),wer:ee.author?_("quelle.postVon",bn(ee.author)):ee.source==="website"&&ee.site?bn(ee.site):ee.source==="github"?bn(ee.title):_("quelle."+ee.source),kanal:ee.source==="website"&&ee.site?bn(ee.site):_("quelle."+ee.source),stufen:ee.stages.map(G=>({ab:Gn(G.from),stufe:G.stage}))}))})}let _t=T=>{let Q=null;for(let ge of Tt)if(ge.t<=T&&T-ge.ende<7*de){let De=I(T,ge.repo)-I(ge.t-1,ge.repo);(!Q||De>Q.n)&&(Q={repo:ge.repo,n:De,m:ge.ueblich,sprung:ge})}return Q},z;if(h){let T=C.sterne.filter(K=>K.sprung),Q=vt(),ge=h.candidates.slice(0,2).map((K,Se)=>({id:"k"+Se,name:bn(K.title),kurz:K.source==="website"&&K.site?bn(K.site):K.source==="github"?bn(K.title):_("quelle."+K.source),art:K.source,t:Gn(K.published_at),veroeffentlicht:Gn(K.published_at),ab:Gn(K.found_at)??Gn(K.published_at),url:K.url,quelleNr:Xe.findIndex(ve=>!!K.site&&ve.toLowerCase().replace(/^www\./,"")===K.site),davor:K.stars_before,danach:K.stars_after,geschickt:K.visitors_sent_14d,besucher14:K.visitors_14d,reichweite:K.reach,stufen:K.stages.map(ve=>({ab:Gn(ve.from),stufe:{possible:"moeglich",probable:"wahrscheinlich",supported:"gestuetzt"}[ve.stage]||"moeglich"}))})),De=[M,W,...ge.map(K=>K.t).filter(K=>K>=E&&K<E+de)],rt=Math.max(0,Math.floor((Math.min(...De)-E)/hn-1.7)),ze=Math.min(24,Math.max(rt+8,Math.ceil((Math.max(...De)-E)/hn+1)));for(let K of ge)K.t=Math.max(K.t,P(rt+.3)),K.rad=p(K.t),K.seite=Q-1.2,K.pos=x(K.rad,K.seite,0);let D=ge.length?Math.min(...ge.map(K=>K.ab)):1/0,ee=y(C,X)+Q/X,G=(K,Se)=>{let ve=null;for(let He of K.stufen)He.ab<=Se&&(ve=He.stufe);return ve};z={da:!0,repo:C.i,start:M,ende:W,tag:E,vorher:h.before,ohneZeit:h.without_time,ueblich:h.usual_per_week,quer:Q,kand:ge,T_FUND:D,h0:rt,h1:ze,oben:-1,lang:[Math.cos(ee),Math.sin(ee)],stunde:P,mitte:x(X,Q-.15,0),radVon:p(P(rt+1)),offenPos:x(p(M-50*jn),Q-1,0),punkt:x,stufeVon:G,lage(K){if(K<M)return null;let Se=T.filter(F=>F.t<=K),ve=ge[0],He=ve?Se.filter(F=>F.t<ve.t).length:0;return{neu:Se.length,davor:He,danach:Se.length-He,stufe:ve&&G(ve,K)||"offen",gesamt:h.before+Se.length}}}}else{let T=g[g.length-1],Q=T?y(T,100):0;z={da:!1,repo:-1,start:1/0,ende:-1/0,tag:-1,vorher:0,quer:0,kand:[],T_FUND:1/0,h0:6,h1:18,oben:-1,lang:[Math.cos(Q),Math.sin(Q)],stunde:P,mitte:[100*Math.cos(Q),0,100*Math.sin(Q)],radVon:100,offenPos:[0,0,0],punkt:(ge,De=0,rt=0)=>[ge*Math.cos(Q),rt,ge*Math.sin(Q)],stufeVon:()=>null,lage:()=>null}}let w=(t.publications||[]).map(T=>Gn(T.found_at)).filter(T=>T!=null),J=w.length?Math.min(...w):null,be=(t.sources||[]).map(T=>({...T,ok:Gn(T.last_ok),seit:Gn(T.failing_since)})),Le=()=>be.map(T=>{let Q=_("quellen.name."+T.name),ge=T.ok==null?"":e-T.ok<de?ie.uhr(T.ok):ie.kurz(T.ok);if(T.state==="never")return{id:T.name,name:Q,zustand:"nie",kurz:_("quellen.nie"),text:_("quellen.textNie",Q),archiv:!1};if(T.state==="failing")return{id:T.name,name:Q,zustand:"gestoert",kurz:_("quellen.gestoert"),text:_("quellen.textGestoert",Q,T.seit==null?null:`${ie.wt(T.seit)} ${ie.kurz(T.seit)}, ${ie.uhr(T.seit)}`,T.errors.map(bn).join(", "),T.failing.length,T.asked),archiv:!1};if(T.state==="stale")return{id:T.name,name:Q,zustand:"verzug",kurz:_("quellen.bis",ge),text:_("quellen.textAlt",Q,`${ie.wt(T.ok)} ${ie.kurz(T.ok)}, ${ie.uhr(T.ok)}`),archiv:!1};let De=T.name==="traffic"&&ae>=0?" "+_("quellen.verkehrBis",ie.kurz(se+ae*de)):"";return{id:T.name,name:Q,zustand:"frisch",kurz:ge,text:_("quellen.textFrisch",Q,`${ie.wt(T.ok)} ${ie.kurz(T.ok)}, ${ie.uhr(T.ok)}`)+De,archiv:!1}});return{roh:t,demo:!!t.demo,jetzt:e,heute:n,repos:r,sterne:b,koerner:ne,kornJe:Ot,bes:N,aufrufe:B,klone:te,besVon:O,besBis:ae,spruenge:Tt,woche:Ge,median8:nt,auffaellig:_t,T_ERW:J,E0:l,E0TAG:c,A:f,radius:p,radiusAlter:u,winkel:y,punkt:m,REC0:se,RECN:fe,QUELLEN:Ze,verweise:Ne,seitenJe:Ue,ereignis:z,zaehle:I,bekanntBis:$,verzug:me,quellen:be,quellenStand:Le,hinweise:t.alerts||[],namen:s,tagNr:re,tagRel:T=>(T-l)/de}}async function Cu(){let t=await fetch("api/instrument.json",{cache:"no-store"});if(!t.ok)throw new Error(`HTTP ${t.status}`);return t.json()}var ku;try{ku=xp(await Cu())}catch(t){let e=document.getElementById("stoer");throw e&&(e.hidden=!1,document.getElementById("stoertext").textContent=_("seite.ladefehler")),document.body.classList.remove("vorspiel"),t}var $e=ku,Wn=$e.jetzt,Un=$e.jetzt;function Pu(t){setInterval(async()=>{if(!(document.hidden||!t()))try{let e=await Cu();(e.synced_at!==$e.roh.synced_at||e.generated_at.slice(0,10)!==$e.roh.generated_at.slice(0,10))&&location.reload()}catch{}},15*6e4)}var bp=0,zu=1,yp=2;var Bf=1,_p=2,ws=3,Hs=0,Ti=1,ai=2,os=0,$r=1,Yi=2,Iu=3,Lu=4,Lh=5,Ss=100,wp=101,Mp=102,Sp=103,Ep=104,Nh=200,Tp=201,Uh=202,Ap=203,bc=204,yc=205,Rp=206,Cp=207,kp=208,Pp=209,zp=210,Ip=211,Lp=212,Np=213,Up=214,_c=0,wc=1,Mc=2,Wr=3,Sc=4,Ec=5,Tc=6,Ac=7,Of=0,Dp=1,Fp=2,ls=0,Bp=1,Op=2,$p=3,Hp=4,Vp=5,Gp=6,Wp=7;var $f=300,qr=301,Xr=302,Rc=303,Cc=304,al=306,kc=1e3,hr=1001,Pc=1002,Ki=1003,qp=1004;var co=1005;var as=1006,Hl=1007;var ur=1008;var Rs=1009,Hf=1010,Vf=1011,Pa=1012,Dh=1013,fr=1014,Es=1015,Li=1016,Fh=1017,Bh=1018,Zr=1020,Gf=35902,Wf=1021,qf=1022,Zi=1023,Xf=1024,Zf=1025,Hr=1026,Kr=1027,Kf=1028,Oh=1029,Yf=1030,$h=1031;var Hh=1033,Uo=33776,Do=33777,Fo=33778,Bo=33779,zc=35840,Ic=35841,Lc=35842,Nc=35843,Uc=36196,Dc=37492,Fc=37496,Bc=37808,Oc=37809,$c=37810,Hc=37811,Vc=37812,Gc=37813,Wc=37814,qc=37815,Xc=37816,Zc=37817,Kc=37818,Yc=37819,Jc=37820,jc=37821,Oo=36492,Qc=36494,eh=36495,Jf=36283,th=36284,nh=36285,ih=36286;var $o=2300,sh=2301,Vl=2302,Nu=2400,Uu=2401,Du=2402;var Xp=3200,Zp=3201;var Kp=0,Yp=1,$s="",Bi="srgb",Qr="srgb-linear",ol="linear",An="srgb";var Tr=7680;var Fu=519,Jp=512,jp=513,Qp=514,jf=515,em=516,tm=517,nm=518,im=519,Bu=35044,ll=35048;var Ou="300 es",Ts=2e3,Ho=2001,Vs=class{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},di=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Gl=Math.PI/180,rh=180/Math.PI;function Ua(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(di[t&255]+di[t>>8&255]+di[t>>16&255]+di[t>>24&255]+"-"+di[e&255]+di[e>>8&255]+"-"+di[e>>16&15|64]+di[e>>24&255]+"-"+di[n&63|128]+di[n>>8&255]+"-"+di[n>>16&255]+di[n>>24&255]+di[i&255]+di[i>>8&255]+di[i>>16&255]+di[i>>24&255]).toLowerCase()}function Ei(t,e,n){return Math.max(e,Math.min(n,t))}function sm(t,e){return(t%e+e)%e}function Wl(t,e,n){return(1-n)*t+n*e}function wa(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Si(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var Jt=class t{constructor(e=0,n=0){t.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ei(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},rn=class t{constructor(e,n,i,s,r,a,o,l,c){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=n,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],d=i[7],u=i[2],p=i[5],g=i[8],y=s[0],m=s[3],h=s[6],C=s[1],E=s[4],M=s[7],W=s[2],P=s[5],X=s[8];return r[0]=a*y+o*C+l*W,r[3]=a*m+o*E+l*P,r[6]=a*h+o*M+l*X,r[1]=c*y+f*C+d*W,r[4]=c*m+f*E+d*P,r[7]=c*h+f*M+d*X,r[2]=u*y+p*C+g*W,r[5]=u*m+p*E+g*P,r[8]=u*h+p*M+g*X,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8];return n*a*f-n*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=f*a-o*c,u=o*l-f*r,p=c*r-a*l,g=n*d+i*u+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*c-f*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(f*n-s*l)*y,e[5]=(s*r-o*n)*y,e[6]=p*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*r)*y,this}transpose(){let e,n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return this.premultiply(ql.makeScale(e,n)),this}rotate(e){return this.premultiply(ql.makeRotation(-e)),this}translate(e,n){return this.premultiply(ql.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ql=new rn;function Qf(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Vo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function rm(){let t=Vo("canvas");return t.style.display="block",t}var $u={};function Ra(t){t in $u||($u[t]=!0,console.warn(t))}function am(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}function om(t){let e=t.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function lm(t){let e=t.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var xn={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(t,e,n){return this.enabled===!1||e===n||!e||!n||(this.spaces[e].transfer===An&&(t.r=As(t.r),t.g=As(t.g),t.b=As(t.b)),this.spaces[e].primaries!==this.spaces[n].primaries&&(t.applyMatrix3(this.spaces[e].toXYZ),t.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===An&&(t.r=Vr(t.r),t.g=Vr(t.g),t.b=Vr(t.b))),t},fromWorkingColorSpace:function(t,e){return this.convert(t,this.workingColorSpace,e)},toWorkingColorSpace:function(t,e){return this.convert(t,e,this.workingColorSpace)},getPrimaries:function(t){return this.spaces[t].primaries},getTransfer:function(t){return t===$s?ol:this.spaces[t].transfer},getLuminanceCoefficients:function(t,e=this.workingColorSpace){return t.fromArray(this.spaces[e].luminanceCoefficients)},define:function(t){Object.assign(this.spaces,t)},_getMatrix:function(t,e,n){return t.copy(this.spaces[e].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(t){return this.spaces[t].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(t=this.workingColorSpace){return this.spaces[t].workingColorSpaceConfig.unpackColorSpace}};function As(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Vr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Hu=[.64,.33,.3,.6,.15,.06],Vu=[.2126,.7152,.0722],Gu=[.3127,.329],Wu=new rn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qu=new rn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xn.define({[Qr]:{primaries:Hu,whitePoint:Gu,transfer:ol,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:Vu,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:Hu,whitePoint:Gu,transfer:An,toXYZ:Wu,fromXYZ:qu,luminanceCoefficients:Vu,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}});var Ar,ah=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Vo("canvas")),Ar.width=e.width,Ar.height=e.height;let i=Ar.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ar}return n.width>2048||n.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),n.toDataURL("image/jpeg",.6)):n.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let n=Vo("canvas");n.width=e.width,n.height=e.height;let i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){let n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(As(n[i]/255)*255):n[i]=As(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},cm=0,Go=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ua(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xl(s[a].image)):r.push(Xl(s[a]))}else r=Xl(s);i.url=r}return n||(e.images[this.uuid]=i),i}};function Xl(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?ah.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var hm=0,Oi=class t extends Vs{constructor(e=t.DEFAULT_IMAGE,n=t.DEFAULT_MAPPING,i=hr,s=hr,r=as,a=ur,o=Zi,l=Rs,c=t.DEFAULT_ANISOTROPY,f=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Ua(),this.name="",this.source=new Go(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kc:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case Pc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kc:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case Pc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Oi.DEFAULT_IMAGE=null;Oi.DEFAULT_MAPPING=$f;Oi.DEFAULT_ANISOTROPY=1;var Pn=class t{constructor(e=0,n=0,i=0,s=1){t.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r,l=e.elements,c=l[0],f=l[4],d=l[8],u=l[1],p=l[5],g=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(f-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let E=(c+1)/2,M=(p+1)/2,W=(h+1)/2,P=(f+u)/4,X=(d+y)/4,x=(g+m)/4;return E>M&&E>W?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=P/i,r=X/i):M>W?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=P/s,r=x/s):W<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(W),i=X/r,s=x/r),this.set(i,s,r,n),this}let C=Math.sqrt((m-g)*(m-g)+(d-y)*(d-y)+(u-f)*(u-f));return Math.abs(C)<.001&&(C=1),this.x=(m-g)/C,this.y=(d-y)/C,this.z=(u-f)/C,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this.w=Math.max(e.w,Math.min(n.w,this.w)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this.w=Math.max(e,Math.min(n,this.w)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends Vs{constructor(e=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=1,this.scissor=new Pn(0,0,e,n),this.scissorTest=!1,this.viewport=new Pn(0,0,e,n);let s={width:e,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:as,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Oi(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let n=Object.assign({},e.texture.image);return this.texture.source=new Go(n),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends oh{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}},Wo=class extends Oi{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lh=class extends Oi{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=Ki,this.minFilter=Ki,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cs=class{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],d=i[s+3],u=r[a+0],p=r[a+1],g=r[a+2],y=r[a+3];if(o===0){e[n+0]=l,e[n+1]=c,e[n+2]=f,e[n+3]=d;return}if(o===1){e[n+0]=u,e[n+1]=p,e[n+2]=g,e[n+3]=y;return}if(d!==y||l!==u||c!==p||f!==g){let m=1-o,h=l*u+c*p+f*g+d*y,C=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){let W=Math.sqrt(E),P=Math.atan2(W,h*C);m=Math.sin(m*P)/W,o=Math.sin(o*P)/W}let M=o*C;if(l=l*m+u*M,c=c*m+p*M,f=f*m+g*M,d=d*m+y*M,m===1-o){let W=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=W,c*=W,f*=W,d*=W}}e[n]=l,e[n+1]=c,e[n+2]=f,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],d=r[a],u=r[a+1],p=r[a+2],g=r[a+3];return e[n]=o*g+f*d+l*p-c*u,e[n+1]=l*g+f*u+c*d-o*p,e[n+2]=c*g+f*p+o*u-l*d,e[n+3]=f*g-o*d-l*u-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),d=o(r/2),u=l(i/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"YXZ":this._x=u*f*d+c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"ZXY":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d-u*p*g;break;case"ZYX":this._x=u*f*d-c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d+u*p*g;break;case"YZX":this._x=u*f*d+c*p*g,this._y=c*p*d+u*f*g,this._z=c*f*g-u*p*d,this._w=c*f*d-u*p*g;break;case"XZY":this._x=u*f*d-c*p*g,this._y=c*p*d-u*f*g,this._z=c*f*g+u*p*d,this._w=c*f*d+u*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){let i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],f=n[6],d=n[10],u=i+o+d;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ei(this.dot(e),-1,1)))}rotateTowards(e,n){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,f=n._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-n;return this._w=p*a+n*this._w,this._x=p*i+n*this._x,this._y=p*s+n*this._y,this._z=p*r+n*this._z,this.normalize(),this}let c=Math.sqrt(l),f=Math.atan2(c,o),d=Math.sin((1-n)*f)/c,u=Math.sin(n*f)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){let e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},we=class t{constructor(e=0,n=0,i=0){t.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xu.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xu.setFromAxisAngle(e,n))}applyMatrix3(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),f=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*f,this.y=i+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Math.max(e.x,Math.min(n.x,this.x)),this.y=Math.max(e.y,Math.min(n.y,this.y)),this.z=Math.max(e.z,Math.min(n.z,this.z)),this}clampScalar(e,n){return this.x=Math.max(e,Math.min(n,this.x)),this.y=Math.max(e,Math.min(n,this.y)),this.z=Math.max(e,Math.min(n,this.z)),this}clampLength(e,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(n,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){let i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let n=e.lengthSq();if(n===0)return this.set(0,0,0);let i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(e)/n;return Math.acos(Ei(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){let s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){let n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){let n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new we,Xu=new cs,dr=class{constructor(e=new we(1/0,1/0,1/0),n=new we(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Wi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Wi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){let i=Wi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Wi):Wi.fromBufferAttribute(r,a),Wi.applyMatrix4(e.matrixWorld),this.expandByPoint(Wi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wi),Wi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),uo.subVectors(this.max,Ma),Rr.subVectors(e.a,Ma),Cr.subVectors(e.b,Ma),kr.subVectors(e.c,Ma),Ns.subVectors(Cr,Rr),Us.subVectors(kr,Cr),tr.subVectors(Rr,kr);let n=[0,-Ns.z,Ns.y,0,-Us.z,Us.y,0,-tr.z,tr.y,Ns.z,0,-Ns.x,Us.z,0,-Us.x,tr.z,0,-tr.x,-Ns.y,Ns.x,0,-Us.y,Us.x,0,-tr.y,tr.x,0];return!Kl(n,Rr,Cr,kr,uo)||(n=[1,0,0,0,1,0,0,0,1],!Kl(n,Rr,Cr,kr,uo))?!1:(fo.crossVectors(Ns,Us),n=[fo.x,fo.y,fo.z],Kl(n,Rr,Cr,kr,uo))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vs=[new we,new we,new we,new we,new we,new we,new we,new we],Wi=new we,ho=new dr,Rr=new we,Cr=new we,kr=new we,Ns=new we,Us=new we,tr=new we,Ma=new we,uo=new we,fo=new we,nr=new we;function Kl(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){nr.fromArray(t,r);let o=s.x*Math.abs(nr.x)+s.y*Math.abs(nr.y)+s.z*Math.abs(nr.z),l=e.dot(nr),c=n.dot(nr),f=i.dot(nr);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var um=new dr,Sa=new we,Yl=new we,pr=class{constructor(e=new we,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){let i=this.center;n!==void 0?i.copy(n):um.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){let i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Sa.subVectors(e,this.center);let n=Sa.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Sa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Sa.copy(e.center).add(Yl)),this.expandByPoint(Sa.copy(e.center).sub(Yl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xs=new we,Jl=new we,po=new we,Ds=new we,jl=new we,mo=new we,Ql=new we,za=class{constructor(e=new we,n=new we(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xs)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let n=xs.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(xs.copy(this.origin).addScaledVector(this.direction,n),xs.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){Jl.copy(e).add(n).multiplyScalar(.5),po.copy(n).sub(e).normalize(),Ds.copy(this.origin).sub(Jl);let r=e.distanceTo(n)*.5,a=-this.direction.dot(po),o=Ds.dot(this.direction),l=-Ds.dot(po),c=Ds.lengthSq(),f=Math.abs(1-a*a),d,u,p,g;if(f>0)if(d=a*l-o,u=a*o-l,g=r*f,d>=0)if(u>=-g)if(u<=g){let y=1/f;d*=y,u*=y,p=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),p=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jl).addScaledVector(po,u),p}intersectSphere(e,n){xs.subVectors(e.center,this.origin);let i=xs.dot(this.direction),s=xs.dot(xs)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){let i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){let n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),f>=0?(r=(e.min.y-u.y)*f,a=(e.max.y-u.y)*f):(r=(e.max.y-u.y)*f,a=(e.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,xs)!==null}intersectTriangle(e,n,i,s,r){jl.subVectors(n,e),mo.subVectors(i,e),Ql.crossVectors(jl,mo);let a=this.direction.dot(Ql),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ds.subVectors(this.origin,e);let l=o*this.direction.dot(mo.crossVectors(Ds,mo));if(l<0)return null;let c=o*this.direction.dot(jl.cross(Ds));if(c<0||l+c>a)return null;let f=-o*Ds.dot(Ql);return f<0?null:this.at(f/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hn=class t{constructor(e,n,i,s,r,a,o,l,c,f,d,u,p,g,y,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,f,d,u,p,g,y,m)}set(e,n,i,s,r,a,o,l,c,f,d,u,p,g,y,m){let h=this.elements;return h[0]=e,h[4]=n,h[8]=i,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=l,h[2]=c,h[6]=f,h[10]=d,h[14]=u,h[3]=p,h[7]=g,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){let n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){let n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){let n=this.elements,i=e.elements,s=1/Pr.setFromMatrixColumn(e,0).length(),r=1/Pr.setFromMatrixColumn(e,1).length(),a=1/Pr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){let n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let u=a*f,p=a*d,g=o*f,y=o*d;n[0]=l*f,n[4]=-l*d,n[8]=c,n[1]=p+g*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=g+p*c,n[10]=a*l}else if(e.order==="YXZ"){let u=l*f,p=l*d,g=c*f,y=c*d;n[0]=u+y*o,n[4]=g*o-p,n[8]=a*c,n[1]=a*d,n[5]=a*f,n[9]=-o,n[2]=p*o-g,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){let u=l*f,p=l*d,g=c*f,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=g+p*o,n[1]=p+g*o,n[5]=a*f,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){let u=a*f,p=a*d,g=o*f,y=o*d;n[0]=l*f,n[4]=g*c-p,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=p*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){let u=a*l,p=a*c,g=o*l,y=o*c;n[0]=l*f,n[4]=y-u*d,n[8]=g*d+p,n[1]=d,n[5]=a*f,n[9]=-o*f,n[2]=-c*f,n[6]=p*d+g,n[10]=u-y*d}else if(e.order==="XZY"){let u=a*l,p=a*c,g=o*l,y=o*c;n[0]=l*f,n[4]=-d,n[8]=c*f,n[1]=u*d+y,n[5]=a*f,n[9]=p*d-g,n[2]=g*d-p,n[6]=o*f,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fm,e,dm)}lookAt(e,n,i){let s=this.elements;return Pi.subVectors(e,n),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),Fs.crossVectors(i,Pi),Fs.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),Fs.crossVectors(i,Pi)),Fs.normalize(),go.crossVectors(Pi,Fs),s[0]=Fs.x,s[4]=go.x,s[8]=Pi.x,s[1]=Fs.y,s[5]=go.y,s[9]=Pi.y,s[2]=Fs.z,s[6]=go.z,s[10]=Pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){let i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],d=i[5],u=i[9],p=i[13],g=i[2],y=i[6],m=i[10],h=i[14],C=i[3],E=i[7],M=i[11],W=i[15],P=s[0],X=s[4],x=s[8],v=s[12],b=s[1],A=s[5],I=s[9],U=s[13],se=s[2],fe=s[6],re=s[10],Ae=s[14],N=s[3],B=s[7],te=s[11],ae=s[15];return r[0]=a*P+o*b+l*se+c*N,r[4]=a*X+o*A+l*fe+c*B,r[8]=a*x+o*I+l*re+c*te,r[12]=a*v+o*U+l*Ae+c*ae,r[1]=f*P+d*b+u*se+p*N,r[5]=f*X+d*A+u*fe+p*B,r[9]=f*x+d*I+u*re+p*te,r[13]=f*v+d*U+u*Ae+p*ae,r[2]=g*P+y*b+m*se+h*N,r[6]=g*X+y*A+m*fe+h*B,r[10]=g*x+y*I+m*re+h*te,r[14]=g*v+y*U+m*Ae+h*ae,r[3]=C*P+E*b+M*se+W*N,r[7]=C*X+E*A+M*fe+W*B,r[11]=C*x+E*I+M*re+W*te,r[15]=C*v+E*U+M*Ae+W*ae,this}multiplyScalar(e){let n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){let e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],f=e[2],d=e[6],u=e[10],p=e[14],g=e[3],y=e[7],m=e[11],h=e[15];return g*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*p-i*l*p)+y*(+n*l*p-n*c*u+r*a*u-s*a*p+s*c*f-r*l*f)+m*(+n*c*d-n*o*p-r*a*d+i*a*p+r*o*f-i*c*f)+h*(-s*o*f-n*l*d+n*o*u+s*a*d-i*a*u+i*l*f)}transpose(){let e=this.elements,n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){let e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],f=e[8],d=e[9],u=e[10],p=e[11],g=e[12],y=e[13],m=e[14],h=e[15],C=d*m*c-y*u*c+y*l*p-o*m*p-d*l*h+o*u*h,E=g*u*c-f*m*c-g*l*p+a*m*p+f*l*h-a*u*h,M=f*y*c-g*d*c+g*o*p-a*y*p-f*o*h+a*d*h,W=g*d*l-f*y*l-g*o*u+a*y*u+f*o*m-a*d*m,P=n*C+i*E+s*M+r*W;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/P;return e[0]=C*X,e[1]=(y*u*r-d*m*r-y*s*p+i*m*p+d*s*h-i*u*h)*X,e[2]=(o*m*r-y*l*r+y*s*c-i*m*c-o*s*h+i*l*h)*X,e[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*p-i*l*p)*X,e[4]=E*X,e[5]=(f*m*r-g*u*r+g*s*p-n*m*p-f*s*h+n*u*h)*X,e[6]=(g*l*r-a*m*r-g*s*c+n*m*c+a*s*h-n*l*h)*X,e[7]=(a*u*r-f*l*r+f*s*c-n*u*c-a*s*p+n*l*p)*X,e[8]=M*X,e[9]=(g*d*r-f*y*r-g*i*p+n*y*p+f*i*h-n*d*h)*X,e[10]=(a*y*r-g*o*r+g*i*c-n*y*c-a*i*h+n*o*h)*X,e[11]=(f*o*r-a*d*r-f*i*c+n*d*c+a*i*p-n*o*p)*X,e[12]=W*X,e[13]=(f*y*s-g*d*s+g*i*u-n*y*u-f*i*m+n*d*m)*X,e[14]=(g*o*s-a*y*s-g*i*l+n*y*l+a*i*m-n*o*m)*X,e[15]=(a*d*s-f*o*s+f*i*l-n*d*l-a*i*u+n*o*u)*X,this}scale(e){let n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){let n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){let n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,f=a+a,d=o+o,u=r*c,p=r*f,g=r*d,y=a*f,m=a*d,h=o*d,C=l*c,E=l*f,M=l*d,W=i.x,P=i.y,X=i.z;return s[0]=(1-(y+h))*W,s[1]=(p+M)*W,s[2]=(g-E)*W,s[3]=0,s[4]=(p-M)*P,s[5]=(1-(u+h))*P,s[6]=(m+C)*P,s[7]=0,s[8]=(g+E)*X,s[9]=(m-C)*X,s[10]=(1-(u+y))*X,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){let s=this.elements,r=Pr.set(s[0],s[1],s[2]).length(),a=Pr.set(s[4],s[5],s[6]).length(),o=Pr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],qi.copy(this);let c=1/r,f=1/a,d=1/o;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=f,qi.elements[5]*=f,qi.elements[6]*=f,qi.elements[8]*=d,qi.elements[9]*=d,qi.elements[10]*=d,n.setFromRotationMatrix(qi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,n,i,s,r,a,o=Ts){let l=this.elements,c=2*r/(n-e),f=2*r/(i-s),d=(n+e)/(n-e),u=(i+s)/(i-s),p,g;if(o===Ts)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ho)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=Ts){let l=this.elements,c=1/(n-e),f=1/(i-s),d=1/(a-r),u=(n+e)*c,p=(i+s)*f,g,y;if(o===Ts)g=(a+r)*d,y=-2*d;else if(o===Ho)g=r*d,y=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=y,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){let i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}},Pr=new we,qi=new Hn,fm=new we(0,0,0),dm=new we(1,1,1),Fs=new we,go=new we,Pi=new we,Zu=new Hn,Ku=new cs,Cs=class t{constructor(e=0,n=0,i=0,s=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],u=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Ei(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ei(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ei(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ei(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ei(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ei(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Zu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zu,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ku.setFromEuler(this),this.setFromQuaternion(Ku,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cs.DEFAULT_ORDER="XYZ";var qo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},pm=0,Yu=new we,zr=new cs,bs=new Hn,vo=new we,Ea=new we,mm=new we,gm=new cs,Ju=new we(1,0,0),ju=new we(0,1,0),Qu=new we(0,0,1),ef={type:"added"},vm={type:"removed"},Ir={type:"childadded",child:null},ec={type:"childremoved",child:null},Ii=class t extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Ua(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new we,n=new Cs,i=new cs,s=new we(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Hn},normalMatrix:{value:new rn}}),this.matrix=new Hn,this.matrixWorld=new Hn,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return zr.setFromAxisAngle(e,n),this.quaternion.multiply(zr),this}rotateOnWorldAxis(e,n){return zr.setFromAxisAngle(e,n),this.quaternion.premultiply(zr),this}rotateX(e){return this.rotateOnAxis(Ju,e)}rotateY(e){return this.rotateOnAxis(ju,e)}rotateZ(e){return this.rotateOnAxis(Qu,e)}translateOnAxis(e,n){return Yu.copy(e).applyQuaternion(this.quaternion),this.position.add(Yu.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Ju,e)}translateY(e){return this.translateOnAxis(ju,e)}translateZ(e){return this.translateOnAxis(Qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?vo.copy(e):vo.set(e,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(Ea,vo,this.up):bs.lookAt(vo,Ea,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),zr.setFromRotationMatrix(bs),this.quaternion.premultiply(zr.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ef),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(vm),ec.child=e,this.dispatchEvent(ec),ec.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ef),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,mm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){let n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),d=a(e.shapes),u=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ii.DEFAULT_UP=new we(0,1,0);Ii.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ii.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Xi=new we,ys=new we,tc=new we,_s=new we,Lr=new we,Nr=new we,tf=new we,nc=new we,ic=new we,sc=new we,rc=new Pn,ac=new Pn,oc=new Pn,lr=class t{constructor(e=new we,n=new we,i=new we){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),Xi.subVectors(e,n),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){Xi.subVectors(s,n),ys.subVectors(i,n),tc.subVectors(e,n);let a=Xi.dot(Xi),o=Xi.dot(ys),l=Xi.dot(tc),c=ys.dot(ys),f=ys.dot(tc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,p=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-p-g,g,p)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,_s)===null?!1:_s.x>=0&&_s.y>=0&&_s.x+_s.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,_s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_s.x),l.addScaledVector(a,_s.y),l.addScaledVector(o,_s.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return rc.setScalar(0),ac.setScalar(0),oc.setScalar(0),rc.fromBufferAttribute(e,n),ac.fromBufferAttribute(e,i),oc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(rc,r.x),a.addScaledVector(ac,r.y),a.addScaledVector(oc,r.z),a}static isFrontFacing(e,n,i,s){return Xi.subVectors(i,n),ys.subVectors(e,n),Xi.cross(ys).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Xi.subVectors(this.c,this.b),ys.subVectors(this.a,this.b),Xi.cross(ys).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return t.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return t.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){let i=this.a,s=this.b,r=this.c,a,o;Lr.subVectors(s,i),Nr.subVectors(r,i),nc.subVectors(e,i);let l=Lr.dot(nc),c=Nr.dot(nc);if(l<=0&&c<=0)return n.copy(i);ic.subVectors(e,s);let f=Lr.dot(ic),d=Nr.dot(ic);if(f>=0&&d<=f)return n.copy(s);let u=l*d-f*c;if(u<=0&&l>=0&&f<=0)return a=l/(l-f),n.copy(i).addScaledVector(Lr,a);sc.subVectors(e,r);let p=Lr.dot(sc),g=Nr.dot(sc);if(g>=0&&p<=g)return n.copy(r);let y=p*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Nr,o);let m=f*g-p*d;if(m<=0&&d-f>=0&&p-g>=0)return tf.subVectors(r,s),o=(d-f)/(d-f+(p-g)),n.copy(s).addScaledVector(tf,o);let h=1/(m+y+u);return a=y*h,o=u*h,n.copy(i).addScaledVector(Lr,a).addScaledVector(Nr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ed={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},xo={h:0,s:0,l:0};function lc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}var cn=class{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Bi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xn.toWorkingColorSpace(this,n),this}setRGB(e,n,i,s=xn.workingColorSpace){return this.r=e,this.g=n,this.b=i,xn.toWorkingColorSpace(this,s),this}setHSL(e,n,i,s=xn.workingColorSpace){if(e=sm(e,1),n=Ei(n,0,1),i=Ei(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=lc(a,r,e+1/3),this.g=lc(a,r,e),this.b=lc(a,r,e-1/3)}return xn.toWorkingColorSpace(this,s),this}setStyle(e,n=Bi){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,n);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Bi){let i=ed[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}copyLinearToSRGB(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bi){return xn.fromWorkingColorSpace(pi.copy(this),e),Math.round(Ei(pi.r*255,0,255))*65536+Math.round(Ei(pi.g*255,0,255))*256+Math.round(Ei(pi.b*255,0,255))}getHexString(e=Bi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=xn.workingColorSpace){xn.fromWorkingColorSpace(pi.copy(this),n);let i=pi.r,s=pi.g,r=pi.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,n=xn.workingColorSpace){return xn.fromWorkingColorSpace(pi.copy(this),n),e.r=pi.r,e.g=pi.g,e.b=pi.b,e}getStyle(e=Bi){xn.fromWorkingColorSpace(pi.copy(this),e);let n=pi.r,i=pi.g,s=pi.b;return e!==Bi?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+n,Bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(Bs),e.getHSL(xo);let i=Wl(Bs.h,xo.h,n),s=Wl(Bs.s,xo.s,n),r=Wl(Bs.l,xo.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pi=new cn;cn.NAMES=ed;var xm=0,Gs=class extends Vs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Ua(),this.name="",this.blending=$r,this.side=Hs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bc,this.blendDst=yc,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new cn(0,0,0),this.blendAlpha=0,this.depthFunc=Wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let n in e){let i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){let n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$r&&(i.blending=this.blending),this.side!==Hs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bc&&(i.blendSrc=this.blendSrc),this.blendDst!==yc&&(i.blendDst=this.blendDst),this.blendEquation!==Ss&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Wr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Tr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Tr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Tr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let n=e.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yr=class extends Gs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new cn(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=Of,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qn=new we,bo=new Jt,mn=class{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Bu,this.updateRanges=[],this.gpuType=Es,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)bo.fromBufferAttribute(this,n),bo.applyMatrix3(e),this.setXY(n,bo.x,bo.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Qn.fromBufferAttribute(this,n),Qn.applyMatrix3(e),this.setXYZ(n,Qn.x,Qn.y,Qn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Qn.fromBufferAttribute(this,n),Qn.applyMatrix4(e),this.setXYZ(n,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Qn.fromBufferAttribute(this,n),Qn.applyNormalMatrix(e),this.setXYZ(n,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Qn.fromBufferAttribute(this,n),Qn.transformDirection(e),this.setXYZ(n,Qn.x,Qn.y,Qn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=wa(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=Si(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=wa(n,this.array)),n}setX(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=wa(n,this.array)),n}setY(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=wa(n,this.array)),n}setZ(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=wa(n,this.array)),n}setW(e,n){return this.normalized&&(n=Si(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array),s=Si(s,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=Si(n,this.array),i=Si(i,this.array),s=Si(s,this.array),r=Si(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Bu&&(e.usage=this.usage),e}};var Xo=class extends mn{constructor(e,n,i){super(new Uint16Array(e),n,i)}};var Zo=class extends mn{constructor(e,n,i){super(new Uint32Array(e),n,i)}};var Rn=class extends mn{constructor(e,n,i){super(new Float32Array(e),n,i)}},bm=0,Fi=new Hn,cc=new Ii,Ur=new we,zi=new dr,Ta=new dr,ri=new we,yn=class t extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Ua(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Zo:Xo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new rn().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,n,i){return Fi.makeTranslation(e,n,i),this.applyMatrix4(Fi),this}scale(e,n,i){return Fi.makeScale(e,n,i),this.applyMatrix4(Fi),this}lookAt(e){return cc.lookAt(e),cc.updateMatrix(),this.applyMatrix4(cc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Rn(i,3))}else{for(let i=0,s=n.count;i<s;i++){let r=e[i];n.setXYZ(i,r.x,r.y,r.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new we(-1/0,-1/0,-1/0),new we(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];zi.setFromBufferAttribute(r),this.morphTargetsRelative?(ri.addVectors(this.boundingBox.min,zi.min),this.boundingBox.expandByPoint(ri),ri.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(ri)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new we,1/0);return}if(e){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Ta.setFromBufferAttribute(o),this.morphTargetsRelative?(ri.addVectors(zi.min,Ta.min),zi.expandByPoint(ri),ri.addVectors(zi.max,Ta.max),zi.expandByPoint(ri)):(zi.expandByPoint(Ta.min),zi.expandByPoint(Ta.max))}zi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ri.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ri));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)ri.fromBufferAttribute(o,c),l&&(Ur.fromBufferAttribute(e,c),ri.add(Ur)),s=Math.max(s,i.distanceToSquared(ri))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new we,l[x]=new we;let c=new we,f=new we,d=new we,u=new Jt,p=new Jt,g=new Jt,y=new we,m=new we;function h(x,v,b){c.fromBufferAttribute(i,x),f.fromBufferAttribute(i,v),d.fromBufferAttribute(i,b),u.fromBufferAttribute(r,x),p.fromBufferAttribute(r,v),g.fromBufferAttribute(r,b),f.sub(c),d.sub(c),p.sub(u),g.sub(u);let A=1/(p.x*g.y-g.x*p.y);isFinite(A)&&(y.copy(f).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(A),m.copy(d).multiplyScalar(p.x).addScaledVector(f,-g.x).multiplyScalar(A),o[x].add(y),o[v].add(y),o[b].add(y),l[x].add(m),l[v].add(m),l[b].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let x=0,v=C.length;x<v;++x){let b=C[x],A=b.start,I=b.count;for(let U=A,se=A+I;U<se;U+=3)h(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let E=new we,M=new we,W=new we,P=new we;function X(x){W.fromBufferAttribute(s,x),P.copy(W);let v=o[x];E.copy(v),E.sub(W.multiplyScalar(W.dot(v))).normalize(),M.crossVectors(P,v);let A=M.dot(l[x])<0?-1:1;a.setXYZW(x,E.x,E.y,E.z,A)}for(let x=0,v=C.length;x<v;++x){let b=C[x],A=b.start,I=b.count;for(let U=A,se=A+I;U<se;U+=3)X(e.getX(U+0)),X(e.getX(U+1)),X(e.getX(U+2))}}computeVertexNormals(){let e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let s=new we,r=new we,a=new we,o=new we,l=new we,c=new we,f=new we,d=new we;if(e)for(let u=0,p=e.count;u<p;u+=3){let g=e.getX(u+0),y=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(n,g),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,m),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,p=n.count;u<p;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)ri.fromBufferAttribute(e,n),ri.normalize(),e.setXYZ(n,ri.x,ri.y,ri.z)}toNonIndexed(){function e(o,l){let c=o.array,f=o.itemSize,d=o.normalized,u=new c.constructor(l.length*f),p=0,g=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*f;for(let h=0;h<f;h++)u[g++]=c[p++]}return new mn(u,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new t,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);n.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let u=c[f],p=e(u,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,u=c.length;d<u;d++){let p=c[d];f.push(p.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(n));let s=e.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(n))}let r=e.morphAttributes;for(let c in r){let f=[],d=r[c];for(let u=0,p=d.length;u<p;u++)f.push(d[u].clone(n));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nf=new Hn,ir=new za,yo=new pr,sf=new we,_o=new we,wo=new we,Mo=new we,hc=new we,So=new we,rf=new we,Eo=new we,wn=class extends Ii{constructor(e=new yn,n=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],d=r[l];f!==0&&(hc.fromBufferAttribute(d,e),a?So.addScaledVector(hc,f):So.addScaledVector(hc.sub(n),f))}n.add(So)}return n}raycast(e,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yo.copy(i.boundingSphere),yo.applyMatrix4(r),ir.copy(e.ray).recast(e.near),!(yo.containsPoint(ir.origin)===!1&&(ir.intersectSphere(yo,sf)===null||ir.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),ir.copy(e.ray).applyMatrix4(nf),!(i.boundingBox!==null&&ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ir)))}_computeIntersections(e,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],h=a[m.materialIndex],C=Math.max(m.start,p.start),E=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=C,W=E;M<W;M+=3){let P=o.getX(M),X=o.getX(M+1),x=o.getX(M+2);s=To(this,h,e,i,c,f,d,P,X,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){let C=o.getX(m),E=o.getX(m+1),M=o.getX(m+2);s=To(this,a,e,i,c,f,d,C,E,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){let m=u[g],h=a[m.materialIndex],C=Math.max(m.start,p.start),E=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=C,W=E;M<W;M+=3){let P=M,X=M+1,x=M+2;s=To(this,h,e,i,c,f,d,P,X,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,n.push(s))}}else{let g=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=g,h=y;m<h;m+=3){let C=m,E=m+1,M=m+2;s=To(this,a,e,i,c,f,d,C,E,M),s&&(s.faceIndex=Math.floor(m/3),n.push(s))}}}};function ym(t,e,n,i,s,r,a,o){let l;if(e.side===Ti?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Hs,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(t.matrixWorld);let c=n.ray.origin.distanceTo(Eo);return c<n.near||c>n.far?null:{distance:c,point:Eo.clone(),object:t}}function To(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,_o),t.getVertexPosition(l,wo),t.getVertexPosition(c,Mo);let f=ym(t,e,n,i,_o,wo,Mo,rf);if(f){let d=new we;lr.getBarycoord(rf,_o,wo,Mo,d),s&&(f.uv=lr.getInterpolatedAttribute(s,o,l,c,d,new Jt)),r&&(f.uv1=lr.getInterpolatedAttribute(r,o,l,c,d,new Jt)),a&&(f.normal=lr.getInterpolatedAttribute(a,o,l,c,d,new we),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new we,materialIndex:0};lr.getNormal(_o,wo,Mo,u.normal),f.face=u,f.barycoord=d}return f}var Ia=class t extends yn{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],u=0,p=0;g("z","y","x",-1,-1,i,n,e,a,r,0),g("z","y","x",1,-1,i,n,-e,a,r,1),g("x","z","y",1,1,e,i,n,s,a,2),g("x","z","y",1,-1,e,i,-n,s,a,3),g("x","y","z",1,-1,e,n,i,s,r,4),g("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Rn(c,3)),this.setAttribute("normal",new Rn(f,3)),this.setAttribute("uv",new Rn(d,2));function g(y,m,h,C,E,M,W,P,X,x,v){let b=M/X,A=W/x,I=M/2,U=W/2,se=P/2,fe=X+1,re=x+1,Ae=0,N=0,B=new we;for(let te=0;te<re;te++){let ae=te*A-U;for(let O=0;O<fe;O++){let me=O*b-I;B[y]=me*C,B[m]=ae*E,B[h]=se,c.push(B.x,B.y,B.z),B[y]=0,B[m]=0,B[h]=P>0?1:-1,f.push(B.x,B.y,B.z),d.push(O/X),d.push(1-te/x),Ae+=1}}for(let te=0;te<x;te++)for(let ae=0;ae<X;ae++){let O=u+ae+fe*te,me=u+ae+fe*(te+1),$=u+(ae+1)+fe*(te+1),pe=u+(ae+1)+fe*te;l.push(O,me,pe),l.push(me,$,pe),N+=6}o.addGroup(p,N,v),p+=N,u+=Ae}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(t){let e={};for(let n in t){e[n]={};for(let i in t[n]){let s=t[n][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone():Array.isArray(s)?e[n][i]=s.slice():e[n][i]=s}}return e}function vi(t){let e={};for(let n=0;n<t.length;n++){let i=Jr(t[n]);for(let s in i)e[s]=i[s]}return e}function _m(t){let e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function td(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xn.workingColorSpace}var ea={clone:Jr,merge:vi},wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Gs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wm,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Jr(e.uniforms),this.uniformsGroups=_m(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}},Ko=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Hn,this.projectionMatrix=new Hn,this.projectionMatrixInverse=new Hn,this.coordinateSystem=Ts}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Os=new we,af=new Jt,of=new Jt,xi=class extends Ko{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let n=.5*this.getFilmHeight()/e;this.fov=rh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rh*2*Math.atan(Math.tan(Gl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Os.x,Os.y).multiplyScalar(-e/Os.z),Os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Os.x,Os.y).multiplyScalar(-e/Os.z)}getViewSize(e,n){return this.getViewBounds(e,af,of),n.subVectors(of,af)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,n=e*Math.tan(Gl*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}},Dr=-90,Fr=1,ch=class extends Ii{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new xi(Dr,Fr,e,n);s.layers=this.layers,this.add(s);let r=new xi(Dr,Fr,e,n);r.layers=this.layers,this.add(r);let a=new xi(Dr,Fr,e,n);a.layers=this.layers,this.add(a);let o=new xi(Dr,Fr,e,n);o.layers=this.layers,this.add(o);let l=new xi(Dr,Fr,e,n);l.layers=this.layers,this.add(l);let c=new xi(Dr,Fr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let c of n)this.remove(c);if(e===Ts)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ho)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(n,r),e.setRenderTarget(i,1,s),e.render(n,a),e.setRenderTarget(i,2,s),e.render(n,o),e.setRenderTarget(i,3,s),e.render(n,l),e.setRenderTarget(i,4,s),e.render(n,c),i.texture.generateMipmaps=y,e.setRenderTarget(i,5,s),e.render(n,f),e.setRenderTarget(d,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Yo=class extends Oi{constructor(e,n,i,s,r,a,o,l,c,f){e=e!==void 0?e:[],n=n!==void 0?n:qr,super(e,n,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hh=class extends hi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:as}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ia(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ti,blending:os});r.uniforms.tEquirect.value=n;let a=new wn(s,r),o=n.minFilter;return n.minFilter===ur&&(n.minFilter=as),new ch(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}},uc=new we,Sm=new we,Em=new rn,Ms=class{constructor(e=new we(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){let s=uc.subVectors(i,n).cross(Sm.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){let i=e.delta(uc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:n.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){let i=n||Em.getNormalMatrix(e),s=this.coplanarPoint(uc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},sr=new pr,Ao=new we,Jo=class{constructor(e=new Ms,n=new Ms,i=new Ms,s=new Ms,r=new Ms,a=new Ms){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ts){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],f=s[5],d=s[6],u=s[7],p=s[8],g=s[9],y=s[10],m=s[11],h=s[12],C=s[13],E=s[14],M=s[15];if(i[0].setComponents(l-r,u-c,m-p,M-h).normalize(),i[1].setComponents(l+r,u+c,m+p,M+h).normalize(),i[2].setComponents(l+a,u+f,m+g,M+C).normalize(),i[3].setComponents(l-a,u-f,m-g,M-C).normalize(),i[4].setComponents(l-o,u-d,m-y,M-E).normalize(),n===Ts)i[5].setComponents(l+o,u+d,m+y,M+E).normalize();else if(n===Ho)i[5].setComponents(o,d,y,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),sr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(sr)}intersectsSprite(e){return sr.center.set(0,0,0),sr.radius=.7071067811865476,sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(sr)}intersectsSphere(e){let n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Ao.x=s.normal.x>0?e.max.x:e.min.x,Ao.y=s.normal.y>0?e.max.y:e.min.y,Ao.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function nd(){let t=null,e=!1,n=null,i=null;function s(r,a){n(r,a),i=t.requestAnimationFrame(s)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function Tm(t){let e=new WeakMap;function n(o,l){let c=o.array,f=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){let f=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,f);else{d.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<d.length;p++){let g=d[u],y=d[p];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let p=0,g=d.length;p<g;p++){let y=d[p];t.bufferSubData(c,y.start*f.BYTES_PER_ELEMENT,f,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ws=class t extends yn{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};let r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,d=e/o,u=n/l,p=[],g=[],y=[],m=[];for(let h=0;h<f;h++){let C=h*u-a;for(let E=0;E<c;E++){let M=E*d-r;g.push(M,-C,0),y.push(0,0,1),m.push(E/o),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let C=0;C<o;C++){let E=C+c*h,M=C+c*(h+1),W=C+1+c*(h+1),P=C+1+c*h;p.push(E,M,P),p.push(M,W,P)}this.setIndex(p),this.setAttribute("position",new Rn(g,3)),this.setAttribute("normal",new Rn(y,3)),this.setAttribute("uv",new Rn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}},Am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rm=`#ifdef USE_ALPHAHASH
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
#endif`,Cm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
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
#endif`,Lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Om=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Km=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,Jm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jm=`vec3 transformedNormal = objectNormal;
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
#endif`,Qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,og=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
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
}`,mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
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
#endif`,bg=`#ifdef USE_ENVMAP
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
#endif`,yg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Sg=`PhysicalMaterial material;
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
#endif`,Eg=`struct PhysicalMaterial {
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
}`,Tg=`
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
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ig=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ng=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ug=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Og=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,e0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,n0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,i0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,s0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,r0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,a0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,l0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,h0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,u0=`float getShadowMask() {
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
}`,f0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,d0=`#ifdef USE_SKINNING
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
#endif`,p0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,m0=`#ifdef USE_SKINNING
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
#endif`,g0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,v0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,b0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,y0=`#ifdef USE_TRANSMISSION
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
#endif`,_0=`#ifdef USE_TRANSMISSION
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
#endif`,w0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,E0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,A0=`uniform sampler2D t2D;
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
}`,R0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,I0=`#if DEPTH_PACKING == 3200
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
}`,L0=`#define DISTANCE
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
}`,N0=`#define DISTANCE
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
}`,U0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`uniform float scale;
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
}`,B0=`uniform vec3 diffuse;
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
}`,O0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,H0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,G0=`#define MATCAP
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
}`,W0=`#define MATCAP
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
}`,q0=`#define NORMAL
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
}`,X0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,K0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,J0=`#define STANDARD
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
}`,j0=`#define TOON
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
}`,Q0=`#define TOON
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
}`,ev=`uniform float size;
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
}`,tv=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 color;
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
}`,sv=`uniform float rotation;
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
}`,rv=`uniform vec3 diffuse;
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
}`,on={alphahash_fragment:Am,alphahash_pars_fragment:Rm,alphamap_fragment:Cm,alphamap_pars_fragment:km,alphatest_fragment:Pm,alphatest_pars_fragment:zm,aomap_fragment:Im,aomap_pars_fragment:Lm,batching_pars_vertex:Nm,batching_vertex:Um,begin_vertex:Dm,beginnormal_vertex:Fm,bsdfs:Bm,iridescence_fragment:Om,bumpmap_pars_fragment:$m,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Wm,color_fragment:qm,color_pars_fragment:Xm,color_pars_vertex:Zm,color_vertex:Km,common:Ym,cube_uv_reflection_fragment:Jm,defaultnormal_vertex:jm,displacementmap_pars_vertex:Qm,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:ag,envmap_pars_fragment:og,envmap_pars_vertex:lg,envmap_physical_pars_fragment:bg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:fg,fog_pars_fragment:dg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:mg,lights_lambert_fragment:gg,lights_lambert_pars_fragment:vg,lights_pars_begin:xg,lights_toon_fragment:yg,lights_toon_pars_fragment:_g,lights_phong_fragment:wg,lights_phong_pars_fragment:Mg,lights_physical_fragment:Sg,lights_physical_pars_fragment:Eg,lights_fragment_begin:Tg,lights_fragment_maps:Ag,lights_fragment_end:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Pg,logdepthbuf_vertex:zg,map_fragment:Ig,map_pars_fragment:Lg,map_particle_fragment:Ng,map_particle_pars_fragment:Ug,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Bg,morphcolor_vertex:Og,morphnormal_vertex:$g,morphtarget_pars_vertex:Hg,morphtarget_vertex:Vg,normal_fragment_begin:Gg,normal_fragment_maps:Wg,normal_pars_fragment:qg,normal_pars_vertex:Xg,normal_vertex:Zg,normalmap_pars_fragment:Kg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:Jg,clearcoat_pars_fragment:jg,iridescence_pars_fragment:Qg,opaque_fragment:e0,packing:t0,premultiplied_alpha_fragment:n0,project_vertex:i0,dithering_fragment:s0,dithering_pars_fragment:r0,roughnessmap_fragment:a0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:l0,shadowmap_pars_vertex:c0,shadowmap_vertex:h0,shadowmask_pars_fragment:u0,skinbase_vertex:f0,skinning_pars_vertex:d0,skinning_vertex:p0,skinnormal_vertex:m0,specularmap_fragment:g0,specularmap_pars_fragment:v0,tonemapping_fragment:x0,tonemapping_pars_fragment:b0,transmission_fragment:y0,transmission_pars_fragment:_0,uv_pars_fragment:w0,uv_pars_vertex:M0,uv_vertex:S0,worldpos_vertex:E0,background_vert:T0,background_frag:A0,backgroundCube_vert:R0,backgroundCube_frag:C0,cube_vert:k0,cube_frag:P0,depth_vert:z0,depth_frag:I0,distanceRGBA_vert:L0,distanceRGBA_frag:N0,equirect_vert:U0,equirect_frag:D0,linedashed_vert:F0,linedashed_frag:B0,meshbasic_vert:O0,meshbasic_frag:$0,meshlambert_vert:H0,meshlambert_frag:V0,meshmatcap_vert:G0,meshmatcap_frag:W0,meshnormal_vert:q0,meshnormal_frag:X0,meshphong_vert:Z0,meshphong_frag:K0,meshphysical_vert:Y0,meshphysical_frag:J0,meshtoon_vert:j0,meshtoon_frag:Q0,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},bt={common:{diffuse:{value:new cn(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rn}},envmap:{envMap:{value:null},envMapRotation:{value:new rn},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rn},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new cn(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new cn(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0},uvTransform:{value:new rn}},sprite:{diffuse:{value:new cn(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rn},alphaMap:{value:null},alphaMapTransform:{value:new rn},alphaTest:{value:0}}},rs={basic:{uniforms:vi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:on.meshbasic_vert,fragmentShader:on.meshbasic_frag},lambert:{uniforms:vi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new cn(0)}}]),vertexShader:on.meshlambert_vert,fragmentShader:on.meshlambert_frag},phong:{uniforms:vi([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new cn(0)},specular:{value:new cn(1118481)},shininess:{value:30}}]),vertexShader:on.meshphong_vert,fragmentShader:on.meshphong_frag},standard:{uniforms:vi([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new cn(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:on.meshphysical_vert,fragmentShader:on.meshphysical_frag},toon:{uniforms:vi([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new cn(0)}}]),vertexShader:on.meshtoon_vert,fragmentShader:on.meshtoon_frag},matcap:{uniforms:vi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:on.meshmatcap_vert,fragmentShader:on.meshmatcap_frag},points:{uniforms:vi([bt.points,bt.fog]),vertexShader:on.points_vert,fragmentShader:on.points_frag},dashed:{uniforms:vi([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:on.linedashed_vert,fragmentShader:on.linedashed_frag},depth:{uniforms:vi([bt.common,bt.displacementmap]),vertexShader:on.depth_vert,fragmentShader:on.depth_frag},normal:{uniforms:vi([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:on.meshnormal_vert,fragmentShader:on.meshnormal_frag},sprite:{uniforms:vi([bt.sprite,bt.fog]),vertexShader:on.sprite_vert,fragmentShader:on.sprite_frag},background:{uniforms:{uvTransform:{value:new rn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:on.background_vert,fragmentShader:on.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rn}},vertexShader:on.backgroundCube_vert,fragmentShader:on.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:on.cube_vert,fragmentShader:on.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:on.equirect_vert,fragmentShader:on.equirect_frag},distanceRGBA:{uniforms:vi([bt.common,bt.displacementmap,{referencePosition:{value:new we},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:on.distanceRGBA_vert,fragmentShader:on.distanceRGBA_frag},shadow:{uniforms:vi([bt.lights,bt.fog,{color:{value:new cn(0)},opacity:{value:1}}]),vertexShader:on.shadow_vert,fragmentShader:on.shadow_frag}};rs.physical={uniforms:vi([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rn},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rn},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rn},sheen:{value:0},sheenColor:{value:new cn(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rn},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rn},attenuationDistance:{value:0},attenuationColor:{value:new cn(0)},specularColor:{value:new cn(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rn},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rn}}]),vertexShader:on.meshphysical_vert,fragmentShader:on.meshphysical_frag};var Ro={r:0,b:0,g:0},rr=new Cs,av=new Hn;function ov(t,e,n,i,s,r,a){let o=new cn(0),l=r===!0?0:1,c,f,d=null,u=0,p=null;function g(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?n:e).get(E)),E}function y(C){let E=!1,M=g(C);M===null?h(o,l):M&&M.isColor&&(h(M,1),E=!0);let W=t.xr.getEnvironmentBlendMode();W==="additive"?i.buffers.color.setClear(0,0,0,1,a):W==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(t.autoClear||E)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(C,E){let M=g(E);M&&(M.isCubeTexture||M.mapping===al)?(f===void 0&&(f=new wn(new Ia(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Jr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(W,P,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),rr.copy(E.backgroundRotation),rr.x*=-1,rr.y*=-1,rr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),f.material.uniforms.envMap.value=M,f.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(av.makeRotationFromEuler(rr)),f.material.toneMapped=xn.getTransfer(M.colorSpace)!==An,(d!==M||u!==M.version||p!==t.toneMapping)&&(f.material.needsUpdate=!0,d=M,u=M.version,p=t.toneMapping),f.layers.enableAll(),C.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new wn(new Ws(2,2),new sn({name:"BackgroundMaterial",uniforms:Jr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:Hs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=xn.getTransfer(M.colorSpace)!==An,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,p=t.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null))}function h(C,E){C.getRGB(Ro,td(t)),i.buffers.color.setClear(Ro.r,Ro.g,Ro.b,E,a)}return{getClearColor:function(){return o},setClearColor:function(C,E=1){o.set(C),l=E,h(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(C){l=C,h(o,l)},render:y,addToRenderList:m}}function lv(t,e){let n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(b,A,I,U,se){let fe=!1,re=d(U,I,A);r!==re&&(r=re,c(r.object)),fe=p(b,U,I,se),fe&&g(b,U,I,se),se!==null&&e.update(se,t.ELEMENT_ARRAY_BUFFER),(fe||a)&&(a=!1,M(b,A,I,U),se!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function l(){return t.createVertexArray()}function c(b){return t.bindVertexArray(b)}function f(b){return t.deleteVertexArray(b)}function d(b,A,I){let U=I.wireframe===!0,se=i[b.id];se===void 0&&(se={},i[b.id]=se);let fe=se[A.id];fe===void 0&&(fe={},se[A.id]=fe);let re=fe[U];return re===void 0&&(re=u(l()),fe[U]=re),re}function u(b){let A=[],I=[],U=[];for(let se=0;se<n;se++)A[se]=0,I[se]=0,U[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:I,attributeDivisors:U,object:b,attributes:{},index:null}}function p(b,A,I,U){let se=r.attributes,fe=A.attributes,re=0,Ae=I.getAttributes();for(let N in Ae)if(Ae[N].location>=0){let te=se[N],ae=fe[N];if(ae===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(ae=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(ae=b.instanceColor)),te===void 0||te.attribute!==ae||ae&&te.data!==ae.data)return!0;re++}return r.attributesNum!==re||r.index!==U}function g(b,A,I,U){let se={},fe=A.attributes,re=0,Ae=I.getAttributes();for(let N in Ae)if(Ae[N].location>=0){let te=fe[N];te===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(te=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(te=b.instanceColor));let ae={};ae.attribute=te,te&&te.data&&(ae.data=te.data),se[N]=ae,re++}r.attributes=se,r.attributesNum=re,r.index=U}function y(){let b=r.newAttributes;for(let A=0,I=b.length;A<I;A++)b[A]=0}function m(b){h(b,0)}function h(b,A){let I=r.newAttributes,U=r.enabledAttributes,se=r.attributeDivisors;I[b]=1,U[b]===0&&(t.enableVertexAttribArray(b),U[b]=1),se[b]!==A&&(t.vertexAttribDivisor(b,A),se[b]=A)}function C(){let b=r.newAttributes,A=r.enabledAttributes;for(let I=0,U=A.length;I<U;I++)A[I]!==b[I]&&(t.disableVertexAttribArray(I),A[I]=0)}function E(b,A,I,U,se,fe,re){re===!0?t.vertexAttribIPointer(b,A,I,se,fe):t.vertexAttribPointer(b,A,I,U,se,fe)}function M(b,A,I,U){y();let se=U.attributes,fe=I.getAttributes(),re=A.defaultAttributeValues;for(let Ae in fe){let N=fe[Ae];if(N.location>=0){let B=se[Ae];if(B===void 0&&(Ae==="instanceMatrix"&&b.instanceMatrix&&(B=b.instanceMatrix),Ae==="instanceColor"&&b.instanceColor&&(B=b.instanceColor)),B!==void 0){let te=B.normalized,ae=B.itemSize,O=e.get(B);if(O===void 0)continue;let me=O.buffer,$=O.type,pe=O.bytesPerElement,Ne=$===t.INT||$===t.UNSIGNED_INT||B.gpuType===Dh;if(B.isInterleavedBufferAttribute){let Ue=B.data,je=Ue.stride,Xe=B.offset;if(Ue.isInstancedInterleavedBuffer){for(let Ze=0;Ze<N.locationSize;Ze++)h(N.location+Ze,Ue.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Ze=0;Ze<N.locationSize;Ze++)m(N.location+Ze);t.bindBuffer(t.ARRAY_BUFFER,me);for(let Ze=0;Ze<N.locationSize;Ze++)E(N.location+Ze,ae/N.locationSize,$,te,je*pe,(Xe+ae/N.locationSize*Ze)*pe,Ne)}else{if(B.isInstancedBufferAttribute){for(let Ue=0;Ue<N.locationSize;Ue++)h(N.location+Ue,B.meshPerAttribute);b.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Ue=0;Ue<N.locationSize;Ue++)m(N.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,me);for(let Ue=0;Ue<N.locationSize;Ue++)E(N.location+Ue,ae/N.locationSize,$,te,ae*pe,ae/N.locationSize*Ue*pe,Ne)}}else if(re!==void 0){let te=re[Ae];if(te!==void 0)switch(te.length){case 2:t.vertexAttrib2fv(N.location,te);break;case 3:t.vertexAttrib3fv(N.location,te);break;case 4:t.vertexAttrib4fv(N.location,te);break;default:t.vertexAttrib1fv(N.location,te)}}}}C()}function W(){x();for(let b in i){let A=i[b];for(let I in A){let U=A[I];for(let se in U)f(U[se].object),delete U[se];delete A[I]}delete i[b]}}function P(b){if(i[b.id]===void 0)return;let A=i[b.id];for(let I in A){let U=A[I];for(let se in U)f(U[se].object),delete U[se];delete A[I]}delete i[b.id]}function X(b){for(let A in i){let I=i[A];if(I[b.id]===void 0)continue;let U=I[b.id];for(let se in U)f(U[se].object),delete U[se];delete I[b.id]}}function x(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:x,resetDefaultState:v,dispose:W,releaseStatesOfGeometry:P,releaseStatesOfProgram:X,initAttributes:y,enableAttribute:m,disableUnusedAttributes:C}}function cv(t,e,n){let i;function s(c){i=c}function r(c,f){t.drawArrays(i,c,f),n.update(f,i,1)}function a(c,f,d){d!==0&&(t.drawArraysInstanced(i,c,f,d),n.update(f,i,d))}function o(c,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,f,0,d);let p=0;for(let g=0;g<d;g++)p+=f[g];n.update(p,i,1)}function l(c,f,d,u){if(d===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],f[g],u[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,f,0,u,0,d);let g=0;for(let y=0;y<d;y++)g+=f[y]*u[y];n.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hv(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let X=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(X.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(X){return!(X!==Zi&&i.convert(X)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(X){let x=X===Li&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(X!==Rs&&i.convert(X)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&X!==Es&&!x)}function l(X){if(X==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";X="mediump"}return X==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp",f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=n.logarithmicDepthBuffer===!0,u=n.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),h=t.getParameter(t.MAX_VERTEX_ATTRIBS),C=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),E=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),W=g>0,P=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:C,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:W,maxSamples:P}}function uv(t){let e=this,n=null,i=0,s=!1,r=!1,a=new Ms,o=new rn,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let p=d.length!==0||u||i!==0||s;return s=u,i=d.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=f(d,u,0)},this.setState=function(d,u,p){let g=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,h=t.get(d);if(!s||g===null||g.length===0||r&&!m)r?f(null):c();else{let C=r?0:i,E=C*4,M=h.clippingState||null;l.value=M,M=f(g,u,E,p);for(let W=0;W!==E;++W)M[W]=n[W];h.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(d,u,p,g){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,g!==!0||m===null){let h=p+y*4,C=u.matrixWorldInverse;o.getNormalMatrix(C),(m===null||m.length<h)&&(m=new Float32Array(h));for(let E=0,M=p;E!==y;++E,M+=4)a.copy(d[E]).applyMatrix4(C,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function fv(t){let e=new WeakMap;function n(a,o){return o===Rc?a.mapping=qr:o===Cc&&(a.mapping=Xr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Rc||o===Cc)if(e.has(a)){let l=e.get(a).texture;return n(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new hh(l.height);return c.fromEquirectangularTexture(t,a),e.set(a,c),a.addEventListener("dispose",s),n(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var La=class extends Ko{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},Or=4,lf=[.125,.215,.35,.446,.526,.582],cr=20,fc=new La,cf=new cn,dc=null,pc=0,mc=0,gc=!1,or=(1+Math.sqrt(5))/2,Br=1/or,hf=[new we(-or,Br,0),new we(or,Br,0),new we(-Br,0,or),new we(Br,0,or),new we(0,or,-Br),new we(0,or,Br),new we(-1,1,-1),new we(1,1,-1),new we(-1,1,1),new we(1,1,1)],jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,s=100){dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),n>0&&this._blur(r,0,0,n),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ff(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(dc,pc,mc),this._renderer.xr.enabled=gc,e.scissorTest=!1,Co(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===qr||e.mapping===Xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),dc=this._renderer.getRenderTarget(),pc=this._renderer.getActiveCubeFace(),mc=this._renderer.getActiveMipmapLevel(),gc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:as,minFilter:as,generateMipmaps:!1,type:Li,format:Zi,colorSpace:Qr,depthBuffer:!1},s=uf(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uf(e,n,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dv(r)),this._blurMaterial=pv(r,e,n)}return s}_compileMaterial(e){let n=new wn(this._lodPlanes[0],e);this._renderer.compile(n,fc)}_sceneToCubeUV(e,n,i,s){let o=new xi(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(cf),f.toneMapping=ls,f.autoClear=!1;let p=new Yr({name:"PMREM.Background",side:Ti,depthWrite:!1,depthTest:!1}),g=new wn(new Ia,p),y=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,y=!0):(p.color.copy(cf),y=!0);for(let h=0;h<6;h++){let C=h%3;C===0?(o.up.set(0,l[h],0),o.lookAt(c[h],0,0)):C===1?(o.up.set(0,0,l[h]),o.lookAt(0,c[h],0)):(o.up.set(0,l[h],0),o.lookAt(0,0,c[h]));let E=this._cubeSize;Co(s,C*E,h>2?E:0,E,E),f.setRenderTarget(s),y&&f.render(g,o),f.render(e,o)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,e.background=m}_textureToCubeUV(e,n){let i=this._renderer,s=e.mapping===qr||e.mapping===Xr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ff());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new wn(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Co(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(a,fc)}_applyPMREM(e){let n=this._renderer,i=n.autoClear;n.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=hf[(s-r-1)%hf.length];this._blur(e,r-1,r,a,o)}n.autoClear=i}_blur(e,n,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,n,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,n,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,d=new wn(this._lodPlanes[s],c),u=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cr-1),y=r/g,m=isFinite(r)?1+Math.floor(f*y):cr;m>cr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cr}`);let h=[],C=0;for(let X=0;X<cr;++X){let x=X/y,v=Math.exp(-x*x/2);h.push(v),X===0?C+=v:X<m&&(C+=2*v)}for(let X=0;X<h.length;X++)h[X]=h[X]/C;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:E}=this;u.dTheta.value=g,u.mipInt.value=E-i;let M=this._sizeLods[s],W=3*M*(s>E-Or?s-E+Or:0),P=4*(this._cubeSize-M);Co(n,W,P,3*M,2*M),l.setRenderTarget(n),l.render(d,fc)}};function dv(t){let e=[],n=[],i=[],s=t,r=t-Or+1+lf.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);n.push(o);let l=1/o;a>t-Or?l=lf[a-t+Or-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),f=-c,d=1+c,u=[f,f,d,f,d,d,f,f,d,d,f,d],p=6,g=6,y=3,m=2,h=1,C=new Float32Array(y*g*p),E=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let P=0;P<p;P++){let X=P%3*2/3-1,x=P>2?0:-1,v=[X,x,0,X+2/3,x,0,X+2/3,x+1,0,X,x,0,X+2/3,x+1,0,X,x+1,0];C.set(v,y*g*P),E.set(u,m*g*P);let b=[P,P,P,P,P,P];M.set(b,h*g*P)}let W=new yn;W.setAttribute("position",new mn(C,y)),W.setAttribute("uv",new mn(E,m)),W.setAttribute("faceIndex",new mn(M,h)),e.push(W),s>Or&&s--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function uf(t,e,n){let i=new hi(t,e,n);return i.texture.mapping=al,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Co(t,e,n,i,s){t.viewport.set(e,n,i,s),t.scissor.set(e,n,i,s)}function pv(t,e,n){let i=new Float32Array(cr),s=new we(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function ff(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vh(),fragmentShader:`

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
		`,blending:os,depthTest:!1,depthWrite:!1})}function df(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:os,depthTest:!1,depthWrite:!1})}function Vh(){return`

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
	`}function mv(t){let e=new WeakMap,n=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Rc||l===Cc,f=l===qr||l===Xr;if(c||f){let d=e.get(o),u=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return n===null&&(n=new jo(t)),d=c?n.fromEquirectangular(o,d):n.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return c&&p&&p.height>0||f&&p&&s(p)?(n===null&&(n=new jo(t)),d=c?n.fromEquirectangular(o):n.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:a}}function gv(t){let e={};function n(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=t.getExtension(i)}return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Ra("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function vv(t,e,n,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&e.remove(u.index);for(let g in u.attributes)e.remove(u.attributes[g]);for(let g in u.morphAttributes){let y=u.morphAttributes[g];for(let m=0,h=y.length;m<h;m++)e.remove(y[m])}u.removeEventListener("dispose",a),delete s[u.id];let p=r.get(u);p&&(e.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,n.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,n.memory.geometries++),u}function l(d){let u=d.attributes;for(let g in u)e.update(u[g],t.ARRAY_BUFFER);let p=d.morphAttributes;for(let g in p){let y=p[g];for(let m=0,h=y.length;m<h;m++)e.update(y[m],t.ARRAY_BUFFER)}}function c(d){let u=[],p=d.index,g=d.attributes.position,y=0;if(p!==null){let C=p.array;y=p.version;for(let E=0,M=C.length;E<M;E+=3){let W=C[E+0],P=C[E+1],X=C[E+2];u.push(W,P,P,X,X,W)}}else if(g!==void 0){let C=g.array;y=g.version;for(let E=0,M=C.length/3-1;E<M;E+=3){let W=E+0,P=E+1,X=E+2;u.push(W,P,P,X,X,W)}}else return;let m=new(Qf(u)?Zo:Xo)(u,1);m.version=y;let h=r.get(d);h&&e.remove(h),r.set(d,m)}function f(d){let u=r.get(d);if(u){let p=d.index;p!==null&&u.version<p.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:f}}function xv(t,e,n){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){t.drawElements(i,p,r,u*a),n.update(p,i,1)}function c(u,p,g){g!==0&&(t.drawElementsInstanced(i,p,r,u*a,g),n.update(p,i,g))}function f(u,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];n.update(m,i,1)}function d(u,p,g,y){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<u.length;h++)c(u[h]/a,p[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,y,0,g);let h=0;for(let C=0;C<g;C++)h+=p[C]*y[C];n.update(h,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function bv(t){let e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function yv(t,e,n){let i=new WeakMap,s=new Pn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==d){let v=function(){X.dispose(),i.delete(o),o.removeEventListener("dispose",v)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],E=0;p===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let M=o.attributes.position.count*E,W=1;M>e.maxTextureSize&&(W=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let P=new Float32Array(M*W*4*d),X=new Wo(P,M,W,d);X.type=Es,X.needsUpdate=!0;let x=E*4;for(let b=0;b<d;b++){let A=m[b],I=h[b],U=C[b],se=M*W*4*b;for(let fe=0;fe<A.count;fe++){let re=fe*x;p===!0&&(s.fromBufferAttribute(A,fe),P[se+re+0]=s.x,P[se+re+1]=s.y,P[se+re+2]=s.z,P[se+re+3]=0),g===!0&&(s.fromBufferAttribute(I,fe),P[se+re+4]=s.x,P[se+re+5]=s.y,P[se+re+6]=s.z,P[se+re+7]=0),y===!0&&(s.fromBufferAttribute(U,fe),P[se+re+8]=s.x,P[se+re+9]=s.y,P[se+re+10]=s.z,P[se+re+11]=U.itemSize===4?s.w:1)}}u={count:d,texture:X,size:new Jt(M,W)},i.set(o,u),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",g),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function _v(t,e,n,i){let s=new WeakMap;function r(l){let c=i.render.frame,f=l.geometry,d=e.get(l,f);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:r,dispose:a}}var Qo=class extends Oi{constructor(e,n,i,s,r,a,o,l,c,f=Hr){if(f!==Hr&&f!==Kr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Hr&&(i=fr),i===void 0&&f===Kr&&(i=Zr),super(null,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:n},this.magFilter=o!==void 0?o:Ki,this.minFilter=l!==void 0?l:Ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}},id=new Oi,pf=new Qo(1,1),sd=new Wo,rd=new lh,ad=new Yo,mf=[],gf=[],vf=new Float32Array(16),xf=new Float32Array(9),bf=new Float32Array(4);function ta(t,e,n){let i=t[0];if(i<=0||i>0)return t;let s=e*n,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function ti(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function ni(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function cl(t,e){let n=gf[e];n===void 0&&(n=new Int32Array(e),gf[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function wv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function Mv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ti(n,e))return;t.uniform2fv(this.addr,e),ni(n,e)}}function Sv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ti(n,e))return;t.uniform3fv(this.addr,e),ni(n,e)}}function Ev(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ti(n,e))return;t.uniform4fv(this.addr,e),ni(n,e)}}function Tv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ti(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),ni(n,e)}else{if(ti(n,i))return;bf.set(i),t.uniformMatrix2fv(this.addr,!1,bf),ni(n,i)}}function Av(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ti(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),ni(n,e)}else{if(ti(n,i))return;xf.set(i),t.uniformMatrix3fv(this.addr,!1,xf),ni(n,i)}}function Rv(t,e){let n=this.cache,i=e.elements;if(i===void 0){if(ti(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),ni(n,e)}else{if(ti(n,i))return;vf.set(i),t.uniformMatrix4fv(this.addr,!1,vf),ni(n,i)}}function Cv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function kv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ti(n,e))return;t.uniform2iv(this.addr,e),ni(n,e)}}function Pv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ti(n,e))return;t.uniform3iv(this.addr,e),ni(n,e)}}function zv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ti(n,e))return;t.uniform4iv(this.addr,e),ni(n,e)}}function Iv(t,e){let n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Lv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ti(n,e))return;t.uniform2uiv(this.addr,e),ni(n,e)}}function Nv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ti(n,e))return;t.uniform3uiv(this.addr,e),ni(n,e)}}function Uv(t,e){let n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ti(n,e))return;t.uniform4uiv(this.addr,e),ni(n,e)}}function Dv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?(pf.compareFunction=jf,r=pf):r=id,n.setTexture2D(e||r,s)}function Fv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||rd,s)}function Bv(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTextureCube(e||ad,s)}function Ov(t,e,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||sd,s)}function $v(t){switch(t){case 5126:return wv;case 35664:return Mv;case 35665:return Sv;case 35666:return Ev;case 35674:return Tv;case 35675:return Av;case 35676:return Rv;case 5124:case 35670:return Cv;case 35667:case 35671:return kv;case 35668:case 35672:return Pv;case 35669:case 35673:return zv;case 5125:return Iv;case 36294:return Lv;case 36295:return Nv;case 36296:return Uv;case 35678:case 36198:case 36298:case 36306:case 35682:return Dv;case 35679:case 36299:case 36307:return Fv;case 35680:case 36300:case 36308:case 36293:return Bv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Hv(t,e){t.uniform1fv(this.addr,e)}function Vv(t,e){let n=ta(e,this.size,2);t.uniform2fv(this.addr,n)}function Gv(t,e){let n=ta(e,this.size,3);t.uniform3fv(this.addr,n)}function Wv(t,e){let n=ta(e,this.size,4);t.uniform4fv(this.addr,n)}function qv(t,e){let n=ta(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Xv(t,e){let n=ta(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Zv(t,e){let n=ta(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function Kv(t,e){t.uniform1iv(this.addr,e)}function Yv(t,e){t.uniform2iv(this.addr,e)}function Jv(t,e){t.uniform3iv(this.addr,e)}function jv(t,e){t.uniform4iv(this.addr,e)}function Qv(t,e){t.uniform1uiv(this.addr,e)}function ex(t,e){t.uniform2uiv(this.addr,e)}function tx(t,e){t.uniform3uiv(this.addr,e)}function nx(t,e){t.uniform4uiv(this.addr,e)}function ix(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ti(i,r)||(t.uniform1iv(this.addr,r),ni(i,r));for(let a=0;a!==s;++a)n.setTexture2D(e[a]||id,r[a])}function sx(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ti(i,r)||(t.uniform1iv(this.addr,r),ni(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||rd,r[a])}function rx(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ti(i,r)||(t.uniform1iv(this.addr,r),ni(i,r));for(let a=0;a!==s;++a)n.setTextureCube(e[a]||ad,r[a])}function ax(t,e,n){let i=this.cache,s=e.length,r=cl(n,s);ti(i,r)||(t.uniform1iv(this.addr,r),ni(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||sd,r[a])}function ox(t){switch(t){case 5126:return Hv;case 35664:return Vv;case 35665:return Gv;case 35666:return Wv;case 35674:return qv;case 35675:return Xv;case 35676:return Zv;case 5124:case 35670:return Kv;case 35667:case 35671:return Yv;case 35668:case 35672:return Jv;case 35669:case 35673:return jv;case 5125:return Qv;case 36294:return ex;case 36295:return tx;case 36296:return nx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return sx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return ax}}var uh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=$v(n.type)}},fh=class{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=ox(n.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,n[o.id],i)}}},vc=/(\w+)(\])?(\[|\.)?/g;function yf(t,e){t.seq.push(e),t.map[e.id]=e}function lx(t,e,n){let i=t.name,s=i.length;for(vc.lastIndex=0;;){let r=vc.exec(i),a=vc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yf(n,c===void 0?new uh(o,t,e):new fh(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new dh(o),yf(n,d)),n=d}}}var Gr=class{constructor(e,n){this.seq=[],this.map={};let i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(n,s),a=e.getUniformLocation(n,r.name);lx(r,a,this)}}setValue(e,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){let s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in n&&i.push(a)}return i}};function _f(t,e,n){let i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}var cx=37297,hx=0;function ux(t,e){let n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var wf=new rn;function fx(t){xn._getMatrix(wf,xn.workingColorSpace,t);let e=`mat3( ${wf.elements.map(n=>n.toFixed(4))} )`;switch(xn.getTransfer(t)){case ol:return[e,"LinearTransferOETF"];case An:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Mf(t,e,n){let i=t.getShaderParameter(e,t.COMPILE_STATUS),s=t.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return n.toUpperCase()+`

`+s+`

`+ux(t.getShaderSource(e),a)}else return s}function dx(t,e){let n=fx(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function px(t,e){let n;switch(e){case Bp:n="Linear";break;case Op:n="Reinhard";break;case $p:n="Cineon";break;case Hp:n="ACESFilmic";break;case Gp:n="AgX";break;case Wp:n="Neutral";break;case Vp:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var ko=new we;function mx(){xn.getLuminanceCoefficients(ko);let t=ko.x.toFixed(4),e=ko.y.toFixed(4),n=ko.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function vx(t){let e=[];for(let n in t){let i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function xx(t,e){let n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=t.getActiveAttrib(e,s),a=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function Ca(t){return t!==""}function Sf(t,e){let n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ef(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(t){return t.replace(bx,_x)}var yx=new Map;function _x(t,e){let n=on[e];if(n===void 0){let i=yx.get(e);if(i!==void 0)n=on[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ph(n)}var wx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(t){return t.replace(wx,Mx)}function Mx(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function Sx(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Bf?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===_p?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===ws&&(e="SHADOWMAP_TYPE_VSM"),e}function Ex(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case qr:case Xr:e="ENVMAP_TYPE_CUBE";break;case al:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Tx(t){let e="ENVMAP_MODE_REFLECTION";if(t.envMap)switch(t.envMapMode){case Xr:e="ENVMAP_MODE_REFRACTION";break}return e}function Ax(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Of:e="ENVMAP_BLENDING_MULTIPLY";break;case Dp:e="ENVMAP_BLENDING_MIX";break;case Fp:e="ENVMAP_BLENDING_ADD";break}return e}function Rx(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function Cx(t,e,n,i){let s=t.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=Sx(n),c=Ex(n),f=Tx(n),d=Ax(n),u=Rx(n),p=gx(n),g=vx(r),y=s.createProgram(),m,h,C=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ca).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ca).join(`
`),h.length>0&&(h+=`
`)):(m=[Af(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+f:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),h=[Af(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ls?"#define TONE_MAPPING":"",n.toneMapping!==ls?on.tonemapping_pars_fragment:"",n.toneMapping!==ls?px("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",on.colorspace_pars_fragment,dx("linearToOutputTexel",n.outputColorSpace),mx(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ca).join(`
`)),a=ph(a),a=Sf(a,n),a=Ef(a,n),o=ph(o),o=Sf(o,n),o=Ef(o,n),a=Tf(a),o=Tf(o),n.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",n.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let E=C+m+a,M=C+h+o,W=_f(s,s.VERTEX_SHADER,E),P=_f(s,s.FRAGMENT_SHADER,M);s.attachShader(y,W),s.attachShader(y,P),n.index0AttributeName!==void 0?s.bindAttribLocation(y,0,n.index0AttributeName):n.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function X(A){if(t.debug.checkShaderErrors){let I=s.getProgramInfoLog(y).trim(),U=s.getShaderInfoLog(W).trim(),se=s.getShaderInfoLog(P).trim(),fe=!0,re=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(fe=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,y,W,P);else{let Ae=Mf(s,W,"vertex"),N=Mf(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+I+`
`+Ae+`
`+N)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(U===""||se==="")&&(re=!1);re&&(A.diagnostics={runnable:fe,programLog:I,vertexShader:{log:U,prefix:m},fragmentShader:{log:se,prefix:h}})}s.deleteShader(W),s.deleteShader(P),x=new Gr(s,y),v=xx(s,y)}let x;this.getUniforms=function(){return x===void 0&&X(this),x};let v;this.getAttributes=function(){return v===void 0&&X(this),v};let b=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(y,cx)),b},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=hx++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=W,this.fragmentShader=P,this}var kx=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let n=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(n),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let n=this.materialCache.get(e);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let n=this.materialCache,i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){let n=this.shaderCache,i=n.get(e);return i===void 0&&(i=new gh(e),n.set(e,i)),i}},gh=class{constructor(e){this.id=kx++,this.code=e,this.usedTimes=0}};function Px(t,e,n,i,s,r,a){let o=new qo,l=new mh,c=new Set,f=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,b,A,I,U){let se=I.fog,fe=U.geometry,re=v.isMeshStandardMaterial?I.environment:null,Ae=(v.isMeshStandardMaterial?n:e).get(v.envMap||re),N=Ae&&Ae.mapping===al?Ae.image.height:null,B=g[v.type];v.precision!==null&&(p=s.getMaxPrecision(v.precision),p!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",p,"instead."));let te=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,ae=te!==void 0?te.length:0,O=0;fe.morphAttributes.position!==void 0&&(O=1),fe.morphAttributes.normal!==void 0&&(O=2),fe.morphAttributes.color!==void 0&&(O=3);let me,$,pe,Ne;if(B){let Ie=rs[B];me=Ie.vertexShader,$=Ie.fragmentShader}else me=v.vertexShader,$=v.fragmentShader,l.update(v),pe=l.getVertexShaderID(v),Ne=l.getFragmentShaderID(v);let Ue=t.getRenderTarget(),je=t.state.buffers.depth.getReversed(),Xe=U.isInstancedMesh===!0,Ze=U.isBatchedMesh===!0,ht=!!v.map,yt=!!v.matcap,Ot=!!Ae,ne=!!v.aoMap,It=!!v.lightMap,vt=!!v.bumpMap,Ge=!!v.normalMap,nt=!!v.displacementMap,Tt=!!v.emissiveMap,_t=!!v.metalnessMap,z=!!v.roughnessMap,w=v.anisotropy>0,J=v.clearcoat>0,be=v.dispersion>0,Le=v.iridescence>0,T=v.sheen>0,Q=v.transmission>0,ge=w&&!!v.anisotropyMap,De=J&&!!v.clearcoatMap,rt=J&&!!v.clearcoatNormalMap,ze=J&&!!v.clearcoatRoughnessMap,D=Le&&!!v.iridescenceMap,ee=Le&&!!v.iridescenceThicknessMap,G=T&&!!v.sheenColorMap,K=T&&!!v.sheenRoughnessMap,Se=!!v.specularMap,ve=!!v.specularColorMap,He=!!v.specularIntensityMap,F=Q&&!!v.transmissionMap,Fe=Q&&!!v.thicknessMap,he=!!v.gradientMap,L=!!v.alphaMap,le=v.alphaTest>0,ke=!!v.alphaHash,Ye=!!v.extensions,Be=ls;v.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(Be=t.toneMapping);let mt={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:me,fragmentShader:$,defines:v.defines,customVertexShaderID:pe,customFragmentShaderID:Ne,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:p,batching:Ze,batchingColor:Ze&&U._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&U.instanceColor!==null,instancingMorph:Xe&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Ue===null?t.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Qr,alphaToCoverage:!!v.alphaToCoverage,map:ht,matcap:yt,envMap:Ot,envMapMode:Ot&&Ae.mapping,envMapCubeUVHeight:N,aoMap:ne,lightMap:It,bumpMap:vt,normalMap:Ge,displacementMap:u&&nt,emissiveMap:Tt,normalMapObjectSpace:Ge&&v.normalMapType===Yp,normalMapTangentSpace:Ge&&v.normalMapType===Kp,metalnessMap:_t,roughnessMap:z,anisotropy:w,anisotropyMap:ge,clearcoat:J,clearcoatMap:De,clearcoatNormalMap:rt,clearcoatRoughnessMap:ze,dispersion:be,iridescence:Le,iridescenceMap:D,iridescenceThicknessMap:ee,sheen:T,sheenColorMap:G,sheenRoughnessMap:K,specularMap:Se,specularColorMap:ve,specularIntensityMap:He,transmission:Q,transmissionMap:F,thicknessMap:Fe,gradientMap:he,opaque:v.transparent===!1&&v.blending===$r&&v.alphaToCoverage===!1,alphaMap:L,alphaTest:le,alphaHash:ke,combine:v.combine,mapUv:ht&&y(v.map.channel),aoMapUv:ne&&y(v.aoMap.channel),lightMapUv:It&&y(v.lightMap.channel),bumpMapUv:vt&&y(v.bumpMap.channel),normalMapUv:Ge&&y(v.normalMap.channel),displacementMapUv:nt&&y(v.displacementMap.channel),emissiveMapUv:Tt&&y(v.emissiveMap.channel),metalnessMapUv:_t&&y(v.metalnessMap.channel),roughnessMapUv:z&&y(v.roughnessMap.channel),anisotropyMapUv:ge&&y(v.anisotropyMap.channel),clearcoatMapUv:De&&y(v.clearcoatMap.channel),clearcoatNormalMapUv:rt&&y(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&y(v.clearcoatRoughnessMap.channel),iridescenceMapUv:D&&y(v.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&y(v.iridescenceThicknessMap.channel),sheenColorMapUv:G&&y(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(v.sheenRoughnessMap.channel),specularMapUv:Se&&y(v.specularMap.channel),specularColorMapUv:ve&&y(v.specularColorMap.channel),specularIntensityMapUv:He&&y(v.specularIntensityMap.channel),transmissionMapUv:F&&y(v.transmissionMap.channel),thicknessMapUv:Fe&&y(v.thicknessMap.channel),alphaMapUv:L&&y(v.alphaMap.channel),vertexTangents:!!fe.attributes.tangent&&(Ge||w),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!fe.attributes.uv&&(ht||L),fog:!!se,useFog:v.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:je,skinning:U.isSkinnedMesh===!0,morphTargets:fe.morphAttributes.position!==void 0,morphNormals:fe.morphAttributes.normal!==void 0,morphColors:fe.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:O,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:t.shadowMap.enabled&&A.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:ht&&v.map.isVideoTexture===!0&&xn.getTransfer(v.map.colorSpace)===An,decodeVideoTextureEmissive:Tt&&v.emissiveMap.isVideoTexture===!0&&xn.getTransfer(v.emissiveMap.colorSpace)===An,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ai,flipSided:v.side===Ti,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||Ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function h(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let A in v.defines)b.push(A),b.push(v.defines[A]);return v.isRawShaderMaterial===!1&&(C(b,v),E(b,v),b.push(t.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function C(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapCubeUVHeight),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.morphAttributeCount),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function E(v,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){let b=g[v.type],A;if(b){let I=rs[b];A=ea.clone(I.uniforms)}else A=v.uniforms;return A}function W(v,b){let A;for(let I=0,U=f.length;I<U;I++){let se=f[I];if(se.cacheKey===b){A=se,++A.usedTimes;break}}return A===void 0&&(A=new Cx(t,b,v,r),f.push(A)),A}function P(v){if(--v.usedTimes===0){let b=f.indexOf(v);f[b]=f[f.length-1],f.pop(),v.destroy()}}function X(v){l.remove(v)}function x(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:W,releaseProgram:P,releaseShaderCache:X,programs:f,dispose:x}}function zx(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function Ix(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Rf(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Cf(){let t=[],e=0,n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(d,u,p,g,y,m){let h=t[e];return h===void 0?(h={id:d.id,object:d,geometry:u,material:p,groupOrder:g,renderOrder:d.renderOrder,z:y,group:m},t[e]=h):(h.id=d.id,h.object=d,h.geometry=u,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=y,h.group=m),e++,h}function o(d,u,p,g,y,m){let h=a(d,u,p,g,y,m);p.transmission>0?i.push(h):p.transparent===!0?s.push(h):n.push(h)}function l(d,u,p,g,y,m){let h=a(d,u,p,g,y,m);p.transmission>0?i.unshift(h):p.transparent===!0?s.unshift(h):n.unshift(h)}function c(d,u){n.length>1&&n.sort(d||Ix),i.length>1&&i.sort(u||Rf),s.length>1&&s.sort(u||Rf)}function f(){for(let d=e,u=t.length;d<u;d++){let p=t[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:f,sort:c}}function Lx(){let t=new WeakMap;function e(i,s){let r=t.get(i),a;return r===void 0?(a=new Cf,t.set(i,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function Nx(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new we,color:new cn};break;case"SpotLight":n={position:new we,direction:new we,color:new cn,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new we,color:new cn,distance:0,decay:0};break;case"HemisphereLight":n={direction:new we,skyColor:new cn,groundColor:new cn};break;case"RectAreaLight":n={color:new cn,position:new we,halfWidth:new we,halfHeight:new we};break}return t[e.id]=n,n}}}function Ux(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}var Dx=0;function Fx(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Bx(t){let e=new Nx,n=Ux(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new we);let s=new we,r=new Hn,a=new Hn;function o(c){let f=0,d=0,u=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let p=0,g=0,y=0,m=0,h=0,C=0,E=0,M=0,W=0,P=0,X=0;c.sort(Fx);for(let v=0,b=c.length;v<b;v++){let A=c[v],I=A.color,U=A.intensity,se=A.distance,fe=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=I.r*U,d+=I.g*U,u+=I.b*U;else if(A.isLightProbe){for(let re=0;re<9;re++)i.probe[re].addScaledVector(A.sh.coefficients[re],U);X++}else if(A.isDirectionalLight){let re=e.get(A);if(re.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let Ae=A.shadow,N=n.get(A);N.shadowIntensity=Ae.intensity,N.shadowBias=Ae.bias,N.shadowNormalBias=Ae.normalBias,N.shadowRadius=Ae.radius,N.shadowMapSize=Ae.mapSize,i.directionalShadow[p]=N,i.directionalShadowMap[p]=fe,i.directionalShadowMatrix[p]=A.shadow.matrix,C++}i.directional[p]=re,p++}else if(A.isSpotLight){let re=e.get(A);re.position.setFromMatrixPosition(A.matrixWorld),re.color.copy(I).multiplyScalar(U),re.distance=se,re.coneCos=Math.cos(A.angle),re.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),re.decay=A.decay,i.spot[y]=re;let Ae=A.shadow;if(A.map&&(i.spotLightMap[W]=A.map,W++,Ae.updateMatrices(A),A.castShadow&&P++),i.spotLightMatrix[y]=Ae.matrix,A.castShadow){let N=n.get(A);N.shadowIntensity=Ae.intensity,N.shadowBias=Ae.bias,N.shadowNormalBias=Ae.normalBias,N.shadowRadius=Ae.radius,N.shadowMapSize=Ae.mapSize,i.spotShadow[y]=N,i.spotShadowMap[y]=fe,M++}y++}else if(A.isRectAreaLight){let re=e.get(A);re.color.copy(I).multiplyScalar(U),re.halfWidth.set(A.width*.5,0,0),re.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=re,m++}else if(A.isPointLight){let re=e.get(A);if(re.color.copy(A.color).multiplyScalar(A.intensity),re.distance=A.distance,re.decay=A.decay,A.castShadow){let Ae=A.shadow,N=n.get(A);N.shadowIntensity=Ae.intensity,N.shadowBias=Ae.bias,N.shadowNormalBias=Ae.normalBias,N.shadowRadius=Ae.radius,N.shadowMapSize=Ae.mapSize,N.shadowCameraNear=Ae.camera.near,N.shadowCameraFar=Ae.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=fe,i.pointShadowMatrix[g]=A.shadow.matrix,E++}i.point[g]=re,g++}else if(A.isHemisphereLight){let re=e.get(A);re.skyColor.copy(A.color).multiplyScalar(U),re.groundColor.copy(A.groundColor).multiplyScalar(U),i.hemi[h]=re,h++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=bt.LTC_FLOAT_1,i.rectAreaLTC2=bt.LTC_FLOAT_2):(i.rectAreaLTC1=bt.LTC_HALF_1,i.rectAreaLTC2=bt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=u;let x=i.hash;(x.directionalLength!==p||x.pointLength!==g||x.spotLength!==y||x.rectAreaLength!==m||x.hemiLength!==h||x.numDirectionalShadows!==C||x.numPointShadows!==E||x.numSpotShadows!==M||x.numSpotMaps!==W||x.numLightProbes!==X)&&(i.directional.length=p,i.spot.length=y,i.rectArea.length=m,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=M+W-P,i.spotLightMap.length=W,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=X,x.directionalLength=p,x.pointLength=g,x.spotLength=y,x.rectAreaLength=m,x.hemiLength=h,x.numDirectionalShadows=C,x.numPointShadows=E,x.numSpotShadows=M,x.numSpotMaps=W,x.numLightProbes=X,i.version=Dx++)}function l(c,f){let d=0,u=0,p=0,g=0,y=0,m=f.matrixWorldInverse;for(let h=0,C=c.length;h<C;h++){let E=c[h];if(E.isDirectionalLight){let M=i.directional[d];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(E.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(E.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(E.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(E.isPointLight){let M=i.point[u];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(m),u++}else if(E.isHemisphereLight){let M=i.hemi[y];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(m),y++}}}return{setup:o,setupView:l,state:i}}function kf(t){let e=new Bx(t),n=[],i=[];function s(f){c.camera=f,n.length=0,i.length=0}function r(f){n.push(f)}function a(f){i.push(f)}function o(){e.setup(n)}function l(f){e.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Ox(t){let e=new WeakMap;function n(s,r=0){let a=e.get(s),o;return a===void 0?(o=new kf(t),e.set(s,[o])):r>=a.length?(o=new kf(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}var vh=class extends Gs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Xp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xh=class extends Gs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},$x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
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
}`;function Vx(t,e,n){let i=new Jo,s=new Jt,r=new Jt,a=new Pn,o=new vh({depthPacking:Zp}),l=new xh,c={},f=n.maxTextureSize,d={[Hs]:Ti,[Ti]:Hs,[ai]:ai},u=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:$x,fragmentShader:Hx}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let g=new yn;g.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new wn(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bf;let h=this.type;this.render=function(P,X,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let v=t.getRenderTarget(),b=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),I=t.state;I.setBlending(os),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let U=h!==ws&&this.type===ws,se=h===ws&&this.type!==ws;for(let fe=0,re=P.length;fe<re;fe++){let Ae=P[fe],N=Ae.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Ae,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();if(s.multiply(B),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/B.y),s.y=r.y*B.y,N.mapSize.y=r.y)),N.map===null||U===!0||se===!0){let ae=this.type!==ws?{minFilter:Ki,magFilter:Ki}:{};N.map!==null&&N.map.dispose(),N.map=new hi(s.x,s.y,ae),N.map.texture.name=Ae.name+".shadowMap",N.camera.updateProjectionMatrix()}t.setRenderTarget(N.map),t.clear();let te=N.getViewportCount();for(let ae=0;ae<te;ae++){let O=N.getViewport(ae);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),I.viewport(a),N.updateMatrices(Ae,ae),i=N.getFrustum(),M(X,x,N.camera,Ae,this.type)}N.isPointLightShadow!==!0&&this.type===ws&&C(N,x),N.needsUpdate=!1}h=this.type,m.needsUpdate=!1,t.setRenderTarget(v,b,A)};function C(P,X){let x=e.update(y);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new hi(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,t.setRenderTarget(P.mapPass),t.clear(),t.renderBufferDirect(X,null,x,u,y,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,t.setRenderTarget(P.map),t.clear(),t.renderBufferDirect(X,null,x,p,y,null)}function E(P,X,x,v){let b=null,A=x.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(A!==void 0)b=A;else if(b=x.isPointLight===!0?l:o,t.localClippingEnabled&&X.clipShadows===!0&&Array.isArray(X.clippingPlanes)&&X.clippingPlanes.length!==0||X.displacementMap&&X.displacementScale!==0||X.alphaMap&&X.alphaTest>0||X.map&&X.alphaTest>0){let I=b.uuid,U=X.uuid,se=c[I];se===void 0&&(se={},c[I]=se);let fe=se[U];fe===void 0&&(fe=b.clone(),se[U]=fe,X.addEventListener("dispose",W)),b=fe}if(b.visible=X.visible,b.wireframe=X.wireframe,v===ws?b.side=X.shadowSide!==null?X.shadowSide:X.side:b.side=X.shadowSide!==null?X.shadowSide:d[X.side],b.alphaMap=X.alphaMap,b.alphaTest=X.alphaTest,b.map=X.map,b.clipShadows=X.clipShadows,b.clippingPlanes=X.clippingPlanes,b.clipIntersection=X.clipIntersection,b.displacementMap=X.displacementMap,b.displacementScale=X.displacementScale,b.displacementBias=X.displacementBias,b.wireframeLinewidth=X.wireframeLinewidth,b.linewidth=X.linewidth,x.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=t.properties.get(b);I.light=x}return b}function M(P,X,x,v,b){if(P.visible===!1)return;if(P.layers.test(X.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&b===ws)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,P.matrixWorld);let U=e.update(P),se=P.material;if(Array.isArray(se)){let fe=U.groups;for(let re=0,Ae=fe.length;re<Ae;re++){let N=fe[re],B=se[N.materialIndex];if(B&&B.visible){let te=E(P,B,v,b);P.onBeforeShadow(t,P,X,x,U,te,N),t.renderBufferDirect(x,null,U,te,P,N),P.onAfterShadow(t,P,X,x,U,te,N)}}}else if(se.visible){let fe=E(P,se,v,b);P.onBeforeShadow(t,P,X,x,U,fe,null),t.renderBufferDirect(x,null,U,fe,P,null),P.onAfterShadow(t,P,X,x,U,fe,null)}}let I=P.children;for(let U=0,se=I.length;U<se;U++)M(I[U],X,x,v,b)}function W(P){P.target.removeEventListener("dispose",W);for(let x in c){let v=c[x],b=P.target.uuid;b in v&&(v[b].dispose(),delete v[b])}}}var Gx={[_c]:wc,[Mc]:Tc,[Sc]:Ac,[Wr]:Ec,[wc]:_c,[Tc]:Mc,[Ac]:Sc,[Ec]:Wr};function Wx(t,e){function n(){let F=!1,Fe=new Pn,he=null,L=new Pn(0,0,0,0);return{setMask:function(le){he!==le&&!F&&(t.colorMask(le,le,le,le),he=le)},setLocked:function(le){F=le},setClear:function(le,ke,Ye,Be,mt){mt===!0&&(le*=Be,ke*=Be,Ye*=Be),Fe.set(le,ke,Ye,Be),L.equals(Fe)===!1&&(t.clearColor(le,ke,Ye,Be),L.copy(Fe))},reset:function(){F=!1,he=null,L.set(-1,0,0,0)}}}function i(){let F=!1,Fe=!1,he=null,L=null,le=null;return{setReversed:function(ke){if(Fe!==ke){let Ye=e.get("EXT_clip_control");Fe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);let Be=le;le=null,this.setClear(Be)}Fe=ke},getReversed:function(){return Fe},setTest:function(ke){ke?Ue(t.DEPTH_TEST):je(t.DEPTH_TEST)},setMask:function(ke){he!==ke&&!F&&(t.depthMask(ke),he=ke)},setFunc:function(ke){if(Fe&&(ke=Gx[ke]),L!==ke){switch(ke){case _c:t.depthFunc(t.NEVER);break;case wc:t.depthFunc(t.ALWAYS);break;case Mc:t.depthFunc(t.LESS);break;case Wr:t.depthFunc(t.LEQUAL);break;case Sc:t.depthFunc(t.EQUAL);break;case Ec:t.depthFunc(t.GEQUAL);break;case Tc:t.depthFunc(t.GREATER);break;case Ac:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}L=ke}},setLocked:function(ke){F=ke},setClear:function(ke){le!==ke&&(Fe&&(ke=1-ke),t.clearDepth(ke),le=ke)},reset:function(){F=!1,he=null,L=null,le=null,Fe=!1}}}function s(){let F=!1,Fe=null,he=null,L=null,le=null,ke=null,Ye=null,Be=null,mt=null;return{setTest:function(Ie){F||(Ie?Ue(t.STENCIL_TEST):je(t.STENCIL_TEST))},setMask:function(Ie){Fe!==Ie&&!F&&(t.stencilMask(Ie),Fe=Ie)},setFunc:function(Ie,xt,Z){(he!==Ie||L!==xt||le!==Z)&&(t.stencilFunc(Ie,xt,Z),he=Ie,L=xt,le=Z)},setOp:function(Ie,xt,Z){(ke!==Ie||Ye!==xt||Be!==Z)&&(t.stencilOp(Ie,xt,Z),ke=Ie,Ye=xt,Be=Z)},setLocked:function(Ie){F=Ie},setClear:function(Ie){mt!==Ie&&(t.clearStencil(Ie),mt=Ie)},reset:function(){F=!1,Fe=null,he=null,L=null,le=null,ke=null,Ye=null,Be=null,mt=null}}}let r=new n,a=new i,o=new s,l=new WeakMap,c=new WeakMap,f={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,h=null,C=null,E=null,M=null,W=null,P=null,X=new cn(0,0,0),x=0,v=!1,b=null,A=null,I=null,U=null,se=null,fe=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,Ae=0,N=t.getParameter(t.VERSION);N.indexOf("WebGL")!==-1?(Ae=parseFloat(/^WebGL (\d)/.exec(N)[1]),re=Ae>=1):N.indexOf("OpenGL ES")!==-1&&(Ae=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),re=Ae>=2);let B=null,te={},ae=t.getParameter(t.SCISSOR_BOX),O=t.getParameter(t.VIEWPORT),me=new Pn().fromArray(ae),$=new Pn().fromArray(O);function pe(F,Fe,he,L){let le=new Uint8Array(4),ke=t.createTexture();t.bindTexture(F,ke),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ye=0;Ye<he;Ye++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(Fe,0,t.RGBA,1,1,L,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(Fe+Ye,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return ke}let Ne={};Ne[t.TEXTURE_2D]=pe(t.TEXTURE_2D,t.TEXTURE_2D,1),Ne[t.TEXTURE_CUBE_MAP]=pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ne[t.TEXTURE_2D_ARRAY]=pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ne[t.TEXTURE_3D]=pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ue(t.DEPTH_TEST),a.setFunc(Wr),vt(!1),Ge(zu),Ue(t.CULL_FACE),ne(os);function Ue(F){f[F]!==!0&&(t.enable(F),f[F]=!0)}function je(F){f[F]!==!1&&(t.disable(F),f[F]=!1)}function Xe(F,Fe){return d[F]!==Fe?(t.bindFramebuffer(F,Fe),d[F]=Fe,F===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=Fe),F===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=Fe),!0):!1}function Ze(F,Fe){let he=p,L=!1;if(F){he=u.get(Fe),he===void 0&&(he=[],u.set(Fe,he));let le=F.textures;if(he.length!==le.length||he[0]!==t.COLOR_ATTACHMENT0){for(let ke=0,Ye=le.length;ke<Ye;ke++)he[ke]=t.COLOR_ATTACHMENT0+ke;he.length=le.length,L=!0}}else he[0]!==t.BACK&&(he[0]=t.BACK,L=!0);L&&t.drawBuffers(he)}function ht(F){return g!==F?(t.useProgram(F),g=F,!0):!1}let yt={[Ss]:t.FUNC_ADD,[wp]:t.FUNC_SUBTRACT,[Mp]:t.FUNC_REVERSE_SUBTRACT};yt[Sp]=t.MIN,yt[Ep]=t.MAX;let Ot={[Nh]:t.ZERO,[Tp]:t.ONE,[Uh]:t.SRC_COLOR,[bc]:t.SRC_ALPHA,[zp]:t.SRC_ALPHA_SATURATE,[kp]:t.DST_COLOR,[Rp]:t.DST_ALPHA,[Ap]:t.ONE_MINUS_SRC_COLOR,[yc]:t.ONE_MINUS_SRC_ALPHA,[Pp]:t.ONE_MINUS_DST_COLOR,[Cp]:t.ONE_MINUS_DST_ALPHA,[Ip]:t.CONSTANT_COLOR,[Lp]:t.ONE_MINUS_CONSTANT_COLOR,[Np]:t.CONSTANT_ALPHA,[Up]:t.ONE_MINUS_CONSTANT_ALPHA};function ne(F,Fe,he,L,le,ke,Ye,Be,mt,Ie){if(F===os){y===!0&&(je(t.BLEND),y=!1);return}if(y===!1&&(Ue(t.BLEND),y=!0),F!==Lh){if(F!==m||Ie!==v){if((h!==Ss||M!==Ss)&&(t.blendEquation(t.FUNC_ADD),h=Ss,M=Ss),Ie)switch(F){case $r:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yi:t.blendFunc(t.ONE,t.ONE);break;case Iu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Lu:t.blendFuncSeparate(t.ZERO,t.SRC_COLOR,t.ZERO,t.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case $r:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Yi:t.blendFunc(t.SRC_ALPHA,t.ONE);break;case Iu:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Lu:t.blendFunc(t.ZERO,t.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}C=null,E=null,W=null,P=null,X.set(0,0,0),x=0,m=F,v=Ie}return}le=le||Fe,ke=ke||he,Ye=Ye||L,(Fe!==h||le!==M)&&(t.blendEquationSeparate(yt[Fe],yt[le]),h=Fe,M=le),(he!==C||L!==E||ke!==W||Ye!==P)&&(t.blendFuncSeparate(Ot[he],Ot[L],Ot[ke],Ot[Ye]),C=he,E=L,W=ke,P=Ye),(Be.equals(X)===!1||mt!==x)&&(t.blendColor(Be.r,Be.g,Be.b,mt),X.copy(Be),x=mt),m=F,v=!1}function It(F,Fe){F.side===ai?je(t.CULL_FACE):Ue(t.CULL_FACE);let he=F.side===Ti;Fe&&(he=!he),vt(he),F.blending===$r&&F.transparent===!1?ne(os):ne(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let L=F.stencilWrite;o.setTest(L),L&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Tt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ue(t.SAMPLE_ALPHA_TO_COVERAGE):je(t.SAMPLE_ALPHA_TO_COVERAGE)}function vt(F){b!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),b=F)}function Ge(F){F!==bp?(Ue(t.CULL_FACE),F!==A&&(F===zu?t.cullFace(t.BACK):F===yp?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):je(t.CULL_FACE),A=F}function nt(F){F!==I&&(re&&t.lineWidth(F),I=F)}function Tt(F,Fe,he){F?(Ue(t.POLYGON_OFFSET_FILL),(U!==Fe||se!==he)&&(t.polygonOffset(Fe,he),U=Fe,se=he)):je(t.POLYGON_OFFSET_FILL)}function _t(F){F?Ue(t.SCISSOR_TEST):je(t.SCISSOR_TEST)}function z(F){F===void 0&&(F=t.TEXTURE0+fe-1),B!==F&&(t.activeTexture(F),B=F)}function w(F,Fe,he){he===void 0&&(B===null?he=t.TEXTURE0+fe-1:he=B);let L=te[he];L===void 0&&(L={type:void 0,texture:void 0},te[he]=L),(L.type!==F||L.texture!==Fe)&&(B!==he&&(t.activeTexture(he),B=he),t.bindTexture(F,Fe||Ne[F]),L.type=F,L.texture=Fe)}function J(){let F=te[B];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function be(){try{t.compressedTexImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Le(){try{t.compressedTexImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function T(){try{t.texSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{t.texSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{t.compressedTexSubImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function De(){try{t.compressedTexSubImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function rt(){try{t.texStorage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ze(){try{t.texStorage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function D(){try{t.texImage2D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ee(){try{t.texImage3D.apply(t,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(F){me.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),me.copy(F))}function K(F){$.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function Se(F,Fe){let he=c.get(Fe);he===void 0&&(he=new WeakMap,c.set(Fe,he));let L=he.get(F);L===void 0&&(L=t.getUniformBlockIndex(Fe,F.name),he.set(F,L))}function ve(F,Fe){let L=c.get(Fe).get(F);l.get(Fe)!==L&&(t.uniformBlockBinding(Fe,L,F.__bindingPointIndex),l.set(Fe,L))}function He(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),f={},B=null,te={},d={},u=new WeakMap,p=[],g=null,y=!1,m=null,h=null,C=null,E=null,M=null,W=null,P=null,X=new cn(0,0,0),x=0,v=!1,b=null,A=null,I=null,U=null,se=null,me.set(0,0,t.canvas.width,t.canvas.height),$.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ue,disable:je,bindFramebuffer:Xe,drawBuffers:Ze,useProgram:ht,setBlending:ne,setMaterial:It,setFlipSided:vt,setCullFace:Ge,setLineWidth:nt,setPolygonOffset:Tt,setScissorTest:_t,activeTexture:z,bindTexture:w,unbindTexture:J,compressedTexImage2D:be,compressedTexImage3D:Le,texImage2D:D,texImage3D:ee,updateUBOMapping:Se,uniformBlockBinding:ve,texStorage2D:rt,texStorage3D:ze,texSubImage2D:T,texSubImage3D:Q,compressedTexSubImage2D:ge,compressedTexSubImage3D:De,scissor:G,viewport:K,reset:He}}function Pf(t,e,n,i){let s=qx(i);switch(n){case Wf:return t*e;case Xf:return t*e;case Zf:return t*e*2;case Kf:return t*e/s.components*s.byteLength;case Oh:return t*e/s.components*s.byteLength;case Yf:return t*e*2/s.components*s.byteLength;case $h:return t*e*2/s.components*s.byteLength;case qf:return t*e*3/s.components*s.byteLength;case Zi:return t*e*4/s.components*s.byteLength;case Hh:return t*e*4/s.components*s.byteLength;case Uo:case Do:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Bo:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ic:case Nc:return Math.max(t,16)*Math.max(e,8)/4;case zc:case Lc:return Math.max(t,8)*Math.max(e,8)/2;case Uc:case Dc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Fc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Oc:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Xc:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Kc:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Jc:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Oo:case Qc:case eh:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Jf:case th:return Math.ceil(t/4)*Math.ceil(e/4)*8;case nh:case ih:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function qx(t){switch(t){case Rs:case Hf:return{byteLength:1,components:1};case Pa:case Vf:case Li:return{byteLength:2,components:1};case Fh:case Bh:return{byteLength:2,components:4};case fr:case Dh:case Es:return{byteLength:4,components:1};case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}function Xx(t,e,n,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,f=new WeakMap,d,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(z,w){return p?new OffscreenCanvas(z,w):Vo("canvas")}function y(z,w,J){let be=1,Le=_t(z);if((Le.width>J||Le.height>J)&&(be=J/Math.max(Le.width,Le.height)),be<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let T=Math.floor(be*Le.width),Q=Math.floor(be*Le.height);d===void 0&&(d=g(T,Q));let ge=w?g(T,Q):d;return ge.width=T,ge.height=Q,ge.getContext("2d").drawImage(z,0,0,T,Q),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Le.width+"x"+Le.height+") to ("+T+"x"+Q+")."),ge}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Le.width+"x"+Le.height+")."),z;return z}function m(z){return z.generateMipmaps}function h(z){t.generateMipmap(z)}function C(z){return z.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?t.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(z,w,J,be,Le=!1){if(z!==null){if(t[z]!==void 0)return t[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let T=w;if(w===t.RED&&(J===t.FLOAT&&(T=t.R32F),J===t.HALF_FLOAT&&(T=t.R16F),J===t.UNSIGNED_BYTE&&(T=t.R8)),w===t.RED_INTEGER&&(J===t.UNSIGNED_BYTE&&(T=t.R8UI),J===t.UNSIGNED_SHORT&&(T=t.R16UI),J===t.UNSIGNED_INT&&(T=t.R32UI),J===t.BYTE&&(T=t.R8I),J===t.SHORT&&(T=t.R16I),J===t.INT&&(T=t.R32I)),w===t.RG&&(J===t.FLOAT&&(T=t.RG32F),J===t.HALF_FLOAT&&(T=t.RG16F),J===t.UNSIGNED_BYTE&&(T=t.RG8)),w===t.RG_INTEGER&&(J===t.UNSIGNED_BYTE&&(T=t.RG8UI),J===t.UNSIGNED_SHORT&&(T=t.RG16UI),J===t.UNSIGNED_INT&&(T=t.RG32UI),J===t.BYTE&&(T=t.RG8I),J===t.SHORT&&(T=t.RG16I),J===t.INT&&(T=t.RG32I)),w===t.RGB_INTEGER&&(J===t.UNSIGNED_BYTE&&(T=t.RGB8UI),J===t.UNSIGNED_SHORT&&(T=t.RGB16UI),J===t.UNSIGNED_INT&&(T=t.RGB32UI),J===t.BYTE&&(T=t.RGB8I),J===t.SHORT&&(T=t.RGB16I),J===t.INT&&(T=t.RGB32I)),w===t.RGBA_INTEGER&&(J===t.UNSIGNED_BYTE&&(T=t.RGBA8UI),J===t.UNSIGNED_SHORT&&(T=t.RGBA16UI),J===t.UNSIGNED_INT&&(T=t.RGBA32UI),J===t.BYTE&&(T=t.RGBA8I),J===t.SHORT&&(T=t.RGBA16I),J===t.INT&&(T=t.RGBA32I)),w===t.RGB&&J===t.UNSIGNED_INT_5_9_9_9_REV&&(T=t.RGB9_E5),w===t.RGBA){let Q=Le?ol:xn.getTransfer(be);J===t.FLOAT&&(T=t.RGBA32F),J===t.HALF_FLOAT&&(T=t.RGBA16F),J===t.UNSIGNED_BYTE&&(T=Q===An?t.SRGB8_ALPHA8:t.RGBA8),J===t.UNSIGNED_SHORT_4_4_4_4&&(T=t.RGBA4),J===t.UNSIGNED_SHORT_5_5_5_1&&(T=t.RGB5_A1)}return(T===t.R16F||T===t.R32F||T===t.RG16F||T===t.RG32F||T===t.RGBA16F||T===t.RGBA32F)&&e.get("EXT_color_buffer_float"),T}function M(z,w){let J;return z?w===null||w===fr||w===Zr?J=t.DEPTH24_STENCIL8:w===Es?J=t.DEPTH32F_STENCIL8:w===Pa&&(J=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fr||w===Zr?J=t.DEPTH_COMPONENT24:w===Es?J=t.DEPTH_COMPONENT32F:w===Pa&&(J=t.DEPTH_COMPONENT16),J}function W(z,w){return m(z)===!0||z.isFramebufferTexture&&z.minFilter!==Ki&&z.minFilter!==as?Math.log2(Math.max(w.width,w.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?w.mipmaps.length:1}function P(z){let w=z.target;w.removeEventListener("dispose",P),x(w),w.isVideoTexture&&f.delete(w)}function X(z){let w=z.target;w.removeEventListener("dispose",X),b(w)}function x(z){let w=i.get(z);if(w.__webglInit===void 0)return;let J=z.source,be=u.get(J);if(be){let Le=be[w.__cacheKey];Le.usedTimes--,Le.usedTimes===0&&v(z),Object.keys(be).length===0&&u.delete(J)}i.remove(z)}function v(z){let w=i.get(z);t.deleteTexture(w.__webglTexture);let J=z.source,be=u.get(J);delete be[w.__cacheKey],a.memory.textures--}function b(z){let w=i.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),i.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let be=0;be<6;be++){if(Array.isArray(w.__webglFramebuffer[be]))for(let Le=0;Le<w.__webglFramebuffer[be].length;Le++)t.deleteFramebuffer(w.__webglFramebuffer[be][Le]);else t.deleteFramebuffer(w.__webglFramebuffer[be]);w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer[be])}else{if(Array.isArray(w.__webglFramebuffer))for(let be=0;be<w.__webglFramebuffer.length;be++)t.deleteFramebuffer(w.__webglFramebuffer[be]);else t.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&t.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&t.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let be=0;be<w.__webglColorRenderbuffer.length;be++)w.__webglColorRenderbuffer[be]&&t.deleteRenderbuffer(w.__webglColorRenderbuffer[be]);w.__webglDepthRenderbuffer&&t.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let J=z.textures;for(let be=0,Le=J.length;be<Le;be++){let T=i.get(J[be]);T.__webglTexture&&(t.deleteTexture(T.__webglTexture),a.memory.textures--),i.remove(J[be])}i.remove(z)}let A=0;function I(){A=0}function U(){let z=A;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),A+=1,z}function se(z){let w=[];return w.push(z.wrapS),w.push(z.wrapT),w.push(z.wrapR||0),w.push(z.magFilter),w.push(z.minFilter),w.push(z.anisotropy),w.push(z.internalFormat),w.push(z.format),w.push(z.type),w.push(z.generateMipmaps),w.push(z.premultiplyAlpha),w.push(z.flipY),w.push(z.unpackAlignment),w.push(z.colorSpace),w.join()}function fe(z,w){let J=i.get(z);if(z.isVideoTexture&&nt(z),z.isRenderTargetTexture===!1&&z.version>0&&J.__version!==z.version){let be=z.image;if(be===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(be.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(J,z,w);return}}n.bindTexture(t.TEXTURE_2D,J.__webglTexture,t.TEXTURE0+w)}function re(z,w){let J=i.get(z);if(z.version>0&&J.__version!==z.version){$(J,z,w);return}n.bindTexture(t.TEXTURE_2D_ARRAY,J.__webglTexture,t.TEXTURE0+w)}function Ae(z,w){let J=i.get(z);if(z.version>0&&J.__version!==z.version){$(J,z,w);return}n.bindTexture(t.TEXTURE_3D,J.__webglTexture,t.TEXTURE0+w)}function N(z,w){let J=i.get(z);if(z.version>0&&J.__version!==z.version){pe(J,z,w);return}n.bindTexture(t.TEXTURE_CUBE_MAP,J.__webglTexture,t.TEXTURE0+w)}let B={[kc]:t.REPEAT,[hr]:t.CLAMP_TO_EDGE,[Pc]:t.MIRRORED_REPEAT},te={[Ki]:t.NEAREST,[qp]:t.NEAREST_MIPMAP_NEAREST,[co]:t.NEAREST_MIPMAP_LINEAR,[as]:t.LINEAR,[Hl]:t.LINEAR_MIPMAP_NEAREST,[ur]:t.LINEAR_MIPMAP_LINEAR},ae={[Jp]:t.NEVER,[im]:t.ALWAYS,[jp]:t.LESS,[jf]:t.LEQUAL,[Qp]:t.EQUAL,[nm]:t.GEQUAL,[em]:t.GREATER,[tm]:t.NOTEQUAL};function O(z,w){if(w.type===Es&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===as||w.magFilter===Hl||w.magFilter===co||w.magFilter===ur||w.minFilter===as||w.minFilter===Hl||w.minFilter===co||w.minFilter===ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(z,t.TEXTURE_WRAP_S,B[w.wrapS]),t.texParameteri(z,t.TEXTURE_WRAP_T,B[w.wrapT]),(z===t.TEXTURE_3D||z===t.TEXTURE_2D_ARRAY)&&t.texParameteri(z,t.TEXTURE_WRAP_R,B[w.wrapR]),t.texParameteri(z,t.TEXTURE_MAG_FILTER,te[w.magFilter]),t.texParameteri(z,t.TEXTURE_MIN_FILTER,te[w.minFilter]),w.compareFunction&&(t.texParameteri(z,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(z,t.TEXTURE_COMPARE_FUNC,ae[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ki||w.minFilter!==co&&w.minFilter!==ur||w.type===Es&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let J=e.get("EXT_texture_filter_anisotropic");t.texParameterf(z,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function me(z,w){let J=!1;z.__webglInit===void 0&&(z.__webglInit=!0,w.addEventListener("dispose",P));let be=w.source,Le=u.get(be);Le===void 0&&(Le={},u.set(be,Le));let T=se(w);if(T!==z.__cacheKey){Le[T]===void 0&&(Le[T]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,J=!0),Le[T].usedTimes++;let Q=Le[z.__cacheKey];Q!==void 0&&(Le[z.__cacheKey].usedTimes--,Q.usedTimes===0&&v(w)),z.__cacheKey=T,z.__webglTexture=Le[T].texture}return J}function $(z,w,J){let be=t.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(be=t.TEXTURE_2D_ARRAY),w.isData3DTexture&&(be=t.TEXTURE_3D);let Le=me(z,w),T=w.source;n.bindTexture(be,z.__webglTexture,t.TEXTURE0+J);let Q=i.get(T);if(T.version!==Q.__version||Le===!0){n.activeTexture(t.TEXTURE0+J);let ge=xn.getPrimaries(xn.workingColorSpace),De=w.colorSpace===$s?null:xn.getPrimaries(w.colorSpace),rt=w.colorSpace===$s||ge===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ze=y(w.image,!1,s.maxTextureSize);ze=Tt(w,ze);let D=r.convert(w.format,w.colorSpace),ee=r.convert(w.type),G=E(w.internalFormat,D,ee,w.colorSpace,w.isVideoTexture);O(be,w);let K,Se=w.mipmaps,ve=w.isVideoTexture!==!0,He=Q.__version===void 0||Le===!0,F=T.dataReady,Fe=W(w,ze);if(w.isDepthTexture)G=M(w.format===Kr,w.type),He&&(ve?n.texStorage2D(t.TEXTURE_2D,1,G,ze.width,ze.height):n.texImage2D(t.TEXTURE_2D,0,G,ze.width,ze.height,0,D,ee,null));else if(w.isDataTexture)if(Se.length>0){ve&&He&&n.texStorage2D(t.TEXTURE_2D,Fe,G,Se[0].width,Se[0].height);for(let he=0,L=Se.length;he<L;he++)K=Se[he],ve?F&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,K.width,K.height,D,ee,K.data):n.texImage2D(t.TEXTURE_2D,he,G,K.width,K.height,0,D,ee,K.data);w.generateMipmaps=!1}else ve?(He&&n.texStorage2D(t.TEXTURE_2D,Fe,G,ze.width,ze.height),F&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ze.width,ze.height,D,ee,ze.data)):n.texImage2D(t.TEXTURE_2D,0,G,ze.width,ze.height,0,D,ee,ze.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){ve&&He&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Fe,G,Se[0].width,Se[0].height,ze.depth);for(let he=0,L=Se.length;he<L;he++)if(K=Se[he],w.format!==Zi)if(D!==null)if(ve){if(F)if(w.layerUpdates.size>0){let le=Pf(K.width,K.height,w.format,w.type);for(let ke of w.layerUpdates){let Ye=K.data.subarray(ke*le/K.data.BYTES_PER_ELEMENT,(ke+1)*le/K.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,ke,K.width,K.height,1,D,Ye)}w.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,K.width,K.height,ze.depth,D,K.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,he,G,K.width,K.height,ze.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?F&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,he,0,0,0,K.width,K.height,ze.depth,D,ee,K.data):n.texImage3D(t.TEXTURE_2D_ARRAY,he,G,K.width,K.height,ze.depth,0,D,ee,K.data)}else{ve&&He&&n.texStorage2D(t.TEXTURE_2D,Fe,G,Se[0].width,Se[0].height);for(let he=0,L=Se.length;he<L;he++)K=Se[he],w.format!==Zi?D!==null?ve?F&&n.compressedTexSubImage2D(t.TEXTURE_2D,he,0,0,K.width,K.height,D,K.data):n.compressedTexImage2D(t.TEXTURE_2D,he,G,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?F&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,K.width,K.height,D,ee,K.data):n.texImage2D(t.TEXTURE_2D,he,G,K.width,K.height,0,D,ee,K.data)}else if(w.isDataArrayTexture)if(ve){if(He&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Fe,G,ze.width,ze.height,ze.depth),F)if(w.layerUpdates.size>0){let he=Pf(ze.width,ze.height,w.format,w.type);for(let L of w.layerUpdates){let le=ze.data.subarray(L*he/ze.data.BYTES_PER_ELEMENT,(L+1)*he/ze.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,L,ze.width,ze.height,1,D,ee,le)}w.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ze.width,ze.height,ze.depth,D,ee,ze.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,G,ze.width,ze.height,ze.depth,0,D,ee,ze.data);else if(w.isData3DTexture)ve?(He&&n.texStorage3D(t.TEXTURE_3D,Fe,G,ze.width,ze.height,ze.depth),F&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ze.width,ze.height,ze.depth,D,ee,ze.data)):n.texImage3D(t.TEXTURE_3D,0,G,ze.width,ze.height,ze.depth,0,D,ee,ze.data);else if(w.isFramebufferTexture){if(He)if(ve)n.texStorage2D(t.TEXTURE_2D,Fe,G,ze.width,ze.height);else{let he=ze.width,L=ze.height;for(let le=0;le<Fe;le++)n.texImage2D(t.TEXTURE_2D,le,G,he,L,0,D,ee,null),he>>=1,L>>=1}}else if(Se.length>0){if(ve&&He){let he=_t(Se[0]);n.texStorage2D(t.TEXTURE_2D,Fe,G,he.width,he.height)}for(let he=0,L=Se.length;he<L;he++)K=Se[he],ve?F&&n.texSubImage2D(t.TEXTURE_2D,he,0,0,D,ee,K):n.texImage2D(t.TEXTURE_2D,he,G,D,ee,K);w.generateMipmaps=!1}else if(ve){if(He){let he=_t(ze);n.texStorage2D(t.TEXTURE_2D,Fe,G,he.width,he.height)}F&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,D,ee,ze)}else n.texImage2D(t.TEXTURE_2D,0,G,D,ee,ze);m(w)&&h(be),Q.__version=T.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function pe(z,w,J){if(w.image.length!==6)return;let be=me(z,w),Le=w.source;n.bindTexture(t.TEXTURE_CUBE_MAP,z.__webglTexture,t.TEXTURE0+J);let T=i.get(Le);if(Le.version!==T.__version||be===!0){n.activeTexture(t.TEXTURE0+J);let Q=xn.getPrimaries(xn.workingColorSpace),ge=w.colorSpace===$s?null:xn.getPrimaries(w.colorSpace),De=w.colorSpace===$s||Q===ge?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let rt=w.isCompressedTexture||w.image[0].isCompressedTexture,ze=w.image[0]&&w.image[0].isDataTexture,D=[];for(let L=0;L<6;L++)!rt&&!ze?D[L]=y(w.image[L],!0,s.maxCubemapSize):D[L]=ze?w.image[L].image:w.image[L],D[L]=Tt(w,D[L]);let ee=D[0],G=r.convert(w.format,w.colorSpace),K=r.convert(w.type),Se=E(w.internalFormat,G,K,w.colorSpace),ve=w.isVideoTexture!==!0,He=T.__version===void 0||be===!0,F=Le.dataReady,Fe=W(w,ee);O(t.TEXTURE_CUBE_MAP,w);let he;if(rt){ve&&He&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,Se,ee.width,ee.height);for(let L=0;L<6;L++){he=D[L].mipmaps;for(let le=0;le<he.length;le++){let ke=he[le];w.format!==Zi?G!==null?ve?F&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le,0,0,ke.width,ke.height,G,ke.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le,Se,ke.width,ke.height,0,ke.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le,0,0,ke.width,ke.height,G,K,ke.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le,Se,ke.width,ke.height,0,G,K,ke.data)}}}else{if(he=w.mipmaps,ve&&He){he.length>0&&Fe++;let L=_t(D[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Fe,Se,L.width,L.height)}for(let L=0;L<6;L++)if(ze){ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,D[L].width,D[L].height,G,K,D[L].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Se,D[L].width,D[L].height,0,G,K,D[L].data);for(let le=0;le<he.length;le++){let Ye=he[le].image[L].image;ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le+1,0,0,Ye.width,Ye.height,G,K,Ye.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le+1,Se,Ye.width,Ye.height,0,G,K,Ye.data)}}else{ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,0,0,G,K,D[L]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,0,Se,G,K,D[L]);for(let le=0;le<he.length;le++){let ke=he[le];ve?F&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le+1,0,0,G,K,ke.image[L]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+L,le+1,Se,G,K,ke.image[L])}}}m(w)&&h(t.TEXTURE_CUBE_MAP),T.__version=Le.version,w.onUpdate&&w.onUpdate(w)}z.__version=w.version}function Ne(z,w,J,be,Le,T){let Q=r.convert(J.format,J.colorSpace),ge=r.convert(J.type),De=E(J.internalFormat,Q,ge,J.colorSpace),rt=i.get(w),ze=i.get(J);if(ze.__renderTarget=w,!rt.__hasExternalTextures){let D=Math.max(1,w.width>>T),ee=Math.max(1,w.height>>T);Le===t.TEXTURE_3D||Le===t.TEXTURE_2D_ARRAY?n.texImage3D(Le,T,De,D,ee,w.depth,0,Q,ge,null):n.texImage2D(Le,T,De,D,ee,0,Q,ge,null)}n.bindFramebuffer(t.FRAMEBUFFER,z),Ge(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,be,Le,ze.__webglTexture,0,vt(w)):(Le===t.TEXTURE_2D||Le>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Le<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,be,Le,ze.__webglTexture,T),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ue(z,w,J){if(t.bindRenderbuffer(t.RENDERBUFFER,z),w.depthBuffer){let be=w.depthTexture,Le=be&&be.isDepthTexture?be.type:null,T=M(w.stencilBuffer,Le),Q=w.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=vt(w);Ge(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ge,T,w.width,w.height):J?t.renderbufferStorageMultisample(t.RENDERBUFFER,ge,T,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,T,w.width,w.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,z)}else{let be=w.textures;for(let Le=0;Le<be.length;Le++){let T=be[Le],Q=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),De=E(T.internalFormat,Q,ge,T.colorSpace),rt=vt(w);J&&Ge(w)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,rt,De,w.width,w.height):Ge(w)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,rt,De,w.width,w.height):t.renderbufferStorage(t.RENDERBUFFER,De,w.width,w.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function je(z,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,z),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let be=i.get(w.depthTexture);be.__renderTarget=w,(!be.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),fe(w.depthTexture,0);let Le=be.__webglTexture,T=vt(w);if(w.depthTexture.format===Hr)Ge(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Le,0,T):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,Le,0);else if(w.depthTexture.format===Kr)Ge(w)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Le,0,T):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,Le,0);else throw new Error("Unknown depthTexture format")}function Xe(z){let w=i.get(z),J=z.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==z.depthTexture){let be=z.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),be){let Le=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,be.removeEventListener("dispose",Le)};be.addEventListener("dispose",Le),w.__depthDisposeCallback=Le}w.__boundDepthTexture=be}if(z.depthTexture&&!w.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");je(w.__webglFramebuffer,z)}else if(J){w.__webglDepthbuffer=[];for(let be=0;be<6;be++)if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer[be]),w.__webglDepthbuffer[be]===void 0)w.__webglDepthbuffer[be]=t.createRenderbuffer(),Ue(w.__webglDepthbuffer[be],z,!1);else{let Le=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,T=w.__webglDepthbuffer[be];t.bindRenderbuffer(t.RENDERBUFFER,T),t.framebufferRenderbuffer(t.FRAMEBUFFER,Le,t.RENDERBUFFER,T)}}else if(n.bindFramebuffer(t.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=t.createRenderbuffer(),Ue(w.__webglDepthbuffer,z,!1);else{let be=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Le=w.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,Le),t.framebufferRenderbuffer(t.FRAMEBUFFER,be,t.RENDERBUFFER,Le)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ze(z,w,J){let be=i.get(z);w!==void 0&&Ne(be.__webglFramebuffer,z,z.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),J!==void 0&&Xe(z)}function ht(z){let w=z.texture,J=i.get(z),be=i.get(w);z.addEventListener("dispose",X);let Le=z.textures,T=z.isWebGLCubeRenderTarget===!0,Q=Le.length>1;if(Q||(be.__webglTexture===void 0&&(be.__webglTexture=t.createTexture()),be.__version=w.version,a.memory.textures++),T){J.__webglFramebuffer=[];for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer[ge]=[];for(let De=0;De<w.mipmaps.length;De++)J.__webglFramebuffer[ge][De]=t.createFramebuffer()}else J.__webglFramebuffer[ge]=t.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){J.__webglFramebuffer=[];for(let ge=0;ge<w.mipmaps.length;ge++)J.__webglFramebuffer[ge]=t.createFramebuffer()}else J.__webglFramebuffer=t.createFramebuffer();if(Q)for(let ge=0,De=Le.length;ge<De;ge++){let rt=i.get(Le[ge]);rt.__webglTexture===void 0&&(rt.__webglTexture=t.createTexture(),a.memory.textures++)}if(z.samples>0&&Ge(z)===!1){J.__webglMultisampledFramebuffer=t.createFramebuffer(),J.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ge=0;ge<Le.length;ge++){let De=Le[ge];J.__webglColorRenderbuffer[ge]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,J.__webglColorRenderbuffer[ge]);let rt=r.convert(De.format,De.colorSpace),ze=r.convert(De.type),D=E(De.internalFormat,rt,ze,De.colorSpace,z.isXRRenderTarget===!0),ee=vt(z);t.renderbufferStorageMultisample(t.RENDERBUFFER,ee,D,z.width,z.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,J.__webglColorRenderbuffer[ge])}t.bindRenderbuffer(t.RENDERBUFFER,null),z.depthBuffer&&(J.__webglDepthRenderbuffer=t.createRenderbuffer(),Ue(J.__webglDepthRenderbuffer,z,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(T){n.bindTexture(t.TEXTURE_CUBE_MAP,be.__webglTexture),O(t.TEXTURE_CUBE_MAP,w);for(let ge=0;ge<6;ge++)if(w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Ne(J.__webglFramebuffer[ge][De],z,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,De);else Ne(J.__webglFramebuffer[ge],z,w,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0);m(w)&&h(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Q){for(let ge=0,De=Le.length;ge<De;ge++){let rt=Le[ge],ze=i.get(rt);n.bindTexture(t.TEXTURE_2D,ze.__webglTexture),O(t.TEXTURE_2D,rt),Ne(J.__webglFramebuffer,z,rt,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,0),m(rt)&&h(t.TEXTURE_2D)}n.unbindTexture()}else{let ge=t.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(ge=z.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ge,be.__webglTexture),O(ge,w),w.mipmaps&&w.mipmaps.length>0)for(let De=0;De<w.mipmaps.length;De++)Ne(J.__webglFramebuffer[De],z,w,t.COLOR_ATTACHMENT0,ge,De);else Ne(J.__webglFramebuffer,z,w,t.COLOR_ATTACHMENT0,ge,0);m(w)&&h(ge),n.unbindTexture()}z.depthBuffer&&Xe(z)}function yt(z){let w=z.textures;for(let J=0,be=w.length;J<be;J++){let Le=w[J];if(m(Le)){let T=C(z),Q=i.get(Le).__webglTexture;n.bindTexture(T,Q),h(T),n.unbindTexture()}}}let Ot=[],ne=[];function It(z){if(z.samples>0){if(Ge(z)===!1){let w=z.textures,J=z.width,be=z.height,Le=t.COLOR_BUFFER_BIT,T=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Q=i.get(z),ge=w.length>1;if(ge)for(let De=0;De<w.length;De++)n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let De=0;De<w.length;De++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(Le|=t.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(Le|=t.STENCIL_BUFFER_BIT)),ge){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Q.__webglColorRenderbuffer[De]);let rt=i.get(w[De]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,rt,0)}t.blitFramebuffer(0,0,J,be,0,0,J,be,Le,t.NEAREST),l===!0&&(Ot.length=0,ne.length=0,Ot.push(t.COLOR_ATTACHMENT0+De),z.depthBuffer&&z.resolveDepthBuffer===!1&&(Ot.push(T),ne.push(T),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,ne)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ot))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ge)for(let De=0;De<w.length;De++){n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.RENDERBUFFER,Q.__webglColorRenderbuffer[De]);let rt=i.get(w[De]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Q.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+De,t.TEXTURE_2D,rt,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let w=z.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[w])}}}function vt(z){return Math.min(s.maxSamples,z.samples)}function Ge(z){let w=i.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function nt(z){let w=a.render.frame;f.get(z)!==w&&(f.set(z,w),z.update())}function Tt(z,w){let J=z.colorSpace,be=z.format,Le=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||J!==Qr&&J!==$s&&(xn.getTransfer(J)===An?(be!==Zi||Le!==Rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),w}function _t(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=fe,this.setTexture2DArray=re,this.setTexture3D=Ae,this.setTextureCube=N,this.rebindTextures=Ze,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=yt,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Xe,this.setupFrameBufferTexture=Ne,this.useMultisampledRTT=Ge}function Zx(t,e){function n(i,s=$s){let r,a=xn.getTransfer(s);if(i===Rs)return t.UNSIGNED_BYTE;if(i===Fh)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Bh)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Gf)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Hf)return t.BYTE;if(i===Vf)return t.SHORT;if(i===Pa)return t.UNSIGNED_SHORT;if(i===Dh)return t.INT;if(i===fr)return t.UNSIGNED_INT;if(i===Es)return t.FLOAT;if(i===Li)return t.HALF_FLOAT;if(i===Wf)return t.ALPHA;if(i===qf)return t.RGB;if(i===Zi)return t.RGBA;if(i===Xf)return t.LUMINANCE;if(i===Zf)return t.LUMINANCE_ALPHA;if(i===Hr)return t.DEPTH_COMPONENT;if(i===Kr)return t.DEPTH_STENCIL;if(i===Kf)return t.RED;if(i===Oh)return t.RED_INTEGER;if(i===Yf)return t.RG;if(i===$h)return t.RG_INTEGER;if(i===Hh)return t.RGBA_INTEGER;if(i===Uo||i===Do||i===Fo||i===Bo)if(a===An)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zc||i===Ic||i===Lc||i===Nc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ic)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Uc||i===Dc||i===Fc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Uc||i===Dc)return a===An?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Bc||i===Oc||i===$c||i===Hc||i===Vc||i===Gc||i===Wc||i===qc||i===Xc||i===Zc||i===Kc||i===Yc||i===Jc||i===jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Bc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return a===An?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Oo||i===Qc||i===eh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Oo)return a===An?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===eh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jf||i===th||i===nh||i===ih)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===th)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===nh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ih)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Zr?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}var bh=class extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},bi=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kx={type:"move"},ka=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new we,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new we),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new we,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new we),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let n=this._hand;if(n)for(let i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let m=n.getJointPose(y,i),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=f.position.distanceTo(d.position),p=.02,g=.005;c.inputState.pinching&&u>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){let i=new bi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}},Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n,i){if(this.texture===null){let s=new Oi,r=e.properties.get(s);r.__webglTexture=n.texture,(n.depthNear!=i.depthNear||n.depthFar!=i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let n=e.cameras[0].viewport,i=new sn({vertexShader:Yx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new wn(new Ws(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends Vs{constructor(e,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,u=null,p=null,g=null,y=new yh,m=n.getContextAttributes(),h=null,C=null,E=[],M=[],W=new Jt,P=null,X=new xi;X.viewport=new Pn;let x=new xi;x.viewport=new Pn;let v=[X,x],b=new bh,A=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let pe=E[$];return pe===void 0&&(pe=new ka,E[$]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function($){let pe=E[$];return pe===void 0&&(pe=new ka,E[$]=pe),pe.getGripSpace()},this.getHand=function($){let pe=E[$];return pe===void 0&&(pe=new ka,E[$]=pe),pe.getHandSpace()};function U($){let pe=M.indexOf($.inputSource);if(pe===-1)return;let Ne=E[pe];Ne!==void 0&&(Ne.update($.inputSource,$.frame,c||a),Ne.dispatchEvent({type:$.type,data:$.inputSource}))}function se(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",fe);for(let $=0;$<E.length;$++){let pe=M[$];pe!==null&&(M[$]=null,E[$].disconnect(pe))}A=null,I=null,y.reset(),e.setRenderTarget(h),p=null,u=null,d=null,s=null,C=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(P),e.setSize(W.width,W.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",se),s.addEventListener("inputsourceschange",fe),m.xrCompatible!==!0&&await n.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(W),s.renderState.layers===void 0){let pe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new hi(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:Rs,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let pe=null,Ne=null,Ue=null;m.depth&&(Ue=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=m.stencil?Kr:Hr,Ne=m.stencil?Zr:fr);let je={colorFormat:n.RGBA8,depthFormat:Ue,scaleFactor:r};d=new XRWebGLBinding(s,n),u=d.createProjectionLayer(je),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),C=new hi(u.textureWidth,u.textureHeight,{format:Zi,type:Rs,depthTexture:new Qo(u.textureWidth,u.textureHeight,Ne,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),me.setContext(s),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function fe($){for(let pe=0;pe<$.removed.length;pe++){let Ne=$.removed[pe],Ue=M.indexOf(Ne);Ue>=0&&(M[Ue]=null,E[Ue].disconnect(Ne))}for(let pe=0;pe<$.added.length;pe++){let Ne=$.added[pe],Ue=M.indexOf(Ne);if(Ue===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=M.length){M.push(Ne),Ue=Xe;break}else if(M[Xe]===null){M[Xe]=Ne,Ue=Xe;break}if(Ue===-1)break}let je=E[Ue];je&&je.connect(Ne)}}let re=new we,Ae=new we;function N($,pe,Ne){re.setFromMatrixPosition(pe.matrixWorld),Ae.setFromMatrixPosition(Ne.matrixWorld);let Ue=re.distanceTo(Ae),je=pe.projectionMatrix.elements,Xe=Ne.projectionMatrix.elements,Ze=je[14]/(je[10]-1),ht=je[14]/(je[10]+1),yt=(je[9]+1)/je[5],Ot=(je[9]-1)/je[5],ne=(je[8]-1)/je[0],It=(Xe[8]+1)/Xe[0],vt=Ze*ne,Ge=Ze*It,nt=Ue/(-ne+It),Tt=nt*-ne;if(pe.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Tt),$.translateZ(nt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),je[10]===-1)$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{let _t=Ze+nt,z=ht+nt,w=vt-Tt,J=Ge+(Ue-Tt),be=yt*ht/z*_t,Le=Ot*ht/z*_t;$.projectionMatrix.makePerspective(w,J,be,Le,_t,z),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function B($,pe){pe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(pe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let pe=$.near,Ne=$.far;y.texture!==null&&(y.depthNear>0&&(pe=y.depthNear),y.depthFar>0&&(Ne=y.depthFar)),b.near=x.near=X.near=pe,b.far=x.far=X.far=Ne,(A!==b.near||I!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,I=b.far),X.layers.mask=$.layers.mask|2,x.layers.mask=$.layers.mask|4,b.layers.mask=X.layers.mask|x.layers.mask;let Ue=$.parent,je=b.cameras;B(b,Ue);for(let Xe=0;Xe<je.length;Xe++)B(je[Xe],Ue);je.length===2?N(b,X,x):b.projectionMatrix.copy(X.projectionMatrix),te($,b,Ue)};function te($,pe,Ne){Ne===null?$.matrix.copy(pe.matrixWorld):($.matrix.copy(Ne.matrixWorld),$.matrix.invert(),$.matrix.multiply(pe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(pe.projectionMatrix),$.projectionMatrixInverse.copy(pe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=rh*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(b)};let ae=null;function O($,pe){if(f=pe.getViewerPose(c||a),g=pe,f!==null){let Ne=f.views;p!==null&&(e.setRenderTargetFramebuffer(C,p.framebuffer),e.setRenderTarget(C));let Ue=!1;Ne.length!==b.cameras.length&&(b.cameras.length=0,Ue=!0);for(let Xe=0;Xe<Ne.length;Xe++){let Ze=Ne[Xe],ht=null;if(p!==null)ht=p.getViewport(Ze);else{let Ot=d.getViewSubImage(u,Ze);ht=Ot.viewport,Xe===0&&(e.setRenderTargetTextures(C,Ot.colorTexture,u.ignoreDepthValues?void 0:Ot.depthStencilTexture),e.setRenderTarget(C))}let yt=v[Xe];yt===void 0&&(yt=new xi,yt.layers.enable(Xe),yt.viewport=new Pn,v[Xe]=yt),yt.matrix.fromArray(Ze.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(Ze.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(ht.x,ht.y,ht.width,ht.height),Xe===0&&(b.matrix.copy(yt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Ue===!0&&b.cameras.push(yt)}let je=s.enabledFeatures;if(je&&je.includes("depth-sensing")){let Xe=d.getDepthInformation(Ne[0]);Xe&&Xe.isValid&&Xe.texture&&y.init(e,Xe,s.renderState)}}for(let Ne=0;Ne<E.length;Ne++){let Ue=M[Ne],je=E[Ne];Ue!==null&&je!==void 0&&je.update(Ue,pe,c||a)}ae&&ae($,pe),pe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pe}),g=null}let me=new nd;me.setAnimationLoop(O),this.setAnimationLoop=function($){ae=$},this.dispose=function(){}}},ar=new Cs,jx=new Hn;function Qx(t,e){function n(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,td(t)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,C,E,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(m,h):h.isMeshToonMaterial?(r(m,h),d(m,h)):h.isMeshPhongMaterial?(r(m,h),f(m,h)):h.isMeshStandardMaterial?(r(m,h),u(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(r(m,h),g(m,h)):h.isMeshDepthMaterial?r(m,h):h.isMeshDistanceMaterial?(r(m,h),y(m,h)):h.isMeshNormalMaterial?r(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&o(m,h)):h.isPointsMaterial?l(m,h,C,E):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,n(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Ti&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,n(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Ti&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,n(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,n(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,n(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let C=e.get(h),E=C.envMap,M=C.envMapRotation;E&&(m.envMap.value=E,ar.copy(M),ar.x*=-1,ar.y*=-1,ar.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),m.envMapRotation.value.setFromMatrix4(jx.makeRotationFromEuler(ar)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,n(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,n(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform))}function o(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,C,E){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*C,m.scale.value=E*.5,h.map&&(m.map.value=h.map,n(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,n(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,n(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function u(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,n(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,n(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,C){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,n(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,n(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,n(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,n(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,n(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Ti&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,n(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,n(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,n(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,n(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,n(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,n(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,n(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){let C=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function eb(t,e,n,i){let s={},r={},a=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,E){let M=E.program;i.uniformBlockBinding(C,M)}function c(C,E){let M=s[C.id];M===void 0&&(g(C),M=f(C),s[C.id]=M,C.addEventListener("dispose",m));let W=E.program;i.updateUBOMapping(C,W);let P=e.render.frame;r[C.id]!==P&&(u(C),r[C.id]=P)}function f(C){let E=d();C.__bindingPointIndex=E;let M=t.createBuffer(),W=C.__size,P=C.usage;return t.bindBuffer(t.UNIFORM_BUFFER,M),t.bufferData(t.UNIFORM_BUFFER,W,P),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,E,M),M}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(C){let E=s[C.id],M=C.uniforms,W=C.__cache;t.bindBuffer(t.UNIFORM_BUFFER,E);for(let P=0,X=M.length;P<X;P++){let x=Array.isArray(M[P])?M[P]:[M[P]];for(let v=0,b=x.length;v<b;v++){let A=x[v];if(p(A,P,v,W)===!0){let I=A.__offset,U=Array.isArray(A.value)?A.value:[A.value],se=0;for(let fe=0;fe<U.length;fe++){let re=U[fe],Ae=y(re);typeof re=="number"||typeof re=="boolean"?(A.__data[0]=re,t.bufferSubData(t.UNIFORM_BUFFER,I+se,A.__data)):re.isMatrix3?(A.__data[0]=re.elements[0],A.__data[1]=re.elements[1],A.__data[2]=re.elements[2],A.__data[3]=0,A.__data[4]=re.elements[3],A.__data[5]=re.elements[4],A.__data[6]=re.elements[5],A.__data[7]=0,A.__data[8]=re.elements[6],A.__data[9]=re.elements[7],A.__data[10]=re.elements[8],A.__data[11]=0):(re.toArray(A.__data,se),se+=Ae.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,I,A.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(C,E,M,W){let P=C.value,X=E+"_"+M;if(W[X]===void 0)return typeof P=="number"||typeof P=="boolean"?W[X]=P:W[X]=P.clone(),!0;{let x=W[X];if(typeof P=="number"||typeof P=="boolean"){if(x!==P)return W[X]=P,!0}else if(x.equals(P)===!1)return x.copy(P),!0}return!1}function g(C){let E=C.uniforms,M=0,W=16;for(let X=0,x=E.length;X<x;X++){let v=Array.isArray(E[X])?E[X]:[E[X]];for(let b=0,A=v.length;b<A;b++){let I=v[b],U=Array.isArray(I.value)?I.value:[I.value];for(let se=0,fe=U.length;se<fe;se++){let re=U[se],Ae=y(re),N=M%W,B=N%Ae.boundary,te=N+B;M+=B,te!==0&&W-te<Ae.storage&&(M+=W-te),I.__data=new Float32Array(Ae.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=M,M+=Ae.storage}}}let P=M%W;return P>0&&(M+=W-P),C.__size=M,C.__cache={},this}function y(C){let E={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(E.boundary=4,E.storage=4):C.isVector2?(E.boundary=8,E.storage=8):C.isVector3||C.isColor?(E.boundary=16,E.storage=12):C.isVector4?(E.boundary=16,E.storage=16):C.isMatrix3?(E.boundary=48,E.storage=48):C.isMatrix4?(E.boundary=64,E.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),E}function m(C){let E=C.target;E.removeEventListener("dispose",m);let M=a.indexOf(E.__bindingPointIndex);a.splice(M,1),t.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function h(){for(let C in s)t.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:c,dispose:h}}var el=class{constructor(e={}){let{canvas:n=rm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),y=new Int32Array(4),m=null,h=null,C=[],E=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bi,this.toneMapping=ls,this.toneMappingExposure=1;let M=this,W=!1,P=0,X=0,x=null,v=-1,b=null,A=new Pn,I=new Pn,U=null,se=new cn(0),fe=0,re=n.width,Ae=n.height,N=1,B=null,te=null,ae=new Pn(0,0,re,Ae),O=new Pn(0,0,re,Ae),me=!1,$=new Jo,pe=!1,Ne=!1,Ue=new Hn,je=new Hn,Xe=new we,Ze=new Pn,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Ot(){return x===null?N:1}let ne=i;function It(R,ue){return n.getContext(R,ue)}try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r170"),n.addEventListener("webglcontextlost",L,!1),n.addEventListener("webglcontextrestored",le,!1),n.addEventListener("webglcontextcreationerror",ke,!1),ne===null){let ue="webgl2";if(ne=It(ue,R),ne===null)throw It(ue)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let vt,Ge,nt,Tt,_t,z,w,J,be,Le,T,Q,ge,De,rt,ze,D,ee,G,K,Se,ve,He,F;function Fe(){vt=new gv(ne),vt.init(),ve=new Zx(ne,vt),Ge=new hv(ne,vt,e,ve),nt=new Wx(ne,vt),Ge.reverseDepthBuffer&&u&&nt.buffers.depth.setReversed(!0),Tt=new bv(ne),_t=new zx,z=new Xx(ne,vt,nt,_t,Ge,ve,Tt),w=new fv(M),J=new mv(M),be=new Tm(ne),He=new lv(ne,be),Le=new vv(ne,be,Tt,He),T=new _v(ne,Le,be,Tt),G=new yv(ne,Ge,z),ze=new uv(_t),Q=new Px(M,w,J,vt,Ge,He,ze),ge=new Qx(M,_t),De=new Lx,rt=new Ox(vt),ee=new ov(M,w,J,nt,T,p,l),D=new Vx(M,T,Ge),F=new eb(ne,Tt,Ge,nt),K=new cv(ne,vt,Tt),Se=new xv(ne,vt,Tt),Tt.programs=Q.programs,M.capabilities=Ge,M.extensions=vt,M.properties=_t,M.renderLists=De,M.shadowMap=D,M.state=nt,M.info=Tt}Fe();let he=new _h(M,ne);this.xr=he,this.getContext=function(){return ne},this.getContextAttributes=function(){return ne.getContextAttributes()},this.forceContextLoss=function(){let R=vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(re,Ae,!1))},this.getSize=function(R){return R.set(re,Ae)},this.setSize=function(R,ue,Me=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}re=R,Ae=ue,n.width=Math.floor(R*N),n.height=Math.floor(ue*N),Me===!0&&(n.style.width=R+"px",n.style.height=ue+"px"),this.setViewport(0,0,R,ue)},this.getDrawingBufferSize=function(R){return R.set(re*N,Ae*N).floor()},this.setDrawingBufferSize=function(R,ue,Me){re=R,Ae=ue,N=Me,n.width=Math.floor(R*Me),n.height=Math.floor(ue*Me),this.setViewport(0,0,R,ue)},this.getCurrentViewport=function(R){return R.copy(A)},this.getViewport=function(R){return R.copy(ae)},this.setViewport=function(R,ue,Me,ye){R.isVector4?ae.set(R.x,R.y,R.z,R.w):ae.set(R,ue,Me,ye),nt.viewport(A.copy(ae).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(O)},this.setScissor=function(R,ue,Me,ye){R.isVector4?O.set(R.x,R.y,R.z,R.w):O.set(R,ue,Me,ye),nt.scissor(I.copy(O).multiplyScalar(N).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(R){nt.setScissorTest(me=R)},this.setOpaqueSort=function(R){B=R},this.setTransparentSort=function(R){te=R},this.getClearColor=function(R){return R.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(R=!0,ue=!0,Me=!0){let ye=0;if(R){let oe=!1;if(x!==null){let tt=x.texture.format;oe=tt===Hh||tt===$h||tt===Oh}if(oe){let tt=x.texture.type,ut=tt===Rs||tt===fr||tt===Pa||tt===Zr||tt===Fh||tt===Bh,lt=ee.getClearColor(),S=ee.getClearAlpha(),k=lt.r,q=lt.g,V=lt.b;ut?(g[0]=k,g[1]=q,g[2]=V,g[3]=S,ne.clearBufferuiv(ne.COLOR,0,g)):(y[0]=k,y[1]=q,y[2]=V,y[3]=S,ne.clearBufferiv(ne.COLOR,0,y))}else ye|=ne.COLOR_BUFFER_BIT}ue&&(ye|=ne.DEPTH_BUFFER_BIT),Me&&(ye|=ne.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",L,!1),n.removeEventListener("webglcontextrestored",le,!1),n.removeEventListener("webglcontextcreationerror",ke,!1),De.dispose(),rt.dispose(),_t.dispose(),w.dispose(),J.dispose(),T.dispose(),He.dispose(),F.dispose(),Q.dispose(),he.dispose(),he.removeEventListener("sessionstart",at),he.removeEventListener("sessionend",it),Lt.stop()};function L(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),W=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),W=!1;let R=Tt.autoReset,ue=D.enabled,Me=D.autoUpdate,ye=D.needsUpdate,oe=D.type;Fe(),Tt.autoReset=R,D.enabled=ue,D.autoUpdate=Me,D.needsUpdate=ye,D.type=oe}function ke(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ye(R){let ue=R.target;ue.removeEventListener("dispose",Ye),Be(ue)}function Be(R){mt(R),_t.remove(R)}function mt(R){let ue=_t.get(R).programs;ue!==void 0&&(ue.forEach(function(Me){Q.releaseProgram(Me)}),R.isShaderMaterial&&Q.releaseShaderCache(R))}this.renderBufferDirect=function(R,ue,Me,ye,oe,tt){ue===null&&(ue=ht);let ut=oe.isMesh&&oe.matrixWorld.determinant()<0,lt=fn(R,ue,Me,ye,oe);nt.setMaterial(ye,ut);let S=Me.index,k=1;if(ye.wireframe===!0){if(S=Le.getWireframeAttribute(Me),S===void 0)return;k=2}let q=Me.drawRange,V=Me.attributes.position,j=q.start*k,xe=(q.start+q.count)*k;tt!==null&&(j=Math.max(j,tt.start*k),xe=Math.min(xe,(tt.start+tt.count)*k)),S!==null?(j=Math.max(j,0),xe=Math.min(xe,S.count)):V!=null&&(j=Math.max(j,0),xe=Math.min(xe,V.count));let Ce=xe-j;if(Ce<0||Ce===1/0)return;He.setup(oe,ye,lt,Me,S);let Te,st=K;if(S!==null&&(Te=be.get(S),st=Se,st.setIndex(Te)),oe.isMesh)ye.wireframe===!0?(nt.setLineWidth(ye.wireframeLinewidth*Ot()),st.setMode(ne.LINES)):st.setMode(ne.TRIANGLES);else if(oe.isLine){let Oe=ye.linewidth;Oe===void 0&&(Oe=1),nt.setLineWidth(Oe*Ot()),oe.isLineSegments?st.setMode(ne.LINES):oe.isLineLoop?st.setMode(ne.LINE_LOOP):st.setMode(ne.LINE_STRIP)}else oe.isPoints?st.setMode(ne.POINTS):oe.isSprite&&st.setMode(ne.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)st.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))st.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Oe=oe._multiDrawStarts,Rt=oe._multiDrawCounts,Ke=oe._multiDrawCount,qe=S?be.get(S).bytesPerElement:1,Ve=_t.get(ye).currentProgram.getUniforms();for(let St=0;St<Ke;St++)Ve.setValue(ne,"_gl_DrawID",St),st.render(Oe[St]/qe,Rt[St])}else if(oe.isInstancedMesh)st.renderInstances(j,Ce,oe.count);else if(Me.isInstancedBufferGeometry){let Oe=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,Rt=Math.min(Me.instanceCount,Oe);st.renderInstances(j,Ce,Rt)}else st.render(j,Ce)};function Ie(R,ue,Me){R.transparent===!0&&R.side===ai&&R.forceSinglePass===!1?(R.side=Ti,R.needsUpdate=!0,wt(R,ue,Me),R.side=Hs,R.needsUpdate=!0,wt(R,ue,Me),R.side=ai):wt(R,ue,Me)}this.compile=function(R,ue,Me=null){Me===null&&(Me=R),h=rt.get(Me),h.init(ue),E.push(h),Me.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ue.layers)&&(h.pushLight(oe),oe.castShadow&&h.pushShadow(oe))}),R!==Me&&R.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ue.layers)&&(h.pushLight(oe),oe.castShadow&&h.pushShadow(oe))}),h.setupLights();let ye=new Set;return R.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let tt=oe.material;if(tt)if(Array.isArray(tt))for(let ut=0;ut<tt.length;ut++){let lt=tt[ut];Ie(lt,Me,oe),ye.add(lt)}else Ie(tt,Me,oe),ye.add(tt)}),E.pop(),h=null,ye},this.compileAsync=function(R,ue,Me=null){let ye=this.compile(R,ue,Me);return new Promise(oe=>{function tt(){if(ye.forEach(function(ut){_t.get(ut).currentProgram.isReady()&&ye.delete(ut)}),ye.size===0){oe(R);return}setTimeout(tt,10)}vt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let xt=null;function Z(R){xt&&xt(R)}function at(){Lt.stop()}function it(){Lt.start()}let Lt=new nd;Lt.setAnimationLoop(Z),typeof self<"u"&&Lt.setContext(self),this.setAnimationLoop=function(R){xt=R,he.setAnimationLoop(R),R===null?Lt.stop():Lt.start()},he.addEventListener("sessionstart",at),he.addEventListener("sessionend",it),this.render=function(R,ue){if(ue!==void 0&&ue.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ue.parent===null&&ue.matrixWorldAutoUpdate===!0&&ue.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(ue),ue=he.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,ue,x),h=rt.get(R,E.length),h.init(ue),E.push(h),je.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),$.setFromProjectionMatrix(je),Ne=this.localClippingEnabled,pe=ze.init(this.clippingPlanes,Ne),m=De.get(R,C.length),m.init(),C.push(m),he.enabled===!0&&he.isPresenting===!0){let tt=M.xr.getDepthSensingMesh();tt!==null&&Dt(tt,ue,-1/0,M.sortObjects)}Dt(R,ue,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(B,te),yt=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,yt&&ee.addToRenderList(m,R),this.info.render.frame++,pe===!0&&ze.beginShadows();let Me=h.state.shadowsArray;D.render(Me,R,ue),pe===!0&&ze.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=m.opaque,oe=m.transmissive;if(h.setupLights(),ue.isArrayCamera){let tt=ue.cameras;if(oe.length>0)for(let ut=0,lt=tt.length;ut<lt;ut++){let S=tt[ut];pn(ye,oe,R,S)}yt&&ee.render(R);for(let ut=0,lt=tt.length;ut<lt;ut++){let S=tt[ut];un(m,R,S,S.viewport)}}else oe.length>0&&pn(ye,oe,R,ue),yt&&ee.render(R),un(m,R,ue);x!==null&&(z.updateMultisampleRenderTarget(x),z.updateRenderTargetMipmap(x)),R.isScene===!0&&R.onAfterRender(M,R,ue),He.resetDefaultState(),v=-1,b=null,E.pop(),E.length>0?(h=E[E.length-1],pe===!0&&ze.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function Dt(R,ue,Me,ye){if(R.visible===!1)return;if(R.layers.test(ue.layers)){if(R.isGroup)Me=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(ue);else if(R.isLight)h.pushLight(R),R.castShadow&&h.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||$.intersectsSprite(R)){ye&&Ze.setFromMatrixPosition(R.matrixWorld).applyMatrix4(je);let ut=T.update(R),lt=R.material;lt.visible&&m.push(R,ut,lt,Me,Ze.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||$.intersectsObject(R))){let ut=T.update(R),lt=R.material;if(ye&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ze.copy(R.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Ze.copy(ut.boundingSphere.center)),Ze.applyMatrix4(R.matrixWorld).applyMatrix4(je)),Array.isArray(lt)){let S=ut.groups;for(let k=0,q=S.length;k<q;k++){let V=S[k],j=lt[V.materialIndex];j&&j.visible&&m.push(R,ut,j,Me,Ze.z,V)}}else lt.visible&&m.push(R,ut,lt,Me,Ze.z,null)}}let tt=R.children;for(let ut=0,lt=tt.length;ut<lt;ut++)Dt(tt[ut],ue,Me,ye)}function un(R,ue,Me,ye){let oe=R.opaque,tt=R.transmissive,ut=R.transparent;h.setupLightsView(Me),pe===!0&&ze.setGlobalState(M.clippingPlanes,Me),ye&&nt.viewport(A.copy(ye)),oe.length>0&&gn(oe,ue,Me),tt.length>0&&gn(tt,ue,Me),ut.length>0&&gn(ut,ue,Me),nt.buffers.depth.setTest(!0),nt.buffers.depth.setMask(!0),nt.buffers.color.setMask(!0),nt.setPolygonOffset(!1)}function pn(R,ue,Me,ye){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ye.id]===void 0&&(h.state.transmissionRenderTarget[ye.id]=new hi(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Li:Rs,minFilter:ur,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xn.workingColorSpace}));let tt=h.state.transmissionRenderTarget[ye.id],ut=ye.viewport||A;tt.setSize(ut.z,ut.w);let lt=M.getRenderTarget();M.setRenderTarget(tt),M.getClearColor(se),fe=M.getClearAlpha(),fe<1&&M.setClearColor(16777215,.5),M.clear(),yt&&ee.render(Me);let S=M.toneMapping;M.toneMapping=ls;let k=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),h.setupLightsView(ye),pe===!0&&ze.setGlobalState(M.clippingPlanes,ye),gn(R,Me,ye),z.updateMultisampleRenderTarget(tt),z.updateRenderTargetMipmap(tt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let q=!1;for(let V=0,j=ue.length;V<j;V++){let xe=ue[V],Ce=xe.object,Te=xe.geometry,st=xe.material,Oe=xe.group;if(st.side===ai&&Ce.layers.test(ye.layers)){let Rt=st.side;st.side=Ti,st.needsUpdate=!0,Xn(Ce,Me,ye,Te,st,Oe),st.side=Rt,st.needsUpdate=!0,q=!0}}q===!0&&(z.updateMultisampleRenderTarget(tt),z.updateRenderTargetMipmap(tt))}M.setRenderTarget(lt),M.setClearColor(se,fe),k!==void 0&&(ye.viewport=k),M.toneMapping=S}function gn(R,ue,Me){let ye=ue.isScene===!0?ue.overrideMaterial:null;for(let oe=0,tt=R.length;oe<tt;oe++){let ut=R[oe],lt=ut.object,S=ut.geometry,k=ye===null?ut.material:ye,q=ut.group;lt.layers.test(Me.layers)&&Xn(lt,ue,Me,S,k,q)}}function Xn(R,ue,Me,ye,oe,tt){R.onBeforeRender(M,ue,Me,ye,oe,tt),R.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),oe.onBeforeRender(M,ue,Me,ye,R,tt),oe.transparent===!0&&oe.side===ai&&oe.forceSinglePass===!1?(oe.side=Ti,oe.needsUpdate=!0,M.renderBufferDirect(Me,ue,ye,oe,R,tt),oe.side=Hs,oe.needsUpdate=!0,M.renderBufferDirect(Me,ue,ye,oe,R,tt),oe.side=ai):M.renderBufferDirect(Me,ue,ye,oe,R,tt),R.onAfterRender(M,ue,Me,ye,oe,tt)}function wt(R,ue,Me){ue.isScene!==!0&&(ue=ht);let ye=_t.get(R),oe=h.state.lights,tt=h.state.shadowsArray,ut=oe.state.version,lt=Q.getParameters(R,oe.state,tt,ue,Me),S=Q.getProgramCacheKey(lt),k=ye.programs;ye.environment=R.isMeshStandardMaterial?ue.environment:null,ye.fog=ue.fog,ye.envMap=(R.isMeshStandardMaterial?J:w).get(R.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&R.envMap===null?ue.environmentRotation:R.envMapRotation,k===void 0&&(R.addEventListener("dispose",Ye),k=new Map,ye.programs=k);let q=k.get(S);if(q!==void 0){if(ye.currentProgram===q&&ye.lightsStateVersion===ut)return tn(R,lt),q}else lt.uniforms=Q.getUniforms(R),R.onBeforeCompile(lt,M),q=Q.acquireProgram(lt,S),k.set(S,q),ye.uniforms=lt.uniforms;let V=ye.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(V.clippingPlanes=ze.uniform),tn(R,lt),ye.needsLights=_n(R),ye.lightsStateVersion=ut,ye.needsLights&&(V.ambientLightColor.value=oe.state.ambient,V.lightProbe.value=oe.state.probe,V.directionalLights.value=oe.state.directional,V.directionalLightShadows.value=oe.state.directionalShadow,V.spotLights.value=oe.state.spot,V.spotLightShadows.value=oe.state.spotShadow,V.rectAreaLights.value=oe.state.rectArea,V.ltc_1.value=oe.state.rectAreaLTC1,V.ltc_2.value=oe.state.rectAreaLTC2,V.pointLights.value=oe.state.point,V.pointLightShadows.value=oe.state.pointShadow,V.hemisphereLights.value=oe.state.hemi,V.directionalShadowMap.value=oe.state.directionalShadowMap,V.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,V.spotShadowMap.value=oe.state.spotShadowMap,V.spotLightMatrix.value=oe.state.spotLightMatrix,V.spotLightMap.value=oe.state.spotLightMap,V.pointShadowMap.value=oe.state.pointShadowMap,V.pointShadowMatrix.value=oe.state.pointShadowMatrix),ye.currentProgram=q,ye.uniformsList=null,q}function Wt(R){if(R.uniformsList===null){let ue=R.currentProgram.getUniforms();R.uniformsList=Gr.seqWithValue(ue.seq,R.uniforms)}return R.uniformsList}function tn(R,ue){let Me=_t.get(R);Me.outputColorSpace=ue.outputColorSpace,Me.batching=ue.batching,Me.batchingColor=ue.batchingColor,Me.instancing=ue.instancing,Me.instancingColor=ue.instancingColor,Me.instancingMorph=ue.instancingMorph,Me.skinning=ue.skinning,Me.morphTargets=ue.morphTargets,Me.morphNormals=ue.morphNormals,Me.morphColors=ue.morphColors,Me.morphTargetsCount=ue.morphTargetsCount,Me.numClippingPlanes=ue.numClippingPlanes,Me.numIntersection=ue.numClipIntersection,Me.vertexAlphas=ue.vertexAlphas,Me.vertexTangents=ue.vertexTangents,Me.toneMapping=ue.toneMapping}function fn(R,ue,Me,ye,oe){ue.isScene!==!0&&(ue=ht),z.resetTextureUnits();let tt=ue.fog,ut=ye.isMeshStandardMaterial?ue.environment:null,lt=x===null?M.outputColorSpace:x.isXRRenderTarget===!0?x.texture.colorSpace:Qr,S=(ye.isMeshStandardMaterial?J:w).get(ye.envMap||ut),k=ye.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,q=!!Me.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),V=!!Me.morphAttributes.position,j=!!Me.morphAttributes.normal,xe=!!Me.morphAttributes.color,Ce=ls;ye.toneMapped&&(x===null||x.isXRRenderTarget===!0)&&(Ce=M.toneMapping);let Te=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,st=Te!==void 0?Te.length:0,Oe=_t.get(ye),Rt=h.state.lights;if(pe===!0&&(Ne===!0||R!==b)){let ln=R===b&&ye.id===v;ze.setState(ye,R,ln)}let Ke=!1;ye.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==Rt.state.version||Oe.outputColorSpace!==lt||oe.isBatchedMesh&&Oe.batching===!1||!oe.isBatchedMesh&&Oe.batching===!0||oe.isBatchedMesh&&Oe.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&Oe.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&Oe.instancing===!1||!oe.isInstancedMesh&&Oe.instancing===!0||oe.isSkinnedMesh&&Oe.skinning===!1||!oe.isSkinnedMesh&&Oe.skinning===!0||oe.isInstancedMesh&&Oe.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Oe.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Oe.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Oe.instancingMorph===!1&&oe.morphTexture!==null||Oe.envMap!==S||ye.fog===!0&&Oe.fog!==tt||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==ze.numPlanes||Oe.numIntersection!==ze.numIntersection)||Oe.vertexAlphas!==k||Oe.vertexTangents!==q||Oe.morphTargets!==V||Oe.morphNormals!==j||Oe.morphColors!==xe||Oe.toneMapping!==Ce||Oe.morphTargetsCount!==st)&&(Ke=!0):(Ke=!0,Oe.__version=ye.version);let qe=Oe.currentProgram;Ke===!0&&(qe=wt(ye,ue,oe));let Ve=!1,St=!1,ct=!1,dt=qe.getUniforms(),Nt=Oe.uniforms;if(nt.useProgram(qe.program)&&(Ve=!0,St=!0,ct=!0),ye.id!==v&&(v=ye.id,St=!0),Ve||b!==R){nt.buffers.depth.getReversed()?(Ue.copy(R.projectionMatrix),om(Ue),lm(Ue),dt.setValue(ne,"projectionMatrix",Ue)):dt.setValue(ne,"projectionMatrix",R.projectionMatrix),dt.setValue(ne,"viewMatrix",R.matrixWorldInverse);let et=dt.map.cameraPosition;et!==void 0&&et.setValue(ne,Xe.setFromMatrixPosition(R.matrixWorld)),Ge.logarithmicDepthBuffer&&dt.setValue(ne,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&dt.setValue(ne,"isOrthographic",R.isOrthographicCamera===!0),b!==R&&(b=R,St=!0,ct=!0)}if(oe.isSkinnedMesh){dt.setOptional(ne,oe,"bindMatrix"),dt.setOptional(ne,oe,"bindMatrixInverse");let ln=oe.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),dt.setValue(ne,"boneTexture",ln.boneTexture,z))}oe.isBatchedMesh&&(dt.setOptional(ne,oe,"batchingTexture"),dt.setValue(ne,"batchingTexture",oe._matricesTexture,z),dt.setOptional(ne,oe,"batchingIdTexture"),dt.setValue(ne,"batchingIdTexture",oe._indirectTexture,z),dt.setOptional(ne,oe,"batchingColorTexture"),oe._colorsTexture!==null&&dt.setValue(ne,"batchingColorTexture",oe._colorsTexture,z));let dn=Me.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&G.update(oe,Me,qe),(St||Oe.receiveShadow!==oe.receiveShadow)&&(Oe.receiveShadow=oe.receiveShadow,dt.setValue(ne,"receiveShadow",oe.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(Nt.envMap.value=S,Nt.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&ue.environment!==null&&(Nt.envMapIntensity.value=ue.environmentIntensity),St&&(dt.setValue(ne,"toneMappingExposure",M.toneMappingExposure),Oe.needsLights&&Cn(Nt,ct),tt&&ye.fog===!0&&ge.refreshFogUniforms(Nt,tt),ge.refreshMaterialUniforms(Nt,ye,N,Ae,h.state.transmissionRenderTarget[R.id]),Gr.upload(ne,Wt(Oe),Nt,z)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Gr.upload(ne,Wt(Oe),Nt,z),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&dt.setValue(ne,"center",oe.center),dt.setValue(ne,"modelViewMatrix",oe.modelViewMatrix),dt.setValue(ne,"normalMatrix",oe.normalMatrix),dt.setValue(ne,"modelMatrix",oe.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let ln=ye.uniformsGroups;for(let et=0,Ut=ln.length;et<Ut;et++){let Ft=ln[et];F.update(Ft,qe),F.bind(Ft,qe)}}return qe}function Cn(R,ue){R.ambientLightColor.needsUpdate=ue,R.lightProbe.needsUpdate=ue,R.directionalLights.needsUpdate=ue,R.directionalLightShadows.needsUpdate=ue,R.pointLights.needsUpdate=ue,R.pointLightShadows.needsUpdate=ue,R.spotLights.needsUpdate=ue,R.spotLightShadows.needsUpdate=ue,R.rectAreaLights.needsUpdate=ue,R.hemisphereLights.needsUpdate=ue}function _n(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return x},this.setRenderTargetTextures=function(R,ue,Me){_t.get(R.texture).__webglTexture=ue,_t.get(R.depthTexture).__webglTexture=Me;let ye=_t.get(R);ye.__hasExternalTextures=!0,ye.__autoAllocateDepthBuffer=Me===void 0,ye.__autoAllocateDepthBuffer||vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ye.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,ue){let Me=_t.get(R);Me.__webglFramebuffer=ue,Me.__useDefaultFramebuffer=ue===void 0},this.setRenderTarget=function(R,ue=0,Me=0){x=R,P=ue,X=Me;let ye=!0,oe=null,tt=!1,ut=!1;if(R){let S=_t.get(R);if(S.__useDefaultFramebuffer!==void 0)nt.bindFramebuffer(ne.FRAMEBUFFER,null),ye=!1;else if(S.__webglFramebuffer===void 0)z.setupRenderTarget(R);else if(S.__hasExternalTextures)z.rebindTextures(R,_t.get(R.texture).__webglTexture,_t.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let V=R.depthTexture;if(S.__boundDepthTexture!==V){if(V!==null&&_t.has(V)&&(R.width!==V.image.width||R.height!==V.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(R)}}let k=R.texture;(k.isData3DTexture||k.isDataArrayTexture||k.isCompressedArrayTexture)&&(ut=!0);let q=_t.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(q[ue])?oe=q[ue][Me]:oe=q[ue],tt=!0):R.samples>0&&z.useMultisampledRTT(R)===!1?oe=_t.get(R).__webglMultisampledFramebuffer:Array.isArray(q)?oe=q[Me]:oe=q,A.copy(R.viewport),I.copy(R.scissor),U=R.scissorTest}else A.copy(ae).multiplyScalar(N).floor(),I.copy(O).multiplyScalar(N).floor(),U=me;if(nt.bindFramebuffer(ne.FRAMEBUFFER,oe)&&ye&&nt.drawBuffers(R,oe),nt.viewport(A),nt.scissor(I),nt.setScissorTest(U),tt){let S=_t.get(R.texture);ne.framebufferTexture2D(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,ne.TEXTURE_CUBE_MAP_POSITIVE_X+ue,S.__webglTexture,Me)}else if(ut){let S=_t.get(R.texture),k=ue||0;ne.framebufferTextureLayer(ne.FRAMEBUFFER,ne.COLOR_ATTACHMENT0,S.__webglTexture,Me||0,k)}v=-1},this.readRenderTargetPixels=function(R,ue,Me,ye,oe,tt,ut){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let lt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(lt=lt[ut]),lt){nt.bindFramebuffer(ne.FRAMEBUFFER,lt);try{let S=R.texture,k=S.format,q=S.type;if(!Ge.textureFormatReadable(k)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(q)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ue>=0&&ue<=R.width-ye&&Me>=0&&Me<=R.height-oe&&ne.readPixels(ue,Me,ye,oe,ve.convert(k),ve.convert(q),tt)}finally{let S=x!==null?_t.get(x).__webglFramebuffer:null;nt.bindFramebuffer(ne.FRAMEBUFFER,S)}}},this.readRenderTargetPixelsAsync=async function(R,ue,Me,ye,oe,tt,ut){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let lt=_t.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ut!==void 0&&(lt=lt[ut]),lt){let S=R.texture,k=S.format,q=S.type;if(!Ge.textureFormatReadable(k))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(q))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ue>=0&&ue<=R.width-ye&&Me>=0&&Me<=R.height-oe){nt.bindFramebuffer(ne.FRAMEBUFFER,lt);let V=ne.createBuffer();ne.bindBuffer(ne.PIXEL_PACK_BUFFER,V),ne.bufferData(ne.PIXEL_PACK_BUFFER,tt.byteLength,ne.STREAM_READ),ne.readPixels(ue,Me,ye,oe,ve.convert(k),ve.convert(q),0);let j=x!==null?_t.get(x).__webglFramebuffer:null;nt.bindFramebuffer(ne.FRAMEBUFFER,j);let xe=ne.fenceSync(ne.SYNC_GPU_COMMANDS_COMPLETE,0);return ne.flush(),await am(ne,xe,4),ne.bindBuffer(ne.PIXEL_PACK_BUFFER,V),ne.getBufferSubData(ne.PIXEL_PACK_BUFFER,0,tt),ne.deleteBuffer(V),ne.deleteSync(xe),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,ue=null,Me=0){R.isTexture!==!0&&(Ra("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ue=arguments[0]||null,R=arguments[1]);let ye=Math.pow(2,-Me),oe=Math.floor(R.image.width*ye),tt=Math.floor(R.image.height*ye),ut=ue!==null?ue.x:0,lt=ue!==null?ue.y:0;z.setTexture2D(R,0),ne.copyTexSubImage2D(ne.TEXTURE_2D,Me,0,0,ut,lt,oe,tt),nt.unbindTexture()},this.copyTextureToTexture=function(R,ue,Me=null,ye=null,oe=0){R.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture function signature has changed."),ye=arguments[0]||null,R=arguments[1],ue=arguments[2],oe=arguments[3]||0,Me=null);let tt,ut,lt,S,k,q,V,j,xe,Ce=R.isCompressedTexture?R.mipmaps[oe]:R.image;Me!==null?(tt=Me.max.x-Me.min.x,ut=Me.max.y-Me.min.y,lt=Me.isBox3?Me.max.z-Me.min.z:1,S=Me.min.x,k=Me.min.y,q=Me.isBox3?Me.min.z:0):(tt=Ce.width,ut=Ce.height,lt=Ce.depth||1,S=0,k=0,q=0),ye!==null?(V=ye.x,j=ye.y,xe=ye.z):(V=0,j=0,xe=0);let Te=ve.convert(ue.format),st=ve.convert(ue.type),Oe;ue.isData3DTexture?(z.setTexture3D(ue,0),Oe=ne.TEXTURE_3D):ue.isDataArrayTexture||ue.isCompressedArrayTexture?(z.setTexture2DArray(ue,0),Oe=ne.TEXTURE_2D_ARRAY):(z.setTexture2D(ue,0),Oe=ne.TEXTURE_2D),ne.pixelStorei(ne.UNPACK_FLIP_Y_WEBGL,ue.flipY),ne.pixelStorei(ne.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ue.premultiplyAlpha),ne.pixelStorei(ne.UNPACK_ALIGNMENT,ue.unpackAlignment);let Rt=ne.getParameter(ne.UNPACK_ROW_LENGTH),Ke=ne.getParameter(ne.UNPACK_IMAGE_HEIGHT),qe=ne.getParameter(ne.UNPACK_SKIP_PIXELS),Ve=ne.getParameter(ne.UNPACK_SKIP_ROWS),St=ne.getParameter(ne.UNPACK_SKIP_IMAGES);ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Ce.width),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ce.height),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,S),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,k),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,q);let ct=R.isDataArrayTexture||R.isData3DTexture,dt=ue.isDataArrayTexture||ue.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){let Nt=_t.get(R),dn=_t.get(ue),ln=_t.get(Nt.__renderTarget),et=_t.get(dn.__renderTarget);nt.bindFramebuffer(ne.READ_FRAMEBUFFER,ln.__webglFramebuffer),nt.bindFramebuffer(ne.DRAW_FRAMEBUFFER,et.__webglFramebuffer);for(let Ut=0;Ut<lt;Ut++)ct&&ne.framebufferTextureLayer(ne.READ_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,_t.get(R).__webglTexture,oe,q+Ut),R.isDepthTexture?(dt&&ne.framebufferTextureLayer(ne.DRAW_FRAMEBUFFER,ne.COLOR_ATTACHMENT0,_t.get(ue).__webglTexture,oe,xe+Ut),ne.blitFramebuffer(S,k,tt,ut,V,j,tt,ut,ne.DEPTH_BUFFER_BIT,ne.NEAREST)):dt?ne.copyTexSubImage3D(Oe,oe,V,j,xe+Ut,S,k,tt,ut):ne.copyTexSubImage2D(Oe,oe,V,j,xe+Ut,S,k,tt,ut);nt.bindFramebuffer(ne.READ_FRAMEBUFFER,null),nt.bindFramebuffer(ne.DRAW_FRAMEBUFFER,null)}else dt?R.isDataTexture||R.isData3DTexture?ne.texSubImage3D(Oe,oe,V,j,xe,tt,ut,lt,Te,st,Ce.data):ue.isCompressedArrayTexture?ne.compressedTexSubImage3D(Oe,oe,V,j,xe,tt,ut,lt,Te,Ce.data):ne.texSubImage3D(Oe,oe,V,j,xe,tt,ut,lt,Te,st,Ce):R.isDataTexture?ne.texSubImage2D(ne.TEXTURE_2D,oe,V,j,tt,ut,Te,st,Ce.data):R.isCompressedTexture?ne.compressedTexSubImage2D(ne.TEXTURE_2D,oe,V,j,Ce.width,Ce.height,Te,Ce.data):ne.texSubImage2D(ne.TEXTURE_2D,oe,V,j,tt,ut,Te,st,Ce);ne.pixelStorei(ne.UNPACK_ROW_LENGTH,Rt),ne.pixelStorei(ne.UNPACK_IMAGE_HEIGHT,Ke),ne.pixelStorei(ne.UNPACK_SKIP_PIXELS,qe),ne.pixelStorei(ne.UNPACK_SKIP_ROWS,Ve),ne.pixelStorei(ne.UNPACK_SKIP_IMAGES,St),oe===0&&ue.generateMipmaps&&ne.generateMipmap(Oe),nt.unbindTexture()},this.copyTextureToTexture3D=function(R,ue,Me=null,ye=null,oe=0){return R.isTexture!==!0&&(Ra("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Me=arguments[0]||null,ye=arguments[1]||null,R=arguments[2],ue=arguments[3],oe=arguments[4]||0),Ra('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,ue,Me,ye,oe)},this.initRenderTarget=function(R){_t.get(R).__webglFramebuffer===void 0&&z.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?z.setTextureCube(R,0):R.isData3DTexture?z.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?z.setTexture2DArray(R,0):z.setTexture2D(R,0),nt.unbindTexture()},this.resetState=function(){P=0,X=0,x=null,nt.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let n=this.getContext();n.drawingBufferColorspace=xn._getDrawingBufferColorSpace(e),n.unpackColorSpace=xn._getUnpackColorSpace()}};var tl=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}};var Yn=class extends mn{constructor(e,n,i,s=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var ks=class extends Gs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new cn(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new we,il=new we,zf=new Hn,Aa=new za,Po=new pr,xc=new we,If=new we,qs=class extends Ii{constructor(e=new yn,n=new ks){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)nl.fromBufferAttribute(n,s-1),il.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=nl.distanceTo(il);e.setAttribute("lineDistance",new Rn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Po.copy(i.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,e.ray.intersectsSphere(Po)===!1)return;zf.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(zf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,f=i.index,u=i.attributes.position;if(f!==null){let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){let h=f.getX(y),C=f.getX(y+1),E=zo(this,e,Aa,l,h,C);E&&n.push(E)}if(this.isLineLoop){let y=f.getX(g-1),m=f.getX(p),h=zo(this,e,Aa,l,y,m);h&&n.push(h)}}else{let p=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=p,m=g-1;y<m;y+=c){let h=zo(this,e,Aa,l,y,y+1);h&&n.push(h)}if(this.isLineLoop){let y=zo(this,e,Aa,l,g-1,p);y&&n.push(y)}}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function zo(t,e,n,i,s,r){let a=t.geometry.attributes.position;if(nl.fromBufferAttribute(a,s),il.fromBufferAttribute(a,r),n.distanceSqToSegment(nl,il,xc,If)>i)return;xc.applyMatrix4(t.matrixWorld);let l=e.ray.origin.distanceTo(xc);if(!(l<e.near||l>e.far))return{distance:l,point:If.clone().applyMatrix4(t.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:t}}var Lf=new we,Nf=new we,hs=class extends qs{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)Lf.fromBufferAttribute(n,s),Nf.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Lf.distanceTo(Nf);e.setAttribute("lineDistance",new Rn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var wh=class extends Gs{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new cn(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Uf=new Hn,Mh=new za,Io=new pr,Lo=new we,Na=class extends Ii{constructor(e=new yn,n=new wh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,n){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,e.ray.intersectsSphere(Io)===!1)return;Uf.copy(s).invert(),Mh.copy(e.ray).applyMatrix4(Uf);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=u,y=p;g<y;g++){let m=c.getX(g);Lo.fromBufferAttribute(d,m),Df(Lo,m,l,s,e,n,this)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let g=u,y=p;g<y;g++)Lo.fromBufferAttribute(d,g),Df(Lo,g,l,s,e,n,this)}}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Df(t,e,n,i,s,r,a){let o=Mh.distanceSqToPoint(t);if(o<n){let l=new we;Mh.closestPointToPoint(t,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}function No(t,e,n){return!t||!n&&t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function tb(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var jr=class{constructor(e,n,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],e<s)break e}a=n.length;break t}if(!(e>=r)){let o=n[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sh=class extends jr{constructor(e,n,i,s){super(e,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nu,endingEnd:Nu}}intervalChanged_(e,n,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Uu:r=e,o=2*n-i;break;case Du:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Uu:a=e,l=2*i-n;break;case Du:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=n}let c=(i-n)*.5,f=this.valueSize;this._weightPrev=c/(n-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,p=this._weightNext,g=(i-n)/(s-n),y=g*g,m=y*g,h=-u*m+2*u*y-u*g,C=(1+u)*m+(-1.5-2*u)*y+(-.5+u)*g+1,E=(-1-p)*m+(1.5+p)*y+.5*g,M=p*m-p*y;for(let W=0;W!==o;++W)r[W]=h*a[f+W]+C*a[c+W]+E*a[l+W]+M*a[d+W];return r}},Eh=class extends jr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,f=(i-n)/(s-n),d=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*f;return r}},Th=class extends jr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ji=class{constructor(e,n,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(n,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let n=e.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(e);else{i={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Th(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let n;switch(e){case $o:n=this.InterpolantFactoryMethodDiscrete;break;case sh:n=this.InterpolantFactoryMethodLinear;break;case Vl:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $o;case this.InterpolantFactoryMethodLinear:return sh;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=e}return this}scale(e){if(e!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=e}return this}trim(e,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&tb(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],f=e[o+1];if(c!==f&&(o!==1||c!==e[0]))if(s)l=!0;else{let d=o*i,u=d-i,p=d+i;for(let g=0;g!==i;++g){let y=n[d+g];if(y!==n[u+g]||y!==n[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let d=o*i,u=a*i;for(let p=0;p!==i;++p)n[u+p]=n[d+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)n[l+c]=n[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=n.slice(0,a*i)):(this.times=e,this.values=n),this}clone(){let e=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,e,n);return s.createInterpolant=this.createInterpolant,s}};Ji.prototype.TimeBufferType=Float32Array;Ji.prototype.ValueBufferType=Float32Array;Ji.prototype.DefaultInterpolation=sh;var mr=class extends Ji{constructor(e,n,i){super(e,n,i)}};mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=$o;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ah=class extends Ji{};Ah.prototype.ValueTypeName="color";var Rh=class extends Ji{};Rh.prototype.ValueTypeName="number";var Ch=class extends jr{constructor(e,n,i,s){super(e,n,i,s)}interpolate_(e,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),c=e*o;for(let f=c+o;c!==f;c+=4)cs.slerpFlat(r,0,a,c-o,a,c,l);return r}},sl=class extends Ji{InterpolantFactoryMethodLinear(e){return new Ch(this.times,this.values,this.getValueSize(),e)}};sl.prototype.ValueTypeName="quaternion";sl.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends Ji{constructor(e,n,i){super(e,n,i)}};gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=$o;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var kh=class extends Ji{};kh.prototype.ValueTypeName="vector";var Ph=class{constructor(e,n,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,u=c.length;d<u;d+=2){let p=c[d],g=c[d+1];if(p.global&&(p.lastIndex=0),p.test(f))return g}return null}}},nb=new Ph,zh=class{constructor(e){this.manager=e!==void 0?e:nb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,n){let i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};zh.DEFAULT_MATERIAL_NAME="__DEFAULT";var us=class extends yn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var rl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Ff(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=Ff();e=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=e}return e}};function Ff(){return performance.now()}var Gh="\\[\\]\\.:\\/",ib=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",sb="[^"+Gh.replace("\\.","")+"]",rb=/((?:WC+[\/:])*)/.source.replace("WC",Wh),ab=/(WCOD+)?/.source.replace("WCOD",sb),ob=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),lb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),cb=new RegExp("^"+rb+ab+ob+lb+"$"),hb=["material","materials","bones","map"],Ih=class{constructor(e,n,i){let s=i||$n.parseTrackName(n);this._targetGroup=e,this._bindings=e.subscribe_(n,s)}getValue(e,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,n)}setValue(e,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,n)}bind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].bind()}unbind(){let e=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=e.length;n!==i;++n)e[n].unbind()}},$n=class t{constructor(e,n,i){this.path=n,this.parsedPath=i||t.parseTrackName(n),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,n,i){return e&&e.isAnimationObjectGroup?new t.Composite(e,n,i):new t(e,n,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ib,"")}static parseTrackName(e){let n=cb.exec(e);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,n){if(n===void 0||n===""||n==="."||n===-1||n===e.name||n===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(n);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,n){e[n]=this.targetObject[this.propertyName]}_getValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[n++]=i[s]}_getValue_arrayElement(e,n){e[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,n){this.resolvedProperty.toArray(e,n)}_setValue_direct(e,n){this.targetObject[this.propertyName]=e[n]}_setValue_direct_setNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,n){this.targetObject[this.propertyName]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++]}_setValue_array_setNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,n){this.resolvedProperty[this.propertyIndex]=e[n]}_setValue_arrayElement_setNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty[this.propertyIndex]=e[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,n){this.resolvedProperty.fromArray(e,n)}_setValue_fromArray_setNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,n){this.resolvedProperty.fromArray(e,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,n){this.bind(),this.getValue(e,n)}_setValue_unbound(e,n){this.bind(),this.setValue(e,n)}bind(){let e=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(e||(e=t.findNode(this.rootNode,n.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=n.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===c){c=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$n.Composite=Ih;$n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$n.prototype.GetterByBindingType=[$n.prototype._getValue_direct,$n.prototype._getValue_array,$n.prototype._getValue_arrayElement,$n.prototype._getValue_toArray];$n.prototype.SetterByBindingTypeAndVersioning=[[$n.prototype._setValue_direct,$n.prototype._setValue_direct_setNeedsUpdate,$n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_array,$n.prototype._setValue_array_setNeedsUpdate,$n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_arrayElement,$n.prototype._setValue_arrayElement_setNeedsUpdate,$n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$n.prototype._setValue_fromArray,$n.prototype._setValue_fromArray_setNeedsUpdate,$n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ny=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var hl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},ub=new La(-1,1,1,-1,0,1),Xh=class extends yn{constructor(){super(),this.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Rn([0,2,0,0,2,0],2))}},fb=new Xh,na=class{constructor(e){this._mesh=new wn(fb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ub)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ia=class extends ji{constructor(e,n){super(),this.textureID=n!==void 0?n:"tDiffuse",e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ea.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new na(this.material)}render(e,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Da=class extends ji{constructor(e,n){super(),this.scene=e,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,n,i){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ul=class extends ji{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fl=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let i=e.getSize(new Jt);this._width=i.width,this._height=i.height,n=new hi(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Li}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ia(hl),this.copyPass.material.blending=os,this.clock=new rl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,n){this.passes.splice(n,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let n=this.passes.indexOf(e);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(e){for(let n=e+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let n=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Da!==void 0&&(a instanceof Da?i=!0:a instanceof ul&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(e){if(e===void 0){let n=this.renderer.getSize(new Jt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,n){this._width=e,this._height=n;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var dl=class extends ji{constructor(e,n,i=null,s=null,r=null){super(),this.scene=e,this.camera=n,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new cn}render(e,n,i){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var od={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new cn(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var sa=class t extends ji{constructor(e,n,i,s){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Jt(e.x,e.y):new Jt(256,256),this.clearColor=new cn(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new hi(r,a,{type:Li}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let u=new hi(r,a,{type:Li});u.texture.name="UnrealBloomPass.h"+d,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let p=new hi(r,a,{type:Li});p.texture.name="UnrealBloomPass.v"+d,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),a=Math.round(a/2)}let o=od;this.highPassUniforms=ea.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Jt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new we(1,1,1),new we(1,1,1),new we(1,1,1),new we(1,1,1),new we(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let f=hl;this.copyUniforms=ea.clone(f.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:f.vertexShader,fragmentShader:f.fragmentShader,blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new cn,this.oldClearAlpha=1,this.basic=new Yr,this.fsQuad=new na(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,n){let i=Math.round(e/2),s=Math.round(n/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Jt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,n,i,s,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=t.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=a}getSeperableBlurMaterial(e){let n=[];for(let i=0;i<e;i++)n.push(.39894*Math.exp(-.5*i*i/(e*e))/e);return new sn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new Jt(.5,.5)},direction:{value:new Jt(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
float fbm(vec2 p){ return rsch(p)*.55+rsch(p*2.13+7.1)*.3+rsch(p*4.31+3.7)*.15; }`,ud="float saat=aDat.w; float m=clamp(uMorph*1.5-saat*.5,0.,1.); m=m*m*(3.-2.*m);",db=`
attribute vec3 aPos; attribute vec4 aAlt; attribute vec4 aDat; attribute vec2 aZust; attribute float aIdx; attribute vec4 aNah;
uniform float uNahM,uT,uNow,uMorph,uDpr,uDefokus,uSel,uNah,uBlitz,uStern,uLeben,uHiRepo,uMass,uTon,uAndere; uniform vec2 uRes; uniform vec3 uSchatt; uniform vec3 uFarben[64]; uniform vec4 uSchutz[3];
varying vec2 vUv; varying vec3 vFarbe; varying vec4 vP; varying float vKreis;
// age is the axis of warmth: fresh blue-white, then white, gold, orange, old glowing red
vec3 alterFarbe(float a){ float l=log2(1.+a);
  vec3 c=mix(vec3(.5,.72,1.),vec3(1.,.98,.95),smoothstep(.8,3.6,l)); c=mix(c,vec3(1.,.84,.46),smoothstep(4.3,6.4,l));
  c=mix(c,vec3(1.,.5,.16),smoothstep(6.9,8.3,l)); return mix(c,vec3(.96,.2,.08),smoothstep(8.7,9.9,l)); }
void main(){ ${ud}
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
  vFarbe=f*hell*sicht*wahl*teil*schatt*mix(frei,1.,ich); }`,pb=`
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
  gl_FragColor=vec4(mix(vFarbe,vec3(dot(vFarbe,vec3(.33))),kern*.5)*licht,1.); }`,mb=`
attribute vec3 aPos; attribute vec4 aAlt; attribute vec3 aEnd; attribute vec3 aMit; attribute vec4 aDat; attribute vec4 aNah;
uniform float uNahM,uLo,uHi,uNow,uMorph,uFluss,uDpr,uSel,uNah,uDefokus,uMenge,uFarbart,uHiTag,uHiQ,uLeben,uBeitrag,uBeitragQ,uMass,uSpaet,uKorn,uKornH;
uniform vec3 uFarben[64]; uniform vec3 uQ[5];
varying vec3 vC; varying float vGross;
void main(){ ${ud}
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
  if(da<.5) gl_Position=vec4(2.,2.,2.,1.); }`,gb="varying vec3 vC; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vC*smoothstep(1.,.25,r),1.); }",vb=`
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
  vK=da*wahl*nahe*uGas*abs(aInf.w)*(aInf.w<0.?uSchleier*(1.-m):1.)*mix(1.,aAltH,m)*(1.+mn*.8); /* aInf.w below 0: veils above and below the disc, only up close */ vC=f*vK*.085; if(da*uGas<.001||vK<.0004) gl_Position=vec4(2.,2.,2.,1.); }`,xb=`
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
  if(uDunkel>.5) gl_FragColor=vec4(vec3(1.-min(.6,exp(-r*r*3.)*smoothstep(1.,.4,r)*(.1+1.6*n*n)*vK*1.5)),1.); else gl_FragColor=vec4(vC*a,1.); }`,bb=`
varying vec2 vP; uniform float uKern,uNow,uLeben,uMorph,uRand; ${ml}
void main(){ float r=length(vP), w=atan(vP.y,vP.x);
  // the angle jumps from pi to -pi: before the jump the noise fades into its own continuation, otherwise a seam cuts through the disc
  float u=w*2.2-log(1.+r*.03)*8.+uNow*.004*uLeben, sp=mix(fbm(vec2(u,r*.09)),fbm(vec2(u-13.8230077,r*.09)),smoothstep(1.6,3.14159265,w));
  float I=exp(-r/3.4)*.9+exp(-r/10.)*.34*(.5+.9*sp)+exp(-r/36.)*.06*(.2+1.5*sp*sp);
  vec3 c=mix(vec3(1.,.93,.78),vec3(1.,.5,.2),smoothstep(0.,26.,r)); c=mix(c,vec3(.45,.55,.9),smoothstep(30.,80.,r));
  gl_FragColor=vec4(c*I*uKern*smoothstep(uRand+8.,uRand-6.,r)*(1.-uMorph),1.); }`,yb=`varying vec2 vUv; uniform float uHell; void main(){ float r=length(vUv); if(r>1.) discard;
  float I=exp(-r*r*60.)*1.1+.05/(1.+r*r*30.)*smoothstep(1.,.5,r); gl_FragColor=vec4(mix(vec3(1.,.72,.4),vec3(1.,.93,.8),exp(-r*r*40.))*I*uHell,1.); }`,_b="attribute float aH; uniform float uDpr,uHell; varying float vH; void main(){ vH=aH*uHell; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=(1.+aH*1.1)*uDpr; }",wb="varying float vH; void main(){ float r=length(gl_PointCoord-.5)*2.; gl_FragColor=vec4(vec3(.5,.56,.7)*vH*smoothstep(1.,.3,r),1.); }",Mb=`
attribute vec2 aInfo; uniform float uT,uSel,uMorph,uStark,uNaheL; uniform vec3 uFarben[64]; varying vec3 vC;
void main(){ gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  float gross=step(50.,aInfo.y), rp=aInfo.y-gross*100.;
  float a=step(aInfo.x,uT)*(abs(uSel-rp)<.5?uStark*(1.-gross*.4):uSel<-.5?uStark*(1.-gross):0.)*(1.-smoothstep(0.,.25,uMorph));
  // up close the chains step back: the coarse strokes of large repositories vanish entirely, they would only be long lines across the picture there
  a*=mix(1.,gross>.5?0.:.4,uNaheL);
  vC=mix(vec3(.85,.9,1.),uFarben[int(rp+.5)],.6)*a; }`,ld="varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }",Sb="attribute vec3 aC; uniform float uA; varying vec3 vC; void main(){ vC=aC*uA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",pl="attribute float aRad; attribute float aV; varying float vRad; varying float vV; void main(){ vRad=aRad; vV=aV; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Eb=`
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
  gl_FragColor=vec4(vec3(.8,.87,1.)*I*ende*uHell,1.); }`,Tb="varying float vRad; varying float vV; uniform float uHell; uniform vec4 uK; void main(){ float in1=step(uK.x,vRad)*step(vRad,uK.y), in2=step(uK.z,vRad)*step(vRad,uK.w); if(in1+in2<.5) discard; gl_FragColor=vec4(vec3(.9,.93,1.)*uHell*mix(.55,1.,in2),1.); }",cd=`
varying float vRad; varying float vV; uniform float uStufe,uHell,uNow,uRadJetzt,uLeben,uRadK,uDr,uArt; ${ml}
void main(){ float dh=(vRad-uRadK)/uDr; if(dh<0.) discard;
  float fein=pow(rsch(vec2(dh*7.,1.7)),2.2), grob=rsch(vec2(dh*1.3,3.)), zug=rsch(vec2(dh*4.,vV*3.-uNow*.22*uLeben));
  float luecke=uStufe<2.5?smoothstep(.34,.58,grob):1.;
  float aus=exp(-dh*.36)*smoothstep(0.,.1,dh)*smoothstep(uRadJetzt+.06,uRadJetzt-.3,vRad);
  float I;
  if(uArt<.5){ float hoch=smoothstep(0.,.06,vV)*(.55+.45*vV); I=uStufe<1.5?.06*exp(-dh*.5)*hoch:(.03+fein*luecke*(uStufe<2.5?.3:.5)*(.7+.5*zug))*hoch; }
  else { float quer=smoothstep(1.,.05,abs(vV*2.-1.)); I=(uStufe<1.5?.08:(uStufe<2.5?.24:.38)*(.55+.45*luecke)*(.75+.35*zug))*quer; }
  vec3 c=mix(vec3(1.,.93,.8),vec3(.62,.78,1.),smoothstep(0.,4.,dh));
  gl_FragColor=vec4(c*I*aus*uHell,1.); }`,hd="uniform float uGr; varying vec2 vUv; void main(){ vUv=position.xy; vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.); mv.xy+=position.xy*uGr; gl_Position=projectionMatrix*mv; }",Ab=`
varying vec2 vUv; uniform float uScharf,uHell;
void main(){ float r=length(vUv); if(r>1.) discard; float w=mix(.78,.012,uScharf), rho=mix(.12,.2,uScharf);
  float a=mix(exp(-r*r*5.5),1.-smoothstep(rho-w*.25,rho+w,r),smoothstep(0.,.3,uScharf))*smoothstep(1.,.8,r);
  float sp=step(.95,uScharf); vec2 q=abs(vUv);
  float gl=sp*(exp(-q.y*60.)*exp(-q.x*q.x*6.5)+exp(-q.x*60.)*exp(-q.y*q.y*6.5))*.6+sp*.05/(1.+r*r*30.)*smoothstep(1.,.6,r);
  gl_FragColor=vec4(vec3(1.,.92,.78)*(a+gl)*uHell,1.); }`,Rb=`
varying vec2 vUv; uniform float uNow,uHell,uLeben;
void main(){ float r=length(vUv); if(r>1.) discard; float I=0.;
  for(int i=0;i<3;i++){ float ph=fract(uNow*.22*uLeben+float(i)/3.); float w=.01+ph*.025; I+=exp(-pow((r-ph*.96)/w,2.))*(1.-ph)*(1.-ph)*1.4; }
  I+=.1/(1.+r*r*50.)*smoothstep(1.,.5,r); gl_FragColor=vec4(vec3(.62,.82,1.)*I*uHell,1.); }`,Cb=`
uniform sampler2D tDiffuse; uniform float uZeit,uCA,uVig,uBel; varying vec2 vUv;
float hsh(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233))+uZeit)*43758.5453); }
vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec2 c=vUv-.5; float d=dot(c,c); vec2 v=c*d*uCA;
  vec3 col=vec3(texture2D(tDiffuse,vUv+v).r,texture2D(tDiffuse,vUv).g,texture2D(tDiffuse,vUv-v).b);
  col*=uBel*(1.-uVig*smoothstep(.12,.62,d));
  col=pow(aces(col),vec3(1./2.2)); col+=(hsh(gl_FragCoord.xy)-.5)/255.*1.6;
  gl_FragColor=vec4(col,1.); }`;var yi=(t,e,n)=>Math.min(n,Math.max(e,t));function fd(t,e,n){let i=new el({canvas:t,antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!i.capabilities.isWebGL2)throw new Error("kein WebGL 2");i.setClearColor(0,1),i.toneMapping=ls,i.info.autoReset=!1;let s=new tl,r=new xi(38,1,.5,6e3),a={blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0},o=Ln.map(Y=>new we(...Y)),l=_a.map(Y=>new we(...Y)),c={uT:{value:0},uNow:{value:0},uMorph:{value:0},uDpr:{value:1},uDefokus:{value:0},uSel:{value:-1},uNah:{value:260},uRes:{value:new Jt(1,1)},uBlitz:{value:1},uStern:{value:-1},uSchutz:{value:[new Pn(9,9,9,9),new Pn(9,9,9,9),new Pn(9,9,9,9)]},uNahM:{value:0},uAndere:{value:.1},uTon:{value:.5},uMass:{value:1},uLeben:{value:1},uHiRepo:{value:-1},uSchatt:{value:new we(-1,0,0)},uFarben:{value:o}},f=new Ws(2,2),d=new mn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),u=Y=>{let Re=new us;return Re.setAttribute("position",d),Re.setIndex([0,1,2,0,2,3]),Re.instanceCount=Y,Re},p=9,g=()=>(p=p*1664525+1013904223>>>0,p/4294967296),y=()=>Math.sqrt(-2*Math.log(g()+1e-9))*Math.cos(6.2831853*g()),m=e.sterne.length,h=u(m),C=new Float32Array(m*3),E=new Float32Array(m*4),M=new Float32Array(m*4),W=new Float32Array(m*2),P=new Float32Array(m);e.sterne.forEach((Y,Re)=>{C.set(Y.pos,Re*3),E.set([...Y.pos,1],Re*4),M.set([e.tagRel(Y.t),Y.repo,Y.klasse,Y.saat],Re*4),W.set([-99,0],Re*2),P[Re]=Re});let X=new Yn(E,4),x=new Yn(W,2);h.setAttribute("aPos",new Yn(C,3)),h.setAttribute("aAlt",X),h.setAttribute("aDat",new Yn(M,4)),h.setAttribute("aZust",x),h.setAttribute("aIdx",new Yn(P,1));let v=new wn(h,new sn({vertexShader:db,fragmentShader:pb,uniforms:c,...a}));v.frustumCulled=!1,v.renderOrder=9;let b=e.koerner.length,A=new yn,I=new Float32Array(b*3),U=new Float32Array(b*4),se=new Float32Array(b*3),fe=new Float32Array(b*3),re=new Float32Array(b*4);e.koerner.forEach((Y,Re)=>{I.set(Y.pos,Re*3),U.set([...Y.pos,1],Re*4),re.set([Y.tag,Y.repo,Y.quelle,Y.saat],Re*4)});let Ae=new mn(U,4),N=new mn(se,3),B=new mn(fe,3);A.setAttribute("position",new mn(I,3)),A.setAttribute("aPos",new mn(I,3)),A.setAttribute("aAlt",Ae),A.setAttribute("aEnd",N),A.setAttribute("aMit",B),A.setAttribute("aDat",new mn(re,4));let te={...c,uLo:{value:0},uHi:{value:0},uFluss:{value:0},uMenge:{value:1},uFarbart:{value:0},uHiTag:{value:-1},uHiQ:{value:-1},uBeitrag:{value:0},uBeitragQ:{value:e.ereignis.kand[0]?e.ereignis.kand[0].quelleNr:-1},uSpaet:{value:0},uKorn:{value:1},uKornH:{value:1},uQ:{value:l}},ae=new Na(A,new sn({vertexShader:mb,fragmentShader:gb,uniforms:te,...a}));ae.frustumCulled=!1,ae.renderOrder=5;let O={uT:c.uT,uNow:c.uNow,uMorph:c.uMorph,uSel:c.uSel,uLeben:c.uLeben,uFarben:c.uFarben,uAndere:c.uAndere,uNahM:c.uNahM,uGas:{value:1},uMenge:{value:1},uDunkel:{value:0},uFein:{value:0},uSchleier:{value:0}};function me(Y,Re){let _e=[],We=[],Je=[],Qe=[];for(let Gt of e.repos){if(!Gt.sterne.length)continue;let fi=Math.round(Y(Gt));for(let Dn=0;Dn<fi;Dn++){let zn=Gt.sterne[Math.floor(g()*Gt.sterne.length)],Kn=zn.rad+y()*(Re?1.5:2.5)-(Re?1.2:0),ss=e.punkt(Gt,Math.max(3,Kn),zn.quer*.8+y()*Gt.breite*(Re?.5:.75)-(Re?Gt.breite*.9:0),y()*Gt.breite*(Re?.12:.32)*(1+1.6*Math.exp(-Kn/16))),Qt=Re?4+g()*8:(3.2+g()*g()*12)*(.4+.055*Math.sqrt(Math.min(Gt.n,600)))*(.75+Kn/160);_e.push(...ss),Qe.push(zn),We.push(e.tagRel(zn.t),Gt.i,Qt,Re?.5+g()*.5:.5+g()*.8),Je.push(g())}if(!Re)for(let Dn=0;Dn<Math.round(4+.9*Math.sqrt(Gt.n));Dn++){let zn=Gt.sterne[Math.floor(g()*Gt.sterne.length)],Kn=e.punkt(Gt,Math.max(6,zn.rad+y()*4),zn.quer+y()*Gt.breite*1.6,(g()<.5?-1:1)*(5+g()*16));_e.push(...Kn),Qe.push(zn),We.push(e.tagRel(zn.t),Gt.i,12+g()*20,-(.3+g()*.4)),Je.push(g())}}let At=u(Je.length);At.setAttribute("aPos",new Yn(new Float32Array(_e),3)),At.setAttribute("aInf",new Yn(new Float32Array(We),4)),At.setAttribute("aSaat",new Yn(new Float32Array(Je),1));let Et=new sn({vertexShader:vb,fragmentShader:xb,uniforms:Re?{...O,uDunkel:{value:1}}:O,depthTest:!1,depthWrite:!1,transparent:!0,...Re?{blending:Lh,blendEquation:Ss,blendSrc:Nh,blendDst:Uh}:{blending:Yi}}),Vt=new Float32Array(Je.length*4),kt=new Float32Array(Je.length).fill(1);for(let Gt=0;Gt<Je.length;Gt++)Vt.set([_e[Gt*3],_e[Gt*3+1],_e[Gt*3+2],1],Gt*4);At.setAttribute("aAlt",new Yn(Vt,4)),At.setAttribute("aAltH",new Yn(kt,1));let $t=new wn(At,Et);return $t.frustumCulled=!1,$t.userData={quelle:Qe,p:_e,alt:Vt,altH:kt},$t}let $=me(Y=>10+4.4*Math.pow(Math.min(Y.n,2e3),.7),!1);$.renderOrder=2;let pe=me(Y=>Y.n>60?2.4*Math.sqrt(Math.min(Y.n,2e3)):0,!0);pe.renderOrder=3;let Ne={uKern:{value:1},uNow:c.uNow,uLeben:c.uLeben,uMorph:{value:0},uRand:{value:100}},Ue=new wn(new Ws(260,260),new sn({vertexShader:"varying vec2 vP; void main(){ vP=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:bb,uniforms:Ne,side:ai,...a}));Ue.rotation.x=-Math.PI/2,Ue.renderOrder=1,Ue.frustumCulled=!1;let je=new wn(f,new sn({vertexShader:hd,fragmentShader:yb,uniforms:{uGr:{value:26},uHell:{value:1}},...a}));je.renderOrder=4,je.frustumCulled=!1;let Xe=2600,Ze=new Float32Array(Xe*3),ht=new Float32Array(Xe);for(let Y=0;Y<Xe;Y++){let Re=g()*2-1,_e=g()*6.2831853,We=Math.sqrt(1-Re*Re);Ze.set([2400*We*Math.cos(_e),2400*Re,2400*We*Math.sin(_e)],Y*3),ht[Y]=Math.pow(g(),3)*.75+.1}let yt=new yn;yt.setAttribute("position",new mn(Ze,3)),yt.setAttribute("aH",new mn(ht,1));let Ot={uDpr:c.uDpr,uHell:{value:1}},ne=new Na(yt,new sn({vertexShader:_b,fragmentShader:wb,uniforms:Ot,...a}));ne.frustumCulled=!1,ne.renderOrder=0;let It=[],vt=[];for(let Y of e.repos){let Re=Y.sterne.length<=60,_e=Re?Y.sterne:(()=>{let We=[];for(let Je=0;Je<Y.sterne.length;Je+=10){let Qe=Y.sterne.slice(Je,Je+10),At=[0,0];for(let kt of Qe)At[0]+=kt.pos[0]/Qe.length,At[1]+=kt.pos[2]/Qe.length;let Et=Qe[0],Vt=1e9;for(let kt of Qe){let $t=(kt.pos[0]-At[0])**2+(kt.pos[2]-At[1])**2;$t<Vt&&(Vt=$t,Et=kt)}We.push({pos:Et.pos,t:Qe[Qe.length-1].t,sprung:Et.sprung})}return We})();for(let We=1;We<_e.length;We++){let Je=_e[We-1],Qe=_e[We];(Je.sprung||Qe.sprung)&&Y.i===e.ereignis.repo||!Re&&Math.hypot(Je.pos[0]-Qe.pos[0],Je.pos[2]-Qe.pos[2])>13||(It.push(...Je.pos,...Qe.pos),vt.push(e.tagRel(Qe.t),Y.i+(Re?0:100),e.tagRel(Qe.t),Y.i+(Re?0:100)))}}let Ge=new yn;Ge.setAttribute("position",new Rn(It,3)),Ge.setAttribute("aInfo",new Rn(vt,2));let nt={uT:c.uT,uSel:c.uSel,uMorph:c.uMorph,uFarben:c.uFarben,uStark:{value:.1},uNaheL:{value:0}},Tt=new hs(Ge,new sn({vertexShader:Mb,fragmentShader:ld,uniforms:nt,...a}));Tt.frustumCulled=!1,Tt.renderOrder=6;let _t=new bi,z=new ks({color:12570879,opacity:0,...a}),w=[],J=[...Array.from({length:Math.max(0,new Date(Un).getUTCFullYear()-new Date(e.E0).getUTCFullYear())},(Y,Re)=>new Date(e.E0).getUTCFullYear()+1+Re).map(Y=>[e.radius(Date.UTC(Y,0,1)),String(Y),1]),...[30,7,2].filter(Y=>Y<e.A/1.5).map(Y=>[e.radiusAlter(Y),ie.kurz(Un-Y*864e5),0])].map(([Y,Re,_e])=>({rad:Y,name:Re,jahr:_e}));for(let{rad:Y,jahr:Re}of J){let _e=[];for(let We=0;We<=240;We++){let Je=We/240*6.2831853;_e.push(Y*Math.cos(Je),0,Y*Math.sin(Je))}_t.add(new qs(new yn().setAttribute("position",new Rn(_e,3)),Re?w[w.length]=new ks({color:12570879,opacity:0,...a}):z))}let be=16e3,Le=24e3,T=new yn,Q=new yn;for(let[Y,Re]of[[T,be*2],[Q,Le*3]])Y.setAttribute("position",new mn(new Float32Array(Re*3),3)),Y.setAttribute("aC",new mn(new Float32Array(Re*3),3)),Y.setDrawRange(0,0);let ge={uA:{value:0}},De={vertexShader:Sb,fragmentShader:ld,uniforms:ge,...a},rt=new hs(T,new sn(De)),ze=new wn(Q,new sn({...De,side:ai}));rt.frustumCulled=ze.frustumCulled=!1,rt.renderOrder=8,ze.renderOrder=7;function D(Y){for(let[Re,_e,We,Je]of[[T,Y?Y.lp:[],Y?Y.lc:[],be*6],[Q,Y?Y.fp:[],Y?Y.fc:[],Le*9]]){let Qe=Math.min(_e.length,Je);Re.attributes.position.array.set(Qe<_e.length?_e.slice(0,Qe):_e),Re.attributes.aC.array.set(Qe<We.length?We.slice(0,Qe):We),Re.attributes.position.needsUpdate=Re.attributes.aC.needsUpdate=!0,Re.setDrawRange(0,Qe/3)}}let ee=e.ereignis,G=ee.da?e.repos[ee.repo]:null,K=new bi,Se=new bi;K.add(Se);let ve=Math.atan2(ee.mitte[2],ee.mitte[0]),He=[Math.cos(ve),Math.sin(ve)],F=30,Fe=96,he=.45,L=ee.h0,le=ee.h1,ke=36e5,Ye=Y=>(((Y-ee.stunde(0))/ke-L)/(le-L)*2-1)*he,Be=Y=>((Y-L)/(le-L)*2-1)*he,mt=Be(1)-Be(0),Ie=(Y,Re=0,_e=0)=>{let We=F+Re,Je=We*Math.sin(Y),Qe=Fe-(We*Math.cos(Y)-F);return[Qe*He[0]+Je*He[1],_e,Qe*He[1]-Je*He[0]]},xt=(Y,Re=Se)=>{let _e=new wn(f,new sn({vertexShader:hd,fragmentShader:Ab,uniforms:{uGr:{value:2},uScharf:{value:0},uHell:{value:0}},...a}));return _e.position.set(...Y),_e.frustumCulled=!1,_e.renderOrder=10,Re.add(_e),_e},Z={stern:[0,.45],reifO:[-.1,0],reifU:[-.7,-1.55],klammer:[-1.05,-2.9],marke:[-1.1,-3.05],stunde:[-.82,-1.7]},at={k0:4.7,k1:3.6},it=new Float32Array(m*4);{let Y=-9,Re=0;for(let _e of G?G.sterne:[]){if(!_e.sprung)continue;let We=Ye(_e.t);Re=We-Y<mt*.3?1-Re:0,Y=We,_e.nah=Ie(We,Re?.5:0,Z.stern[1]+(Re?.5:0)),it.set([..._e.nah,1],_e.i*4)}}h.setAttribute("aNah",new Yn(it,4));{let Y=new Float32Array(b*4),Re=_e=>(e.radius(ee.stunde(0))-_e)/(e.radius(ee.stunde(0))-e.radius(ee.stunde(1)))*ke+ee.stunde(0);e.koerner.forEach((_e,We)=>{if(!ee.da||_e.repo!==ee.repo||e.REC0+_e.tag*864e5!==ee.tag)return;let Je=Math.min(ee.stunde(le-.3),Math.max(ee.stunde(L+.2),Re(Math.hypot(_e.pos[0],_e.pos[2])))),Qe=_e.saat*7.13%1,At=_e.saat*29.3%1;Y.set([...Ie(Ye(Je),(Qe-.5)*1.6,.15+At*.6),1],We*4)}),A.setAttribute("aNah",new mn(Y,4))}for(let Y of[$,pe]){let Re=Y.userData.quelle,_e=new Float32Array(Re.length*4);Re.forEach((We,Je)=>{if(!We.nah)return;let Qe=Je*.618%1,At=Je*.371%1;_e.set([...Ie(Ye(We.t)+(Qe-.5)*.12,(At-.4)*9,.3+Qe*1.6),1],Je*4)}),Y.geometry.setAttribute("aNah",new Yn(_e,4))}let Lt=(Y,Re,_e,We,Je)=>{let Qe=[],At=[],Et=[],Vt=[];for(let $t=0;$t<=Je;$t++){let Gt=_e+(We-_e)*$t/Je,fi=Be(Gt);if(Qe.push(...Ie(fi,Y[0],Y[1]),...Ie(fi,Re[0],Re[1])),At.push(Gt,Gt),Et.push(0,1),$t<Je){let Dn=$t*2;Vt.push(Dn,Dn+1,Dn+2,Dn+2,Dn+1,Dn+3)}}let kt=new yn;return kt.setAttribute("position",new Rn(Qe,3)),kt.setAttribute("aRad",new Rn(At,1)),kt.setAttribute("aV",new Rn(Et,1)),kt.setIndex(Vt),kt},Dt={uHell:{value:0},uRadJetzt:{value:200},uRad0:{value:0},uDr:{value:1},uRadA:{value:L},uRadE:{value:le}},un=new wn(Lt(Z.reifO,Z.reifU,L,le,160),new sn({vertexShader:pl,fragmentShader:Eb,uniforms:Dt,side:ai,...a}));un.renderOrder=6,un.frustumCulled=!1,Se.add(un);let pn=new bi;Se.add(pn);let gn={uHell:{value:0},uK:{value:new Pn(0,0,0,0)}};{let Y=[],Re=[],_e=[];for(let Qe=0;Qe<=260;Qe++){let At=L+(le-L)*Qe/260;Y.push(...Ie(Be(At),...Z.klammer)),Re.push(At),_e.push(0)}let We=new yn;We.setAttribute("position",new Rn(Y,3)),We.setAttribute("aRad",new Rn(Re,1)),We.setAttribute("aV",new Rn(_e,1));let Je=new qs(We,new sn({vertexShader:pl,fragmentShader:Tb,uniforms:gn,...a}));Je.renderOrder=6,Je.frustumCulled=!1,pn.add(Je)}let Xn=new yn;Xn.setAttribute("position",new mn(new Float32Array(30),3));let wt=new hs(Xn,new ks({color:15133951,opacity:0,...a}));wt.renderOrder=6,wt.frustumCulled=!1,pn.add(wt);let Wt="",tn=[],fn=Y=>(Y-ee.stunde(0))/ke;function Cn(Y,Re,_e){let We=Re!=="k1",Je=We?ee.kand[0]:ee.kand[1],Qe=!!Je&&Y&&Y.stufe!=="offen",At=[Qe,We,_e.toFixed(3)].join("|");if(At===Wt)return;Wt=At;let Et=fn(ee.start)-.22,Vt=Math.min(_e+.05,le-.1),kt=Je?fn(Je.t):0,$t=.1;tn=Qe?We?[[Et,kt-$t,"davor"],[kt+$t,Vt,"danach"]]:[[kt+$t,Vt,"danach"]]:[];let Gt=tn.find(Kn=>Kn[2]==="davor")||[0,0],fi=tn.find(Kn=>Kn[2]==="danach")||[0,0];gn.uK.value.set(Gt[0],Gt[1],fi[0],fi[1]);let Dn=Xn.attributes.position.array;Dn.fill(0);let zn=0;for(let Kn of tn)for(let ss of[Kn[0],Kn[1]])Dn.set([...Ie(Be(ss),...Z.klammer),...Ie(Be(ss),Z.klammer[0],Z.klammer[1]+.42)],zn),zn+=6;Xn.attributes.position.needsUpdate=!0,Xn.setDrawRange(0,zn/3)}let _n=new yn;_n.setAttribute("position",new mn(new Float32Array(9),3));let R=new qs(_n,new ks({color:16777215,opacity:0,...a}));R.renderOrder=7,R.frustumCulled=!1,Se.add(R);let ue=-1,Me=ee.kand.map(Y=>{let Re=Ye(Y.t),_e=fn(Y.t),We=Ie(Re,0,at[Y.id]);Y.nah=We;let Je=new qs(new yn().setAttribute("position",new Rn([...We,...Ie(Re,...Z.reifO),...Ie(Re,...Z.reifU)],3)),new ks({color:16773336,opacity:0,...a}));Je.renderOrder=6,Je.frustumCulled=!1,Se.add(Je);let Qe=140,At=[],Et=[],Vt=[],kt=[];for(let zn=0;zn<=Qe;zn++){let Kn=_e+(le-_e)*zn/Qe;if(At.push(...We,...Ie(Be(Kn),.2,.05)),Et.push(Kn,Kn),Vt.push(0,1),zn<Qe){let ss=zn*2;kt.push(ss,ss+1,ss+3)}}let $t=new yn;$t.setAttribute("position",new Rn(At,3)),$t.setAttribute("aRad",new Rn(Et,1)),$t.setAttribute("aV",new Rn(Vt,1)),$t.setIndex(kt);let Gt={uStufe:{value:1},uHell:{value:0},uNow:c.uNow,uLeben:c.uLeben,uRadJetzt:{value:200},uRadK:{value:_e},uDr:{value:1},uArt:{value:0}},fi=new wn($t,new sn({vertexShader:pl,fragmentShader:cd,uniforms:Gt,side:ai,...a}));fi.renderOrder=4,fi.frustumCulled=!1,Se.add(fi);let Dn=new wn(Lt([1.5,.02],[-.1,.02],_e,le,110),new sn({vertexShader:pl,fragmentShader:cd,uniforms:{...Gt,uArt:{value:1}},side:ai,...a}));return Dn.renderOrder=4,Dn.frustumCulled=!1,Se.add(Dn),{k:Y,lot:Je,vorhang:fi,bahn:Dn,UL2:Gt,koerper:xt(We),hell:0,scharf:0,fh:0}}),ye=Ie(ee.da?Ye(ee.start)-mt*.5:0,0,2.9),oe={koerper:xt(ye),hell:0},tt=new wn(new Ws(2,2),new sn({vertexShader:"varying vec2 vUv; void main(){ vUv=position.xy; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:Rb,uniforms:{uNow:c.uNow,uLeben:c.uLeben,uHell:{value:0}},side:ai,...a}));tt.rotation.x=-Math.PI/2,tt.position.set(ee.mitte[0],.05,ee.mitte[2]),tt.scale.setScalar(15),tt.renderOrder=6,tt.frustumCulled=!1,K.add(tt),s.add(ne,Ue,$,pe,je,ae,Tt,_t,K,ze,rt,v);let ut=new hi(4,4,{type:Li,depthBuffer:!1,samples:4}),lt=new fl(i,ut),S=new sa(new Jt(4,4),.55,.62,1.15);S.separableBlurMaterials=[3,5,7,9,11].map((Y,Re)=>{S.separableBlurMaterials[Re].dispose();let _e=S.getSeperableBlurMaterial(Y*2),We=Y*.6;return _e.uniforms.gaussianCoefficients.value=Array.from({length:Y*2},(Je,Qe)=>Math.exp(-.5*Qe*Qe/(We*We))),_e});let k=new ia({uniforms:{tDiffuse:{value:null},uZeit:{value:0},uCA:{value:.004},uVig:{value:.5},uBel:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:Cb});lt.addPass(new dl(s,r)),lt.addPass(S),lt.addPass(k);let q={az:0,pol:.9,dist:260,x:0,y:0,z:0,sx:0,sy:0,fov:38},V={...q},j={...q},xe={};for(let Y in q)xe[Y]=0;let Ce=1.2,Te={},st=4.2,Oe=0,Rt=0,Ke=!1,qe=1,Ve=1,St=1,ct=2,dt=!1,Nt={az:0,pol:0,saz:0,spol:0},dn=Y=>Math.atan2(Math.sin(Y),Math.cos(Y));function ln(Y,Re,_e=4.2){if(Object.assign(j,Y),j.az=V.az+dn(j.az-V.az),st=_e,Oe=Rt=0,dt=!1,Re||n()){Object.assign(V,j);for(let We in xe)xe[We]=0}}let et=new Hn,Ut=new Hn,Ft=new Pn,Mn=new we,Nn=new we;function ei(Y){let Re=!0;if(Math.abs(Oe)+Math.abs(Rt)>1e-4){j.az+=Oe*Y,V.az+=Oe*Y,j.pol=V.pol=yi(V.pol+Rt*Y,.12,Ce);let Qe=Math.exp(-2.6*Y);Oe*=Qe,Rt*=Qe,Re=!1}for(let Qe in V){let At=j[Qe]-V[Qe];if(Math.abs(At)<1e-5&&Math.abs(xe[Qe])<1e-5){V[Qe]=j[Qe],xe[Qe]=0;continue}let Et=st*((Qe==="x"||Qe==="y"||Qe==="z")&&j.dist<V.dist-1?1.8:1);xe[Qe]+=(Et*Et*At-2*Et*xe[Qe])*Y,V[Qe]+=xe[Qe]*Y,Math.abs(At)>(Qe==="dist"||Qe==="sx"||Qe==="sy"?.05:5e-4)&&(Re=!1)}Nt.az+=(Nt.saz-Nt.az)*Math.min(1,Y*4),Nt.pol+=(Nt.spol-Nt.pol)*Math.min(1,Y*4);let _e=V.az+Nt.az,We=yi(V.pol+Nt.pol,.1,1.55),Je=Math.sin(We);return r.position.set(V.x+V.dist*Je*Math.cos(_e),V.y+V.dist*Math.cos(We),V.z+V.dist*Je*Math.sin(_e)),r.lookAt(V.x,V.y,V.z),r.fov=V.fov,r.setViewOffset(qe,Ve,-V.sx*qe,-V.sy*Ve,qe,Ve),r.updateProjectionMatrix(),r.updateMatrixWorld(),et.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse).multiply(s.matrixWorld),Ut.copy(et).invert(),Re}function wi(Y,Re,_e){return Ft.set(Y,Re,_e,1).applyMatrix4(et),Ft.w<=0?null:[(Ft.x/Ft.w*.5+.5)*qe,(.5-Ft.y/Ft.w*.5)*Ve,Ft.w]}function Di(Y,Re){let _e=Y/qe*2-1,We=1-Re/Ve*2;if(Mn.set(_e,We,-1).applyMatrix4(Ut),Nn.set(_e,We,1).applyMatrix4(Ut).sub(Mn),Nn.y>-1e-6)return null;let Je=-Mn.y/Nn.y,Qe=Mn.x+Nn.x*Je,At=Mn.z+Nn.z*Je,Et=Math.hypot(Qe,At);return Et>130?[Qe/Et*130,0,At/Et*130]:[Qe,0,At]}let Ri=0,ce=0,Ee=0,gt=0,pt=0,Pt=0,Bt=0,Sn=1,nn=1,Yt=1;function kn(Y,Re,_e){let We=!1,Je=e.sterne;for(let At=0;At<m;At++){let Et=Je[At].t<=Y?1:0;W[At*2+1]!==Et&&(W[At*2+1]=Et,W[At*2]=_e?-99:Re,We=!0)}We&&(x.needsUpdate=!0);let Qe=e.zaehle(Y);Ri+=Math.abs(Qe-Bt),c.uT.value=e.tagRel(Y),Bt=Qe,Sn=.08+.92*Math.sqrt(Bt/m),Ne.uRand.value=Math.max(14,e.radius(Y))}function Ht(Y,Re){e.sterne.forEach((_e,We)=>{let Je=Y&&Y(_e);E.set(Je?[Je[0],Je[1],Je[2],Je[3]??1]:[..._e.pos,0],We*4),_e.alt=Je||null}),X.needsUpdate=!0,e.koerner.forEach((_e,We)=>{let Je=Re&&Re(_e);if(Je){U.set([Je[0],Je[1],Je[2],1],We*4);let Qe=[Je[3]??Je[0],Je[4]??Je[1],Je[5]??Je[2]];se.set(Qe,We*3),fe.set([Je[6]??(Je[0]+Qe[0])/2,Je[7]??(Je[1]+Qe[1])/2,Je[8]??(Je[2]+Qe[2])/2],We*3)}else U.set([..._e.pos,0],We*4)}),Ae.needsUpdate=!0,N.needsUpdate=!0,B.needsUpdate=!0;for(let _e of[$,pe]){let{quelle:We,p:Je,alt:Qe,altH:At}=_e.userData;for(let Et=0;Et<We.length;Et++){let Vt=We[Et],kt=Y?Vt.alt:Vt.pos,$t=kt&&Y?kt[4]??Te.nebelMass??1:1;kt?(Qe.set([kt[0]+(Je[Et*3]-Vt.pos[0])*$t,kt[1]+(Je[Et*3+1]-Vt.pos[1])*$t,kt[2]+(Je[Et*3+2]-Vt.pos[2])*$t,$t],Et*4),At[Et]=Y?Math.min(1,kt[3]??1)*(kt[5]??1)*(Te.nebel??1)*(_e===pe?Te.dunkel??0:1):1):At[Et]=0}_e.geometry.attributes.aAlt.needsUpdate=_e.geometry.attributes.aAltH.needsUpdate=!0}}function ui(Y,Re,_e){qe=Y,Ve=Re,St=_e,i.setPixelRatio(_e),i.setSize(Y,Re,!1);{let Je=ct===0?0:_e<1.5?4:2;for(let Qe of[lt.renderTarget1,lt.renderTarget2])Qe.samples!==Je&&(Qe.samples=Je,Qe.dispose())}lt.setPixelRatio(_e),lt.setSize(Y,Re);let We=ct===2?1:.5;S.resolution.set(Y*_e*We,Re*_e*We),S.setSize(Y*_e*We,Re*_e*We),c.uDpr.value=_e,c.uRes.value.set(Y*_e,Re*_e),c.uMass.value=yi(Math.min(Y,Re)/760,.62,1),r.aspect=Y/Re}function gi(Y){ct=Y,S.enabled=Y>0,te.uMenge.value=Y===0?.5:1,O.uMenge.value=Y===2?1:Y===1?.6:.35,pe.visible=Y>0,ne.visible=!0,k.uniforms.uCA.value=Y===0?0:.004}function gs(Y,Re,_e){c.uNow.value=Re,c.uLeben.value=n()?0:1,k.uniforms.uZeit.value=Re*7.13%10,Ri*=Math.exp(-Y*2.2),c.uBlitz.value+=(yi(14/Math.max(Ri,1),.1,1)-c.uBlitz.value)*Math.min(1,Y*8);let We=(Qt,Qs,ya)=>n()?Qs:Qt+(Qs-Qt)*Math.min(1,Y*ya);ce=n()||Math.abs(Ee-ce)<.002?Ee:ce+Math.sign(Ee-ce)*Math.min(Math.abs(Ee-ce),Y/1.5),c.uMorph.value=ce,te.uFluss.value=_e.fluss?1:0,ge.uA.value=Math.max(0,(ce-.72)/.28)**2,gt=Math.abs(pt-gt)<.002?pt:We(gt,pt,3.2),c.uDefokus.value=gt,te.uHi.value=n()||Math.abs(Pt-te.uHi.value)>3?Pt:te.uHi.value+Math.sign(Pt-te.uHi.value)*Math.min(Math.abs(Pt-te.uHi.value),Y/2.4),te.uLo.value=_e.staubLo,nt.uStark.value=We(nt.uStark.value,_e.stern?0:_e.repo>=0?.5:.13,5),nt.uNaheL.value=yi((150-V.dist)/60,0,1),z.opacity=We(z.opacity,_e.ringe?.06:0,4),w.forEach((Qt,Qs)=>{Qt.opacity=We(Qt.opacity,_e.jahre&&J[Qs].rad<=_e.radJetzt?.085*(1-ce):0,4)});let Je=ce*ce*(3-2*ce),Qe=1-Je*(1-(Te.kern??0)),At=1+Je*((Te.kernMass??1)-1);Ne.uMorph.value=1-Qe,Ue.scale.setScalar(At),nn=We(nn,Sn,3),Ne.uKern.value=nn*(_e.repo>=0?.35:1),je.material.uniforms.uHell.value=nn*Qe*(_e.repo>=0?.3:1),je.material.uniforms.uGr.value=(10+18*nn)*At,je.visible=Qe>.02,Ot.uHell.value=We(Ot.uHell.value,ce>.5?Te.fern??.45:1,3);let Et=1-yi((V.dist-30)/170,0,1),Vt=(1-.88*Et*Et)*(1-c.uNahM.value)+.85*c.uNahM.value;{let Qt=ct===0?0:yi((170-V.dist)/110,0,1)*(1-ce);O.uFein.value=Qt,O.uSchleier.value=Qt*(1-c.uNahM.value*.6)}O.uGas.value=We(O.uGas.value,_e.ereignisNah?.46:_e.stern?.3:.62-.26*Et,3);let kt=_e.lage,$t=_e.ereignisNah,Gt=ce>.01?0:1,fi=-1;c.uAndere.value=We(c.uAndere.value,$t||_e.reich?.5:.1,2.5);for(let Qt of Me){let Qs=Qt.k.id==="k0",ya=kt?ee.stufeVon(Qt.k,_e.T):null,Mi=ya?ya==="gestuetzt"?3:ya==="wahrscheinlich"?2:1:0,Ul=Qs?_e.kandidat!=="k1":_e.kandidat==="k1",np=Mi===3?4.2:Mi===2?1.5:Mi===1?.7:0,ip=Mi===3?1:Mi===2?.74:.3;Qt.hell=We(Qt.hell,np*Gt*($t?1:0),3),Qt.scharf=We(Qt.scharf,ip,2.2),Qt.fh=We(Qt.fh,Mi&&Ul&&$t?(Mi===3?1:Mi===2?.8:.6)*Gt:0,3);let Dl=Qt.koerper.material.uniforms;Dl.uHell.value=Qt.hell,Dl.uScharf.value=Qt.scharf,Dl.uGr.value=yi(V.dist*.05,.34,2.6)*(Mi===3?1.5:Mi===1?1:.9);let vu=(_e.T-ee.stunde(0))/ke;Qt.UL2.uHell.value=Qt.fh,Qt.UL2.uRadJetzt.value=vu,Qt.UL2.uStufe.value=Mi,Qt.bahn.material.uniforms.uHell.value=Qt.fh,Qt.bahn.material.uniforms.uRadJetzt.value=vu,Qt.bahn.material.uniforms.uStufe.value=Mi,Qt.vorhang.visible=Qt.bahn.visible=Qt.fh>.003,Qt.lot.material.opacity=We(Qt.lot.material.opacity,Mi&&$t?(Ul?.6:.2)*Gt:0,4),Qt.lot.visible=Qt.lot.material.opacity>.004,Qt.koerper.visible=Qt.hell>.003,Mi&&Ul&&$t&&Qs&&(fi=e.tagRel(Qt.k.t))}c.uSchatt.value.set(fi>=0?ee.repo:-1,ee.da?e.tagRel(ee.start)-.001:0,fi),oe.hell=We(oe.hell,kt&&kt.stufe==="offen"&&$t?.2*Gt:0,3),oe.koerper.visible=oe.hell>.003,oe.koerper.material.uniforms.uHell.value=oe.hell,oe.koerper.material.uniforms.uGr.value=yi(V.dist*.16,1.6,7);let Dn=tt.material.uniforms;Dn.uHell.value=We(Dn.uHell.value,kt?($t?0:_e.repo>=0&&_e.repo!==ee.repo?.1:1)*Gt*(1-gt)*(_e.novaDimm??1):0,3),tt.visible=Dn.uHell.value>.004,tt.scale.setScalar(yi(V.dist*.06,6,17)),c.uNahM.value=n()||Math.abs(($t&&kt?1:0)-c.uNahM.value)<.002?$t&&kt?1:0:c.uNahM.value+Math.sign(($t&&kt?1:0)-c.uNahM.value)*Math.min(Math.abs(($t&&kt?1:0)-c.uNahM.value),Y/1.3);let zn=(_e.T-ee.stunde(0))/ke,Kn=Gt*yi((c.uNahM.value-.45)/.55,0,1);if(Dt.uHell.value=Kn,Dt.uRadJetzt.value=zn,Se.visible=Kn>.004,Cn($t?kt:null,_e.kandidat,zn),gn.uHell.value=Kn*.85,wt.material.opacity=gn.uHell.value,ue!==zn){ue=zn;let Qt=Be(Math.min(zn,le));_n.attributes.position.array.set([...Ie(Qt,Z.reifU[0],Z.reifU[1]-.25),...Ie(Qt,...Z.reifO),...Ie(Qt,0,2.3)]),_n.attributes.position.needsUpdate=!0}R.material.opacity=zn<=le?Kn*.9:0,R.visible=R.material.opacity>.004,te.uBeitrag.value=We(te.uBeitrag.value,$t&&kt&&kt.stufe==="gestuetzt"?1:0,2);let ss=ei(Y);return i.info.reset(),lt.render(Y),ss&&ce===Ee&&gt===pt&&te.uHi.value===Pt}function is(Y,Re,_e=16){if(ce>.02&&ce<.98)return null;let We=null,Je=_e*_e,Qe=c.uSel.value;for(let At=0;At<m;At++){if(!W[At*2+1])continue;let Et=e.sterne[At],Vt;if(ce>.5){if(!Et.alt||Et.alt[3]===0)continue;Vt=wi(Et.alt[0],Et.alt[1],Et.alt[2])}else{let Gt=c.uNahM.value>.5&&Et.nah?Et.nah:Et.pos;Vt=wi(Gt[0],Gt[1],Gt[2])}if(!Vt)continue;let kt=(Vt[0]-Y)**2+(Vt[1]-Re)**2,$t=Qe>=0&&Et.repo!==Qe?4:1;kt*$t<Je&&(Je=kt*$t,We=Et)}return We}let Ci=new Float32Array(m);for(let Y=0;Y<m;Y++){let Re=e.sterne[Y].pos;for(let _e=Y+1;_e<m;_e++){let We=e.sterne[_e].pos;(Re[0]-We[0])**2+(Re[2]-We[2])**2<30&&(Ci[Y]++,Ci[_e]++)}}function Sr(Y,Re,_e){let We=null,Je=1e9;for(let Qe=0;Qe<m;Qe++){if(!W[Qe*2+1])continue;let At=e.sterne[Qe],Et=c.uNahM.value>.5&&At.nah?At.nah:At.pos,Vt=Math.hypot(Et[0]-Y,Et[2]-Re);if(Vt>_e)continue;let kt=(Vt+3)/Math.sqrt(2+Ci[Qe]);kt<Je&&(Je=kt,We=At)}return We}return{szene:s,U:c,kam:V,soll:j,flieg:ln,projiziere:wi,boden:Di,setzeZeit:kn,setzeAlt:Ht,setzeZeichnung:D,groesse:ui,qualitaet:gi,bild:gs,greifStern:is,RINGE:J,renderer:i,setzeBuehne:Y=>{Te=Y||{},c.uTon.value=Te.ton??.5,te.uKorn.value=Te.korn??1,te.uKornH.value=Te.kornHell??1},setzeMorph:Y=>{Ee=Y},morph:()=>ce,setzeDefokus:(Y,Re)=>{pt=Y,Re&&(gt=Y)},setzeStaubHi:(Y,Re)=>{Pt=Y,Re&&(te.uHi.value=Y)},setzeWahl:Y=>{c.uSel.value=Y},setzeStern:Y=>{c.uStern.value=Y},setzeFarbart:Y=>{te.uFarbart.value=Y},setzeSpaet:Y=>{te.uSpaet.value=Y},setzeHi:({tag:Y=-1,quelle:Re=-1,repo:_e=-1}={})=>{te.uHiTag.value=Y,te.uHiQ.value=Re,c.uHiRepo.value=_e},sperre:Y=>{Ke=Y},naechsterBei:(Y=40)=>Sr(j.x,j.z,Y),istFrei:()=>dt,neige:(Y,Re)=>{Nt.saz=Y,Nt.spol=Re},treib(Y){V.az+=Y,j.az+=Y},dreh(Y,Re){if(Ke&&!Te.frei)return;let _e=.0052;V.az+=Y*_e,j.az=V.az,V.pol=j.pol=yi(V.pol-Re*_e,.12,Ce),xe.az=xe.pol=0,Oe=Rt=0,dt=!0},schwung(Y,Re){if(Ke&&!Te.frei)return;let _e=We=>yi(We*.0052,-1.6,1.6);Oe=_e(Y),Rt=_e(-Re)*.6},schieb(Y,Re){if(Ke)return;let _e=2*V.dist*Math.tan(V.fov*Math.PI/360)/Ve,We=Math.cos(V.az),Je=Math.sin(V.az),Qe=Re*_e/Math.max(.3,Math.cos(V.pol)),At=j.x-Je*Y*_e-We*Qe,Et=j.z+We*Y*_e-Je*Qe,Vt=Math.hypot(At,Et);Vt>120&&(At*=120/Vt,Et*=120/Vt),j.x=V.x=At,j.z=V.z=Et,xe.x=xe.z=0,dt=!0},zoom(Y,Re,_e){if(Ke)return;let We=j.dist,Je=yi(We*Y,36,620),Qe=1-Je/We;if(Math.abs(Qe)<1e-5)return;if(Qe>0){let Et=Re==null?null:is(Re,_e,40),Vt=Et?c.uNahM.value>.5&&Et.nah?Et.nah:Et.pos:Re==null?null:Di(Re,_e);if(Vt&&(j.x+=(Vt[0]-j.x)*Qe,j.y+=(Vt[1]-j.y)*Qe,j.z+=(Vt[2]-j.z)*Qe),Je<80){let kt=Sr(j.x,j.z,60);if(kt){let $t=c.uNahM.value>.5&&kt.nah?kt.nah:kt.pos,Gt=Math.min(1,Qe*(Je<30?2.2:1.1));j.x+=($t[0]-j.x)*Gt,j.y+=($t[1]-j.y)*Gt,j.z+=($t[2]-j.z)*Gt}}}else{let Et=Math.min(1,-Qe*(Je>150?1.3:.5));j.x*=1-Et,j.y*=1-Et,j.z*=1-Et}let At=Je;if(Qe>0&&Je<140){let Et=[];for(let Vt=0;Vt<m;Vt++){if(!W[Vt*2+1])continue;let kt=e.sterne[Vt],$t=c.uNahM.value>.5&&kt.nah?kt.nah:kt.pos;Et.push(Math.hypot($t[0]-j.x,$t[2]-j.z))}if(Et.sort((Vt,kt)=>Vt-kt),Et.length){let Vt=Et[Math.min(2,Et.length-1)],kt=Math.tan(V.fov*Math.PI/360)*Math.min(1,qe/Ve)*.62;At=Math.max(Je,Math.min(We,yi(Vt/kt,36,220)))}}j.dist=At,V.dist+=(At-V.dist)*.3,st=7,dt=!0},zahlSichtbar:()=>{let Y=0;for(let Re=0;Re<m;Re++)Y+=W[Re*2+1];return Y},stats:()=>({aufrufe:i.info.render.calls,dreiecke:i.info.render.triangles,stufe:ct,nebel:$.geometry.instanceCount,dunkel:pe.geometry.instanceCount,fern:Xe}),schnitt(){tt.material.uniforms.uHell.value=0,nn=Sn;for(let Y of Me)Y.hell=Y.fh=0},koerperGr:Y=>Me[Y].koerper.material.uniforms.uGr.value,BOGEN:{LAGE:Z,HK:at,RK:F,TH:he,H0:L,H1:le,punkt:(Y,Re,_e=0)=>{let We=Ie(Be(Y),Re[0],Re[1]+_e);return[We[0],We[1]*Se.scale.y,We[2]]},koerper:Y=>{let Re=Me[Y].k.nah;return[Re[0],Re[1]*Se.scale.y,Re[2]]},offen:()=>[ye[0],ye[1]*Se.scale.y,ye[2]],scheitel:Ie(0,0,0),breite:2*F*Math.sin(he),klammern:()=>tn,tief:()=>-pn.position.y,nahM:()=>c.uNahM.value},setzeBogenHoch:(Y,Re=0)=>{Se.scale.y=Y,pn.position.y=-Re},ort:Y=>c.uNahM.value>.5&&Y.nah?Y.nah:Y.pos,setzeSchutz:Y=>{for(let Re=0;Re<3;Re++){let _e=Y&&Y[Re];_e?c.uSchutz.value[Re].set(_e[0]/qe*2-1,1-_e[3]/Ve*2,_e[2]/qe*2-1,1-_e[1]/Ve*2):c.uSchutz.value[Re].set(9,9,9,9)}},standbild:()=>(lt.render(0),t.toDataURL("image/png"))}}function dd(t,e,n,i){let s=t.getContext("2d"),r=e.ereignis,a=1,o=1,l=1,c=2600,f=44,d=34,u=!1,p=34,g=e.E0-3*de,y=7,m=26,h={T:Wn,v:0,ziel:null,zv:0,greif:null,spiel:null},C=e.repos.length,E=e.spruenge.map(ae=>ae.gipfel+12*hn),M=()=>[Wn,...r.da?[r.start]:[]],W=()=>[...M(),...h.T>=r.T_FUND?r.kand.map(ae=>ae.t):[]],P=new Map;for(let ae of e.sterne){let O=Math.floor(ae.t/de),me=P.get(O);me||P.set(O,me=new Uint16Array(C+1)),me[ae.repo]++,me[C]++}function X(ae,O,me,$,pe=0){a=ae,o=O,l=me,u=$,t.width=ae*me,t.height=O*me;let Ne=!$&&O<120;c=$?560:Ne?2200:1500,d=$?40:Ne?26:34,f=O-($?104+pe:Ne?64:86),p=$||Ne?20:34}let x=()=>a/2,v=()=>f+c,b=(ae,O)=>[x()+ae*Math.sin(O),v()-ae*Math.cos(O)];function A(){h.T>Un?(h.ziel=Un,h.v=0):h.T<g&&(h.ziel=g,h.v=0)}function I(ae){let O=ae?W():[...M(),...E],me=ae?28*jn:1.6*de,$=null,pe=me;for(let Ne of O){let Ue=Math.abs(Ne-h.T);Ue<pe&&(pe=Ue,$=Ne)}$!=null&&$!==h.T?(h.ziel=$,h.zv=h.v,h.klick=!0):ae||(h.ziel=Math.round(h.T/hn)*hn)}function U(ae){let O=h.T;if(h.spiel){let me=h.spiel;me.p=Math.min(1,me.p+ae/me.dauer);let $=me.p;h.T=me.bahn?me.bahn($):me.von+(me.bis-me.von)*($*$*(3-2*$)*.35+$*.65),me.p>=1&&(h.T=me.bahn?me.bahn(1):me.bis,h.spiel=null,i("spielEnde"))}else if(!h.greif)if(h.ziel!=null)if(n())h.T=h.ziel,h.ziel=null,h.v=0;else{let pe=h.ziel-h.T;if(h.zv+=(225*pe-2*.62*15*h.zv)*ae,h.T+=h.zv*ae,Math.abs(pe)<2e4&&Math.abs(h.zv)<6e4&&(h.T=h.ziel,h.ziel=null,h.zv=0,h.v=0,h.klick)){h.klick=!1;try{navigator.vibrate&&navigator.vibrate(6)}catch{}}}else h.v!==0&&(h.T+=h.v*ae,h.v*=Math.exp(-(h.fein?3.4:1.9)*ae),h.T>Un||h.T<g?A():Math.abs(h.v)<(h.fein?.5*hn:4*de)&&(h.v=0,I(h.fein)));return h.T!==O||h.ziel!=null||h.v!==0}function se(ae){let O=s;O.setTransform(l,0,0,l,0,0),O.clearRect(0,0,a,o);let me=Math.asin(Math.min(.999,(a/2+20)/c)),$=h.T,pe=ae.repo,Ne=pe>=0?pe:C,Ue=w=>(w-$)/de*y/c,je=w=>(w-$)/hn*m/(c-d-6),Xe=Math.floor(($-me*c/y*de)/de),Ze=Math.ceil(($+me*c/y*de)/de);O.lineCap="butt";for(let w=Xe;w<=Ze;w++){let J=P.get(w);if(!J||!J[Ne]||w*de>Un)continue;let be=Ue(w*de+de/2),Le=2+Math.sqrt(J[Ne])*(u?4.2:5),T=w*de>$,[Q,ge]=b(c+3,be),[De,rt]=b(c+3+Le,be);O.strokeStyle=T?"rgba(200,215,255,.22)":J[Ne]>=9?"rgba(235,242,255,1)":"rgba(215,226,255,.78)",O.lineWidth=J[Ne]>=9?2.4:1.4,O.beginPath(),O.moveTo(Q,ge),O.lineTo(De,rt),O.stroke()}O.beginPath(),O.arc(x(),v(),c,-Math.PI/2-me,-Math.PI/2+me),O.lineTo(a+20,o+4),O.lineTo(-20,o+4),O.closePath();let ht=O.createLinearGradient(0,f,0,o);ht.addColorStop(0,"#25272b"),ht.addColorStop(.1,"#17181b"),ht.addColorStop(.55,"#0f1012"),ht.addColorStop(1,"#08090a"),O.fillStyle=ht,O.fill(),O.save(),O.clip();for(let w=0;w<46;w++){let J=c-2-w*2.3-w*37%5*.3;O.strokeStyle=`rgba(255,255,255,${.012+w*53%7*.004})`,O.lineWidth=.6,O.beginPath(),O.arc(x(),v(),J,-Math.PI/2-me,-Math.PI/2+me),O.stroke()}let yt=O.createLinearGradient(0,0,a,0);yt.addColorStop(0,"rgba(255,255,255,0)"),yt.addColorStop(.42,"rgba(255,255,255,.05)"),yt.addColorStop(.5,"rgba(255,255,255,.085)"),yt.addColorStop(.58,"rgba(255,255,255,.05)"),yt.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=yt,O.fillRect(0,f-4,a,d*2+20),O.restore();let Ot=(w,J,be)=>{O.strokeStyle=J,O.lineWidth=be,O.beginPath(),O.arc(x(),v(),w,-Math.PI/2-me,-Math.PI/2+me),O.stroke()};Ot(c-.5,"rgba(255,255,255,.42)",1),Ot(c-d-2.5,"rgba(0,0,0,.9)",2),Ot(c-d-4,"rgba(255,255,255,.16)",1),Ot(c-d*2-8.5,"rgba(0,0,0,.9)",2),Ot(c-d*2-10,"rgba(255,255,255,.1)",1);let ne=(w,J,be,Le,T=1)=>{let[Q,ge]=b(w,J),[De,rt]=b(w-be,J);O.strokeStyle="rgba(0,0,0,.8)",O.lineWidth=T,O.beginPath(),O.moveTo(Q+.9,ge+.4),O.lineTo(De+.9,rt+.4),O.stroke(),O.strokeStyle=`rgba(226,230,238,${Le})`,O.beginPath(),O.moveTo(Q,ge),O.lineTo(De,rt),O.stroke()},It=(w,J,be,Le,T)=>{let[Q,ge]=b(w,J);O.save(),O.translate(Q,ge),O.rotate(J),O.font=`${T?600:400} ${u?11.5:11}px -apple-system,BlinkMacSystemFont,"Segoe UI",system-ui,sans-serif`,O.textAlign="center",O.textBaseline="middle",O.fillStyle="rgba(0,0,0,.85)",O.fillText(be,.8,.9),O.fillStyle=`rgba(226,230,238,${Le})`,O.fillText(be,0,0),O.restore()},vt=(w,J,be,Le)=>{let[T,Q]=b(w,J);O.save(),O.translate(T,Q),O.rotate(J),O.beginPath(),O.moveTo(-be,-.5),O.lineTo(0,be*1.5),O.lineTo(be,-.5),O.closePath(),O.fillStyle="#000",O.fill(),O.strokeStyle=Le?"rgba(255,255,255,.75)":"rgba(255,255,255,.35)",O.lineWidth=1,O.beginPath(),O.moveTo(-be,0),O.lineTo(0,be*1.5),O.lineTo(be,0),O.stroke(),O.restore()};for(let w=Xe;w<=Ze;w++){let J=w*de;if(J>Un||J<g)continue;let be=Ue(J),Le=new Date(J),T=Le.getUTCDate()===1,Q=Le.getUTCDay()===1;ne(c-5,be,T?15:Q?9:5,T?.85:Q?.5:.28),T?It(c-d+7,be+30/c,ie.monat(J),.72):Le.getUTCDate()===15&&It(c-d+7,be,Gi==="de"?"15.":"15",.34)}for(let w of[...E,...r.da?[r.tag+12*hn]:[]]){let J=Ue(w);Math.abs(J)<me&&vt(c,J,5,!0)}let Ge=c-d-6,nt=Math.floor(($-me*Ge/m*hn)/hn),Tt=Math.ceil(($+me*Ge/m*hn)/hn);for(let w=nt;w<=Tt;w++){let J=w*hn;if(J>Un+hn||J<g)continue;let be=je(J),Le=new Date(J).getUTCHours();ne(Ge-4,be,Le===0?14:Le%6===0?9:4.5,Le===0?.85:Le%6===0?.55:.3),Le===0?It(Ge-d+6,be+38/Ge,`${ie.wt(J)} ${ie.kurz(J)}`,.78,!0):Le%6===0&&!($>=r.T_FUND&&r.kand.some(T=>Math.abs(T.t-J)<2.2*hn))&&It(Ge-d+6,be,String(Le).padStart(2,"0"),.5)}let _t=$-me*Ge/m*hn,z=$+me*Ge/m*hn;for(let w of pe>=0?e.repos[pe].sterne:e.sterne){if(w.t<_t)continue;if(w.t>z)break;let[J,be]=b(Ge-1.5,je(w.t));O.fillStyle=w.t<=$?"rgba(236,242,255,.95)":"rgba(210,222,255,.3)",O.beginPath(),O.arc(J,be,1.7,0,6.3),O.fill()}if($>=r.T_FUND)for(let w of r.kand){let J=je(w.t);Math.abs(J)<me&&(vt(Ge+1,J,5,!0),(!u||Math.abs(J*Ge)>30)&&It(Ge-d+6,J,ie.uhr(w.t),.95,!0))}for(let w of[Wn]){let J=je(w);if(Math.abs(J)<me){let[be,Le]=b(Ge-13,J);O.save(),O.translate(be,Le),O.rotate(J+Math.PI/4),O.strokeStyle="rgba(226,230,238,.7)",O.lineWidth=1,O.strokeRect(-2.6,-2.6,5.2,5.2),O.restore()}}O.strokeStyle="rgba(255,255,255,.95)",O.lineWidth=1.5,O.beginPath(),O.moveTo(x(),f-p),O.lineTo(x(),f+d*2+10),O.stroke(),O.fillStyle="#fff",O.beginPath(),O.moveTo(x()-4.5,f-p),O.lineTo(x()+4.5,f-p),O.lineTo(x(),f-p+6),O.closePath(),O.fill()}let fe=(ae,O)=>{let me=Math.hypot(ae-x(),O-(window.innerHeight-o+v()));return me>c+40?null:me>c-d-3?"grob":"fein"},re=null;function Ae(ae,O){let me=fe(ae,O);return me?(h.greif=me,h.fein=me==="fein",h.ziel=null,h.v=0,h.spiel=null,re={x:ae,t:performance.now(),v:0},!0):!1}function N(ae){if(!h.greif)return;let O=ae-re.x,me=performance.now(),$=h.fein?hn/m:de/y,pe=h.T-O*$;pe>Un&&(pe=Un+(pe-Un)*.25),pe<g&&(pe=g+(pe-g)*.25),h.T=pe;let Ne=Math.max(1,me-re.t);re.v=re.v*.6+-O*$/Ne*1e3*.4,re.x=ae,re.t=me}function B(){if(!h.greif)return;h.greif=null;let ae=performance.now()-re.t>90;h.v=ae?0:re.v,h.T>Un||h.T<g?A():h.v===0&&I(h.fein)}function te(ae){h.spiel=null,h.ziel=null,h.fein=!0,h.T=Math.min(Un,Math.max(g,h.T+ae*hn/m)),h.v=1e-4}return{Z:h,groesse:X,schritt:U,zeichne:se,T_MIN:g,sprungTage:E,greif:Ae,bewege:N,los:B,rad:te,bandBei:fe,rastFein:W,geh(ae,O){if(h.v=0,ae=Math.min(Un,Math.max(g,ae)),O||n())h.spiel=null,h.T=ae,h.ziel=null;else if(Math.abs(ae-h.T)>3*de)h.ziel=null,h.spiel={von:h.T,bis:ae,p:h.spiel&&!h.spiel.bahn?.12:0,dauer:Math.min(2.2,.7+Math.abs(ae-h.T)/de/300)};else{let me=h.ziel!=null&&!h.spiel;h.spiel=null,h.ziel=ae,me||(h.zv=0),h.klick=!0}},zielT:()=>h.ziel??(h.spiel&&!h.spiel.bahn?h.spiel.bis:null)??h.T,mass:()=>({oben:f,Rr:c,band:d,zeiger:p}),spiele(ae,O,me){h.ziel=null,h.v=0,h.T=ae,h.spiel={von:ae,bis:O,p:0,dauer:me}},spieleBahn(ae,O){h.ziel=null,h.v=0,h.T=ae(0),h.spiel={bahn:ae,p:0,dauer:O}},halt(){h.spiel=null}}}function gl(t){let e=t.RECN,n=t.REC0,i=x=>Math.floor((x-n)/de),s=x=>x?Date.parse(x.length===10?x+"T00:00:00Z":x):null,r=t.repos.map(()=>({stand:new Array(e).fill(null),offen:new Array(e).fill(null),py:new Array(e).fill(null),pyVon:e,pyBis:-1,rel:[],hatPypi:!1,hatRelease:!1}));for(let x of t.roh.snapshots){let v=t.namen.get(x.repo),b=t.tagNr(x.day);v==null||b<0||b>=e||(r[v].stand[b]=x.downloads,(x.open_issues!=null||x.open_prs!=null)&&(r[v].offen[b]=[x.open_issues,x.open_prs]))}for(let x of t.roh.pypi){let v=t.namen.get(x.repo),b=t.tagNr(x.day);v==null||b<0||b>=e||(r[v].py[b]={n:x.downloads,s:x.with_system},r[v].hatPypi=!0,r[v].pyVon=Math.min(r[v].pyVon,b),r[v].pyBis=Math.max(r[v].pyBis,b))}for(let x of r)for(let v=x.pyVon;v<=x.pyBis;v++)x.py[v]||(x.py[v]={n:0,s:0});for(let x of t.roh.releases){let v=t.namen.get(x.repo);v==null||!x.published_at||(r[v].rel.push({tag:bn(x.tag),t:s(x.published_at)}),r[v].hatRelease=!0)}t.repos.forEach((x,v)=>{r[v].kl=t.klone[v],r[v].rel.sort((b,A)=>b.t-A.t)});let a=Math.max(-1,...r.map(x=>x.pyBis)),o=(()=>{let x=-1;for(let v of r)for(let b=e-1;b>x;b--)if(v.kl[b]){x=b;break}return x})(),l=t.quellen.find(x=>x.name==="pypi"),c=l&&l.state==="failing"?l.seit??t.jetzt:1/0,f=x=>t.repos.filter(v=>x<0||v.i===x),d=x=>Math.min(o,Math.floor((x-t.verzug(o)-n)/de)-1),u=x=>Math.min(a,Math.floor((x-t.verzug(a)-n)/de)-1),p=x=>x>=c,g=(x,v)=>{for(let b=Math.min(v,e-1);b>=0;b--)if(r[x].stand[b]!=null)return r[x].stand[b];return null},y=(x,v)=>v<1||v>=e||r[x].stand[v]==null||r[x].stand[v-1]==null?null:Math.max(0,r[x].stand[v]-r[x].stand[v-1]),m=(x,v)=>{let b=i(v);return b<0?null:g(x,b)};function h(x,v,b,A){let I=n+v*de;if(I>b)return null;if(v<0)return{grund:"vor"};if(x==="kl"&&v>d(b))return{grund:"unterwegs"};if(x==="py"&&v>u(b))return{grund:p(b)&&v>a?"gestoert":"unterwegs"};let U=[],se=0,fe=0,re=0;for(let Ae of f(A)){let N=r[Ae.i],B=0,te=0;if(x==="dl"){if(!N.hatRelease)continue;if(B=y(Ae.i,v),B==null){re++;continue}}else if(x==="kl"){if(!N.kl[v]){re++;continue}B=N.kl[v].u,te=N.kl[v].n-N.kl[v].u}else{if(!N.hatPypi)continue;if(!N.py[v]){re++;continue}B=N.py[v].s,te=N.py[v].n-N.py[v].s}U.push({repo:Ae.i,fest:B,blass:te}),se+=B,fe+=te}return re?{grund:v<(x==="py"?Math.min(...f(A).filter(Ae=>r[Ae.i].hatPypi).map(Ae=>r[Ae.i].pyVon)):1)?"vor":"fehlt"}:{fest:se,blass:fe,teile:U,laeuft:x==="dl"&&b<I+de}}let C=(x,v)=>x==="kl"||f(v).some(b=>x==="dl"?r[b.i].hatRelease:r[b.i].hatPypi),E=(x,v)=>{let b="_max"+x+v;if(r[b]==null){let A=1;for(let I=0;I<e;I++){let U=h(x,I,n+e*de,v);U&&!U.grund&&(A=Math.max(A,U.fest+U.blass))}r[b]=A}return r[b]},M=x=>x.some(v=>v==null)?null:x.reduce((v,b)=>v+b,0);function W(x,v){let b=Math.min(i(x),e-1),A=f(v);if(b<0)return{vor:!0,downloads:null,downloads_7d:null,pypi:null,cloners:{last7:null,previous7:null},clones:{last7:null,previous7:null},open_issues:null,open_prs:null,last_release:null,klBis:-1,offenJe:[]};let I=A.filter(me=>r[me.i].hatRelease),U=A.filter(me=>r[me.i].hatPypi),se=M(I.map(me=>m(me.i,x))),fe=M(I.map(me=>b-7>=0?g(me.i,b-7):null)),re=d(x),Ae=(me,$)=>{let pe=null;for(let Ne=re-$-6;Ne<=re-$;Ne++)for(let Ue of A){let je=Ne>=0?r[Ue.i].kl[Ne]:null;je&&(pe=(pe||0)+je[me])}return pe},N=re-13>=0&&A.some(me=>{for(let $=re-13;$<=re-7;$++)if(!r[me.i].kl[$])return!1;return!0}),B=null;if(U.length){let me=u(x),$=(Ne,Ue,je=0)=>{let Xe=0;for(let Ze=me-je-Ue+1;Ze<=me-je;Ze++)if(Ze>=0)for(let ht of U)r[ht.i].py[Ze]&&(Xe+=r[ht.i].py[Ze][Ne]);return Xe},pe=Math.min(...U.map(Ne=>r[Ne.i].pyVon));B=me<pe?{until:null,last7:null,previous7:null,last30:null,last30_with_system:null,tage:0,gestoert:p(x),pakete:U.length}:{until:n+me*de,last7:$("n",7),previous7:me-13>=pe?$("n",7,7):null,last30:$("n",30),last30_with_system:$("s",30),tage:Math.min(30,me-pe+1),gestoert:p(x),pakete:U.length}}let te=[];for(let me of A)for(let $ of r[me.i].rel)$.t<=x&&te.push({...$,repo:me.i});te.sort((me,$)=>$.t-me.t);let ae=me=>{for(let $=b;$>=0;$--)if(r[me].offen[$])return r[me].offen[$];return[null,null]},O=A.map(me=>{let[$,pe]=ae(me.i);return{repo:me.i,issues:$,prs:pe}});return{downloads:I.length?se:0,downloads_7d:I.length?se!=null&&fe!=null?se-fe:null:0,hatRelease:I.length>0,releases:I.length,pypi:B,cloners:{last7:re<0?null:Ae("u",0),previous7:N?Ae("u",7):null},clones:{last7:re<0?null:Ae("n",0),previous7:N?Ae("n",7):null},klBis:re,open_issues:M(O.map(me=>me.issues)),open_prs:M(O.map(me=>me.prs)),offenJe:O,last_release:te.length?te[0]:null}}let P=(x,v,b)=>{let A=[];for(let I of f(v))for(let U of r[I.i].rel)U.t<=x&&U.t>=b&&A.push({...U,repo:I.i});return A};function X(x,v){let b=new Map,A=-1;for(let U of f(v)){let se=t.seitenJe[U.i];if(!(se.tag<0||i(x)<se.tag-13)){A=Math.max(A,se.tag);for(let fe of se.zeilen){let re=fe.name.replace(/^\/[^/]+\/[^/]+/,""),Ae=re===""?_("zahlen.startseite"):bn(re),N=b.get(Ae)||{name:Ae,pfad:re,count:0,uniques:0};N.uniques+=fe.uniques,N.count+=fe.count,b.set(Ae,N)}}}if(A<0)return null;let I=[...b.values()].sort((U,se)=>se.count-U.count);return I.bis=n+A*de,I}return{N:e,tagVon:i,tag:h,hat:C,groesster:E,summe:W,releases:P,seiten:X,klBis:d,pyBis:u,gestoert:p,je:r,PY_ENDE:a}}var vr=t=>t-Math.floor(t),oa=[.86,.9,1];var fs=6.2831853,pd=t=>{let e=Math.pow(10,Math.floor(Math.log10(t)));return(t/e>=5?5:t/e>=2?2:1)*e},ra=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Fa=t=>`<i style="display:inline-block;width:12px;height:2px;background:${ki(t)};margin-right:7px;vertical-align:middle;position:relative;top:-1px"></i>`,vn=(t,e,n=0)=>[t*Math.sin(e),n,-t*Math.cos(e)];function Zh(){let t=[],e=[],n=[],i=[],s=(c,f,d=oa,u=1)=>{t.push(c[0],c[1],c[2],f[0],f[1],f[2]),e.push(d[0]*u,d[1]*u,d[2]*u,d[0]*u,d[1]*u,d[2]*u)},r=(c,f,d=oa,u=1,p=16)=>{for(let g=0;g<p;g+=2){let y=g/p,m=(g+1)/p;s([c[0]+(f[0]-c[0])*y,c[1]+(f[1]-c[1])*y,c[2]+(f[2]-c[2])*y],[c[0]+(f[0]-c[0])*m,c[1]+(f[1]-c[1])*m,c[2]+(f[2]-c[2])*m],d,u)}},a=(c,f,d,u,p,g,y,m)=>{n.push(...c,...f,...d,...c,...d,...u),i.push(...p,...g,...y,...p,...y,...m)};return{lp:t,lc:e,fp:n,fc:i,linie:s,strich:r,flaeche:a,bogen:(c,f,d,u=oa,p=1,g={})=>{let y=g.m||[0,0,0],m=Math.max(2,Math.ceil(Math.abs(d-f)/(g.schritt||.05)));for(let h=0;h<m;h++){if(g.strich&&h%2)continue;let C=f+(d-f)*h/m,E=f+(d-f)*(h+1)/m;s([y[0]+c*Math.sin(C),y[1],y[2]-c*Math.cos(C)],[y[0]+c*Math.sin(E),y[1],y[2]-c*Math.cos(E)],u,p)}},schein:(c,f,d,u,p={})=>{let g=p.n||22,y=f*.3,m=(M,W)=>p.auf?[c[0]+p.auf[0]*M*Math.cos(W),c[1]+M*Math.sin(W),c[2]+p.auf[2]*M*Math.cos(W)]:[c[0]+M*Math.cos(W),c[1],c[2]+M*Math.sin(W)],h=ra(d,u*.3),C=ra(d,u),E=[0,0,0];for(let M=0;M<g;M++){let W=M/g*fs,P=(M+1)/g*fs;n.push(...c,...m(y,W),...m(y,P)),i.push(...C,...h,...h),a(m(y,W),m(f,W),m(f,P),m(y,P),h,E,E,h)}}}}function aa(t,e,n,i,s,r,a=1.06){let o=t-r.l-r.r,l=e-r.t-r.b;return{dist:e/(2*Math.tan(n*Math.PI/360))*Math.max(i/(o/2),s/(l/2))*a,sx:(r.l+o/2-t/2)/t,sy:(r.t+l/2-e/2)/e,fov:n}}function vl(t,{D:e,S:n,T:i,mobil:s,flach:r,W:a=1440,H:o=900,M:l}){let c=e.ereignis,f=n.repo,d=Zh(),{fp:u,fc:p}=d,{linie:g,strich:y,flaeche:m,bogen:h,schein:C}=d,E=[],M=a<700,W=G=>G.name+(G.privat?` · ${_("haupt.privat")}`:""),P=f>=0?W(e.repos[f]):_("raum.alleRepos"),X=`${a}x${o}`,x=(G,K,Se,ve="",He={})=>E.push({key:G,p:K,html:Se,cls:ve,...He}),v=[[0,-18],[0,18],[0,-34],[0,34]],b=(G=[14,30,50,76,104],K=1)=>{let Se=[];for(let ve of G)for(let He of[-90,-45,-135,0,180,45,135,90]){let F=He*Math.PI/180,Fe=Math.cos(F),he=Math.sin(F);Se.push([Math.round(ve*Fe),Math.round(ve*he*K),Fe>.3?"links":Fe<-.3?"rechts":"mitte"])}return Se},A="",I=G=>{A=G};if(!e.qz){e.qz=e.repos.map(()=>Array.from({length:e.RECN},()=>[0,0,0,0,0]));for(let G of e.koerner)e.qz[G.repo][G.tag][G.quelle]++}let U=G=>{let K=null;for(let Se of e.repos)(f<0||Se.i===f)&&e.bes[Se.i][G]!=null&&(K=(K||0)+e.bes[Se.i][G]);return K},se=G=>{let K=e.REC0+G*de;return e.zaehle(Math.min(i,K+de-1),f)-e.zaehle(K-1,f)},fe=()=>({lp:d.lp,lc:d.lc,fp:d.fp,fc:d.fc}),re=Math.atan2(c.mitte[2],c.mitte[0])-(M?.62:.95),Ae=G=>vr(Math.sin(G*12.9898+4.1)*43758.5453),N=l?l.frei:{l:0,t:M?172:58,r:a,b:M?o-268:o-158},B=N.t,te=o-N.b,ae=M?{l:6,r:6,t:B+6,b:te+14}:r?{l:N.l+24,r:30,t:B+6,b:te+10}:{l:60,r:60,t:B+26,b:te+38};if(t==="verlauf"){let G=f>=0?[e.repos[f]]:e.repos,K=Math.max(12,...G.map(Ie=>Ie.n)),Se=M?150:r?40:58,ve=Se/K,He=M?1.2:1.18,F=Math.max(100,pd(K/8));for(;K/F>8;)F=pd(F*2.5);e._glatt||(e._glatt=e.repos.map(Ie=>Ie.sterne.map((xt,Z,at)=>{let it=0,Lt=0,Dt=0;for(let un=Math.max(0,Z-4);un<=Math.min(at.length-1,Z+4);un++)it+=at[un].pos[0],Lt+=at[un].pos[2],Dt++;return[it/Dt,Lt/Dt]})));let Fe=[];for(let Ie of G){if(Ie.start>i)continue;let xt=Ln[Ie.i],Z=e._glatt[Ie.i],at=Ie.sterne,it=null,Lt=0;for(let gn=0;gn<at.length&&at[gn].t<=i;gn++){let Xn=[Z[gn][0],ve*at[gn].nr,Z[gn][1]];Lt=at[gn].nr,it&&(g(it,Xn,xt,.5),m(it,Xn,[Xn[0],0,Xn[2]],[it[0],0,it[2]],ra(xt,.075),ra(xt,.075),ra(xt,0),ra(xt,0))),it=Xn}if(!it)continue;g(it,[it[0],0,it[2]],xt,.55),h(1.6,0,fs,xt,.5,{m:[it[0],0,it[2]],schritt:.4});let Dt=Math.hypot(it[0],it[2])||1,un=-it[2]/Dt*1.6,pn=it[0]/Dt*1.6;for(let gn=F;gn<Lt;gn+=F)g([it[0]-un,ve*gn,it[2]-pn],[it[0]+un,ve*gn,it[2]+pn],xt,.9);Fe.push({r:Ie,p:it,n:Lt})}let he=new Date(e.E0).getUTCFullYear(),L=(he+1+new Date(e.jetzt).getUTCFullYear())/2;for(let Ie=he;;Ie++){let xt=Date.UTC(Ie,0,1);if(xt>i)break;if(xt<e.E0)continue;let Z=e.radius(xt);h(Z,0,fs,oa,.1);let at=re+(M?.06*(Ie-L):.35);x("j"+Ie,[Z*Math.cos(at),0,Z*Math.sin(at)],String(Ie),"jahr mitte mittig",{aufFigur:!0})}if(h(Math.max(8,e.radius(i)),0,fs,oa,.06,{strich:!0,schritt:.02}),Fe.sort((Ie,xt)=>xt.n-Ie.n).forEach((Ie,xt)=>{if(x("g"+Ie.r.i,[Ie.p[0],Ie.p[1]+1.5,Ie.p[2]],`${Fa(Ln[Ie.r.i])}<b>${Ie.r.name}</b> ${ie.zahl(Ie.n)}`,M?"mittig":"ueber",M?{dx:10,dy:-6,aus:b([14,28,46,68,94,124,156],.8),fuehr:!0,pflicht:!0}:{aus:[[8,14],[-8,-16],[8,30],[-40,-16],[8,-34]]}),xt===0&&!M)for(let Z=F;Z<Ie.n;Z+=F)x("y"+Z,[Ie.p[0],ve*Z,Ie.p[2]],ie.zahl(Z),"jahr rechts mittig",{aus:[],dx:-8})}),f<0&&!M){let Ie={};for(let xt of e.spruenge){let Z=Ie[xt.repo]=(Ie[xt.repo]||0)+1;xt.t<=i&&x("sp"+xt.repo+(Z>1?"_"+Z:""),[xt.pos[0],ve*(xt.vor+xt.n*.6),xt.pos[2]],_("raum.sprungMarke",xt.n,xt.tage),"leise rechts mittig",{dx:-10,aus:v})}}I(M||r?_("raum.verlaufLiesKurz"):_("raum.verlaufLies",K>F?F:0));let le=f>=0?e.repos[f].leer:!e.sterne.length,ke=Ie=>Ie.leer||Ie.start>i?_("raum.keiner"):ie.tag(Ie.start),Ye=e.zaehle(i,f),Be=(Se*Math.sin(He)-100*Math.cos(He))/(2*Math.sin(He))+(M?0:5),mt=(Se-Be)*Math.sin(He);return{name:t,lies:A,key:`verlauf|${f}|${X}`,zeichnung:fe,marken:E,farbart:1,fluss:!1,namen:null,korn:()=>null,pose:{az:re,pol:He,x:0,y:Be,z:0,...aa(a,o,M?40:30,100,mt,M?ae:{...ae,t:B+62},1.2)},buehne:{kern:1,kernMass:1,nebel:1,nebelMass:1,dunkel:.6,ton:.34,fern:.8,frei:!0},kopf:[ie.zahl(Ye),le?_("raum.verlaufKopfLeer",P):_("raum.verlaufKopf",P,ie.monat(f>=0?e.repos[f].start:e.E0))],stern:Ie=>f>=0&&Ie.repo!==f?[Ie.pos[0],Ie.pos[1],Ie.pos[2],.22,1]:[Ie.pos[0],Ie.pos[1]*.4+ve*Ie.nr,Ie.pos[2],1],zeig:(Ie,xt,Z)=>{let at=null,it=1600;for(let Lt of G){let Dt=e._glatt[Lt.i],un=Lt.sterne;for(let pn=0;pn<un.length&&un[pn].t<=i;pn+=2){let gn=Z(Dt[pn][0],ve*un[pn].nr,Dt[pn][1]);if(!gn)continue;let Xn=(gn[0]-Ie)**2+(gn[1]-xt)**2;Xn<it&&(it=Xn,at={p:[Dt[pn][0],ve*un[pn].nr,Dt[pn][1]],repo:Lt.i,html:_("raum.verlaufZeig",Lt.name,ie.tag(un[pn].t),un[pn].nr)})}}return at},tabelle:()=>({titel:_("raum.verlaufTitel",ie.tag(i)),kopf:_("raum.verlaufSpalten"),zeilen:e.repos.map(Ie=>{let xt=e.zaehle(i,Ie.i);return[W(Ie),ie.zahl(xt),"+"+ie.zahl(xt-e.zaehle(i-7*de,Ie.i)),"+"+ie.zahl(xt-e.zaehle(i-30*de,Ie.i)),ke(Ie)]}).concat([[_("raum.alle"),ie.zahl(e.zaehle(i)),"+"+ie.zahl(e.zaehle(i)-e.zaehle(i-7*de)),"+"+ie.zahl(e.zaehle(i)-e.zaehle(i-30*de)),e.sterne.length&&e.sterne[0].t<=i?ie.tag(e.sterne[0].t):_("raum.keiner")]]),fuss:_("raum.verlaufFuss")})}}if(t==="anteile"){let G=e.repos.filter(wt=>wt.start<=i).sort((wt,Wt)=>Wt.n-wt.n),K=e.zaehle(i),Se={};for(let wt of e.repos)Se[wt.i]=e.zaehle(i,wt.i);let ve=c.lage(i),He=wt=>K?_("raum.prozent",wt/K*100):_("raum.nochKeinStern"),F=Math.min(4,Math.max(1,Math.sqrt(300/Math.max(1,e.sterne.length)))),Fe=1.5*F,he=wt=>Fe*Math.sqrt(wt),L=M||r?.4:.78,le=Math.cos(L),ke=r&&!M,Ye=ke?{...ae,l:N.l+10,r:10+a-N.r}:ae,Be=a-Ye.l-Ye.r,mt=o-Ye.t-Ye.b,Ie="_pack"+(M||r?(M?"h":"f")+Math.round(Be/4)+"x"+Math.round(mt/4):"q"),xt=(wt,Wt,tn)=>{let Cn=[...e.repos].sort((S,k)=>k.n-S.n),_n=[];if(!Cn.length)return{ort:{},hw:10,hz:10};let R=S=>[S.x-wt/2,S.z+S.R+1,S.x+wt/2,S.z+S.R+1+Wt/le],ue=(S,k)=>{let q=S.x-Math.max(k[0],Math.min(S.x,k[2])),V=S.z-Math.max(k[1],Math.min(S.z,k[3]));return q*q+V*V<(S.R+3)**2},Me=S=>{let k=R(S);for(let q of _n){let V=R(q);if(Math.hypot(S.x-q.x,S.z-q.z)<S.R+q.R+3||ue(S,V)||ue(q,k)||k[0]<V[2]&&k[2]>V[0]&&k[1]<V[3]&&k[3]>V[1])return!1}return!0};for(let S of Cn){let k=he(S.n),q=null,V=1e9;if(!_n.length)q={x:0,z:0,R:k,r:S};else for(let j of _n)for(let xe=0;xe<fs;xe+=.07)for(let Ce of[3,3+Wt/le+2,3+wt/2]){let Te={x:j.x+(j.R+k+Ce)*Math.cos(xe),z:j.z+(j.R+k+Ce)*Math.sin(xe),R:k,r:S},st=(Te.x/tn)**2+(Te.z*le)**2;st<V&&Me(Te)&&(V=st,q=Te)}if(!q){let j=0;for(let xe of _n)j=Math.max(j,xe.x+xe.R);q={x:j+k+3+wt,z:0,R:k,r:S}}_n.push(q)}let ye=1e9,oe=-1e9,tt=1e9,ut=-1e9;for(let S of _n){let k=R(S);ye=Math.min(ye,S.x-S.R,k[0]),oe=Math.max(oe,S.x+S.R,k[2]),tt=Math.min(tt,S.z-S.R),ut=Math.max(ut,k[3])}let lt={};for(let S of _n)lt[S.r.i]=[S.x-(ye+oe)/2,S.z-(tt+ut)/2];return{ort:lt,hw:(oe-ye)/2,hz:(ut-tt)/2}},Z=mt<170,at=()=>{let wt=[...e.repos].sort((lt,S)=>S.n-lt.n);if(!wt.length)return{ort:{},oben:{},hw:10,hz:10,zr:6,ppu:1};let Wt=Math.ceil(wt.length/2),tn=wt.slice(Wt).reverse(),fn=[];wt.slice(0,Wt).forEach((lt,S)=>{fn.push(lt),tn[S]&&fn.push(tn[S])});let Cn=Z?128:124,_n=Z?19:38,R=fn.length,ue=(Be-Cn)/Math.max(1,R-1),Me=he(wt[0].n)+1.2,ye=1;for(let lt=0;lt+1<R;lt++)ye=Math.max(ye,he(fn[lt].n)+he(fn[lt+1].n)+2.4);let oe=Math.max(.5,Math.min((mt-2*(_n+9))/(2*Me*le),(ue-8)/ye)),tt={},ut={};return fn.forEach((lt,S)=>{tt[lt.i]=[(S-(R-1)/2)*ue/oe,0],ut[lt.i]=S%2===1}),{ort:tt,oben:ut,hw:Be/(2*oe),hz:mt/(2*oe*le),zr:Me+5/oe,ppu:oe}};if(!e[Ie])if(ke)e[Ie]=at();else if(!M&&!r)e[Ie]=xt(30,12,1.75);else{let wt=2.4,Wt=null;for(let tn=0;tn<5;tn++){Wt=xt(122/wt,46/wt,Be/mt);let fn=Math.min(Be/(2*Wt.hw),mt/(2*Wt.hz*le))/1.04;if(Math.abs(fn-wt)<.02)break;wt=(wt+fn)/2}e[Ie]=Wt}let{ort:it,hw:Lt,hz:Dt}=e[Ie],un=aa(a,o,M?34:28,Lt,Dt*le,M||r?Ye:{...ae,l:250,r:40,t:B+20,b:te+56},ke?1:1.03),pn=o/(2*un.dist*Math.tan((M?34:28)*Math.PI/360)),gn=wt=>{let Wt=-Math.round((2*he(wt.n)+4)*pn*le+40),tn=Math.round((he(wt.n)+1.2)*pn)+8,fn=-Math.round((he(wt.n)+2.2)*pn*le+20);return[[8,0],[18,0],[30,0],[0,Wt],[20,Wt],[36,Wt],[tn,fn,"links"]]};for(let wt of G){let Wt=it[wt.i],tn=Se[wt.i],fn=he(tn)+1.2,Cn=Ln[wt.i],_n=f<0||f===wt.i?1:.4;h(fn,0,fs,Cn,.26*_n,{m:[Wt[0],0,Wt[1]],schritt:.08}),C([Wt[0],0,Wt[1]],he(tn)*.62+1.5,[1,.78,.52],.13*_n),C([Wt[0],0,Wt[1]],he(tn)*.2+.8,[1,.9,.74],.5*_n);let R=ve&&wt.i===c.repo?M||r||o<800?` · <b>+${ie.zahl(ve.neu)}</b>`:`<br>${_("raum.plusSeit",ve.neu,ie.uhr(c.start))}`:"";if(ke){let ue=e[Ie],Me=ue.oben[wt.i],ye=Me?-1:1,oe=5/ue.ppu;ue.zr-fn>oe+2&&g([Wt[0],0,Wt[1]+ye*(fn+1)],[Wt[0],0,Wt[1]+ye*(ue.zr-oe)],Cn,.34*_n),x("n"+wt.i,[Wt[0],0,Wt[1]+ye*ue.zr],Z?`${Fa(Cn)}<b>${wt.name}</b> ${ie.zahl(tn)}`:`${Fa(Cn)}<b>${wt.name}</b><br><b>${ie.zahl(tn)}</b> · ${He(tn)}${R}`,Me?"mitte ueber":"mitte",{aus:[[0,4*ye],[0,8*ye]],pflicht:!0,klemm:!0});continue}x("n"+wt.i,[Wt[0],0,Wt[1]+he(wt.n)+2.2],`${Fa(Cn)}<b>${wt.name}</b><br><b>${ie.zahl(tn)}</b> · ${He(tn)}${R}`,"mitte",{dy:M||r?5:0,aus:[[0,10],[0,-8],[0,18],...M||r?[]:gn(wt)],pflicht:!0})}I((M||r?_("raum.anteileLiesKurz"):_("raum.anteileLies"))+(K?"":" "+_("haupt.keinStern")));let Xn=wt=>{let Wt=it[wt.repo],tn=Fe*Math.sqrt(wt.nr-.5),fn=e.repos[wt.repo].basis+wt.nr%2*Math.PI+2.6*Math.log(1+tn/(5*F))+(vr(wt.saat*7.3)+vr(wt.saat*3.1)-1)*(.55+1.2*Math.exp(-tn/(5*F)));return[Wt[0]+tn*Math.cos(fn),(vr(wt.saat*29)-.5)*2.4*(.4+1.6*Math.exp(-tn/7)),Wt[1]+tn*Math.sin(fn),f<0||f===wt.repo?1:.3]};return{name:t,neig:ke?.1:1,lies:A,key:`anteile|${f}|${X}`,zeichnung:fe,marken:E,farbart:1,fluss:!1,namen:null,korn:()=>null,pose:{az:Math.PI/2,pol:L,x:0,y:0,z:0,...aa(a,o,M?34:28,Lt,Dt*le,M||r?Ye:{...ae,l:250,r:40,t:B+20,b:te+56},ke?1:1.03)},buehne:{kern:0,nebel:1.5,nebelMass:.5,dunkel:0,ton:.1,fern:.8,frei:!0},kopf:[ie.zahl(K),_("raum.anteileKopf",G.length)],stern:Xn,zeig:(wt,Wt,tn)=>{for(let fn of G){let Cn=it[fn.i],_n=he(Se[fn.i])+2,R=tn(Cn[0],0,Cn[1]),ue=tn(Cn[0]+_n,0,Cn[1]),Me=tn(Cn[0],0,Cn[1]+_n);if(!R||!ue||!Me)continue;let ye=Math.abs(ue[0]-R[0]),oe=Math.abs(Me[1]-R[1])||1;if(((wt-R[0])/ye)**2+((Wt-R[1])/oe)**2<=1){let tt=Se[fn.i],ut=tt-e.zaehle(i-30*de,fn.i);return{p:[Cn[0],0,Cn[1]-_n],repo:fn.i,html:_("raum.anteileZeig",fn.name,tt,K,He(tt),ut)}}}return null},tabelle:()=>({titel:_("raum.anteileTitel",ie.tag(i)),kopf:_("raum.anteileSpalten"),zeilen:G.map(wt=>[W(wt),ie.zahl(Se[wt.i]),He(Se[wt.i]),"+"+ie.zahl(Se[wt.i]-e.zaehle(i-30*de,wt.i))]).concat([[_("raum.zusammen"),ie.zahl(K),K?_("raum.prozent",100):_("raum.nochKeinStern"),"+"+ie.zahl(K-e.zaehle(i-30*de))]]),fuss:_("raum.anteileFuss")})}}let O=e.bekanntBis(i),me=Math.max(0,O-13),$=e.kornJe||1,pe=$>1,Ne=[0,0,0,0,0],Ue=e.repos.map(()=>[0,0,0,0,0]);if(O>=0){for(let G of e.repos)if(f<0||G.i===f)for(let K=me;K<=O;K++)for(let Se=0;Se<5;Se++)Ne[Se]+=e.qz[G.i][K][Se],Ue[G.i][Se]+=e.qz[G.i][K][Se]}let je=[0,1,2,3,4].filter(G=>Ne[G]>0&&e.QUELLEN[G]!=null),Xe=je.reduce((G,K)=>G+Ne[K],0),Ze=M?1:1.06,ht=re,yt=0,Ot=0,ne=0;if(O>=0)for(let G=me;G<=O;G++){let K=U(G);K==null?G>=e.besVon&&Ot++:(yt++,ne+=K)}if(!e._kz){e._kz=e.repos.map(()=>[0,0,0,0]);for(let G of e.koerner){let K=e._kz[G.repo];K[0]+=G.pos[0],K[1]+=G.pos[1],K[2]+=G.pos[2],K[3]++}for(let G of e._kz)G[3]&&(G[0]/=G[3],G[1]/=G[3],G[2]/=G[3])}let It=[Math.sin(ht),0,-Math.cos(ht)],vt=[-Math.cos(ht),0,-Math.sin(ht)],Ge=M?[[2,146,50],[-48,112,30],[44,118,30],[86,54,0],[-84,48,0]]:[[-196,30,0],[-104,92,50],[14,112,70],[122,96,50],[172,38,0]],nt={},Tt={};for(let G of je){let[K,Se,ve]=Ge[G];nt[G]=[It[0]*K+vt[0]*ve,Se,It[2]*K+vt[2]*ve],Tt[G]=[nt[G][0]*.42,Se*.5+6,nt[G][2]*.42]}let _t=(G,K,Se,ve)=>{let He=1-ve;return[He*He*G[0]+2*He*ve*K[0]+ve*ve*Se[0],He*He*G[1]+2*He*ve*K[1]+ve*ve*Se[1],He*He*G[2]+2*He*ve*K[2]+ve*ve*Se[2]]},z=e.REC0+me*de,w=e.REC0+(O+1)*de,J=O>=0?e.zaehle(Math.min(w-1,i),f)-e.zaehle(z-1,f):0,be=O-me+1,Le=O>=0&&O+1<e.RECN&&w<=i?ie.kurz(w):null,T=O>=0?_("raum.zeitraum",be,ie.kurz(w-de)):"",Q=_("raum.bindewort");for(let G of je){let K=nt[G],Se=Ge[G][0]<-150?-1:Ge[G][0]>150?1:0,ve=M&&Math.abs(Ge[G][0])>60?Math.sign(Ge[G][0]):0;if(G===4)for(let Fe=0;Fe<24;Fe+=2){let he=L=>[K[0]+It[0]*4.5*Math.cos(L),K[1]+4.5*Math.sin(L),K[2]+It[2]*4.5*Math.cos(L)];g(he(Fe/24*fs),he((Fe+1)/24*fs),oa,.8)}else C(K,9,_a[G],.5,{auf:It}),C(K,2.6,[1,.96,.9],1.6,{auf:It});let He=_("raum.quelleWert",Ne[G]*$,pe,M,_("raum.prozent",Ne[G]/Xe*100)),F=`${Fa(_a[G])}<b>${e.QUELLEN[G]}</b>`;ve?x("q"+G,null,`${G===4?F.replace(Q,"<br>"+Q.trimStart()):F}<br>${He}`,(ve<0?"":"rechts ")+"ueber auflicht",{fest:(Fe,he,L,le)=>{let ke=le(K);return ke&&[ve<0?10:Fe-10,ke[1]-12]},aus:[[0,-14],[0,-30],[0,-48],[0,-66],[0,60],[0,80],[0,96],[0,114]],pflicht:!0}):M||r?x("q"+G,[K[0],K[1]+7,K[2]],`${F}<br>${He}`,"mitte ueber auflicht",{aus:[[0,-10],[24,0,"links"],[-24,0,"rechts"],[0,-24],...b([40,60],.7)],pflicht:M}):x("q"+G,[K[0],K[1]+(Se?-7:8),K[2]],`${F}<br>${He}`,Se?"mitte auflicht":"mitte ueber auflicht",{aus:[[0,-14],[0,14],[-50,0],[50,0],[-90,0],[0,84],[70,84],[-70,84]]})}let ge=Xe?(e.zahlen||(e.zahlen=gl(e))).seiten(i,f):null;if(Xe&&(!ge||ge.length)){let G=K=>ge.slice(0,K).map(Se=>`${Se.name} ${ie.zahl(Se.count)}`).join(" · ");x("seiten",null,ge?M||r?_("raum.seitenKurz",ge.slice(0,2).map(K=>`${K.name} ${ie.zahl(K.count)}`).join(", ")):_("raum.seitenLang",ie.kurz(ge.bis),G(5)):_("raum.seitenUnbekannt"),"mitte ueber leise",{fest:(K,Se,ve,He)=>{let F=He([0,0,0]);return F&&[M?K/2:r?Math.max(F[0],N.l+200):F[0],N.b-(M?8:r?4:20)]},aus:[[0,-8],[0,-18]]})}let De=!Xe&&yt>0,rt=Xe?"":e.besBis<0?_("raum.liesNie"):O<e.besVon?_("raum.liesVor",ie.tag(e.REC0+e.besVon*de)):yt?ne===0?_("raum.liesNull"):_("raum.liesZuWenig",$):_("raum.liesLuecke");Xe?I(M||r?_("raum.herkunftLiesKurz",J):_("raum.herkunftLies",{je:$,sterne:J,unbekannt:Ot,unterwegs:Le})):(x("nix",[0,40,0],De?ne===0?_("raum.nixNull"):_("raum.nixZuWenig"):_("raum.nixUnbekannt"),"mitte auflicht"),I(rt));let ze=M?36:30,D=M?104:196,ee=M?100:78;return{name:t,lies:A,key:`herkunft|${f}|${O}|${X}`,zeichnung:fe,marken:E,farbart:2,fluss:!0,namen:null,pose:{az:ht,pol:Ze,x:0,y:ze,z:0,...aa(a,o,M?44:34,D,ee,M?{...ae,t:B+54,b:te+18}:r?{...ae,t:B+50,b:te+12}:{...ae,l:250,r:40,t:B+66,b:te+18},1)},buehne:{kern:.9,kernMass:1,nebel:.9,nebelMass:1,dunkel:1,ton:.16,fern:1,korn:.3,frei:!0},kopf:Xe?[ie.zahl(Xe*$),_("raum.herkunftKopf",T,M,pe)]:De?[ie.zahl(ne),_("raum.herkunftKopfOhne",T)]:["?",_("raum.herkunftKopfUnbekannt")],korn:G=>{if(f>=0&&G.repo!==f||G.tag<me||G.tag>O||!nt[G.quelle])return null;let K=G.quelle,Se=nt[K],ve=Tt[K],He=.3*Math.sqrt(Ne[K])+.6,F=vr(G.saat*71.7)*fs,Fe=Math.sqrt(vr(G.saat*23.3)),he=Fe*Math.cos(F),L=Fe*Math.sin(F),le=(vr(G.saat*41.9)-.5)*1.6;return[Se[0]+he*.7,Se[1]+L*.7,Se[2]+le*.7,G.pos[0],G.pos[1],G.pos[2],ve[0]+(It[0]*he+vt[0]*le)*He,ve[1]+L*He,ve[2]+(It[2]*he+vt[2]*le)*He]},stern:G=>[G.pos[0],G.pos[1],G.pos[2],f>=0&&G.repo!==f?.25:O>=0&&G.t>=z&&G.t<w?1.5:.6,1],zeig:(G,K,Se)=>{if(!Xe)return null;let ve=null,He=676;for(let F of je)for(let Fe of e.repos){if(!Ue[Fe.i][F])continue;let he=e._kz[Fe.i];for(let L=1;L<12;L++){let le=_t(nt[F],Tt[F],he,L/12),ke=Se(...le);if(!ke)continue;let Ye=(ke[0]-G)**2+(ke[1]-K)**2;Ye<He&&(He=Ye,ve={p:le,quelle:F,html:L<5?_("raum.zeigQuelle",e.QUELLEN[F],Ne[F]*$,Xe*$,pe):_("raum.zeigRepo",e.QUELLEN[F],Fe.name,Ue[Fe.i][F]*$,Ne[F]*$,pe)})}}return ve},tabelle:()=>({titel:O>=0?_("raum.herkunftTitel",P,ie.kurz(z),ie.kurz(w-de)):_("raum.herkunftTitelOhne",P),kopf:_("raum.herkunftSpalten"),zeilen:Xe?je.map(G=>[e.QUELLEN[G],_("raum.besucherZahl",Ne[G]*$,pe),_("raum.prozent",Ne[G]/Xe*100)]).concat([[_("raum.zusammen"),_("raum.besucherZahl",Xe*$,pe),_("raum.prozent",100)]],ge?ge.map(G=>[_("raum.seiteZeile",G.name),_("raum.aufrufe",G.count),_("raum.besucherN",G.uniques)]):[[_("raum.seitenZeile"),_("raum.unbekannt"),_("raum.unbekannt")]]):[[_("raum.zusammen"),De?ie.zahl(ne):_("raum.unbekannt"),""]],fuss:Xe?_("raum.herkunftFuss",{je:$,uebrige:e.QUELLEN[4],unbekannt:Ot,seitenBis:ge?ie.kurz(ge.bis):null}):rt})}}var md=`
float hsh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float rsch(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hsh(i),hsh(i+vec2(1,0)),f.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return rsch(p)*.55+rsch(p*2.13+7.1)*.3+rsch(p*4.31+3.7)*.15; }`,kb=`
vec3 alterFarbe(float a){ float l=log2(1.+a);
  vec3 c=mix(vec3(.5,.72,1.),vec3(1.,.98,.95),smoothstep(.8,3.6,l)); c=mix(c,vec3(1.,.84,.46),smoothstep(4.3,6.4,l));
  c=mix(c,vec3(1.,.5,.16),smoothstep(6.9,8.3,l)); return mix(c,vec3(.96,.2,.08),smoothstep(8.7,9.9,l)); }`,Pb=`
attribute vec3 aPos; attribute vec4 aInf; attribute vec2 aZt; attribute vec3 aCol;
uniform float uT,uNow,uLeben,uA; varying vec2 vUv; varying vec3 vC; varying float vS;
void main(){ vec4 mv=modelViewMatrix*vec4(aPos,1.); float sa=aInf.z;
  float da=smoothstep(0.,aZt.y,uT-aZt.x), k=da*aInf.y*uA;
  float w=sa*6.283+uNow*.018*uLeben*(sa-.5), c=cos(w), s=sin(w);
  vUv=position.xy; vS=sa; mv.xy+=mat2(c,-s,s,c)*position.xy*aInf.x; gl_Position=projectionMatrix*mv;
  vC=aCol*k*.085; if(k<.002) gl_Position=vec4(2.,2.,2.,1.); }`,zb=`
varying vec2 vUv; varying vec3 vC; varying float vS; uniform float uNow,uLeben; ${md}
void main(){ float r=length(vUv); if(r>1.) discard;
  vec2 q=vUv*2.3+vS*37.+vec2(uNow*.006*uLeben,0.); float n=fbm(q+fbm(q*2.1+5.)*1.1);
  gl_FragColor=vec4(vC*exp(-r*r*3.8)*smoothstep(1.,.5,r)*(.05+2.6*pow(n,3.5)),1.); }`,Ib=`
attribute vec3 aC; attribute vec2 aUv; attribute vec4 aArt; varying vec3 vC; varying vec2 vUv; varying vec4 vArt;
void main(){ vC=aC; vUv=aUv; vArt=aArt; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,Lb=`
varying vec3 vC; varying vec2 vUv; varying vec4 vArt; uniform float uT,uNow,uLeben,uA,uSaum,uGeist; ${md} ${kb}
void main(){ float art=vArt.x;
  float da=vArt.y<-1e8?1.:mix(uGeist,1.,smoothstep(uSaum,0.,vArt.y-uT));
  vec3 grund=vArt.z<-1e8?vec3(1.):alterFarbe(max(uT-vArt.z,0.)); float I;
  if(art<.5){ float zug=rsch(vec2(vUv.x*.007+uNow*.01*uLeben,vUv.y*.5)), fein=rsch(vec2(vUv.x*.03,vUv.y*1.7+3.));
    I=(.1+.62*zug*zug+.3*fein*zug)*(.3+.7*pow(vArt.w,4.)); }
  else if(art<1.5){ I=exp(-vUv.x*vUv.x*4.5)*mix(1.,exp(-vUv.y*2.4),vArt.w); }
  else { float zug=rsch(vec2(vUv.x*5.,vUv.y*2.-uNow*.2*uLeben)); I=exp(-vUv.y*2.6)*(1.-vUv.y)*smoothstep(1.,.55,abs(vUv.x))*(.55+.7*zug); }
  gl_FragColor=vec4(grund*vC*I*da*uA,1.); }`,Nb=`
attribute vec3 aC; attribute float aZt; uniform float uT,uA,uSaum; varying vec3 vC;
void main(){ float da=aZt<-1e8?1.:mix(.3,1.,smoothstep(uSaum,0.,aZt-uT)); vC=aC*da*uA; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,Ub="varying vec3 vC; void main(){ gl_FragColor=vec4(vC,1.); }",Db=`
attribute vec3 aPos; attribute vec4 aInf; attribute vec3 aCol; uniform float uA; varying vec2 vUv; varying vec3 vC; varying vec2 vI;
void main(){ vUv=position.xy; vC=aCol*aInf.y*uA; vI=aInf.zw; vec4 mv=modelViewMatrix*vec4(aPos,1.); mv.xy+=position.xy*aInf.x; gl_Position=projectionMatrix*mv; }`,Fb=`
varying vec2 vUv; varying vec3 vC; varying vec2 vI;
void main(){ float r=length(vUv); if(r>1.) discard; vec3 c;
  if(vI.y<.5){ float I=exp(-r*r*60.)*1.1+.05/(1.+r*r*30.)*smoothstep(1.,.5,r); c=mix(vec3(1.,.72,.4),vec3(1.,.93,.8),exp(-r*r*40.))*I; }
  else { float s=vI.x, w=mix(.78,.012,s), rho=mix(.12,.2,s);
    float a=mix(exp(-r*r*5.5),1.-smoothstep(rho-w*.25,rho+w,r),smoothstep(0.,.3,s))*smoothstep(1.,.8,r);
    float sp=step(.95,s); vec2 q=abs(vUv);
    c=vec3(1.,.92,.78)*(a+sp*(exp(-q.y*60.)*exp(-q.x*3.6)+exp(-q.x*60.)*exp(-q.y*3.6))*.6); }
  gl_FragColor=vec4(c*vC,1.); }`,gd=()=>0,vd=()=>gd(),Kh=()=>({nebel:{p:[],inf:[],zt:[],c:[]},fl:{p:[],c:[],uv:[],art:[]},li:{p:[],c:[],zt:[]},kern:{p:[],inf:[],c:[]}});function xd(t){let{szene:e,U:n}=t,i={blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0},s={uT:n.uT,uNow:n.uNow,uLeben:n.uLeben,uA:{value:0},uSaum:{value:1},uGeist:{value:.07}},r=new mn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3),a=new sn({vertexShader:Pb,fragmentShader:zb,uniforms:s,...i}),o=new sn({vertexShader:Ib,fragmentShader:Lb,uniforms:s,side:ai,...i}),l=new sn({vertexShader:Nb,fragmentShader:Ub,uniforms:s,...i}),c=new sn({vertexShader:Db,fragmentShader:Fb,uniforms:s,...i}),f=A=>new Float32Array(A);function d(){let A=new bi,I={},U=(fe,re,Ae)=>{re.frustumCulled=!1,re.renderOrder=Ae,re.visible=!1,I[fe]=re,A.add(re)};U("nebel",new wn(new us,a),2),U("fl",new wn(new yn,o),7),U("li",new hs(new yn,l),8),U("kern",new wn(new us,c),4);function se(fe){fe=fe||Kh();for(let te in I)I[te].geometry.dispose();let re=te=>{let ae=new us;return ae.setAttribute("position",r),ae.setIndex([0,1,2,0,2,3]),ae.instanceCount=te,ae},Ae=(te,ae)=>new Yn(f(te),ae),N=(te,ae)=>new mn(f(te),ae),B=re(fe.nebel.p.length/3);B.setAttribute("aPos",Ae(fe.nebel.p,3)),B.setAttribute("aInf",Ae(fe.nebel.inf,4)),B.setAttribute("aZt",Ae(fe.nebel.zt,2)),B.setAttribute("aCol",Ae(fe.nebel.c,3)),I.nebel.geometry=B,I.nebel.visible=fe.nebel.p.length>0,B=new yn,B.setAttribute("position",N(fe.fl.p,3)),B.setAttribute("aC",N(fe.fl.c,3)),B.setAttribute("aUv",N(fe.fl.uv,2)),B.setAttribute("aArt",N(fe.fl.art,4)),I.fl.geometry=B,I.fl.visible=fe.fl.p.length>0,B=new yn,B.setAttribute("position",N(fe.li.p,3)),B.setAttribute("aC",N(fe.li.c,3)),B.setAttribute("aZt",N(fe.li.zt,1)),I.li.geometry=B,I.li.visible=fe.li.p.length>0,B=re(fe.kern.p.length/3),B.setAttribute("aPos",Ae(fe.kern.p,3)),B.setAttribute("aInf",Ae(fe.kern.inf,4)),B.setAttribute("aCol",Ae(fe.kern.c,3)),I.kern.geometry=B,I.kern.visible=fe.kern.p.length>0}return{g:A,setze:se}}let u=d(),p=d();e.add(u.g),u.g.add(p.g);let g=null,y=0,m=[0,0,0],h=new we(0,0,1),C=!1,E=new cs,M=new we,W=new we;function P(A){C=!!A,A&&(A.key!==g&&(g=A.key,u.setze(A.statisch())),p.setze(A.fest),y=A.dreh||0,m=A.mitte,h.set(...A.achse),s.uSaum.value=A.saum||1,s.uGeist.value=A.geist??.07)}let X=(A,I,U)=>{let se=Math.min(1,Math.max(0,(U-A)/(I-A)));return se*se*(3-2*se)};function x(){let A=t.morph(),I=C?y*X(.34,.8,A):0;s.uA.value=C?X(.45,1,A):0,u.g.visible=s.uA.value>.001,W.set(...m),E.setFromAxisAngle(h,-I),e.quaternion.copy(E),e.position.copy(W).sub(M.copy(W).applyQuaternion(E)),e.updateMatrix(),e.matrixWorld.copy(e.matrix),E.invert(),p.g.quaternion.copy(E),p.g.position.copy(W).sub(M.copy(W).applyQuaternion(E))}gd=()=>t.morph();let v=t.setzeZeichnung,b=t.bild;return t.setzeZeichnung=A=>{v(A),P(A&&A.bild)},t.bild=(A,I,U)=>(x(),b(A,I,U)),{setze:P}}var bd=t=>Yh(Math.sin(t*12.9898)*43758.5453),Yh=t=>t-Math.floor(t),bl=(t,e,n)=>Math.min(n,Math.max(e,t)),Bb=6e4,mi=[.86,.9,1],Ba=[.7,.83,1],Ob=[1,.66,.34];var z_=Math.PI/180,$b=t=>{let e=Math.pow(10,Math.floor(Math.log10(t)));return(t/e>=5?5:t/e>=2?2:1)*e};function Hb(t,e){let{W:n,H:i}=t,s=n<700,r=!s&&e,a=t.frei,o=t.rad.Rr,l=t.rad.band,c=t.rad.y,f=t.rad.cx,d=t.rad.cy,u=s?46:38,p=s?440:290,g=1.55,y=2*p*Math.tan(u*Math.PI/360)/i,m=Math.sin(g),h=Math.cos(g),C=(x,v,b=0)=>{let A=(p-b)/p*y,I=(x-n/2)*A,U=(i/2-v)*A;return[I,U*m+b*h,-U*h+b*m]},E=(x,v,b)=>C(f+x*Math.sin(v),d-x*Math.cos(v),b),M=a.t+(s?10:r?2:44),W=s?34:r?20:46,P=0;for(let x of t.unten)P=Math.max(P,Math.hypot(d-(x.t-W),Math.min(n/2,Math.max(Math.abs(x.l-f),Math.abs(x.r-f)))));let X=Math.max(P+60,d-M);return{W:n,H:i,M:t,eng:s,fl:r,cx:f,cy:d,Rr:o,band:l,rand:c,u:y,dist:p,welt:C,P:E,r0:P,r1:X,grenze:a.b,achse:[0,h,m],mitte:C(f,d),pose:{az:Math.PI/2,pol:g,dist:p,x:0,y:0,z:0,sx:0,sy:0,fov:u}}}function xl(t){let e=Kh(),n=7,i=()=>(n=n*1664525+1013904223>>>0,n/4294967296),s=(u,p,g,y=1,m=-1e9,h=1)=>{e.nebel.p.push(...u),e.nebel.inf.push(p*t.u,y,i(),0),e.nebel.zt.push(m,h),e.nebel.c.push(...g)},r=(u,p,g=mi,y=1,m=-1e9,h=m,C=y)=>{e.li.p.push(...u,...p),e.li.c.push(g[0]*y,g[1]*y,g[2]*y,g[0]*C,g[1]*C,g[2]*C),e.li.zt.push(m,h)},a=(u,p,g,y,m=mi,h=1,C=null,E=!1)=>{let M=u(p);for(let W=1;W<=y;W++){let P=p+(g-p)*W/y,X=u(P);(!E||W%2)&&r(M,X,m,h,C?C(p+(g-p)*(W-1)/y):-1e9,C?C(P):-1e9),M=X}},o=(u,p,g,y,m,h=null,C=0)=>a(E=>t.P(u,E),p,g,Math.max(1,Math.ceil(Math.abs(g-p)/(C?C/u:.012))),y,m,h,!!C),l=(u,p,g,y,m)=>{for(let h of[0,1,2,0,2,3])e.fl.p.push(...u[h]),e.fl.c.push(p[0]*g,p[1]*g,p[2]*g),e.fl.uv.push(...y[h]),e.fl.art.push(...m[h])};return{d:e,zz:i,nebel:s,linie:r,kurve:a,bogen:o,viereck:l,strahl:(u,p,g,y,m,h,C=0,E=-1e9)=>{let M=[0,E,-1e9,C];l([t.P(p,u-y/p),t.P(p,u+y/p),t.P(g,u+y/g),t.P(g,u-y/g)],m,h,[[-1,0],[1,0],[1,1],[-1,1]],[[1,...M.slice(1)],[1,...M.slice(1)],[1,...M.slice(1)],[1,...M.slice(1)]])},spur:(u,p,g,y,m,h,C,E=.7)=>{let M=Math.max(1,Math.ceil(Math.abs(g-p)/.014));for(let W=0;W<M;W++){let P=W/M,X=(W+1)/M,x=p+(g-p)*P,v=p+(g-p)*X,b=h(x),A=h(v);l([t.P(u-y,x),t.P(u+y,x),t.P(u+y,v),t.P(u-y,v)],[1,1,1],m,[[-1,P],[1,P],[1,X],[-1,X]],[[1,b,C,E],[1,b,C,E],[1,A,C,E],[1,A,C,E]])}},kern:(u,p,g,y,m=0,h=0)=>{e.kern.p.push(...u),e.kern.inf.push(p*t.u,y,m,h),e.kern.c.push(...g)}}}function Vb(t,e,n,i,s,r,a,o,l,c=.012,f=[1,1,1]){for(let d=1;d<=n.length;d++){let u=n[d-1].t,p=d<n.length?n[d].t:o;if(p<=u)continue;let g=Math.max(1,Math.ceil((r(p)-r(u))/c)),y=d*s,m=y<3?[0,1]:y<18?[0,.6,1]:[0,.35,.65,.86,1],h=C=>a(n[bl(Math.round(C*d)-1,0,n.length-1)].t);for(let C=0;C<g;C++){let E=u+(p-u)*C/g,M=u+(p-u)*(C+1)/g,W=r(E),P=r(M),X=a(E),x=a(M);for(let v=0;v+1<m.length;v++){let b=m[v],A=m[v+1],I=h(b),U=h(A);t.viereck([e.P(i+b*y,W),e.P(i+b*y,P),e.P(i+A*y,P),e.P(i+A*y,W)],f,l,[[W*i,b*y],[P*i,b*y],[P*i,A*y],[W*i,A*y]],[[0,X,I,b],[0,x,I,b],[0,x,U,A],[0,X,U,A]])}}}}var xr={name:"",T:0,k:0},yd=(t,e,n)=>((xr.name!==t||vd()<.4||Math.abs((xr.T-e)*xr.k)>.45)&&(xr.name=t,xr.T=e,xr.k=n(e)),xr);function Jh(t,{D:e,S:n,T:i,mobil:s,flach:r,M:a}){let o=e.ereignis,l=n.repo>=0&&e.repos[n.repo]?n.repo:-1,c=Hb(a,r),{W:f,H:d,eng:u,cx:p,cy:g,Rr:y,r0:m,r1:h}=c,C=[],E=`${f}x${d}`,M=N=>e.repos[N].name+(e.repos[N].privat?` · ${_("haupt.privat")}`:""),W=l>=0?M(l):_("rad.alle"),P=N=>e.tagRel(N),X="",x=N=>{X=N},v=c.fl,b=(N,B,te,ae="",O={})=>{v&&(N==="ziel"||N==="stand"||N==="yb"||N==="spaeter"||N==="knl"||/^fehlt\d*$/.test(N)||N==="davor"||N==="danach"||/^(y|s|sp|w)\d/.test(N))||C.push({key:N,p:B,html:te,cls:ae,dy:ae.includes("achse")&&!ae.includes("mittig")&&!ae.includes("ueber")?6:ae.includes("ueber")?-4:0,...O})};if(!e.qz){e.qz=e.repos.map(()=>Array.from({length:e.RECN},()=>[0,0,0,0,0]));for(let N of e.koerner)e.qz[N.repo][N.tag][N.quelle]++}let A=N=>{let B=null;for(let te of e.repos)(l<0||te.i===l)&&e.bes[te.i][N]!=null&&(B=(B||0)+e.bes[te.i][N]);return B},I=N=>{let B=e.REC0+N*de;return e.zaehle(Math.min(i,B+de-1),l)-e.zaehle(B-1,l)},U=(N,B)=>({r:Math.hypot(N-p,B-g),a:Math.atan2(N-p,g-B)}),se=(N,B,te,ae={})=>()=>({lp:[],lc:[],fp:[],fc:[],bild:{key:N,statisch:B,fest:te.d,mitte:c.mitte,achse:c.achse,...ae}}),fe=(N,B,te)=>{N.strahl(0,B,te,u?3:4,Ba,.2),N.linie(c.P(B,0),c.P(te,0),mi,.5,-1e9,-1e9,.2),N.kern(c.P(B,0),u?44:64,[1,1,1],.55);for(let ae=0;ae<4;ae++)N.nebel(c.P(B+(N.zz()-.3)*26,(N.zz()-.5)*60/B),(u?22:34)+N.zz()*26,Ob,.9+N.zz()*.8)},re=(N,B,te,ae,O)=>{let me=c.grenze-6,$=Math.hypot(ae-B,O-te);if($<14||te>me)return;let pe=9/$,Ne=O>me?(me-te)/(O-te):1;if(Ne<=pe)return;let Ue=je=>c.welt(B+(ae-B)*je,te+(O-te)*je);N.linie(Ue(pe),Ue(Ne),Ba,.24,-1e9,-1e9,.02),Ne<1&&N.linie(Ue(Math.max(Ne,1-12/$)),Ue(1),Ba,.06,-1e9,-1e9,.4)},Ae=(N,B=1)=>{let te=(u?Math.min(78,f*.2):v?64:bl(f*.125,120,190))*B,ae=u?f-te-14+(B-1)*40:f-te-Math.max(70,f*.08)+(B-1)*60,O=a.frei.t+(u?te*.46+22:v?te*.5+6:te*.42+64),me=-.5,$=.42,pe=te/104,Ne=-520,Ue=pe*c.u*(c.dist-Ne)/c.dist,je=Xe=>{let Ze=Xe[0]*Math.cos(me)-Xe[2]*Math.sin(me),ht=Xe[0]*Math.sin(me)+Xe[2]*Math.cos(me);return N(ae+Ze*pe,O-ht*pe*$-Xe[1]*pe,Ne-ht*Ue*.9)};return{R:te,gx:ae,gy:O,kipp:$,ms:Ue,ort:je,sperr:[ae-te*.58,O-te*$*.9,ae+te*.66,O+te*$*.9],stern:(Xe,Ze)=>[...je(Xe.pos),Ze,Ue,1],unter:()=>[ae,O+te*$+(u?10:16)],zier:(Xe,Ze)=>{Xe.kern(je([0,0,0]),te*.5,[1,1,1],.5);let ht=u?5:9;for(let yt=0;yt<ht;yt++){let Ot=Xe.zz()*6.283,ne=(.5+Xe.zz()*1.5)*te;Xe.nebel(N(ae+Math.cos(Ot)*ne*1.5,O+Math.sin(Ot)*ne*.7+te*.2,Ne*.6),te*(.7+Xe.zz()*.9),[Ze[0]*.5+.2,Ze[1]*.5+.24,Ze[2]*.5+.42],.22+Xe.zz()*.3)}}}};if(t==="stunden"){let N=o.lage(i),B=Math.floor(i/de)*de,te=l>=0?l:B===o.tag&&N?o.repo:-1,ae=te>=0?e.repos[te].sterne:e.sterne,O=L=>te>=0?L.nr:L.gnr,me=e.zaehle(B-1,te),$=ae.slice(me,e.zaehle(B+de-1,te)),pe=$.filter(L=>L.genau),Ne=ae.slice(e.zaehle(B-de-1,te),me).filter(L=>L.genau),Ue=pe.length,je=pe.filter(L=>L.t<=i).length,Xe=$.filter(L=>!L.genau&&L.t<=i).length,Ze=je+Xe,ht=te>=0?M(te):_("rad.alle"),yt=o.kand[0],Ot=B===o.tag&&te===o.repo&&N,ne=!!(Ot&&yt&&N.stufe!=="offen"),It=L=>L.veroeffentlicht>=B&&L.veroeffentlicht<B+de?ie.uhr(L.veroeffentlicht):`${ie.kurz(L.veroeffentlicht)} ${ie.uhr(L.veroeffentlicht)}`,vt=y-c.band-6,Ge=m+(u?26:v?10:24),nt=Math.min(u?30:44,(h-Ge-(u?50:v?30:88))/(Math.max(Ue,Ne.length,7)+1)),Tt=Ge+(Math.max(Ue,3)+1)*nt,_t=L=>{let le=pe.find(mt=>mt.t<=L),ke=le?null:Ne[Ne.length-1],Ye=Math.min(L-5*hn,le?le.t:1/0,ke&&L-ke.t<38*hn?ke.t-1.2*hn:1/0,ne?Math.min(...o.kand.map(mt=>mt.t)):1/0),Be=bl(L-Ye+(u?.5:.9)*hn,6*hn,40*hn);return Math.asin(Math.min(.9,(f/2-(u?22:v?a.kopf.r+16:96))/(Tt+44)))/Be},z=yd(`stunden|${E}|${B}|${Math.round(m)}`,i,_t),w=z.k,J=z.T,be=(J-i)*w,Le=w*hn*vt/26,T=L=>(L-J)*w,Q=(L,le,ke)=>c.P(L,T(le),ke),ge=(L,le,ke)=>c.P(L,le-be,ke),De=(L,le,ke)=>ge(Math.hypot(L-p,le-g),Math.atan2(L-p,g-le),ke),rt=L=>P(J+L/w),ze=L=>{let le=Tt+26-(L.id==="k1"?(u?3.2:2)*nt:0),ke=a.kopf.b+(u?L.id==="k1"?62:26:52);for(let Ye=0;Ye<4;Ye++){let Be=p+le*Math.sin((L.t-i)*w);(u||Be<a.kopf.r+24)&&(le=Math.min(le,Math.hypot(g-ke,p-Be)))}return Math.max(Ge+3*nt,le)},D=Ae(De,je?1:u?1.3:1.45),ee=[...Ne,...pe].filter(L=>L.t<=i).length,G=e.zaehle(i)-ee,K=te>=0?Ln[te]:Ba,Se=[K[0]*.8,K[1]*.95,K[2]*1.2],ve=[1,.9,.72],He=new Map;pe.forEach((L,le)=>He.set(L,le+1)),Ne.forEach((L,le)=>He.set(L,le+1));let F=`stunden|${B}|${te}|${ne?N.stufe:"-"}|${E}|${J}|${Math.round(m)}|${Math.round(h)}|${Math.round(a.kopf.b)}|${Math.round(a.kopf.r)}|${je?1:0}`,Fe=()=>{let L=xl(c);D.zier(L,K);for(let[le,ke,Ye]of[[B-de,Ne,.6],[B,pe,1]]){L.bogen(Ge,T(le),T(le+de),mi,.4*Ye,rt);for(let Be=0;Be<=24;Be++){let mt=le+Be*hn;L.linie(Q(Ge,mt),Q(Ge-(Be%6===0?11:Be%3===0?7:4),mt),mi,(Be%3===0?.6:.34)*Ye)}L.linie(Q(Ge-14,le),Q(Tt+20,le),mi,.3,-1e9,-1e9,.06),Vb(L,c,ke,Ge,nt,T,P,le+de,.55*Ye,.02),ke.forEach((Be,mt)=>{L.spur(Ge+(mt+1)*nt,T(Be.t),T(le+de),u?1.6:2.2,.85*Ye,rt,P(Be.t),.55);for(let Ie=0;Ie<4;Ie++)L.nebel(Q(Ge+(mt-.4+1.6*L.zz())*nt,Be.t+(L.zz()*3.4-.3)*hn/Le,(L.zz()-.5)*12),(30+L.zz()*60)*(u?.5:1),Se,(1+L.zz()*1.3)*Ye*(u?.7:1),P(Be.t),.02)})}if(ne){let le=N.stufe==="wahrscheinlich"?.5:.9,ke=T(yt.t),Ye=.2;for(let Be=0;Be<14;Be++){let mt=Be/14,Ie=(Be+1)/14,xt=ke+Ye*mt,Z=ke+Ye*Ie,at=rt(xt),it=rt(Z),Lt=Math.min(Tt+10,ze(yt)-12);L.viereck([c.P(Ge,xt),c.P(Lt,xt),c.P(Lt,Z),c.P(Ge,Z)],ve,.34*le,[[-1,mt],[1,mt],[1,Ie],[-1,Ie]],[[2,at,-1e9,0],[2,at,-1e9,0],[2,it,-1e9,0],[2,it,-1e9,0]])}for(let Be of o.kand){let mt=Be.id==="k1",Ie=T(Be.t),xt=ze(Be);mt?L.kurve(Z=>c.P(Z,Ie),Ge-14,xt,26,ve,.6,null,!0):(L.strahl(Ie,Ge-14,xt,3.5,ve,.4*le+.1),L.linie(c.P(Ge-14,Ie),c.P(xt,Ie),ve,.8)),L.kern(c.P(xt,Ie),mt?11:15,[1,1,1],mt?.7:N.stufe==="wahrscheinlich"?1.5:4,mt?.3:N.stufe==="wahrscheinlich"?.74:1,1)}}return L.d},he=xl(c);fe(he,Ge-16,Tt+20);for(let L=1;L<=je;L++)he.linie(c.P(Ge+L*nt,0),c.P(Ge+L*nt,6/Ge),mi,.8);for(let L of[...Ne,...pe]){if(L.t>i)continue;let le=(L.t-i)*w,ke=le/Le,Ye=Ge+He.get(L)*nt,Be=p+Ye*Math.sin(le),mt=g-Ye*Math.cos(le),Ie=p+vt*Math.sin(ke),xt=g-vt*Math.cos(ke);if(Be<-40||Be>f+40)continue;let Z=0,at=1;for(let it=0;it<14;it++){let Lt=(Z+at)/2;Math.hypot(Be+(Ie-Be)*Lt-p,mt+(xt-mt)*Lt-g)>y+3?Z=Lt:at=Lt}re(he,Be,mt,Be+(Ie-Be)*Z,mt+(xt-mt)*Z)}for(let L of[B-de,B])for(let le=0;le<24;le+=3){let ke=L+le*hn,Ye=(ke-i)*w,Be=p+Ge*Math.sin(Ye),mt=g-Ge*Math.cos(Ye);!u&&Be<430&&mt>d-150||v&&mt>c.rand-78||b(`h${L===B?"":"g"}${le}`,Q(Ge-13,ke),le===0?`<b>${ie.wt(ke)} ${ie.kurz(ke)}</b>`:String(le).padStart(2,"0")+(le===12?" "+_("haupt.uhr"):""),"achse mitte"+(L===B?"":" leise"))}if(b("yb",ge(Ge,(u?9:12)/Ge),_("rad.umMitternacht",ie.zahl(me),u),"summe mittig",{dy:-11}),je&&b("yd",ge(Ge+je*nt,(u?9:12)/Ge),_("rad.sterneFett",ie.zahl(me+Ze),me+Ze),"mittig hell"),ne){for(let L of o.kand){let le=L.id==="k1",ke=(L.t-i)*w,Ye=ze(L),Be=p+Ye*Math.sin(ke),mt=g-Ye*Math.cos(ke),Ie=_("haupt.stufe")[o.stufeVon(L,i)||"moeglich"];Be<4||(le?b("knl",De(Math.max(u?12:16,Be-(u?26:30)),mt-(u?8:12)),u?`<b>${It(L)}<br>${L.kurz}</b><br>${Ie}`:`<b>${It(L)} ${L.kurz}</b><br>${Ie}`,"ueber",{aus:[[0,-10],[0,10],[10,0]]}):b("khn",De(Be+(u?11:16),mt),`<b>${It(L)} ${L.kurz}</b><br>${Ie}`,"mittig",{aus:[[0,-8],[0,8],[0,-18],[6,16]]}))}b("davor",Q(Ge+(u?7:8.5)*nt,yt.t-(u?.45:.18)*hn),_("rad.davor",ie.zahl(N.davor),u),"rechts mittig",{aus:[[0,16],[0,-16],[0,32]]}),N.danach&&b("danach",Q(Math.min(Tt-(u?4:10),ze(yt)-(u?52:64)),yt.t+(u?.5:.18)*hn),_("rad.danach",ie.zahl(N.danach),u),"mittig",{aus:[[0,14],[0,28],[0,-14],[0,44]]})}else if(Ot){let L=(o.start-i)*w;b("offen",De(Math.max(u?10:60,p+(Tt+30)*Math.sin(L)-(u?150:0)),g-(Tt+30)*Math.cos(L)),_("rad.offen",u),"ueber",{aus:[[0,20],[0,44],[30,60],[60,90]]})}if(i<B+de-2*hn&&(Ue||!u)&&b("stand",ge(Ge+(je>=1&&je<=(u?4:3)?je+(u?2.6:1.6):u?2.2:2.6)*nt,(u?14:70)/Ge),_("rad.spaeter",u),"leise mittig"),!je){let L=i<B+de-Bb,le=me>0?ae[me-1]:null;b("leer",ge(Ge+(u?3.4:2.6)*nt,(u?-12:-22)/Ge),Xe?_("rad.nurOhneZeit",Xe,u):`<b>${L?_("rad.bisKein",ie.uhr(i),u):_("rad.keinAmTag",u)}</b><br>${_("rad.gemessen")}${le?`<br><span class="lz">${_("rad.letzter",`${ie.wt(le.t)} ${ie.kurz(le.t)}`,u?"":e.repos[le.repo].name)}</span>`:""}`,"rechts mittig",{aus:[[0,-20],[0,20],[0,-44]]})}x(_("rad.liesStd",u||v,`${ie.wt(B)} ${ie.tag(B)}`)+(Xe?" "+_("rad.liesOhneZeit",Xe,Ze):""));{let L=D.unter();b("fern",De(L[0],L[1]),_("rad.fern",ie.zahl(G),G,u,te<0&&!Xe?"aelter":"uebrig"),"mitte leise",{aus:[[0,14],[0,-D.R*D.kipp*2-50]]})}return{name:t,lies:X,key:F,pose:c.pose,sperr:[D.sperr],buehne:{kern:0,nebel:1.15,nebelMass:D.ms,dunkel:0,ton:.3,fern:.9},neig:.12,zeichnung:se(F,Fe,he,{dreh:be,saum:.6/(w*de*Ge),geist:0}),marken:C,farbart:1,fluss:!1,namen:null,korn:()=>null,zeig:(L,le)=>{let ke=U(L,le),Ye=i+ke.a/w;if(ke.r<Ge-30||ke.r>Tt+30||Ye<B||Ye>=B+de)return null;if(Ye>i)return{p:Q(Ge+je*nt,Ye),html:_("rad.zeigSpaeter",ie.uhr(Ye))};let Be=pe.filter(mt=>mt.t<=Ye).length;return{p:Q(Ge+Be*nt,Ye),html:_("rad.zeigStd",ie.uhr(Ye),ie.zahl(me+Be),me+Be,Be,Xe)}},kopf:[ie.zahl(Ze),_("rad.kopfStd",Ze,`${ie.wt(B)} ${ie.kurz(B)}`,ht)],stern:L=>{let le=He.get(L);return le?[...Q(Ge+le*nt,L.t,(L.saat-.5)*3),L.t<B?.6:ne&&L.t>=o.start&&L.t<yt.t?.4:1,1,0]:L.t>=B+de?null:D.stern(L,te<0||L.repo===te?.5:.26)},tabelle:()=>({titel:_("rad.tabStdTitel",`${ie.wt(B)} ${ie.tag(B)}`,ht),kopf:[..._("rad.tabStdKopf"),ne?_("rad.tabZu",yt.kurz,It(yt)):_("haupt.tabRepo")],zeilen:$.filter(L=>L.t<=i).map(L=>[L.genau?ie.uhr(L.t):L.art==="seen"?_("haupt.gesehen",ie.uhr(L.t)):_("haupt.nurTag"),ie.zahl(O(L)),ne?L.t<yt.t&&(L.genau||L.art==="seen")?_("rad.davorWort"):L.genau?_("rad.danachWort"):_("rad.unbekannt"):M(L.repo)]),fuss:$.length?Xe?_("rad.tabOhneZeit",Xe):"":_("rad.keinAmTag",!1)})}}if(t==="besucher"){let N=e.bekanntBis(i),B=e.RECN,te=e.besBis<0,ae=Array.from({length:B},(Z,at)=>A(at)),O=ae.map((Z,at)=>at<=N?Z:null),me=Math.max(1,Math.min(B,Math.floor((i-e.REC0)/de)+1)),$=u?14:15,pe=N>=0?O:ae,Ne=pe.some(Z=>Z!=null),Ue=1;for(let Z of pe)Z>Ue&&(Ue=Z);let je=Z=>!te&&Z>=e.besVon&&Z<=N&&O[Z]==null,Xe=Z=>!te&&Z>N&&Z>=e.besVon&&Z<me&&e.REC0+Z*de<=i,Ze=m+(u?28:v?10:22),ht=(h-Ze-(u?56:v?30:92))/Ue,yt=Math.asin(Math.min(.9,(f/2-(u?10:v?a.kopf.r+14:30))/(Ze+Ue*ht+20)))/(($+.7)*de),Ot=yd(`besucher|${E}|${Math.round(m)}|${Ue}`,i,()=>yt),ne=Ot.k,It=Ot.T,vt=(It-i)*ne,Ge=Z=>(Z-It)*ne,nt=(Z,at,it)=>c.P(Z,Ge(at),it),Tt=(Z,at,it)=>c.P(Z,at-vt,it),_t=(Z,at,it)=>Tt(Math.hypot(Z-p,at-g),Math.atan2(Z-p,g-at),it),z=Z=>P(It+Z/ne),w=Z=>e.REC0+(Z+.5)*de,J=.31*de,be=de*ne*Ze,Le=Ae(_t),T=Math.max(0,me-$),Q=(Math.PI-.5)/ne,ge=Math.max(e.REC0,It-Q),De=Math.min(e.REC0+B*de,It+Q),rt=Math.max(0,Math.ceil((ge-e.REC0)/de)),ze=Math.min(B,Math.floor((De-e.REC0)/de)),D=(l>=0?[e.repos[l]]:[...e.repos]).sort((Z,at)=>at.n-Z.n),ee=e.repos.map(()=>new Array(B).fill(0));for(let Z=0;Z<B;Z++){let at=0;for(let it of D)ee[it.i][Z]=at,at+=e.bes[it.i][Z]||0}let G=O.filter(Z=>Z!=null).sort((Z,at)=>Z-at),K=G.length?G[G.length>>1]:Ue*.7,Se=new Map;for(let Z of e.sterne){if(l>=0&&Z.repo!==l||Z.t<e.REC0||Z.t>=e.REC0+B*de)continue;let at=Math.floor((Z.t-e.REC0)/de),it=Se.get(at);it||Se.set(at,it=[]),Z._bj=it.length,it.push(Z)}let ve=Z=>Ze+(O[Z]||0)*ht,He=Z=>Math.min(u?5:7,Math.max(.5,h+(v?-10:16)-ve(Z)-12)/Math.max(1,(Se.get(Z)||[]).length)),F=Math.max(1,$b(Ue/2.4)),Fe=`besucher|${l}|${N}|${me}|${E}|${It}|${Math.round(m)}|${Math.round(h)}`,he=Z=>!(l>=0&&Z.repo!==l||Z.t<e.REC0+T*de||Z.t>=e.REC0+B*de),L=0;for(let Z of e.sterne){if(Z.t>i)break;he(Z)||L++}let le=()=>{let Z=xl(c);if(Le.zier(Z,Ba),De>ge&&Z.bogen(Ze,Ge(ge),Ge(De),mi,.42),e.REC0+B*de<=It+Q&&Z.bogen(Ze,Ge(e.REC0+B*de),Ge(e.REC0+B*de)+.7,mi,.16,null,7),Ne)for(let it=F;it<=Ue;it+=F)Z.bogen(Ze+it*ht,-1.4,1.4,mi,.085);for(let it=rt;it<=ze;it++){let Lt=e.REC0+it*de,Dt=new Date(Lt).getUTCDay()===1;Z.linie(nt(Ze,Lt),nt(Ze-(Dt?11:5),Lt),mi,Dt?.6:.3)}let at=it=>{let Lt=Ge(w(it)-J),Dt=Ge(w(it)+J),un=Ze+K*ht;Z.kurve(pn=>c.P(pn,Lt),Ze,un,22,mi,.55,null,!0),Z.kurve(pn=>c.P(pn,Dt),Ze,un,22,mi,.55,null,!0),Z.bogen(un,Lt,Dt,mi,.55,null,5)};for(let it=T;it<B;it++){if(O[it]==null){(je(it)||Xe(it))&&at(it);continue}Z.bogen(ve(it),Ge(w(it)-J),Ge(w(it)+J),mi,.7);for(let Lt of D){let Dt=e.bes[Lt.i][it]||0;if(!(Dt*ht<12))for(let un=0;un<(Dt*ht>70?2:1);un++)Z.nebel(nt(Ze+(ee[Lt.i][it]+Dt*(.15+.7*Z.zz()))*ht,w(it)+(Z.zz()-.5)*.6*de,(Z.zz()-.5)*14),bl(Dt*ht*.6,20,60)+Z.zz()*22,Ln[Lt.i],.9+Z.zz()*1.1)}}return Z.d},ke=xl(c);if(fe(ke,Ze-16,h+4),Ne)for(let Z=F;Z<=Ue;Z+=F)ke.linie(c.P(Ze+Z*ht,0),c.P(Ze+Z*ht,7/Ze),mi,.8),b("y"+Z,Tt(Ze+Z*ht,11/Ze),ie.zahl(Z),"summe mittig");for(let Z=T;Z<me;Z++){if(O[Z]==null)continue;let at=(w(Z)-i)*ne,it=(w(Z)-i)/de*7/y;Math.abs(Ze*Math.sin(at))>f/2+20||re(ke,p+(Ze-8)*Math.sin(at),g-(Ze-8)*Math.cos(at),p+(y+3)*Math.sin(it),g-(y+3)*Math.cos(it))}for(let Z=rt;Z<=ze;Z++){let at=e.REC0+Z*de,it=Ge(at)+vt,Lt=p+Ze*Math.sin(it),Dt=g-Ze*Math.cos(it);new Date(at).getUTCDay()===1&&Z<B&&Lt>-80&&!(Lt<420&&Dt>d-150&&!u)&&b("w"+Z,nt(Ze-13,at),(u?"":ie.wt(at)+" ")+ie.kurz(at),"achse leise")}if(be>=28)for(let Z=T;Z<=N;Z++)O[Z]!=null&&b("s"+Z,nt(ve(Z)+14+(Se.get(Z)||[]).length*He(Z),w(Z)),ie.zahl(O[Z]),"mitte ueber summe");let Ye=[];for(let Z=Math.max(T,e.besVon);Z<=N;Z++)je(Z)&&Ye.push(Z);let Be=0;for(let Z=e.besVon;Z<=N;Z++)je(Z)&&Be++;if(N>=0){Ye.length<=3&&Ye.forEach((it,Lt)=>b("fehlt"+(Lt||""),nt(Ze+Ue*ht+(u?30:44),w(it)),_("rad.fehlt",ie.kurz(e.REC0+it*de),u),"mitte ueber",{aus:[[0,-14],[0,14]]}));let Z=Math.max(N+1,e.besVon),at=me-1;Z<=at&&Xe(at)&&b("weg",Tt(Ze+Ue*ht+(u?24:30),(u?44:58)/Ze),_("rad.weg",ie.kurz(e.REC0+Z*de),at>Z?ie.kurz(e.REC0+at*de):"",u),"ueber",{aus:[[0,16],[0,40],[0,70],[0,110],[0,150]]})}else b("nix",Tt(Ze+(h-Ze)*.45,u?0:-50/Ze),_(te?"rad.nixNie":"rad.nix",u),u?"mitte mittig auflicht":"rechts mittig");x(te?_("rad.liesNie"):_("rad.liesBes",u||v,e.kornJe)+(Ye.length>3?" "+_("rad.liesFehlt",Ye.length):""));let mt=null,Ie=0,xt=Math.max(0,e.besVon,N-13);if(N>=0)for(let Z=xt;Z<=N;Z++)O[Z]!=null?mt=(mt||0)+O[Z]:Ie++;{let Z=Le.unter();b("fern",_t(Z[0],Z[1]),_("rad.fern",ie.zahl(L),L,u,l<0?"frueher":"uebrig"),"mitte leise",{aus:[[0,14],[0,-Le.R*Le.kipp*2-50]]})}return{name:t,lies:X,key:Fe,pose:c.pose,sperr:[Le.sperr],buehne:{kern:0,nebel:1.15,nebelMass:Le.ms,dunkel:0,ton:.3,fern:.9},neig:.12,zeichnung:se(Fe,le,ke,{dreh:vt}),marken:C,farbart:1,fluss:!1,nurName:!0,kopf:te?[_("rad.unbekannt"),_("rad.kopfNie")]:mt==null?["?",_("rad.kopfJetztUnbekannt")]:[ie.zahl(mt),_("rad.kopfBes",N-xt+1,ie.kurz(e.REC0+N*de),W,Ie)],stern:Z=>{if(!he(Z))return Z.t>=e.REC0+B*de?null:Le.stern(Z,l<0||Z.repo===l?.5:.26);let at=Math.floor((Z.t-e.REC0)/de);return[...nt(ve(at)+12+Z._bj*He(at),w(at),(Z.saat-.5)*3),1,1,0]},korn:Z=>l>=0&&Z.repo!==l||Z.tag>N||Z.tag<T?null:nt(Ze+(ee[Z.repo][Z.tag]+Yh(Z.saat*57.3)*e.bes[Z.repo][Z.tag])*ht,w(Z.tag)+(bd(Z.saat*37.1)+bd(Z.saat*61.7)-1)*J*1.25,(Yh(Z.saat*91.7)-.5)*12),namen:Z=>{if(N<0||l>=0||u)return null;let at=N;for(;at>0&&O[at]==null;)at--;let it=e.bes[Z.i][at]||0;return it*ht>24?Tt(Ze+(ee[Z.i][at]+it/2)*ht,58/Ze):null},zeig:(Z,at)=>{if(N<0)return null;let it=U(Z,at),Lt=i+it.a/ne,Dt=Math.floor((Lt-e.REC0)/de);if(Dt<0||Dt>=me||it.r<Ze-24||it.r>h+30)return null;let un=e.REC0+Dt*de,pn=`${ie.wt(un)} ${ie.kurz(un)} · `,gn=_("rad.neueSterne",I(Dt));return{p:nt(ve(Dt)+2,w(Dt)),tag:Dt,html:pn+(un>i?_("rad.zeigZukunft"):`${O[Dt]!=null?_("rad.zeigBes",ie.zahl(O[Dt]),O[Dt]):Dt<e.besVon?_("rad.zeigVor"):Dt>N?_("rad.zeigWeg"):_("rad.zeigFehlt")} · ${gn}`)}},tabelle:()=>({titel:_("rad.tabBesTitel",W),kopf:_("rad.tabBesKopf"),zeilen:te?[]:Array.from({length:Math.min(21,B)},(Z,at)=>B-1-at).map(Z=>{let at=e.REC0+Z*de,it=at>i;return[`${ie.wt(at)} ${ie.tag(at)}`,O[Z]!=null?ie.zahl(O[Z]):it?_("rad.nochNicht"):Z<e.besVon?_("rad.tabVor"):Z>N?_("rad.tabWeg"):_("rad.tabFehlt"),it?_("rad.nochNicht"):ie.zahl(I(Z))]}),fuss:te?_("rad.tabBesNie"):_("rad.tabBesFuss",ie.tag(e.REC0+e.besVon*de),Be)})}}return null}var _l=t=>{let e=2166136261;for(let n of t)e=Math.imul(e^n.charCodeAt(0),16777619);return(e>>>0).toString(36)},yl=t=>t?Date.parse(t.length===10?t+"T00:00:00Z":t):null;function _d(t){let e=(t.roh.publications||[]).filter(a=>t.namen.has(a.repo)).map(a=>{let o=yl(a.published_at),l=yl(a.found_at);return{id:_l(a.repo+"|"+a.url),repo:t.repos[t.namen.get(a.repo)].name,ri:t.namen.get(a.repo),title:bn(a.title),rohTitel:a.title,url:er(a.url),source:a.source,published_at:o,dated:a.dated,reach:a.reach,comments:a.comments,author:a.author||null,name:a.source==="website"&&a.site?bn(a.site):null,rohName:a.source==="website"&&a.site?a.site:null,fundBekannt:l!=null,gefunden:l??o??-1/0,verlauf:(a.history||[]).map(c=>({...c,ab:yl(c.from)}))}}),n=(t.roh.releases||[]).filter(a=>t.namen.has(a.repo)&&a.published_at).map(a=>({repo:t.repos[t.namen.get(a.repo)].name,name:bn(a.tag),t:yl(a.published_at)})),i=e.filter(a=>a.fundBekannt).map(a=>a.gefunden),s=i.length?Math.min(...i):null;function r(a){let o=Math.floor(a/de),l=t.bekanntBis(a),c=n.filter(d=>d.t<=a),f=e.filter(d=>d.gefunden<=a).map(d=>{let u=d.verlauf[0]||null;for(let g of d.verlauf)g.ab<=a&&(u=g);let p={...d,visitors_sent_14d:u?u.visitors_sent_14d:null,verdict:u?u.verdict:"undated",visitors:u?u.visitors:null,stars:u?u.stars:null,curve:u?u.curve:null,also:u?u.also:0};return u&&u.series&&(p.reihen={besucher:u.series.visitors,sterne:u.series.stars}),p});return{T:a,ende:o,bekanntBis:l,liste:f,releases:c,sucheAb:s}}return{roh:e,releases:n,stand:r,T_START:s}}var Gb=`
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
  if(aDat.x<=.001||uA<=.001||a.w<=0.||b.w<=0.) gl_Position=vec4(2.,2.,2.,1.); }`,Wb=`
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
  gl_FragColor=vec4((vec3(1.,.92,.78)*I+vec3(.45,.62,1.)*schweif*.22)*uA*(vDat.w<0.?.2:1.+.35*vDat.w),1.); }`,qb="attribute vec3 aC; varying vec3 vC; void main(){ vC=aC; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",Xb="varying vec3 vC; uniform float uA; void main(){ gl_FragColor=vec4(vC*uA,1.); }";function wd(t,e){let n={blending:Yi,depthTest:!1,depthWrite:!1,transparent:!0},i={uRes:{value:new Jt(1,1)},uDpr:{value:1},uA:{value:0},uNow:{value:0}},s=new us;s.setAttribute("position",new mn(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),s.setIndex([0,1,2,0,2,3]);let r=new Yn(new Float32Array(e*3),3),a=new Yn(new Float32Array(e*3),3),o=new Yn(new Float32Array(e*4),4);for(let h of[r,a,o])h.setUsage(ll);s.setAttribute("aKopf",r),s.setAttribute("aEnde",a),s.setAttribute("aDat",o),s.instanceCount=0;let l=new wn(s,new sn({vertexShader:Gb,fragmentShader:Wb,uniforms:i,...n}));l.frustumCulled=!1,l.renderOrder=11;let c=9e3,f=new yn,d=new mn(new Float32Array(c*3),3),u=new mn(new Float32Array(c*3),3);d.setUsage(ll),u.setUsage(ll),f.setAttribute("position",d),f.setAttribute("aC",u),f.setDrawRange(0,0);let p=new hs(f,new sn({vertexShader:qb,fragmentShader:Xb,uniforms:{uA:i.uA},...n}));p.frustumCulled=!1,p.renderOrder=8;let g=new bi;g.add(p,l),g.visible=!1,t.szene.add(g);let y=new Jt,m=0;return{sichtbar(h){g.visible=h},beginn(){m=0},linie(h,C,E=1,M=E){if(m+2>c)return;d.array.set(h,m*3),d.array.set(C,m*3+3);let W=u.array,P=m*3;W[P]=W[P+1]=E*.92,W[P+2]=E,W[P+3]=W[P+4]=M*.92,W[P+5]=M,m+=2},strich(h,C,E=1,M=12,W=E){for(let P=0;P<M;P+=2){let X=P/M,x=(P+1)/M,v=E+(W-E)*X;this.linie([h[0]+(C[0]-h[0])*X,h[1]+(C[1]-h[1])*X,h[2]+(C[2]-h[2])*X],[h[0]+(C[0]-h[0])*x,h[1]+(C[1]-h[1])*x,h[2]+(C[2]-h[2])*x],v)}},setze(h,C,E){t.renderer.getDrawingBufferSize(y),i.uRes.value.copy(y),i.uDpr.value=t.renderer.getPixelRatio(),i.uA.value=C,i.uNow.value=E;let M=0;for(let W of h)!(W.licht>0)||M>=e||(r.array.set(W.ort,M*3),a.array.set(W.schein,M*3),o.array.set([W.licht,W.weich?1:0,W.saat,W.matt?-1:W.hi],M*4),M++);s.instanceCount=M,r.needsUpdate=a.needsUpdate=o.needsUpdate=!0,f.setDrawRange(0,m),d.needsUpdate=u.needsUpdate=!0}}}function jh(t,e=.4,n=!1){let i='fill="none" stroke="#fff" stroke-width="1.3"',s=n?'<circle r="6.3" fill="#000" opacity=".5"/>':"";if(t==="clear")return`<circle r="${n?3.3:4.7}" fill="#fff"/>`;if(t==="shared")return n?'<circle r="3.3" fill="#fff"/>':`<circle cx="-1.5" cy="1.2" r="4" fill="#fff"/><circle cx="4.5" cy="-3.9" r="2.2" ${i}/>`;if(t==="none")return s+`<circle r="4.3" ${i}/>`;if(t==="early"){let r=Math.max(.08,Math.min(.92,e))*6.2831853,a=4.6*Math.sin(r),o=-4.6*Math.cos(r);return s+`<circle r="4.6" ${i}/><path d="M0,0V-4.6A4.6,4.6 0 ${r>Math.PI?1:0} 1 ${a.toFixed(2)},${o.toFixed(2)}Z" fill="#fff"/>`}return t==="no_baseline"?s+`<circle r="4.7" ${i} stroke-dasharray="2.5 2.42"/>`:s+`<path d="M0,-5.8L5.8,0L0,5.8L-5.8,0Z" ${i} stroke-dasharray="2.4 1.7"/>`}var Oa=(t,e)=>`<svg viewBox="-9 -9 18 18" aria-hidden="true">${jh(t,e)}</svg>`,Qh=t=>`<svg viewBox="-6 -6 12 12" aria-hidden="true">${t===1?'<circle r="4" fill="#fff"/>':t===2?'<circle cx="-1" cy=".8" r="3.3" fill="#fff"/><circle cx="3.2" cy="-3" r="1.7" fill="none" stroke="#fff" stroke-width="1"/>':'<circle r="3.4" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1"/>'}</svg>`;var Md=`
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
`;var eu=6.2831853,Ai=(t,e,n)=>Math.min(n,Math.max(e,t)),la=t=>t-Math.floor(t),Vn=t=>Math.floor(t/de),ft=(t,e,n)=>{let i=document.createElement(t);return e&&(i.className=e),n!=null&&(i.textContent=n),i},Ni=(t,e)=>{let n=ft("button",t,e);return n.type="button",n},ds=(t,e)=>{t.textContent="";for(let n of e)if(n.b!=null)t.append(ft("b","",n.b));else if(n.i!=null){let i=ft("i");i.style.setProperty("--c",n.i),t.append(i)}else n.br?t.append(ft("br")):t.append(n.t);return t},Zb=t=>t.map(e=>e.b??e.t??(e.br?" ":"")).join(""),oi=(t,...e)=>{let n=_(t,...e);return Array.isArray(n)?n:[{t:n}]},$a=["clear","shared","early","none","no_baseline","undated"],Sd={clear:"gestuetzt",shared:"wahrscheinlich",early:"offen"},Ps=t=>{let e=_("erw.urteil");return e[t]||e.undated},Kb=["github","hackernews","website","x","reddit","youtube","linkedin"],Ha=(t,e=36)=>{let n=[...String(t)];return n.length>e?n.slice(0,e-1).join("")+"…":String(t)};function Yb(t,e,n,i,s,r,a=1.05){let o=Math.max(80,t-r.l-r.r),l=Math.max(60,e-r.t-r.b);return{dist:e/(2*Math.tan(n*Math.PI/360))*Math.max(i/(o/2),s/(l/2))*a,sx:(r.l+o/2-t/2)/t,sy:(r.t+l/2-e/2)/e,fov:n}}function Ed(t){let e="",n=[];if(t.url)try{let a=new URL(t.url);e=a.hostname.replace(/^www\./,""),n=a.pathname.split("/").filter(Boolean)}catch{}let i=_("quelle."+(Kb.includes(t.source)?t.source:"website"));if(t.source==="github")return{key:t.url||t.id,name:t.rohName||String(t.rohTitel||"").split("/").pop()||e||i,art:i};let s=t.author||(n[1]==="status"&&n[0]!=="i"?n[0]:""),r=t.source==="reddit"?n.slice(0,2).join("/"):t.source==="x"?s?"@"+s:"":t.source==="youtube"&&n[0]||"";return{key:t.url?e+"/"+r:t.id,name:t.rohName||(t.source==="website"?e||i:i+(r?" · "+r:"")),art:i}}function Td(t){let{D:e,S:n,himmel:i,ruhig:s}=t,r=e.ereignis,a=_d(e),o=S=>document.getElementById(S),l={modus:"liste",urteil:null,sort:"datum",wahl:null,hover:null,gross:!1,filter:!1};document.head.append(Object.assign(ft("style"),{textContent:Md}));let c=S=>e.repos[S].privat?" · "+_("haupt.privat"):"",f=S=>e.repos[S].kurzRoh+c(S),d=S=>_("erw.reich."+(S.source==="github"?"github":S.source==="x"?"x":"punkte"),S.reach),u=new Map((e.roh.releases||[]).map(S=>[bn(S.tag),String(S.tag)])),p=()=>!!I&&I.sucheAb!=null&&I.T<I.sucheAb&&!U.length,g=26,y=100,m=113,h=150,C=.8,E=g/e.radius(e.REC0),M=S=>S>=e.REC0?g+Math.min(1.03,(S-e.REC0)/Math.max(1,Un-e.REC0))*(y-g):e.radius(S)*E,W=(S,k)=>k>=g?e.winkel(S,g/E)+C*Math.log(k/g):e.winkel(S,k/E),P=(S,k,q=0,V=0)=>{let j=W(S,k)+q/Math.max(k,8);return[k*Math.cos(j),V,k*Math.sin(j)]},X=S=>M(Ai(S,e.REC0,Un)),x=S=>X(S)+13,v=e.repos.map(S=>{let k=e.bes[S.i].filter(q=>q!=null);return .7+1.7*.42*Math.sqrt(k.reduce((q,V)=>q+V,0)/Math.max(1,k.length))}),b=new Map,A=new Map;{let S=[];for(let q of e.repos){let V=a.roh.filter(Ce=>Ce.ri===q.i),j=V.filter(Ce=>Ce.published_at!=null).sort((Ce,Te)=>Ce.published_at-Te.published_at),xe=V.filter(Ce=>Ce.published_at==null);j.forEach((Ce,Te)=>{let st=M(Ce.published_at),Oe=st<g,Rt=Oe?3.4:v[q.i]+4.6,Ke=Oe?3.2:5.6,qe=Oe?4.4:7.4,Ve=null,St=1;for(let ct=0;ct<5&&!Ve;ct++)for(let dt of(Te+ct)%2?[-1,1]:[1,-1]){let Nt=P(q,st,dt*(Rt+ct*Ke),.6);if(S.every(dn=>Math.hypot(dn[0]-Nt[0],dn[2]-Nt[2])>=qe)){Ve=Nt,St=dt;break}}Ve=Ve||P(q,st,Rt,.6),S.push(Ve),b.set(Ce.id,{ziel:Ve,fuss:P(q,st),R:st,seite:St,r:q})}),xe.forEach((Ce,Te)=>{let st=W(q,y)+.12+(Te-(xe.length-1)/2)*.09,Oe=[m*Math.cos(st),.6,m*Math.sin(st)];S.push(Oe),b.set(Ce.id,{ziel:Oe,fuss:null,R:m,seite:1,r:q,undatiert:!0,w:st})})}for(let q of a.roh){let V=Ed(q),j=A.get(V.key);j||A.set(V.key,j={...V,ids:[],sx:0,sz:0}),j.ids.push(q.id);let xe=b.get(q.id).ziel,Ce=Math.hypot(xe[0],xe[2])||1;j.sx+=xe[0]/Ce,j.sz+=xe[2]/Ce}let k=[...A.values()];for(let q of k){let V=b.get(q.ids[0]).ziel;q.w=Math.hypot(q.sx,q.sz)>.35*q.ids.length?Math.atan2(q.sz,q.sx):Math.atan2(V[2],V[0])+.6}for(let q=0;q<40;q++){k.sort((V,j)=>V.w-j.w);for(let V=0;V<k.length;V++){let j=k[V],xe=k[(V+1)%k.length],Ce=V===k.length-1?xe.w+eu-j.w:xe.w-j.w;Ce<.3&&(j.w-=(.3-Ce)/2,xe.w+=(.3-Ce)/2)}}k.forEach((q,V)=>{q.pos=[h*Math.cos(q.w),30+V%3*9,h*Math.sin(q.w)]})}let I=null,U=[],se=new Map,fe=[],re="",Ae=(S,k)=>S.published_at==null?_("erw.ohneDatum"):S.dated==="exact"&&k-S.published_at<2*de?`${ie.wt(S.published_at)} ${ie.uhr(S.published_at)}`:S.published_at<e.REC0||k-S.published_at>300*de?ie.tag(S.published_at):`${ie.wt(S.published_at)} ${ie.kurz(S.published_at)}`;function N(S,k){let q=S.verdict,V=S.stars,j=S.visitors;if(q==="undated"||S.published_at==null)return{teile:oi("erw.wUndatiert"),kurz:_("erw.ohneDatum")};if(q==="early"){let Te=ie.dauer(Math.max(0,k-S.published_at)/de);return{teile:oi("erw.wFrueh",Te),kurz:_("erw.kFrueh",Te)}}if(q==="no_baseline")return{teile:oi("erw.wOhneVergleich"),kurz:_("erw.kOhneVergleich")};let xe=[];if(V&&V.clear&&xe.push(_("erw.plusSterne",V.extra)),j&&j.clear&&xe.push(_("erw.plusBesucher",j.extra)),q!=="clear"&&q!=="shared"||!xe.length)return{teile:oi("erw.wKein",j&&j.extra>=10?j.extra:null),kurz:_("erw.kKein")};let Ce=Math.max(V&&V.clear?V.days:0,j&&j.clear?j.days:0);return{teile:oi("erw.wAnstieg",xe,Ce,q==="shared"?"shared":!(V&&V.clear)&&V?"sterne":!(j&&j.clear)&&j?"besucher":"",S.also),kurz:xe.join(", ")}}function B(S){I&&I.T===S||(I=a.stand(S),U=I.liste.map(k=>{let q=Ed(k),V=b.get(k.id),j=N(k,S),Ce=k.verdict==="clear"||k.verdict==="shared"?Ai(Math.sqrt((k.stars&&k.stars.clear?Math.max(0,k.stars.extra):0)/6+(k.visitors&&k.visitors.clear?Math.max(0,k.visitors.extra):0)/95),.5,1.9):0;return{id:k.id,m:k,q,k:V,repoT:f(k.ri),quelle:A.get(q.key),worte:j.teile,kurz:j.kurz,licht:Ce,weich:k.verdict==="shared",datum:Ae(k,S),anteil:k.published_at!=null?Ai((S-k.published_at)/(2*de),0,1):0}}),se=new Map(U.map(k=>[k.id,k])),l.wahl&&!se.has(l.wahl)&&(l.wahl=null),fe=e.repos.map(k=>{let q=U.filter(qe=>qe.m.ri===k.i),V=q.filter(qe=>qe.licht>0),j=V.filter(qe=>qe.m.stars&&qe.m.stars.clear),xe=V.filter(qe=>qe.m.visitors&&qe.m.visitors.clear),Ce=k.sterne.filter(qe=>qe.t>=e.REC0&&qe.t<=S),Te=Ce.map(qe=>{let Ve=Vn(qe.t),St=j.filter(ct=>Ve>=Vn(ct.m.published_at)&&Ve<=Vn(ct.m.published_at)+6);return St.length?St.length===1&&St[0].m.verdict==="clear"?1:2:0}),st=new Map;for(let qe of xe.sort((Ve,St)=>Ve.m.published_at-St.m.published_at)){let Ve=Vn(qe.m.published_at)-Vn(e.REC0),St=qe.m.reihen&&qe.m.reihen.besucher;for(let ct=Ve;ct<=Ve+6;ct++){let dt=St?St[7+ct-Ve]:ct>=0&&ct<e.RECN&&ct<=I.bekanntBis?e.bes[k.i][ct]:null;if(dt==null)continue;let Nt=te(st,ct,qe.m.visitors.before_per_day);Nt.v=dt,Nt.n++,Nt.gem=Nt.gem||qe.m.verdict==="shared"}}let Oe=0,Rt=!1,Ke=!1;for(let qe of st.values())Oe+=qe.v-qe.basis,qe.n>1&&(Rt=!0),qe.gem&&(Ke=!0);return{r:k,erw:q,neu:Ce.length,punkte:Te,einzeln:Te.filter(qe=>qe===1).length,geteilt:Te.filter(qe=>qe===2).length,rest:Te.filter(qe=>qe===0).length,bes:Math.round(Oe),besN:xe.length,besRoh:xe.reduce((qe,Ve)=>qe+Ve.m.visitors.extra,0),doppelt:Rt,gem:Ke,cs:j}}),re=U.map(k=>k.id+k.m.verdict+k.kurz+k.datum+(k.m.visitors_sent_14d??"")).join("|")+"#"+I.bekanntBis+"#"+fe.map(k=>k.neu).join(","))}let te=(S,k,q)=>{let V=S.get(k);return V||S.set(k,V={basis:q,n:0,gem:!1}),V},ae=S=>(n.repo<0||S.m.ri===n.repo)&&(!l.urteil||S.m.verdict===l.urteil);function O(){let S=U.filter(ae);return l.sort==="wirkung"?S.sort((k,q)=>$a.indexOf(k.m.verdict)-$a.indexOf(q.m.verdict)||q.licht-k.licht||(q.m.published_at||0)-(k.m.published_at||0)):S.sort((k,q)=>(k.m.published_at==null)-(q.m.published_at==null)||(q.m.published_at||0)-(k.m.published_at||0)||k.m.ri-q.m.ri),S}function me(){if(!I)return[];if(p())return oi("erw.fazitVor",ie.tag(I.sucheAb));if(!U.length)return oi(a.roh.length?"erw.fazitNichtsDann":"erw.fazitNichts");let S=U.filter(Te=>n.repo<0||Te.m.ri===n.repo);if(!S.length)return oi("erw.fazitRepoLeer");if(!S.some(Te=>Te.m.verdict==="clear"||Te.m.verdict==="shared"||Te.m.verdict==="none"))return oi("erw.fazitKeinVergleich");let k=S.filter(Te=>Te.m.verdict==="clear").sort((Te,st)=>st.licht-Te.licht),q=S.filter(Te=>Te.m.verdict==="shared").length,V=S.filter(Te=>Te.m.verdict==="none"),j=Te=>[{b:Te.q.name},...n.repo<0&&!D?[{t:_("erw.bei",Te.repoT)}]:[]],xe=!D&&k.length>1,Ce=k.length?oi("erw.fazitKlar",j(k[0]),xe?j(k[1]):null,k.length-(xe?2:1),D):oi("erw.fazitKeinKlar",q>0,D);if(D)return Ce;if(q&&Ce.push({t:" "},...oi("erw.fazitGeteilt",q,k.length>0)),V.length){let Te=Oe=>Oe&&Oe.m.reach>=1e3?d(Oe.m):null,st=V.filter(Oe=>Oe.m.reach).sort((Oe,Rt)=>Rt.m.reach-Oe.m.reach)[0];Ce.push({t:" "},...V.length===1?oi("erw.fazitOhne1",V[0].q.name,Te(V[0])):oi("erw.fazitOhneN",V.length,Te(st)?st.q.name:null,Te(st)))}return Ce}let $=ft("section"),pe=ft("aside"),Ne=document.createElementNS("http://www.w3.org/2000/svg","svg"),Ue=ft("div");$.id="erw",$.setAttribute("aria-label",_("haupt.ansicht").erw),pe.id="erw-links",pe.setAttribute("aria-label",_("erw.links")),Ne.id="erw-himmel",Ne.setAttribute("aria-hidden","true"),Ue.id="erw-schrift",Ue.setAttribute("aria-hidden","true");let je=ft("div");je.id="erw-decke",je.setAttribute("aria-hidden","true");let Xe=ft("div","r"),Ze=ft("div","o"),ht=ft("div","u");je.append(Xe,Ze,ht),o("jahr").after(Ne,Ue,je),o("ansichten").after($),o("anker").after(pe);let yt=S=>r.da&&S.url&&S.ri===r.repo&&r.kand.find(k=>er(k.url)===S.url)||null,Ot=r.da?r.kand.map(S=>[S.id,a.roh.find(k=>yt(k)===S)]).filter(S=>S[1]):[],ne=(S,k)=>{let q=Ot.filter(j=>j[1].gefunden<=k),V=q.find(j=>j[0]===S)||q[0];return V?V[1].id:null},It=r.da?Ni("",""):null,vt=0;It&&(It.id="erw-weiter",It.hidden=!0,o("anker").append(It),It.addEventListener("click",()=>{l.wahl=ne(n.kandidat,t.ring.Z.T),l.modus="liste",l.urteil=null,n.ansicht="erw",n.stern=null,rt="",t.zeige()}));let Ge=S=>{let k=yt(S);n.ansicht="himmel",n.nah=!0,n.stern=null,n.repo=-1,k&&(n.kandidat=k.id),l.wahl=null,t.zeige()},nt=S=>r.da&&S.ri===r.repo&&S.published_at!=null&&!!I&&!!r.lage(I.T)&&Vn(r.tag)-Vn(S.published_at)>=0&&Vn(r.tag)-Vn(S.published_at)<=6,Tt=ft("div","erw-kopf"),_t=ft("div","erw-filter"),z=ft("div","erw-lauf");_t.hidden=!0,z.tabIndex=-1,$.append(Tt,z);let w=new Map,J=document.createElementNS(Ne.namespaceURI,"path");J.setAttribute("class","weg"),Ne.append(J);for(let S of a.roh){let k=document.createElementNS(Ne.namespaceURI,"g");k.setAttribute("class","k"),k.style.display="none",Ne.append(k),w.set(S.id,{g:k,sig:""})}let be=i?wd(i,Math.max(1,a.roh.length)):null;function Le(S,k,q,V){let j=S.m,xe=j.curve;if(!xe)return`<svg class="kurve" width="${k}" height="${q}" viewBox="0 0 ${k} ${q}" aria-hidden="true"><rect class="leer" x=".5" y="3.5" width="${k-1}" height="${q-7}"/></svg>`;let Ce=xe.values,Te=Math.max(1,...Ce.map(Ve=>Ve||0)),st=Ve=>2+Ve*(k-4)/14,Oe=Ve=>q-2-Ve/Te*(q-(V?20:5)),Rt=xe.of==="visitors"?j.visitors:j.stars,Ke=`<line class="grund" x1="0" y1="${q-1.5}" x2="${k}" y2="${q-1.5}"/>`;if(Ce.slice(0,7).filter(Ve=>Ve!=null).length<4&&(Ke+=`<rect class="leer" x=".5" y="${V?12.5:2.5}" width="${(st(6.5)-1).toFixed(1)}" height="${q-(V?16:6)}"/>`),Rt&&(Ke+=`<line class="mittel" x1="0" y1="${Oe(Rt.before_per_day).toFixed(1)}" x2="${k}" y2="${Oe(Rt.before_per_day).toFixed(1)}"/>`),Ke+=`<line class="tag" x1="${st(7)}" y1="${V?10:0}" x2="${st(7)}" y2="${q-1}"/>`,xe.of==="stars"){let Ve=Math.max(2,(k-4)/15-2);Ce.forEach((St,ct)=>{St&&(Ke+=`<rect class="${ct<7?"bv":"bn"}" x="${(st(ct)-Ve/2).toFixed(1)}" y="${Oe(St).toFixed(1)}" width="${Ve.toFixed(1)}" height="${(q-2-Oe(St)).toFixed(1)}"/>`)})}else for(let[Ve,St,ct]of[[0,7,"v"],[7,14,"n"]]){let dt="",Nt=!1;for(let dn=Ve;dn<=St;dn++){if(Ce[dn]==null){Nt=!1;continue}dt+=`${Nt?"L":"M"}${st(dn).toFixed(1)},${Oe(Ce[dn]).toFixed(1)}`,Nt=!0}dt&&(Ke+=`<path class="${ct}" d="${dt}"/>`)}if(V){let Ve=Vn(j.published_at)*de;Ke+=`<text x="0" y="9">${ie.kurz(Ve-7*de)}</text><text class="h" x="${st(7)}" y="9" text-anchor="middle">${ie.kurz(Ve)}</text><text x="${k}" y="9" text-anchor="end">${ie.kurz(Ve+7*de)}</text>`,xe.of==="visitors"&&j.reihen&&j.reihen.sterne&&j.reihen.sterne.forEach((St,ct)=>{for(let dt=0;dt<Math.min(St||0,9);dt++)Ke+=`<circle class="bn" cx="${st(ct).toFixed(1)}" cy="${(q-6-dt*5).toFixed(1)}" r="1.7"/>`});for(let St of T(S)){let ct=Vn(St.t)-Vn(j.published_at)+7,dt=st(ct);Ke+=`<path class="kerbe" d="M${(dt-4).toFixed(1)},${q+2}L${dt.toFixed(1)},${q+8}L${(dt+4).toFixed(1)},${q+2}"/>`}}return`<svg class="kurve" width="${k}" height="${q}" viewBox="0 0 ${k} ${q}" aria-hidden="true">${Ke}</svg>`}function T(S){let k=S.m;if(k.published_at==null)return[];let q=Vn(k.published_at),V=j=>Vn(j)-q>=-3&&Vn(j)-q<=6;return[...U.filter(j=>j.m.ri===k.ri&&j.id!==S.id&&j.m.published_at!=null&&V(j.m.published_at)).map(j=>({t:j.m.published_at,e:j,name:j.q.name})),...I.releases.filter(j=>j.repo===k.repo&&V(j.t)).map(j=>({t:j.t,name:_("erw.release",u.get(j.name)||"")}))].sort((j,xe)=>j.t-xe.t)}function Q(S){let k=ft("ul","erw-zeichen");for(let q of $a){let V=Ps(q),j=U.filter(Te=>(n.repo<0||Te.m.ri===n.repo)&&Te.m.verdict===q).length,xe=Ni(j?"":"leer");xe.dataset.urteil=q,xe.setAttribute("aria-pressed",String(l.urteil===q)),xe.title=V.lang+": "+V.warum,xe.setAttribute("aria-label",_("erw.zeichenAria",V.wort,j,V.lang)),xe.insertAdjacentHTML("beforeend",Oa(q)),xe.append(ft("b","",V.wort),ft("span","",String(j)));let Ce=ft("li");Ce.append(xe),k.append(Ce)}S.append(k)}function ge(S){let k=Ni("erw-z"+(ae(S)?"":" fern")),q=S.m;k.dataset.id=S.id,k.insertAdjacentHTML("beforeend",Oa(q.verdict,S.anteil).replace("<svg",'<svg class="z"'));let V=ft("span","n"),j=ft("span","r"),xe=ft("i");xe.style.setProperty("--c",ki(Ln[q.ri])),j.append(xe,S.repoT);let Ce=ft("b","",S.q.name);return Ce.dir="auto",V.append(Ce,j),k.append(V,ft("span","d",S.datum),ds(ft("span","w"),S.worte)),k.insertAdjacentHTML("beforeend",Le(S,92,26)),k.setAttribute("aria-label",`${S.q.name}, ${S.repoT}, ${S.datum}. ${Ps(q.verdict).lang}. ${Zb(S.worte)}`),k}function De(S){let k=S.m;return l.sort==="wirkung"?Ps(k.verdict).lang:k.published_at==null?_("erw.gruppeOhne"):k.published_at<e.REC0?_("erw.gruppeVor"):ie.monat(k.published_at)}let rt="",ze=!1,D=!1,ee=!1,G=!1;function K(){let S=[l.modus,l.urteil,l.sort,l.wahl,n.repo,l.filter,l.gross,ze,D,G,ee,re].join("§");if(S===rt)return;let k=rt.split("§").slice(0,4).join()===S.split("§").slice(0,4).join(),q=z.scrollTop,V=document.activeElement&&$.contains(document.activeElement)?document.activeElement.dataset.id||document.activeElement.dataset.f:null;rt=S;let j=O(),xe=l.wahl&&se.get(l.wahl);if(pe.textContent="",ze||(Q(pe),pe.append(ft("p","erw-lies",_("erw.lies")))),Tt.textContent="",z.textContent="",xe){let Ce=Ni("rueck",_("erw.zurListe"));Ce.dataset.f="liste";let Te=j.indexOf(xe),st=Ni("pfeil auf",""),Oe=Ni("pfeil ab","");st.append(ft("span","",_("erw.vorige"))),Oe.append(ft("span","",_("erw.naechste"))),st.setAttribute("aria-label",_("erw.vorigeLang")),Oe.setAttribute("aria-label",_("erw.naechsteLang")),st.dataset.f="vor",Oe.dataset.f="nach",st.disabled=Te<=0,Oe.disabled=Te<0||Te>=j.length-1,st.style.opacity=st.disabled?.4:1,Oe.style.opacity=Oe.disabled?.4:1,Tt.append(Ce,ft("span","weit"),st,Oe)}else{for(let[st,Oe,Rt]of[["liste",_("erw.liste"),j.length],["repos",_("erw.jeRepo"),null]]){let Ke=Ni("",Oe);Ke.dataset.f="modus-"+st,Ke.setAttribute("aria-pressed",String(l.modus===st)),Rt!=null&&Ke.append(ft("i","",String(Rt))),Tt.append(Ke)}Tt.append(ft("span","weit"));let Ce=[n.repo>=0?f(n.repo):null,l.urteil?Ps(l.urteil).wort:null,l.sort==="wirkung"?_("erw.nachWirkung"):null].filter(Boolean),Te=Ni("klapp",D?_("erw.filter",Ce.length):Ce.length?Ce.join(" · "):_("erw.filtern"));Te.dataset.f="filter",Te.setAttribute("aria-expanded",String(l.filter)),Tt.append(Te)}if(D){let Ce=Ni("klapp",l.gross?_("erw.himmelGroesser"):_("erw.listeGroesser"));Ce.dataset.f="gross",Ce.setAttribute("aria-expanded",String(l.gross)),Tt.append(Ce)}if(_t.textContent="",_t.hidden=!l.filter||!!xe,!_t.hidden){let Ce=(Te,st)=>{let Oe=ft("div","wahl");for(let[Rt,Ke,qe,Ve,St]of st){let ct=Ni("","");if(St&&ct.insertAdjacentHTML("beforeend",Oa(St).replace("<svg",'<svg style="width:16px;height:16px;vertical-align:-3px;margin-right:6px;overflow:visible"')),Ve){let dt=ft("i");dt.style.setProperty("--c",Ve),ct.append(dt)}ct.append(Ke),ct.dataset.f=Rt,ct.setAttribute("aria-pressed",String(qe)),Oe.append(ct)}_t.append(ft("h3","",Te),Oe)};Ce(_("erw.fRepo"),[["repo--1",_("erw.fAlle"),n.repo<0],...e.repos.filter(Te=>Te.start<=I.T).map(Te=>["repo-"+Te.i,f(Te.i),n.repo===Te.i,ki(Ln[Te.i])])]),ze&&Ce(_("erw.fWirkung"),[["urteil-",_("erw.fJede"),!l.urteil],...$a.map(Te=>["urteil-"+Te,Ps(Te).wort,l.urteil===Te,null,Te])]),Ce(_("erw.fSort"),[["sort-datum",_("erw.fDatum"),l.sort==="datum"],["sort-wirkung",_("erw.fNachWirkung"),l.sort==="wirkung"]])}if(_t.hidden||z.append(_t),xe)Se(xe);else if(l.modus==="repos")ve();else{!ee&&(!D||l.gross||it)&&z.append(ds(ft("p","fazit erw-summe"),me())),j.length||z.append(ft("p","erw-leer",p()?_("erw.leerVor",ie.tag(I.sucheAb)):U.length?_("erw.leerFilter"):I.sucheAb==null?`${ee||D&&!l.gross&&!it?_("erw.fazitNichts")+" ":""}${_("erw.leerSeitUnbekannt")}`:_("erw.leerNichts")));let Ce=ft("ol","erw-liste"),Te=null;for(let st of j){let Oe=De(st);Oe!==Te&&(Te=Oe,!D&&!G&&Ce.append(ft("li","erw-gruppe",Oe)));let Rt=ft("li");Rt.append(ge(st)),Ce.append(Rt)}z.append(Ce),ee&&j.length&&z.append(ds(ft("p","fazit erw-summe"),me()))}if(z.scrollTop=k?q:0,V){let Ce=$.querySelector(`[data-id="${V}"],[data-f="${V}"]`);Ce&&Ce.focus({preventScroll:!0})}}function Se(S){let k=S.m,q=ft("article","erw-d"),V=Ps(k.verdict);q.setAttribute("aria-label",_("erw.artikel",S.q.name,S.repoT));let j=ft("p","urteil");j.insertAdjacentHTML("beforeend",Oa(k.verdict,S.anteil));let xe=ft("u",Sd[k.verdict]?"st-"+Sd[k.verdict]:"",V.lang);xe.style.textDecoration="none",j.append(xe),q.append(j);let Ce=ft("h2","",S.q.name);Ce.tabIndex=-1,Ce.dir="auto",Ce.style.overflowWrap="anywhere",q.append(Ce);let Te=k.published_at==null?_("erw.woUnbekannt"):k.dated==="exact"?_("erw.woAm",ie.wt(k.published_at),ie.tag(k.published_at),ie.uhr(k.published_at),_("zeit.utc")):k.dated==="seen"?_("erw.woGesehen",ie.wt(k.published_at),ie.tag(k.published_at)):_("erw.woTag",ie.wt(k.published_at),ie.tag(k.published_at));q.append(ds(ft("p","wo"),_("erw.wo",{i:ki(Ln[k.ri])},S.repoT,Te)));let st=ft("p","titel",[S.q.art,k.reach!=null?d(k):null,k.comments?_("erw.kommentare",k.comments):null].filter(Boolean).join(" · "));if(st.style.overflowWrap="anywhere",k.rohTitel){let qe=ft("bdi","",k.rohTitel),Ve=qe;k.url&&(Ve=ft("a"),Ve.href=k.url,Ve.target="_blank",Ve.rel="noopener noreferrer",Ve.style.color="inherit",Ve.append(qe)),st.append(" · "+_("erw.zitatAuf"),Ve,_("erw.zitatZu"))}if(q.append(st),q.append(ds(ft("p","satz"),S.worte)),k.published_at!=null){q.append(ft("h3","",_("erw.hWoche")));let qe=ft("dl","erw-mass"),Ve=k.verdict==="early"?_("erw.wUnterwegs"):e.besBis<0?_("erw.wNichts"):k.published_at<e.REC0+(e.besVon+4)*de?_("erw.wVor",ie.tag(e.REC0+e.besVon*de)):_("erw.wWenige");for(let[dt,Nt,dn]of[[_("erw.besucherJeTag"),k.visitors,Ve],[_("erw.sterneJeTag"),k.stars,k.verdict==="early"?_("erw.wZweiTage"):_("erw.wWenige")]]){let ln=ft("dd");if(qe.append(ft("dt","",dt)),!Nt)ln.className="unb",ln.append(ft("u","",_("erw.unbekannt"))," "+dn);else{ln.append(ft("span","zf",ie.komma(Nt.before_per_day)),ft("span","pf"),ft("span","zf",ie.komma(Nt.after_per_day)));let et=ft("em");ds(et,_("erw.mass",`${Nt.extra>0?"+":Nt.extra<0?"−":"±"}${ie.zahl(Math.abs(Nt.extra))}`,Nt.days,Nt.clear)),ln.append(et)}qe.append(ln)}q.append(qe);let St=Math.max(240,Math.min(430,z.clientWidth-14)),ct=ft("div");ct.style.margin="18px 0 12px",ct.insertAdjacentHTML("beforeend",Le(S,St,78,!0)),q.append(ct),k.curve&&q.append(ft("p","nah",_("erw.kurveText",k.curve.of==="visitors",T(S).length>0,k.curve.values.slice(0,7).filter(dt=>dt!=null).length<4)))}let Oe=T(S);if(k.published_at!=null){q.append(ft("h3","",_("erw.hNah")));let qe=ft("ul");Oe.length||qe.append(ft("li","",k.also>0?_("erw.nahZaehlt",k.also):_("erw.nahKein")));for(let Ve of Oe){let St=ft("li");if(St.append(`${ie.wt(Ve.t)} ${ie.kurz(Ve.t)} · `),Ve.e){let ct=Ni("",Ve.name);ct.dataset.id=Ve.e.id,St.append(ct,` · ${Ps(Ve.e.m.verdict).wort}`)}else St.append(ft("b","",Ve.name));qe.append(St)}q.append(qe)}q.append(ft("h3","",_("erw.hNicht")));let Rt=ft("ul"),Ke=qe=>Rt.append(ft("li","",qe));k.visitors_sent_14d!=null?Ke(_("erw.nSchickte",S.q.name,k.visitors_sent_14d,S.repoT)):Ke(_("erw.nVonDort")),k.reach==null&&Ke(_("erw.nReichweite")),k.dated==="seen"&&Ke(_("erw.nEntstand"));{let qe=k.reihen&&k.reihen.besucher,Ve=-1;qe&&qe.forEach((St,ct)=>{St!=null&&(Ve=ct)}),k.published_at!=null&&Ve>=0&&Ve<13&&I.T-k.published_at<9*de&&Ke(_("erw.nUnterwegs",ie.kurz((Vn(k.published_at)+Ve-7)*de)))}if(Ke(_("erw.nWer")),q.append(Rt),nt(k)){let qe=r.lage(I.T),Ve=Ni("weg",_("erw.zumEreignis",qe.neu,ie.kurz(r.tag)));Ve.dataset.f="ereignis",q.append(Ve)}if(k.url){let qe=ft("p","verweis"),Ve=ft("span"),St=ft("a","",k.url);St.href=k.url,St.target="_blank",St.rel="noopener noreferrer",St.style.color="inherit",St.style.textDecoration="none",Ve.append(St),qe.append(_("erw.quelleZeile"),Ve),q.append(qe)}q.append(ft("p","nah",`${V.warum} ${_("erw.naehe")}`)),z.append(q)}function ve(){let S=fe.filter(xe=>xe.r.start<=I.T).sort((xe,Ce)=>Ce.einzeln+Ce.geteilt-xe.einzeln-xe.geteilt||Ce.bes-xe.bes||Ce.neu-xe.neu),k=xe=>S.reduce((Ce,Te)=>Ce+Te[xe],0),q=ft("div","erw-summe"),V=ie.tag(e.REC0);if(p()){z.append(ft("p","erw-leer",_("erw.reposVor",ie.tag(I.sucheAb))));return}if(!S.length){z.append(ft("p","erw-leer",_("haupt.keinRepo")));return}ds(q,_("erw.reposSumme",k("neu"),V,S.length,k("einzeln"),k("geteilt"),k("rest")));let j=ft("div","leg");for(let[xe,Ce]of[[1,_("erw.leg1")],[2,_("erw.leg2")],[0,_("erw.leg0")]]){let Te=ft("span");Te.insertAdjacentHTML("beforeend",Qh(xe)),Te.append(Ce),j.append(Te)}q.append(j),z.append(q);for(let xe of S){let Ce=Ni("erw-u"+(n.repo>=0&&n.repo!==xe.r.i?" fern":""));Ce.dataset.f="repo-"+xe.r.i,Ce.dataset.liste="1";let Te=ft("h3"),st=ft("i");st.style.setProperty("--c",ki(Ln[xe.r.i])),Te.append(st,f(xe.r.i),ft("em","",_("erw.nErw",xe.erw.length))),Ce.append(Te);let Oe=ft("div","punkte");Oe.insertAdjacentHTML("beforeend",[...xe.punkte].sort((qe,Ve)=>(Ve===1)-(qe===1)||Ve-qe).map(Qh).join("")),Ce.append(Oe);let Rt=oi("erw.jeNeu",xe.neu);if(!xe.neu)Rt=oi("erw.jeKeinStern",V);else if(!xe.einzeln&&!xe.geteilt)Rt.push({t:xe.erw.length?_("erw.jeKeinerNach"):_("erw.jeKeineErw")});else{let qe=[],Ve=xe.cs.find(St=>St.m.verdict==="clear")||xe.cs[0];if(xe.einzeln&&Ve&&qe.push(_("erw.jeEinzeln",xe.einzeln,Ve.q.name)),xe.geteilt){let St=[...new Set(xe.cs.map(ct=>ct.q.name))];qe.push(_("erw.jeGeteilt",xe.geteilt,St.slice(0,3),Math.max(0,St.length-3),Math.max(0,...xe.cs.map(ct=>ct.m.also||0))))}xe.rest&&qe.push(_("erw.jeRest",xe.rest)),Rt.push({t:qe.join(" ")})}Ce.append(ds(ft("p"),Rt));let Ke=xe.besN?[...oi("erw.besPlus",Math.max(0,xe.bes),xe.besN),...xe.doppelt?[{t:_("erw.besEinzeln",xe.besRoh)}]:[],...xe.gem?[{t:_("erw.besGemischt")}]:[]]:oi(xe.erw.length?"erw.besKein":"erw.besOhne");Ce.append(ds(ft("p"),Ke)),z.append(Ce)}}let He=()=>{rt="",t.zeige()};function F(S,k){if(l.wahl=S,l.hover=null,He(),k){let q=S?z.querySelector("h2"):z.querySelector(".erw-z");q&&q.focus({preventScroll:!0})}}function Fe(S){let k=O();if(!k.length)return;let q=l.wahl?k.findIndex(V=>V.id===l.wahl):S>0?-1:k.length;F(k[Ai(q+S,0,k.length-1)].id,$.contains(document.activeElement))}function he(S){let k=S.target.closest("button");if(!k)return;if(t.weck(),k.dataset.id)return F(k.dataset.id,!0);if(k.dataset.urteil)return l.urteil=l.urteil===k.dataset.urteil?null:k.dataset.urteil,l.modus="liste",l.wahl=null,He();let q=k.dataset.f;if(q){if(q==="ereignis"){let V=l.wahl&&se.get(l.wahl);V&&Ge(V.m);return}if(q==="liste"){let V=l.wahl;F(null);let j=V&&$.querySelector(`[data-id="${V}"]`);j&&(j.focus({preventScroll:!0}),j.scrollIntoView({block:"nearest"}))}else if(q==="vor"||q==="nach")Fe(q==="vor"?-1:1);else if(q.startsWith("modus-"))l.modus=q.slice(6),He();else if(q==="filter")l.filter=!l.filter,rt="",K();else if(q==="gross")l.gross=!l.gross,He();else if(q.startsWith("repo-")){let V=+q.slice(5);k.dataset.liste&&(l.modus="liste"),l.wahl=null,t.setzeRepo(n.repo===V&&!k.dataset.liste?-1:V)}else q.startsWith("urteil-")?(l.urteil=q.slice(7)||null,He()):q.startsWith("sort-")&&(l.sort=q.slice(5),He())}}$.addEventListener("click",he),pe.addEventListener("click",he);let L=0,le=new Set,ke=S=>{le.delete(S.pointerId)};$.addEventListener("pointerdown",S=>{S.pointerType==="touch"&&(le.add(S.pointerId),le.size>1&&(L=performance.now()))},!0);for(let S of["pointerup","pointercancel"])addEventListener(S,k=>{le.size>1&&(L=performance.now()),ke(k)},!0);$.addEventListener("click",S=>{performance.now()-L<600&&(S.stopPropagation(),S.preventDefault())},!0);let Ye=S=>{if(S.type==="pointerover"&&S.pointerType!=="mouse")return;let k=S.target.closest&&S.target.closest(".erw-z"),q=k?k.dataset.id:null;q!==l.hover&&(l.hover=q,t.weck())};z.addEventListener("pointerover",Ye),z.addEventListener("focusin",Ye),z.addEventListener("pointerleave",()=>{l.hover&&(l.hover=null,t.weck())}),z.addEventListener("focusout",()=>{l.hover&&(l.hover=null,t.weck())}),$.addEventListener("keydown",S=>{if(S.key!=="ArrowDown"&&S.key!=="ArrowUp"&&S.key!=="Home"&&S.key!=="End")return;let k=[...z.querySelectorAll(".erw-z,.erw-u")];if(l.wahl){(S.key==="ArrowDown"||S.key==="ArrowUp")&&(Fe(S.key==="ArrowUp"?-1:1),S.preventDefault(),S.stopPropagation());return}if(!k.length)return;let q=k.indexOf(document.activeElement),V=S.key==="Home"?0:S.key==="End"?k.length-1:Ai(q+(S.key==="ArrowUp"?-1:1),0,k.length-1);k[V].focus(),S.preventDefault(),S.stopPropagation()});let Be={l:0,t:0,r:1,b:1,W:1,H:1},mt="",Ie=[],xt=!1,Z=S=>Math.round(S)+"px",at=(S,k,q,V,j)=>Object.assign(S.style,{left:Z(k),top:Z(q),width:Z(Math.max(0,V-k)),height:Z(Math.max(0,j-q))}),it=!1,Lt=()=>{let S=z.querySelectorAll(".erw-z"),k=S[1]||S[0];return k?k.offsetTop+k.offsetHeight:0};function Dt(){let S=t.buehne();if(!S)return!1;let k=S.W,q=S.H;D=S.mobil,xt=S.flach;let V=!D&&xt&&q<=350,j=!D&&xt;(V!==G||j!==ee)&&(G=V,ee=j,rt="",K());let xe=S.kopf,Ce=S.nav,Te=S.uhr,st=S.quelle,Oe=S.werk,Rt=D||xt||k<1e3,Ke,qe=null,Ve;if(D){let dt=xe.b,Nt=S.frei.b,dn=Nt-dt,ln=z.querySelectorAll(".erw-z"),et=ln[1]||ln[0],Ut=Tt.offsetHeight+(et?et.offsetTop-z.offsetTop+et.offsetHeight:150)+24;{let Mn=z.querySelector(".fazit"),Nn=46,ei=z.querySelector(".erw-liste"),wi=Ut-(Mn&&ei?Math.max(0,ei.offsetTop-Mn.offsetTop):0),Di=!l.gross&&!l.wahl&&l.modus==="liste"&&ln.length>1&&dn-(wi+Nn)>=140;Di!==it&&(it=Di,rt="",K(),ln=z.querySelectorAll(".erw-z"),et=ln[1]||ln[0],Ut=Tt.offsetHeight+(et?et.offsetTop-z.offsetTop+et.offsetHeight:150)+24)}let Ft=Ai(Math.round(l.gross?dn-78:Math.max(Ut,dn*.5)),Math.min(150,dn-40),dn-(l.gross?40:92));Ke={l:0,r:k,t:Nt-Ft,b:Nt},Ve={l:4,r:k-4,t:dt+2,b:Ke.t-6}}else{let dt=Ce?Ce.r:k-30,Nt=Math.round(Ai(k*.31,Rt?290:360,450)),dn=dt-Nt,ln=Ft=>Ft&&Ft.l<dt&&Ft.r>dn,et=12,Ut=S.rad.y-14;for(let Ft of[Ce,Oe,st,Te])ln(Ft)&&(Ft.t>q/2?Ut=Math.min(Ut,Ft.t-8):et=Math.max(et,Ft.b));if(et+=4,Ke={l:dn,r:dt,t:et,b:Math.max(Ut,et+120)},!Rt){let Ft=(st?st.t:S.rad.y)-2,Mn=(Te?Te.l-26:Ke.l-30)-xe.l,Nn=Mn<396;pe.classList.toggle("schmal",Nn);let ei=pe.offsetHeight||98;qe={l:xe.l,r:xe.l+Ai(Mn,250,400),t:Ft-ei,b:Ft}}Ve={l:14,r:Ke.l-22,t:(xt?Math.max(xe.b,et):xe.b)+6,b:Math.min(S.frei.b,qe?qe.t:q)-10}}V&&(Ke.l=Math.min(Ke.l,xe.r+26),Ve.l=Ke.l+20,Ve.r=Ke.r-20,Ve.t=Ke.t+10,Ve.b=Ke.b-10),Ve.b<Ve.t+50&&(Ve.b=Ve.t+50),Ve.r<Ve.l+80&&(Ve.r=Ve.l+80),Ve.W=k,Ve.H=q;let St=[S.key,Rt,V,!D&&xt,l.gross,D&&Lt(),Ke.l,Ke.t,Ke.r,Ke.b,qe&&qe.t,qe&&qe.b,Ve.l,Ve.t,Ve.r,Ve.b].map(dt=>typeof dt=="number"?Math.round(dt):dt).join("|");if(Ie=[xe,Ce,Te,st,Oe].filter(Boolean).map(dt=>[dt.l-6,dt.t-2,dt.r+6,dt.b+2]),Ie.push([Ke.l-8,Ke.t,Ke.r+8,Ke.b]),qe&&Ie.push([qe.l-6,qe.t-4,qe.r+8,qe.b+6]),Ie.push([0,S.rad.zeiger-4,k,q]),St===mt)return!1;mt=St,Be=Ve,ze=Rt,document.body.classList.toggle("erw-quer",ee),document.body.classList.toggle("erw-eng",ze),document.body.classList.toggle("erw-hoch",D),document.body.classList.toggle("erw-ohne",G),at($,Ke.l,Ke.t,Ke.r,Ke.b),qe&&Object.assign(pe.style,{left:Z(qe.l),bottom:Z(q-qe.b),width:Z(qe.r-qe.l)});let ct=(dt,Nt,dn,ln,et)=>{dt.dataset.dicht=[Nt,dn,ln,et].map(Math.round).join(",")};if(D)at(Xe,0,0,0,0),at(Ze,0,0,0,0),at(ht,0,Ke.t-22,k,q),ct(ht,0,Ke.t,k,q),ct(Xe,0,0,0,0),ct(Ze,0,0,0,0);else if(G)at(Xe,-120,0,k,q),ct(Xe,0,0,k,q),at(Ze,0,0,0,0),at(ht,0,0,0,0),ct(Ze,0,0,0,0),ct(ht,0,0,0,0);else{at(Xe,Ke.l-110,0,k,q),ct(Xe,Ke.l-10,0,k,q);let dt=Ce?Math.min(Ce.l,Ke.l):Ke.l;at(Ze,dt-200,0,k,Ce?Ce.b+30:0),ct(Ze,dt-70,0,k,Ce?Ce.b+4:0),at(ht,0,Ve.b-8,k,q),ct(ht,0,Ve.b+30,k,q)}return!0}let un=r.da?e.repos[r.repo]:[...e.repos].sort((S,k)=>k.start-S.start||k.i-S.i)[0],pn=un?W(un,y)-.75:0,gn=3;function Xn(){let S={l:Be.l,r:Be.W-Be.r,t:Be.t,b:Be.H-Be.b+(D?4:16)},k=l.wahl&&se.get(l.wahl),q=D?40:30,V=[0,0,0],j,xe,Ce,Te,st=Be.r-Be.l,Oe=Be.b-Be.t;if(k){if(V=k.k.fuss||k.k.ziel,j=k.k.R<g?22:D?30:44,(D||xt)&&k.k.fuss){let Ke=k.k.fuss,qe=k.k.ziel,Ve=Math.hypot(Ke[0]-qe[0],Ke[2]-qe[2]);V=[(Ke[0]+qe[0])/2,0,(Ke[2]+qe[2])/2],j=Math.max(j,Ve/2+16)}Ce=D?1.08:.95,xe=Math.min(j*.5,j*Oe/st),Te=Math.atan2(V[2],V[0])-(k.k.undatiert?.15:.8)}else if(n.repo>=0){let Rt=P(e.repos[n.repo],72),Ke=D?4:8;j=(I?x(I.T):m)+(D?-9:1),Ce=Math.acos(Ai((Oe*j/st-Ke)/j,Math.cos(D?1.34:1.16),Math.cos(.72))),xe=j*Math.cos(Ce)+Ke,Te=Math.atan2(Rt[2],Rt[0])+.2}else{j=(I?x(I.T):m)+(D?-5:7);let Rt=D?4:8;Ce=Math.acos(Ai((Oe*j/st-Rt)/j,Math.cos(D?1.34:1.16),Math.cos(.72))),xe=j*Math.cos(Ce)+Rt,Te=pn}return gn=Math.min((Be.r-Be.l)/(2*j),(Be.b-Be.t)/(2*xe)),{az:Te,pol:Ce,x:V[0],y:k?1:0,z:V[2],...Yb(Be.W,Be.H,q,j,xe,S,k||n.repo>=0?1:1.05)}}function wt({T:S}){B(S),K(),Dt()&&(rt="",K());let k=[],q=[],V=[],j=[],xe=I.bekanntBis,Ce=n.repo,Te=(et,Ut,Ft,Mn=180)=>{for(let Nn=0;Nn<Mn;Nn++){if(Ft&&Nn%2)continue;let ei=Nn/Mn*eu,wi=(Nn+1)/Mn*eu;k.push(et*Math.cos(ei),0,et*Math.sin(ei),et*Math.cos(wi),0,et*Math.sin(wi)),q.push(.86*Ut,.9*Ut,Ut,.86*Ut,.9*Ut,Ut)}},st=[];if(S>=e.REC0){Te(g,.34),st.push({R:g,name:ie.kurz(e.REC0)});for(let et=e.REC0+de;et<=Math.min(S,Un);et+=de){let Ut=new Date(et);Ut.getUTCDate()===1?(Te(M(et),.17),st.push({R:M(et),name:Ut.getUTCMonth()===0?ie.monat(et):ie.kurz(et)})):Ut.getUTCDay()===1&&Te(M(et),.07)}if(Te(M(Math.min(S,Un)),.3),st.push({R:M(Math.min(S,Un)),name:ie.kurz(S),hell:!0}),e.repos.length){let et=Math.min(xe,e.RECN-1),Ut=-1,Ft=0;for(let Mn=Math.max(0,e.besVon);Mn<=et+1&&Ft<80;Mn++){let Nn=Mn<=et&&e.bes.every(ei=>ei[Mn]==null);Nn&&Ut<0&&(Ut=Mn),!Nn&&Ut>=0&&(Mn-Ut===1?Te(M(e.REC0+(Ut+.5)*de),.16,!0,240):(Te(M(e.REC0+Ut*de),.16,!0,240),Te(M(e.REC0+Mn*de),.16,!0,240)),Ft++,Ut=-1)}}}U.filter(et=>et.k.undatiert).length&&Te(x(S),.13,!0,200);let Rt=e.repos.map(()=>new Set);for(let et of U){if(!(et.licht>0))continue;let Ut=et.m,Ft=et.k.r,Mn=Vn(Ut.published_at),Nn=Math.max(Ut.stars&&Ut.stars.clear?Ut.stars.days:0,Ut.visitors&&Ut.visitors.clear?Ut.visitors.days:0),ei=M(Mn*de),wi=M((Mn+Nn)*de),Di=v[Ft.i]*1.25,Ri=8,ce=Ce>=0&&Ce!==Ft.i?.25:1;for(let Ee=Mn;Ee<Mn+Nn;Ee++)Rt[Ft.i].add(Ee);for(let Ee=0;Ee<Ri;Ee++){let gt=ei+(wi-ei)*Ee/Ri,pt=ei+(wi-ei)*(Ee+1)/Ri,Pt=et.licht*.05*ce*Math.min(1,Ee*2)*(1-Ee/Ri*.85),Bt=et.licht*.05*ce*(1-(Ee+1)/Ri*.85),Sn=Yt=>[Yt,Yt*.9,Yt*.72],nn=[0,0,0];for(let Yt of[-1,1]){let kn=P(Ft,gt),Ht=P(Ft,pt),ui=P(Ft,gt,Yt*Di*1.15),gi=P(Ft,pt,Yt*Di*1.15);V.push(...kn,...ui,...gi,...kn,...gi,...Ht),j.push(...Sn(Pt),...nn,...nn,...Sn(Pt),...nn,...Sn(Bt))}}}let Ke=U.filter(ae).length,qe=U.filter(et=>ae(et)&&et.m.verdict==="clear").length,Ve=new Set(U.map(et=>et.m.ri)).size,St=Ce>=0?e.repos[Ce].name+c(Ce):null,ct=l.urteil?Ps(l.urteil).wort:null,dt=p(),Nt=dt?_("erw.kopfVor"):D?_("erw.kopfHoch",Ke,St,ct,qe,U.filter(et=>ae(et)&&et.m.verdict==="shared").length):_("erw.kopfBreit",Ke,I.sucheAb!=null?ie.tag(I.sucheAb):null,St,Ve,ct,qe),dn=_("erw.unbekannt"),ln=et=>et?(et.extra>0?"+":et.extra<0?"−":"")+ie.zahl(Math.abs(et.extra)):dn;return{name:"erw",key:`erw|${xe}|${Math.floor(S/de)}|${[...Rt].map(et=>[...et].join(".")).join("/")}`,zeichnung:()=>({lp:k,lc:q,fp:V,fc:j}),marken:[],farbart:1,fluss:!1,namen:null,ringe:st,get pose(){return Xn()},buehne:{kern:.9,kernMass:E,nebel:1.4,nebelMass:E*1.7,dunkel:0,ton:.3,fern:.85,korn:.35,kornHell:.42,frei:!0},kopf:[dt?"?":ie.zahl(Ke),Nt],stern:et=>{if(et.t<e.REC0)return[et.pos[0]*E,et.pos[1]*E,et.pos[2]*E,.8,E*1.7];let Ut=e.repos[et.repo],Ft=P(Ut,M(et.t),Ai(et.quer*.28,-2.6,2.6)+(la(et.saat*13.7)-.5)*2.6,(et.saat-.5)*1.4);return[Ft[0],Ft[1],Ft[2],Rt[et.repo].has(Vn(et.t))?1.9:1.15,1.1]},korn:et=>{if(et.tag>xe)return null;let Ut=e.repos[et.repo],Ft=Math.max(.7,.42*Math.sqrt(e.bes[et.repo][et.tag]||0));return P(Ut,M(e.REC0+(et.tag+la(et.saat*57.3))*de),(la(et.saat*37.1)+la(et.saat*11.3)-1)*Ft*1.7,(la(et.saat*91.7)-.5)*1.6)},zeig:()=>null,zeiger:tt,tipp:ut,tabelle:()=>({titel:_("erw.tabTitel",ie.tag(S),St),kopf:_("erw.tabKopf"),zeilen:O().map(et=>[bn(et.q.name),et.m.repo+c(et.m.ri),et.m.published_at==null?dn:ie.tag(et.m.published_at),Ps(et.m.verdict).wort,ln(et.m.visitors),ln(et.m.stars),et.m.published_at==null?dn:ie.zahl(et.m.also||0),et.m.reach==null?dn:bn(d(et.m))]),fuss:_("erw.tabFuss")})}}let Wt=new Map,tn=new Map,fn=!0,Cn="",_n=[],R=[],ue=(S,k,q)=>[S[0]+(k[0]-S[0])*q,S[1]+(k[1]-S[1])*q,S[2]+(k[2]-S[2])*q];function Me(S,k){let q=n.ansicht==="erw",V=t.angewandt(),j=q&&V&&V.name==="erw",xe=i?i.morph():1,Ce=j?Ai((xe-.72)/.28,0,1)**2:0;if(document.body.classList.toggle("erw",q),document.body.classList.toggle("erw-da",q&&j&&xe>.86),It){let ce=t.ring.Z.T,Ee=n.ansicht==="himmel"&&n.nah&&!n.stern?r.lage(ce):null,gt=Ee&&Ee.stufe!=="offen"&&ce>=r.T_FUND?Ot.filter(pt=>pt[1].gefunden<=ce).length:0;It.hidden===gt>0&&(It.hidden=!gt),gt&&gt!==vt&&(vt=gt,It.textContent=_("erw.weiter",gt))}if(!q){if(Cn==="erw"){be&&be.sichtbar(!1);for(let ce of w.values())ce.g.style.display="none";Wt.clear(),fn=!0}Cn=n.ansicht;return}if(Cn="erw",Dt()&&(rt="",K(),t.stelle?t.stelle():i&&i.flieg(Xn(),s(),3.6)),!i||!I)return;R=V&&V.ringe?V.ringe:[],be.sichtbar(Ce>.001);let Te=l.wahl&&se.get(l.wahl),st=l.hover&&se.get(l.hover),Oe=Te||st,Rt=Te?Te.m.ri:n.repo;i.setzeWahl(j?Rt:-1),be.beginn();let Ke=[],qe=x(I.T);_n=[];for(let ce of U)ce.k.undatiert&&(ce.k.ziel=[qe*Math.cos(ce.k.w),.6,qe*Math.sin(ce.k.w)]);if(fn&&!s()&&xe<.9){let ce=[...U].sort((Ee,gt)=>(Ee.m.published_at||Ee.m.gefunden)-(gt.m.published_at||gt.m.gefunden));ce.forEach((Ee,gt)=>Wt.set(Ee.id,-.55-gt/Math.max(1,ce.length)*1.5))}for(let ce of U){let Ee=Wt.get(ce.id);Ee==null&&(Ee=fn||s()?1:0),(Ce>.5||Ee>=0)&&(Ee=Math.min(1,Ee+S/1.15)),Wt.set(ce.id,Ee);let gt=Math.max(0,Ee),pt=1-(1-gt)**3,Pt=ce.quelle.pos,Bt=ce.k,Sn=Math.hypot(Pt[0]-Bt.ziel[0],Pt[1]-Bt.ziel[1],Pt[2]-Bt.ziel[2])||1,nn=[(Pt[0]-Bt.ziel[0])/Sn,(Pt[1]-Bt.ziel[1])/Sn,(Pt[2]-Bt.ziel[2])/Sn],Yt=ce.m.verdict==="early",kn=Yt?[Bt.ziel[0]+nn[0]*(1-ce.anteil)*15,Bt.ziel[1]+nn[1]*(1-ce.anteil)*15,Bt.ziel[2]+nn[2]*(1-ce.anteil)*15]:Bt.ziel,Ht=ue(Pt,kn,pt),ui=Te&&Te!==ce&&Te.m.repo===ce.m.repo&&Te.m.published_at!=null&&ce.m.published_at!=null&&Vn(ce.m.published_at)-Vn(Te.m.published_at)>=-3&&Vn(ce.m.published_at)-Vn(Te.m.published_at)<=6,gi=Te?Te!==ce&&Te.quelle!==ce.quelle&&!ui:!ae(ce),gs=ce===Te?1:ce===st?.7:0,is=Oe&&Oe.quelle===ce.quelle,Ci=gi?.22:1,Sr=ce.m.reach?5+4.6*Math.log10(ce.m.reach):7,Y=ue(Ht,[Ht[0]+nn[0],Ht[1]+nn[1],Ht[2]+nn[2]],1.5),Re=[Ht[0]+nn[0]*Sr,Ht[1]+nn[1]*Sr,Ht[2]+nn[2]*Sr];if(Ee<=0){Ke.push({e:ce,ort:Ht,weg:!0,licht:0,schein:Ht,hi:0,matt:gi,saat:0});continue}if(Bt.undatiert||(ce.m.reach?be.linie(Y,Re,1.05*Ci,.1*Ci):be.strich(Y,Re,.8*Ci,8,.2*Ci)),Bt.fuss&&pt>.98){Yt?(be.strich(Ht,Bt.ziel,.5*Ci,10),be.strich(Bt.ziel,Bt.fuss,.3*Ci,6)):be.linie(Ht,Bt.fuss,.34*Ci,.16*Ci);let Je=Bt.r;be.linie(P(Je,Bt.R,-v[Je.i]*1.1),P(Je,Bt.R,v[Je.i]*1.1),(gs?.9:.5)*Ci)}is&&pt>.98&&be.strich(Bt.undatiert?Ht:Re,Pt,gs?.34:.2,Math.max(8,Math.round(Sn/3)));let _e=(6+12*ce.licht)*(1+5*(1-pt)),We={e:ce,ort:Ht,weg:Ee<=0,schein:[Ht[0]+nn[0]*_e,Ht[1]+nn[1]*_e,Ht[2]+nn[2]*_e],licht:Ee<=0?0:ce.licht*(gi?.5:1)*Ai(gn/2.3,.4,1),weich:ce.weich,saat:la(parseInt(ce.id,36)/977),hi:gs,matt:gi,fam:is};Ke.push(We)}let Ve=[],St=[];if(Te&&Te.k.fuss&&Te.k.R>=g){let ce=Te.k,Ee=ce.r,gt=Vn(Te.m.published_at),pt=-ce.seite,Pt=pt*(v[Ee.i]*1.15+1.8),Bt=Te.m.stars&&Te.m.stars.clear?Te.m.stars:Te.m.visitors||Te.m.stars,Sn=Bt?Bt.days:0,nn=Math.max(Vn(e.REC0),gt-7),Yt=Math.min(I.ende+1,gt+7),kn=(Ht,ui,gi)=>{let gs=Math.max(2,(ui-Ht)*2);for(let is=0;is<gs;is++)be.linie(P(Ee,M((Ht+(ui-Ht)*is/gs)*de),Pt),P(Ee,M((Ht+(ui-Ht)*(is+1)/gs)*de),Pt),gi)};nn<gt&&kn(nn,gt,.5),Yt>gt&&kn(gt,Math.min(Yt,gt+Math.max(Sn,1)),1.2);for(let Ht=nn;Ht<=Yt;Ht++){let ui=M(Ht*de),gi=Ht===gt?3.4:(Ht-gt)%7===0?2:1.1;be.linie(P(Ee,ui,Pt+(Ht===gt?-pt*1.4:0)),P(Ee,ui,Pt+pt*gi),Ht<gt?.5:Ht<=gt+Sn?1.2:.3)}Bt&&nn<gt&&Ve.push(["davor",P(Ee,M((nn+gt)/2*de),Pt+pt*3.6),Bt]),Bt&&Ve.push(["danach",P(Ee,M((gt+Math.max(1,Sn)/2)*de),Pt+pt*3.6),Bt]);for(let Ht of T(Te))Ht.e||St.push([Ht.name+" · "+ie.kurz(Ht.t),P(Ee,M(Ht.t),0,.3)])}if(be.setze(Ke,Ce,k),fn=!1,!(j&&xe>.86))return;let ct=ce=>i.projiziere(ce[0],ce[1],ce[2]),dt=Ai(.42+.26*gn,.56,D?.92:1.05),Nt=Ie.map(ce=>ce.slice()),dn=new Set,ln="";for(let ce of Ke){let Ee=ce.e,gt=w.get(Ee.id),pt=ce.weg?null:ct(ce.ort);if(dn.add(Ee.id),!pt||pt[0]<-30||pt[0]>Be.W+30){gt.g.style.display="none";continue}let Pt=[Ee.m.verdict,Ee.m.verdict==="early"?Math.round(Ee.anteil*12):0,Ee.m.also,ce.hi,ce.matt].join();if(gt.sig!==Pt){gt.sig=Pt;let Bt=jh(Ee.m.verdict,Ee.anteil,!0);if(Ee.m.verdict==="shared")for(let Sn=0;Sn<Math.min(Ee.m.also,8);Sn++){let nn=-.9+Sn*.7;Bt+=`<circle cx="${(8.6*Math.cos(nn)).toFixed(1)}" cy="${(8.6*Math.sin(nn)).toFixed(1)}" r="1.5" fill="none" stroke="#fff" stroke-width="1"/>`}ce.hi===1?Bt+='<circle class="ring" r="15"/><path class="ring" d="M-25,0h-8M25,0h8M0,-25v-8M0,25v8"/>':ce.hi&&(Bt+='<circle class="ring" r="12.5"/>'),gt.g.innerHTML=Bt,gt.g.setAttribute("class","k"+(ce.matt?" matt":""))}gt.g.style.display="",gt.g.setAttribute("transform",`translate(${pt[0].toFixed(1)},${pt[1].toFixed(1)}) scale(${ce.hi===1?dt*1.25:dt})`),ce.p=pt,_n.push([pt[0],pt[1],Ee,ce.matt]),Nt.push([pt[0]-10,pt[1]-10,pt[0]+10,pt[1]+10])}for(let[ce,Ee]of w)!dn.has(ce)&&Ee.g.style.display!=="none"&&(Ee.g.style.display="none");let et=[];for(let ce of e.repos){if(ce.start>I.T)continue;let Ee=null;for(let gt=g;gt<=X(I.T)+.01;gt+=2.5){let pt=ct(P(ce,gt));if(pt&&Ee){let Pt=Math.max(7,Math.hypot(pt[0]-Ee[0],pt[1]-Ee[1])/2.5*v[ce.i]*.85);pt[0]>-Pt&&pt[0]<Be.W+Pt&&pt[1]>-Pt&&pt[1]<Be.H+Pt&&et.push([pt[0]-Pt,pt[1]-Pt*.8,pt[0]+Pt,pt[1]+Pt*.8])}Ee=pt}}{let ce=ct([0,0,0]),Ee=ct([g,0,0]),gt=ct([0,0,g]);if(ce&&Ee&&gt){let pt=Math.max(Math.hypot(Ee[0]-ce[0],Ee[1]-ce[1]),Math.hypot(gt[0]-ce[0],gt[1]-ce[1]))*.8;et.push([ce[0]-pt,ce[1]-pt*.6,ce[0]+pt,ce[1]+pt*.6])}}let Ut=ct([0,0,0])||[Be.W/2,Be.H/2],Ft=[],Mn=[[14,-9,0],[-14,-9,1],[0,15,.5],[0,-34,.5],[14,12,0],[-14,12,1]];for(let ce of Ke){if(!ce.p||!ce.hi)continue;let Ee=ce.e,gt=ct(ce.schein),pt=gt&&gt[0]>ce.p[0],Pt=ce.hi===1?24:16;Ft.push({key:"k"+Ee.id,p2:ce.p,cls:"hell",teile:[{b:Ha(Ee.q.name)},{br:1},{i:ki(Ln[Ee.m.ri])},{t:`${Ha(Ee.repoT)} · ${Ee.datum} · ${Ee.kurz}`}],wahl:pt?[[-Pt,-18,1],[-Pt,6,1],[0,Pt,.5],[Pt,8,0],[0,-Pt-36,.5]]:[[Pt,-18,0],[Pt,6,0],[0,Pt,.5],[-Pt,8,1],[0,-Pt-36,.5]],hart:!0})}if(Oe){let ce=ct(Oe.quelle.pos);if(ce&&ce[0]>Be.l-20&&ce[0]<Be.r+20&&ce[1]>50&&ce[1]<Be.b){let Ee=new Set(Oe.quelle.ids.filter(gt=>se.has(gt)).map(gt=>se.get(gt).m.ri)).size;ln=`M${(ce[0]-5).toFixed(1)},${ce[1].toFixed(1)}h10M${ce[0].toFixed(1)},${(ce[1]-5).toFixed(1)}v10`,Ft.push({key:"quelle",p2:ce,cls:"",teile:[{t:_("erw.skyQuelle",Oe.q.art,Ee)}],wahl:[[9,-8,0],[-9,-8,1],[0,9,.5],[0,-24,.5]]})}}for(let[ce,Ee,gt]of Ve){let pt=ct(Ee);pt&&Ft.push({key:ce,p2:pt,cls:ce==="danach"?"hell":"",teile:_("erw.klammer",ce==="davor",ie.komma(ce==="davor"?gt.before_per_day:gt.after_per_day),gt===Te.m.visitors),wahl:[[10,-8,0],[-10,-8,1],[0,10,.5],[0,-26,.5],[40,12,.5],[-40,12,.5]]})}St.forEach(([ce,Ee],gt)=>{let pt=ct(Ee);pt&&(ln+=`M${(pt[0]-5).toFixed(1)},${(pt[1]-8).toFixed(1)}L${pt[0].toFixed(1)},${pt[1].toFixed(1)}L${(pt[0]+5).toFixed(1)},${(pt[1]-8).toFixed(1)}`,Ft.push({key:"rel"+gt,p2:pt,cls:"",teile:[{t:ce}],wahl:[[0,-28,.5],[10,-22,0],[-10,-22,1],[0,8,.5]]}))});let Nn=I.T;for(let ce of e.repos){if(ce.start>Nn||Nn<e.REC0||D&&Rt!==ce.i)continue;let Ee=ct(P(ce,X(Nn)+6));if(!Ee)continue;let gt=Ee[0]<Ut[0];Ft.push({kurzTeile:[{i:ki(Ln[ce.i])},{b:Ha(ce.kurzRoh)}],key:"r"+ce.i,p2:Ee,cls:"repo"+(Rt===ce.i?" wahl":Rt>=0?" fern":""),teile:[{i:ki(Ln[ce.i])},{b:Ha(ce.kurzRoh)},...l.modus==="repos"&&!Te&&!D&&fe[ce.i]?[{t:_("erw.bahnZahl",fe[ce.i].einzeln+fe[ce.i].geteilt,fe[ce.i].neu,fe[ce.i].besN?Math.max(0,fe[ce.i].bes):null)}]:[]],wahl:(()=>{let pt=Math.hypot(Ee[0]-Ut[0],Ee[1]-Ut[1])||1,Pt=(Ee[0]-Ut[0])/pt,Bt=(Ee[1]-Ut[1])/pt,Sn=gt?1:0,nn=[];for(let Yt of[0,12,24,38,54])for(let kn of[0,-14,14,-28,28])nn.push([Pt*Yt-Bt*kn+(gt?-4:4),Bt*Yt+Pt*kn-9,Sn]);for(let Yt of[10,26])nn.push([Pt*Yt,Bt*Yt+(Bt>0?2:-20),.5]);return nn})(),repo:ce.i})}if(!Te&&l.modus!=="repos"){let ce=Ke.filter(Ee=>Ee.p&&Ee.licht>0&&!Ee.hi&&!Ee.matt).sort((Ee,gt)=>gt.licht-Ee.licht);for(let Ee of ce.slice(0,D?1:7)){let gt=Ee.e.k.fuss&&ct(Ee.e.k.fuss),pt=!gt||Ee.p[0]>=gt[0],Pt=ct(Ee.schein)||Ee.p,Bt=Pt[0]-Ee.p[0],Sn=Pt[1]-Ee.p[1],nn=[[Bt+(Bt>=0?7:-7),Sn-10,Bt>=0?0:1],[Bt,Sn-24,.5],[Bt*1.5,Sn*1.5-22,.5]];Ft.push({key:"l"+Ee.e.id,p2:Ee.p,cls:"",leise:!0,teile:[{b:Ha(Ee.e.q.name)},{t:" "+Ee.e.kurz}],wahl:pt?[[13,-9,0],[13,5,0],[13,-22,0],...nn,[0,14,.5],[-13,-9,1]]:[[-13,-9,1],[-13,5,1],[-13,-22,1],...nn,[0,14,.5],[13,-9,0]]})}}for(let[ce,Ee]of R.entries())for(let gt of[-2.15,-1.2,2.3,1.2,-2.8,-1.7,1.75,2.8,-.6,.6,0]){let pt=i.kam.az+gt,Pt=ct([Ee.R*Math.cos(pt),0,Ee.R*Math.sin(pt)]);Pt&&Ft.push({key:"j"+ce,p2:Pt,cls:"jahr",teile:Ee.hell?[{b:Ee.name}]:[{t:Ee.name}],wahl:[[0,-8,.5]],gruppe:"j"+ce,leise:!0})}if(U.some(ce=>ce.k.undatiert))for(let ce of U.filter(Ee=>Ee.k.undatiert).slice(0,3)){let Ee=ct([ce.k.ziel[0]*1.03,0,ce.k.ziel[2]*1.03]);Ee&&Ft.push({key:"ohne",p2:Ee,cls:"jahr",teile:[{t:_("erw.ohneDatum")}],wahl:[[12,-8,0],[-12,-8,1],[0,12,.5]],gruppe:"ohne"})}let ei=mt+l.modus+n.repo,wi=new Set,Di=new Set,Ri=(ce,Ee)=>ce[0]<Ee[2]&&ce[2]>Ee[0]&&ce[1]<Ee[3]&&ce[3]>Ee[1];for(let ce of Ft){if(ce.gruppe&&wi.has(ce.gruppe))continue;let Ee=tn.get(ce.key);Ee||(Ee={el:ft("div","erw-m"),sig:"",w:0,h:0},Ue.append(Ee.el),tn.set(ce.key,Ee)),ce.kurzTeile&&Ee.kurz===ei&&(ce.teile=ce.kurzTeile);let gt=ce.cls+"|"+ce.teile.map(Yt=>Yt.b??Yt.t??Yt.i??"/").join("|");Ee.sig!==gt&&(Ee.sig=gt,Ee.el.className="erw-m "+ce.cls,ds(Ee.el,ce.teile),Ee.w=Ee.el.offsetWidth,Ee.h=Ee.el.offsetHeight);let pt=null,Pt=ce.key[0]==="k"||ce.key[0]==="l",Bt=Yt=>{let kn=ce.p2[0]+Yt[0]-Ee.w*Yt[2],Ht=ce.p2[1]+Yt[1];return[kn-3,Ht-1,kn+Ee.w+3,Ht+Ee.h+1]},Sn=Yt=>Yt[0]>=Math.max(1,Be.l-12)&&Yt[2]<=Be.r&&Yt[1]>=46&&Yt[3]<=Be.b,nn=Yt=>et.some(kn=>Ri(Yt,kn));for(let Yt of Ee.platz&&!ce.gruppe?[Ee.platz,...ce.wahl]:ce.wahl){let kn=Bt(Yt);if(!(!Sn(kn)||nn(kn)||Nt.some(Ht=>Ri(kn,Ht)&&!(Pt&&Math.abs((Ht[0]+Ht[2])/2-ce.p2[0])<1&&Math.abs((Ht[1]+Ht[3])/2-ce.p2[1])<1)))){pt=Yt;break}}if(!pt&&ce.kurzTeile&&ce.teile!==ce.kurzTeile){Ee.kurz=ei,ce.teile=ce.kurzTeile,Ft.splice(Ft.indexOf(ce)+1,0,ce);continue}if(!pt&&ce.hart){let Yt=(kn,Ht)=>{let ui=Bt(kn);return Sn(ui)&&!Ie.some(gi=>Ri(ui,gi))&&!(Ht&&nn(ui))};pt=ce.wahl.find(kn=>Yt(kn,!0))||ce.wahl.find(kn=>Yt(kn,!1))||null}if(pt){let Yt=Bt(pt);Nt.push(Yt),Ee.ort=[Yt[0]+3,Yt[1]+1]}if(!pt){(!ce.gruppe||!Di.has(ce.key))&&(Ee.el.style.visibility="hidden");continue}ce.gruppe&&wi.add(ce.gruppe),Di.add(ce.key),ce.gruppe||(Ee.platz=pt),Ee.repo=ce.repo,Ee.el.style.visibility="visible",Ee.el.style.transform=`translate(${Math.round(Ee.ort[0])}px,${Math.round(Ee.ort[1])}px)`}for(let[ce,Ee]of tn)Di.has(ce)||(Ee.el.style.visibility="hidden",Ee.ort=null);J.getAttribute("d")!==ln&&J.setAttribute("d",ln)}function ye(S,k,q){let V=null,j=q*q;for(let[xe,Ce,Te,st]of _n){let Oe=((xe-S)**2+(Ce-k)**2)*(st?3:1);Oe<j&&(j=Oe,V=Te)}return V}function oe(S,k){for(let[q,V]of tn)if(q[0]==="r"&&V.ort&&S>=V.ort[0]-6&&S<=V.ort[0]+V.w+6&&k>=V.ort[1]-8&&k<=V.ort[1]+V.h+8)return V.repo;return null}function tt(S,k){if(G)return!1;let q=ye(S,k,17),V=q?q.id:null;if(V!==l.hover){l.hover=V;for(let j of z.querySelectorAll(".erw-z.hi"))j.classList.remove("hi");if(V){let j=z.querySelector(`.erw-z[data-id="${V}"]`);j&&(j.classList.add("hi"),j.scrollIntoView({block:"nearest"}))}t.weck()}return!!q||oe(S,k)!=null}function ut(S,k,q){if(G)return!0;let V=ye(S,k,q?26:17);if(V)return F(V.id===l.wahl?null:V.id),!0;let j=oe(S,k);return j!=null?(l.wahl=null,t.setzeRepo(n.repo===j?-1:j),!0):!1}o("himmel").addEventListener("pointerleave",()=>{if(l.hover){l.hover=null;for(let S of z.querySelectorAll(".erw-z.hi"))S.classList.remove("hi");t.weck()}});let lt={plan:wt,bild:Me,schritt:Fe,zeige(S){document.body.classList.toggle("erw",S),S&&(mt="",rt="")},zurueck(){if(l.wahl){let S=l.wahl;F(null);let k=$.contains(document.activeElement)||document.activeElement===document.body?$.querySelector(`[data-id="${S}"]`):null;return k&&k.focus({preventScroll:!0}),!0}return l.filter?(l.filter=!1,rt="",K(),!0):l.urteil?(l.urteil=null,He(),!0):!1},adresse(){let S=[];return n.ansicht!=="erw"||(l.wahl&&S.push("m="+l.wahl),l.urteil&&S.push("w="+l.urteil),l.sort!=="datum"&&S.push("o="+l.sort),l.modus!=="liste"&&S.push("l="+l.modus),l.gross&&S.push("gr=1")),S},lies(S){S.get("m")&&(l.wahl=S.get("m")),$a.includes(S.get("w"))&&(l.urteil=S.get("w")),S.get("o")==="wirkung"&&(l.sort="wirkung"),S.get("l")==="repos"&&(l.modus="repos"),S.get("gr")&&(l.gross=!0),S.get("f")&&(l.filter=!0)},oeffne(S){l.wahl=S,l.urteil=null,l.modus="liste"},zustand:()=>({Z:l,B:Be,E:U,einflussJe:fe,treffer:_n})};return t.P&&t.P.get("probe")==="1"&&(window.__erw=lt),lt}var Qi=[.86,.9,1],Jb=6.2831853,Xs=1.5*Math.PI,wl=30,Ad=Xs/wl,Ga=20,ca=.34,jb=[{id:"dl",R:60},{id:"kl",R:88},{id:"py",R:116}],tu=42,Rd=47.5,Va=116+Ga,Qb=(t,e)=>[t[0]*e,t[1]*e,t[2]*e],Cd=40,kd=20,Pd=.7;function zd(t,e){let n=t.map(()=>0),i=e,s=t.map((r,a)=>a).filter(r=>t[r]>0);for(;i>0&&s.length;){let r=Math.max(1,Math.floor(i/s.length));for(let a of s){let o=Math.min(r,t[a]-n[a],i);n[a]+=o,i-=o}s=s.filter(a=>n[a]<t[a])}return n}var ey=t=>t.zahlen||(t.zahlen=gl(t));function Id({D:t,S:e,T:n,mobil:i,flach:s,W:r=1440,H:a=900,M:o}){let l=ey(t),c=e.repo,f=Zh(),{linie:d,strich:u,flaeche:p,bogen:g}=f,y=[],m=[],h=[],C=r<700,E=C||s,M=c>=0?t.repos[c]:null,W=M?M.name+(M.privat?` · ${_("haupt.privat")}`:""):_("umlauf.alle"),P=l.summe(n,c),X=l.tagVon(n),x=t.REC0,v=l.klBis(1/0),b=v<0,A=D=>Math.max(1,l.groesster(D,c)||1),I=o?o.frei:{l:0,t:C?172:58,r,b:C?a-268:a-158},U=I.t,se=a-I.b,fe=C?.3:s?.5:.52,re=Math.cos(fe),Ae=Va+(E?14:16),N=(C?13:14)*1.35,B=s&&I.b-I.t<190,te=0,ae=s,O=Math.max(4,400-r);if(C){let D=Math.min((r-4-O)/(2*Ae),(I.b-I.t-16)/(2*Ae*re))*re,ee=108*D+N,G=2*N+1,K=N+1;te=ee>=4*G+6?0:ee>=3*G+K+6?1:ee>=2*G+2*K+6?2:3,ae=te===3}let me=D=>-((n-D)/de)*Ad,$=D=>(c>=0?Ln[c]:Ln[D])||Qi,pe=[];for(let D of jb){let ee=l.hat(D.id,c),G=P.vor||D.id==="kl"&&b;if(!ee||G){g(D.R,-Xs,0,Qi,G?.16:.1,{schritt:.03,strich:!!G});continue}let K=Ga/A(D.id),Se=Ga*.42;g(D.R,-Xs,0,Qi,.3,{schritt:.03});for(let ve=X;ve>X-wl-1;ve--){let He=x+ve*de,F=me(He),Fe=Math.min(0,me(He+de)),he=(F+Fe)/2,L=Math.min(.2*Ad,(Fe-F)/2);if(he-L<-Xs)break;let le=l.tag(D.id,ve,n,c);if(!le)continue;let ke=he-L,Ye=he+L;if(pe.push({bahn:D,d:ve,w:he,x:le}),le.grund==="vor")continue;if(le.grund){let Z=D.R+.8,at=D.R+Se;u(vn(Z,ke),vn(at,ke),Qi,.42,6),u(vn(Z,Ye),vn(at,Ye),Qi,.42,6),d(vn(at,ke),vn(at,Ye),Qi,.42),h.push(vn(at,he));continue}let Be=D.R+.8,mt=[...le.teile.map(Z=>[Z.repo,Z.fest,.95]),...le.teile.map(Z=>[Z.repo,Z.blass,.24])],Ie=le.fest+le.blass,xt=Ie>0&&Ie*K<Pd?Pd/Ie:K;for(let[Z,at,it]of mt){if(!(at>0))continue;let Lt=Be+at*xt,Dt=Qb($(Z),it);p(vn(Be,ke),vn(Lt,ke),vn(Lt,Ye),vn(Be,Ye),Dt,Dt,Dt,Dt),Be=Lt}le.fest+le.blass===0&&d(vn(D.R+.8,ke),vn(D.R+.8,Ye),Qi,.5);for(let Z=D.R+3;Z<Be;Z+=4)h.push(vn(Z,he));h.push(vn(Be,he))}if(D.id==="dl")for(let ve of l.releases(n,c,n-wl*de)){let He=me(ve.t);He<-Xs||(d(vn(D.R-.6,He),vn(D.R-4.4,He),Qi,.95),d(vn(D.R-4.4,He-.012),vn(D.R-4.4,He+.012),Qi,.95),pe.push({bahn:D,w:He,rel:ve,r:D.R-3}))}}for(let D=X;D>X-wl-1;D--){let ee=x+D*de;if(new Date(ee).getUTCDay()!==1)continue;let G=me(ee);G<-Xs+.02||G>-.16||(d(vn(54,G),vn(57.5,G),Qi,.5),ae||m.push({key:"w"+D,p:vn(Va+(E?9:7),G),html:ie.kurz(ee),cls:"jahr mitte mittig",aufFigur:!0}))}d(vn(51,0),vn(Va+3,0),[1,1,1],.95);let Ne=P.offenJe.map(D=>D.issues??0),Ue=P.offenJe.map(D=>D.prs??0),je=zd(Ne,Cd),Xe=zd(Ue,kd),Ze=D=>D.reduce((ee,G)=>ee+G,0),ht={issues:{bek:P.offenJe.filter(D=>D.issues!=null).length,n:Ze(Ne),gez:Ze(je),summe:P.offenJe.length?P.open_issues:null},prs:{bek:P.offenJe.filter(D=>D.prs!=null).length,n:Ze(Ue),gez:Ze(Xe),summe:P.offenJe.length?P.open_prs:null}},yt=!ht.issues.bek&&!ht.prs.bek,Ot=ht.issues.gez<ht.issues.n||ht.prs.gez<ht.prs.n;if(yt)g(tu,-Xs,-.2,Qi,.3,{schritt:.035,strich:!0});else{let D=[];P.offenJe.forEach((K,Se)=>{for(let ve=0;ve<je[Se];ve++)D.push([K.repo,0]);for(let ve=0;ve<Xe[Se];ve++)D.push([K.repo,1])});let ee=Math.min(.125,(Xs-.5)/Math.max(1,D.length)),G=-.24;for(let[K,Se]of D){let ve=Se?Rd:tu,He=vn(ve,G),F=$(K),Fe=1.35;if(Se){let he=[vn(ve+Fe*1.25,G),vn(ve,G+Fe*1.05/ve),vn(ve-Fe*1.25,G),vn(ve,G-Fe*1.05/ve)];for(let L=0;L<4;L++)d(he[L],he[(L+1)%4],F,1)}else g(Fe,0,Jb,F,.95,{m:He,schritt:.7});h.push(He),G-=ee}}let ne=ie.zahl,It=(D,ee)=>ee?Math.round(100*D/ee):0,vt=[],Ge=`<u class="st-offen">${_("umlauf.unbekannt")}</u>`,nt=(D,ee)=>`<b>${_("umlauf.bahn")[D]}</b> · ${ee}`;{let D=P.pypi,ee=l.hat("py",c),G,K;if(P.vor)G=K=[nt("py",Ge),_("umlauf.nichtAufgezeichnet")];else if(!ee||!D)G=K=[nt("py",_("umlauf.keinPaket")),c>=0?_("umlauf.keinPaketMehr"):""];else if(D.last30==null||D.until==null)G=K=[nt("py",Ge),_(D.gestoert?"umlauf.pypiGestoert":"umlauf.ersteTage")];else{let Se=It(D.last30_with_system,D.last30),ve=ie.kurz(D.until);G=[nt("py",_("umlauf.pyLang1",D.last30,D.tage)),_("umlauf.pyLang2",D.last30_with_system,Se),_("umlauf.pyLang3",ve,D.gestoert)],K=[nt("py",_("umlauf.pyKurz1",D.last30,ve)),_("umlauf.pyKurz2",Se)]}vt.push({key:"py",R:130,lang:G,kurz:K})}{let D,ee,G=P.cloners;if(G.last7==null||P.clones.last7==null)D=ee=[nt("kl",Ge),_(P.vor?"umlauf.nichtAufgezeichnet":b||P.klBis>=0?"umlauf.keinAbruf":"umlauf.ersteTage")];else{let K=ie.kurz(x+P.klBis*de);D=[nt("kl",_("umlauf.klLang1",G.last7)),_("umlauf.klLang2",P.clones.last7),_("umlauf.klLang3",K)],ee=[nt("kl",_("umlauf.klKurz1",G.last7)),_("umlauf.klKurz2",K)]}vt.push({key:"kl",R:102,lang:D,kurz:ee})}{let D,ee;P.vor?D=ee=[nt("dl",Ge),_("umlauf.nichtAufgezeichnet")]:P.hatRelease?P.downloads==null?D=ee=[nt("dl",Ge),_("umlauf.keinAbruf")]:(ee=[nt("dl",_("umlauf.dl",P.downloads)),P.downloads_7d==null?_("umlauf.keinVergleich"):_("umlauf.dl7",P.downloads_7d)],D=[...ee,_("umlauf.dlNur")]):(D=[nt("dl",_("umlauf.relKeines")),_("umlauf.relKeinesLang")],ee=[D[0],_("umlauf.relKeinesKurz")]),vt.push({key:"dl",R:74,lang:D,kurz:ee})}{let D=(G,K)=>{let Se=ht[G];return Se.bek?_(`umlauf.${G}${Se.summe==null?"Mind":""}`,Se.summe==null?Se.n:Se.summe,K,Ge)+(Se.gez<Se.n?_(`umlauf.${G}Mehr`,Se.gez,Se.n-Se.gez):""):`<b>${_(`umlauf.${G}Titel`)}</b> · ${Ge}`},ee=yt?[`<b>${_("umlauf.issuesTitel")}</b> · ${Ge}`,_(P.vor?"umlauf.nichtAufgezeichnet":"umlauf.keinAbruf")]:[D("issues",!1),D("prs",!1)];vt.push({key:"is",R:(tu+Rd)/2,lang:ee,kurz:ee,ein:yt?[ee[0]]:[`${ee[0]} · ${D("prs",C)}`]})}let Tt=D=>D.ein||(D.key==="dl"&&C?[D.kurz[0]]:[D.kurz.filter(Boolean).join(", ")]);for(let D of vt)D.l=(E?D.kurz:D.lang).filter(Boolean);if(B)for(let D of vt)D.l=Tt(D);else if(C){let D=te;if(ae){D=0;let ee=I.b-I.t-20;for(;D<2&&(4-D)*(2*N+1)+D*(N+1)+6>ee;)D++}D>=1&&(vt[3].l=Tt(vt[3])),D>=2&&(vt[2].l=Tt(vt[2]))}for(let D of vt)D.h=Math.ceil(D.l.length*N)+1;let _t=D=>{let ee=vt.map(he=>D(vn(he.R,0)));if(ee.some(he=>!he))return null;let G=D(vn(Va+2,Math.PI/2)),K=ae&&G?G[0]+(C?8:16):ee[0][0]+(C?9:14),Se=[],ve=-1e9;vt.forEach((he,L)=>{let le=Math.max(ee[L][1]-he.h/2,ve+2);Se.push(le),ve=le+he.h});let He=Math.max(0,Se[Se.length-1]+vt[vt.length-1].h/2-ee[ee.length-1][1])/2,F=Math.max(0,ve-He-(I.b-6)),Fe=Math.max(0,I.t+8-(Se[0]-He-F));return vt.map((he,L)=>({p:ee[L],dx:K-ee[L][0],dy:Se[L]-He-F+Fe+he.h/2-ee[L][1]}))};vt.forEach((D,ee)=>y.push({key:"z"+D.key,html:D.l.join("<br>"),cls:"mittig auflicht",klemm:!0,pflicht:!0,fuehr:!0,aus:[],fest(G,K,Se,ve){let He=_t(F=>ve(F));return He?(this.dx=He[ee].dx,this.dy=He[ee].dy,He[ee].p):null}}));{let D=pe.filter(ee=>ee.bahn.id==="py"&&ee.x&&ee.x.grund==="gestoert");D.length&&!ae&&l.gestoert(n)&&l.PY_ENDE>=0&&y.push({key:"stoer",p:vn(Va+4,(D[D.length-1].w+D[0].w)/2),html:`${_("umlauf.stoerAb",ie.kurz(x+(l.PY_ENDE+1)*de))}${C?"":"<br>"+_("umlauf.pypiGestoert")}`,cls:C?"mitte ueber":"rechts ueber",dx:C?0:-6,dy:-4,klemm:C,fuehr:!0,aus:C?[[-10,-4],[-20,-4],[-30,-6],[-40,-8],[-20,-16],[-50,-10],[-60,-18],[-80,-26],[-100,-30],[-80,-44],[-110,-44],[-60,-60]]:[[-6,-14],[-20,-4],[-34,-10],[-48,-18],[-10,-30],[-60,-6]]})}y.push(...m);let z=!M&&(c>=0||!t.repos.length)?["?",_("umlauf.kopfLeer")]:P.vor?["?",_("umlauf.kopfVor",W,ie.tag(x))]:P.hatRelease?P.downloads==null?["?",_("umlauf.kopfDlUnb",W,E)]:[ne(P.downloads),_("umlauf.kopfDl",W,E)]:[P.cloners.last7==null?"?":ne(P.cloners.last7),_("umlauf.kopfKloner",W,E)],w=P.vor?_("umlauf.liesVor",ie.tag(x)):_(E?"umlauf.liesEng":"umlauf.liesLang"),J=B&&o&&o.uhr&&o.rad,be=J?Math.max(I.b,o.rad.zeiger-6):I.b,Le=a-be,T=J?Math.max(I.l+14,o.uhr.r+8):I.l+14,Q=Math.max(120,Math.min(I.b-I.t-16,r-8-196)),ge=C?ae?{l:4,r:r-4-Q,t:U+8,b:se+8}:{l:4,r:O,t:U+8,b:se+8}:s?{l:T,r:B?r-T-(be-I.t-6):Math.max(300,(r-I.l)*.5),t:U+3,b:Le+3}:{l:390,r:Math.max(300,r*.24),t:U+34,b:se+30},De=_("umlauf.unbekannt"),rt=D=>D==null?De:ne(D),ze=D=>{let ee=l.summe(n,D?D.i:-1),G=ee.pypi,K=!ee.vor&&ee.hatRelease&&ee.downloads!=null,Se=ee.last_release;return[D?D.name+(D.privat?` · ${_("haupt.privat")}`:""):_("haupt.tabAlle"),ee.vor?De:ee.hatRelease?rt(ee.downloads):_("umlauf.keinRelease"),K?ee.downloads_7d==null?_("umlauf.keinVergleich"):_("umlauf.dl7Tab",ee.downloads_7d):"",ee.vor?De:G?G.last30==null?De:ne(G.last30)+(G.gestoert&&G.until!=null?_("umlauf.pyGestoertBis",ie.kurz(G.until)):""):_("umlauf.keinPaket"),!G||G.last30==null||G.last30_with_system==null?"":_("umlauf.anteil",G.last30_with_system,It(G.last30_with_system,G.last30)),rt(ee.cloners.last7),rt(ee.clones.last7),ee.offenJe.length?rt(ee.open_issues):De,ee.offenJe.length?rt(ee.open_prs):De,Se?`${Se.tag}, ${ie.tag(Se.t)}`:ee.vor?De:_("umlauf.keines")]};return{name:"umlauf",neig:C?.25:.5,lies:w,key:`umlauf|${c}|${r}x${a}|${P.vor?1:0}|${Math.round(I.t)}|${Math.round(I.b)}|${te}`,zeichnung:()=>({lp:f.lp,lc:f.lc,fp:f.fp,fc:f.fc}),marken:y,figur:()=>h,farbart:1,fluss:!1,namen:null,korn:()=>null,kopf:z,pose:{az:Math.PI/2,pol:fe,x:0,y:0,z:0,...aa(r,a,C?34:28,Ae,Ae*re,ge,1)},buehne:{kern:ae?.22:.55,kernMass:ca,nebel:.9,nebelMass:ca,dunkel:0,ton:.16,fern:.8,frei:!0},stern:D=>[D.pos[0]*ca,D.pos[1]*ca,D.pos[2]*ca,c>=0&&D.repo!==c?.2:B||ae&&C?.45:.85,ca,B||ae&&C?.4:1],zeig:(D,ee,G)=>{let K=null,Se=484;for(let le of pe){let ke=le.r??le.bahn.R+(le.x&&!le.x.grund?Math.max(3,Math.min(Ga,(le.x.fest+le.x.blass)*Ga/A(le.bahn.id))/2):4),Ye=vn(ke,le.w),Be=G(...Ye);if(!Be)continue;let mt=(Be[0]-D)**2+(Be[1]-ee)**2;mt<Se&&(Se=mt,K={q:le,P:Ye})}if(!K)return null;let{q:ve,P:He}=K,F=`<b>${ve.rel?ie.wt(ve.rel.t)+" "+ie.kurz(ve.rel.t):ie.wt(x+ve.d*de)+" "+ie.kurz(x+ve.d*de)}</b> · `,Fe=ve.x,he=ve.rel?t.repos[ve.rel.repo]:null,L=ve.rel?`${F}${_("umlauf.zeigRelease",ve.rel.tag,he?he.name:"")}`:Fe.grund?`${F}${_("umlauf.bahn")[ve.bahn.id]}: <b>${_("umlauf.grund")[Fe.grund]||De}</b>`:ve.bahn.id==="dl"?`${F}${_("umlauf.zeigDl",Fe.fest,Fe.laeuft)}`:ve.bahn.id==="kl"?`${F}${_("umlauf.zeigKl",Fe.fest,Fe.fest+Fe.blass)}`:`${F}${_("umlauf.zeigPy",Fe.fest+Fe.blass,Fe.fest)}`;return{p:He,html:L,repo:c}},tabelle:()=>({titel:_("umlauf.tabTitel",ie.tag(n),ie.uhr(n)),kopf:_("umlauf.tabKopf"),zeilen:[...t.repos.filter(D=>D.start<=n).map(ze),ze(null)],fuss:_("umlauf.fuss",P.klBis>=0?ie.kurz(x+P.klBis*de):null)+(Ot?_("umlauf.fussGekappt",Cd,kd):"")})}}var es=[];function Zs(t){let e=es.findIndex(n=>n.id===t.id);return e>=0?es[e]=t:es.push(t),t}var Ld=(t,e)=>{let n=es.find(i=>i.id===t);return n&&n.bau?n.bau(e):null};Zs({id:"himmel",taste:"g"});Zs({id:"verlauf",taste:"v",bau:t=>vl("verlauf",t)});Zs({id:"anteile",taste:"c",bau:t=>vl("anteile",t)});Zs({id:"stunden",taste:"s",bau:t=>Jh("stunden",t)});Zs({id:"besucher",taste:"b",bau:t=>Jh("besucher",t)});Zs({id:"herkunft",taste:"h",bau:t=>vl("herkunft",t)});Zs({id:"umlauf",taste:"u",bau:t=>Id(t)});var zs;Zs({id:"erw",taste:"w",start:t=>{zs=Td(t),zs.lies(t.P)},bau:t=>zs.plan(t),zeige:t=>zs.zeige(t),adresse:()=>zs.adresse(),oeffne:t=>zs.oeffne(t),zurueck:()=>zs.zurueck(),bild:(t,e)=>zs.bild(t,e),schritt:t=>zs.schritt(t)});var Ks=t=>document.getElementById(t),Wa=t=>{if(!t)return null;let e=t.getBoundingClientRect();return e.width>0&&e.height>0?{l:e.left,t:e.top,r:e.right,b:e.bottom}:null};function Nd(t,e,n){let i=innerWidth,s=innerHeight,r=Ks("ring").getBoundingClientRect(),a=t.mass(),o=Wa(Ks("kopf"))||{l:0,t:0,r:0,b:60},l=Wa(Ks("ansichten")),c=Wa(Ks("qknopf")),f=Wa(Ks("uhrzeile")),d=Wa(Ks("werk")),u=Ks("rand").getBoundingClientRect(),p={cx:i/2,y:r.top+a.oben,cy:r.top+a.oben+a.Rr,Rr:a.Rr,band:a.band,zeiger:r.top+a.oben-a.zeiger},g=Math.min(p.zeiger,f?f.t:s,e&&l?l.t:s,e&&c?c.t:s),y=e?{l:0,t:o.b,r:i,b:g}:n?{l:o.r,t:l?l.b:0,r:i-(parseFloat(getComputedStyle(Ks("rand")).paddingRight)||0),b:g}:{l:0,t:l?l.b:0,r:i,b:g};y.b<y.t+60&&(y.b=y.t+60);let m=(e?[{l:0,r:i,t:y.b,b:s}]:[f,c,d]).filter(C=>C&&C.t>s*.5),h={W:i,H:s,mobil:e,flach:n,kopf:o,nav:l,quelle:c,uhr:f,werk:d,rad:p,frei:y,unten:m,rand:{o:u.height-0,l:u.width-0}};return h.key=[i,s,e,n,y.r,o.r,o.b,l&&l.t,l&&l.b,f&&f.t,c&&c.t,p.y,p.Rr].map(C=>typeof C=="number"?Math.round(C):C).join("|"),h}var Mt=$e.ereignis,ot=t=>document.getElementById(t);{document.documentElement.lang=Gi;for(let n of document.querySelectorAll("[data-t]"))n.textContent=_(n.dataset.t);for(let n of document.querySelectorAll("[data-t-aria]"))n.setAttribute("aria-label",_(n.dataset.tAria));ot("legende").innerHTML=_("haupt.legende")+($e.kornJe>1?_("haupt.kornJe",$e.kornJe):""),ot("spiel").textContent=_("haupt.vonAnfang"),ot("stoertext").textContent=_("seite.angehalten"),ot("stoermehr").textContent=_("seite.kommtZurueck"),ot("neu").textContent=_("seite.neuLaden"),ot("tasten").innerHTML=`<button class="zu" data-zu="tasten" aria-label="${_("haupt.hilfeZu")}">${_("haupt.schliessen")}</button>${_("haupt.hilfe",!0)}<p><button id="sprache">${_("haupt.sprache")}</button></p>`;let t=ot("demo"),e=ot("code");t.hidden=!$e.demo,e.hidden=!$e.demo||!e.href,$e.demo&&(t.innerHTML=_("haupt.demoKnopf"),e.textContent=_("haupt.demoCode"))}var qn=new URLSearchParams(location.hash.slice(1)),su=matchMedia("(prefers-reduced-motion: reduce)"),li=su.matches||qn.get("still")==="1";su.addEventListener?.("change",()=>{li=su.matches,Zn()});var uu=()=>li,ci=(t,e,n)=>Math.min(n,Math.max(e,t)),H={ansicht:"himmel",repo:-1,nah:!1,stern:null,kandidat:"k0",tabelle:!1,vorspiel:!1,spielt:!1},ja=matchMedia("(max-width:700px),(max-width:900px) and (orientation:portrait)"),Ll=matchMedia("(max-height:480px) and (min-width:701px)"),Xt=innerWidth,qt=innerHeight,zt=ja.matches,Tn=!zt&&Ll.matches,ga=150,Pe=null,Zt=null,ii=null,Hi=null,ty=0,jt=null,Tl=!1,fu=es.filter(t=>t.sichtbar!==!1||qn.get("nav7")==="1").map(t=>[t.id,_("haupt.ansicht."+t.id),t.taste,t.id==="himmel"||!!t.bau]),Ud=_("haupt.stufe"),qa=t=>_("haupt.neueSterne",t);var Qa=(()=>{if(!Mt.da)return{};let t=Mt.kand[0],e={ruhig:Mt.start-2*de,offen:Math.min(Mt.start+140*jn,t?t.ab-5*jn:Wn)};t&&t.stufen.forEach((n,i)=>{e[i?"spaeter":"jetzt"]=Math.min(Wn,Math.max(n.ab+5*jn,i?n.ab:Mt.ende+9*jn))});for(let n in e)(e[n]>Wn||e[n]<Mt.start-3*de)&&delete e[n];return e})(),nu=t=>t.privat?` · ${_("haupt.privat")}`:"",Ys=t=>`<span class="rn">${t.name}</span>`;ot("dtafel").innerHTML=`<button class="zu" data-zu="dtafel" aria-label="${_("haupt.demoZu")}">${_("haupt.schliessen")}</button><h2>${_("haupt.demoTitel")}</h2><p class="zeiten">${Object.entries(Qa).sort((t,e)=>t[1]-e[1]).map(([t,e])=>`<button data-zeit="${t}"><b>${ie.wt(e)} ${ie.kurz(e)} ${ie.uhr(e)}</b>${_("haupt.moment."+t)}</button>`).join("")}</p><p>${_("haupt.demoText")}</p>${ot("code").href?`<p><a href="${bn(ot("code").href)}">${_("haupt.demoCode")}</a></p>`:""}`;var Ct=dd(ot("ring"),$e,uu,()=>{});try{if(qn.get("ohnegl"))throw new Error("Test");Pe=fd(ot("himmel"),$e,uu),xd(Pe)}catch(t){Pe=null,qn.get("ohnegl")||console.error(t)}var _r=Math.atan2(Mt.mitte[2],Mt.mitte[0]),f1=_r+Math.PI/2,Vd=()=>{let t=H.ansicht==="verlauf",e=zt?48:Tn?70:104,n=zt?t?112:24:Tn?150:H.ansicht==="herkunft"?250:170,i=zt?qt<700?150:196:Tn?124:196,s=zt?ga+108:Tn?ga+48:ga+58;return{l:e,r:n,t:i,b:s,aw:Math.max(120,Xt-e-n),ah:Math.max(100,qt-i-s)}},ny=()=>{let t=Vd();return zt?{w:Math.round(ci(t.aw/t.ah*150,100,150)),h:124}:Tn?{w:420,h:62}:{w:Math.round(ci(t.aw/t.ah*158,250,400)),h:132}},Mr=null,iu=(t=0,e=0)=>{if(!Mr){let s=ot("kopf").getBoundingClientRect(),r=ot("anker"),a=r.style.display!=="none"?r.getBoundingClientRect():null;Mr=[s.bottom,a&&a.height?a.top:Rl()-100]}let n=Mr[0]+t,i=Math.max(n+80,Mr[1]-e);return{sy:((n+i)/2-qt/2)/qt,hoch:i-n}};function Vi(t){if(t==="diagramm"&&ii&&ii.pose)return ii.pose;let e=qt/Xt/2.164,n=Math.max(1,1048/Math.max(300,Xt-392)*(qt/900));if(t==="diagramm"){let i=ny(),s=Vd(),r=30,a=Math.max(i.w/s.aw,(i.h+26)/s.ah),o=qt*a/(2*Math.tan(r*Math.PI/360));return{az:Math.PI/2+(zt?.05:.1),pol:zt?1.4:1.33,dist:o*(zt?1.03:1.08),x:0,y:i.h/2+3,z:0,sx:(s.l+s.aw/2-Xt/2)/Xt,sy:(s.t+s.ah/2-qt/2)/qt,fov:r}}if(t==="ereignis"){let i=Pe.BOGEN,s=zt?46:40,r=zt?1.04:1.15,a=ot("anker"),o=a.style.display!=="none"?a.getBoundingClientRect():null,l=zt?.7:0,c=Tn?.8:1,f=zt?10:Math.max(jt.kopf.r,o?o.right:0)+(Tn?10:44),d=zt?10:Tn?20:48,u=zt?jt.kopf.b+38:Tn?Math.max(jt.frei.t,jt.werk?jt.werk.b:0)+2:jt.frei.t+16,p=zt?o&&o.height?o.top-6:jt.frei.b-6:jt.frei.b-(Tn?2:10);if(zt){let W=Math.sin(r),P=(Xt-f-d)/(i.breite+1.2),X=2.2+1.2+i.RK*(1-Math.cos(i.TH))*Math.cos(r);c=ci(((p-u-54)/P-X)/((i.HK.k0+l-i.LAGE.klammer[1])*W),.55,1)}Pe.setzeBogenHoch(c,l);let g=Math.sin(r),y=i.HK.k0*c*g+2.2,m=(l-i.LAGE.klammer[1])*c*g+1.2+i.RK*(1-Math.cos(i.TH))*Math.cos(r),h=zt?54:Tn?46:96,C=Math.max(6,Math.min((Xt-f-d)/(i.breite+1.2),(p-u-h)/(y+m))),E=qt/(2*Math.tan(s*Math.PI/360)*C),M=u+(zt?44:Tn?30:66)+y*C+Math.max(0,(p-u-h-(y+m)*C)*.5);return{az:_r,pol:r,dist:E,x:i.scheitel[0],y:0,z:i.scheitel[2],sx:((f+Xt-d)/2-Xt/2)/Xt,sy:(M-qt/2)/qt,fov:s}}if(t==="stern"){let i=H.nah&&H.stern.nah?H.stern.nah:H.stern.pos;return{...Pe.soll,dist:12,x:i[0],y:i[1],z:i[2],sx:zt?0:.1,sy:zt?iu(20).sy:0,fov:zt?46:38}}if(t==="repo"){let i=$e.repos[H.repo],s=i.sterne,r=s.length?[0,0,0]:$e.punkt(i,i.radStart);for(let o of s)for(let l=0;l<3;l++)r[l]+=o.pos[l]/s.length;let a=s.length?0:12;for(let o of s)a=Math.max(a,Math.hypot(o.pos[0]-r[0],o.pos[2]-r[2]));return{az:Math.atan2(r[2],r[0])+.55,pol:.74,dist:a*(zt?3.6*Math.max(.8,e):2.2)+40,x:r[0],y:0,z:r[2],sx:zt?0:.09,sy:zt?iu(20).sy:-.02,fov:zt?46:38}}if(zt){let i=iu();return{az:_r-.62,pol:1.02,dist:Math.max(470*e,470*250*(qt/844)/i.hoch),x:0,y:0,z:0,sx:0,sy:i.sy,fov:46}}return Tn?qt<=350?{az:_r-.95,pol:1.12,dist:330,x:0,y:0,z:0,sx:.29,sy:-.1,fov:38}:{az:_r-.95,pol:1.08,dist:300,x:0,y:0,z:0,sx:.18,sy:-.08,fov:38}:{az:_r-.95,pol:.9,dist:286*n*(1+ci((900-qt)/900,0,.4)*.5),x:0,y:-2,z:0,sx:ci(151/Xt,.07,.19),sy:-.095-ci((900-qt)/900,0,.4)*.1,fov:38}}var no=()=>Ct.zielT(),eo=()=>H.ansicht!=="himmel"?"diagramm":H.stern?"stern":H.nah?"ereignis":H.repo>=0?"repo":"ueber",ru=t=>Ld(t,{D:$e,S:H,T:Ct.Z.T,mobil:zt||Tn,flach:Tn,W:Xt,H:qt,M:jt}),du=(t=H.ansicht)=>es.find(e=>e.id===t)||{},to=()=>Nd(Ct,zt,Tn);function Nl(){if(H.ansicht==="himmel"){ii=null,Ui(),jt=to();return}ii=ru(H.ansicht),Ui();let t=to();t.key!==jt.key&&(jt=t,ii=ru(H.ansicht),Ui())}function iy(){let t=to();if(!(jt&&t.key===jt.key)&&(jt=t,Mr=null,!!Pe)){if(H.ansicht!=="himmel")Hi||(Nl(),io(),Pe.flieg(Vi("diagramm"),li,3.6));else if(!Pe.istFrei()&&!H.vorspiel){let e=Vi(eo());Pe.soll.sx=e.sx,Pe.soll.sy=e.sy,!H.spielt&&eo()!=="ueber"&&(Pe.soll.dist=e.dist)}}}function _i(t){document.body.classList.toggle("diagramm",H.ansicht!=="himmel");for(let e of es)e.zeige&&e.zeige(H.ansicht===e.id);for(let e of ot("ansichten").children){let n=e.dataset.a===H.ansicht;e.setAttribute("aria-current",n),n&&ep(e)}if(document.body.classList.toggle("nah",H.nah&&H.ansicht==="himmel"),Ka={},Nl(),Mr=null,Pe)if(Pe.setzeWahl(H.ansicht==="himmel"?H.nah?Mt.repo:H.stern?H.stern.repo:H.repo:-1),Pe.setzeStern(H.ansicht==="himmel"&&H.stern?H.stern.i:-1),Pe.sperre(H.ansicht!=="himmel"),Pe.setzeHi(),Ls(),H.ansicht==="himmel")Pe.setzeMorph(0),Pe.neige(0,0),Hi=null,Pe.flieg(Vi(eo()),t,H.nah||H.stern?3.4:3.9);else{let e=()=>{io(),Pe.setzeMorph(1),Pe.flieg(Vi("diagramm"),t,3.6)};Pe.morph()>.3&&Zt&&Zt.name!==H.ansicht&&!li?(Pe.setzeMorph(0),Hi=e):e()}Ya=!0,xa(),Ui(),Zn()}function io(){Zt=ii,Zt&&(Pe.setzeBuehne(Zt.buehne),Pe.setzeAlt(Zt.stern,Zt.korn),Pe.setzeZeichnung(Zt.zeichnung()),Pe.setzeFarbart(Zt.farbart),Pe.setzeSpaet(Zt.spaet||0),H.tabelle&&ba(!0))}function xa(){let t=[];H.ansicht!=="himmel"&&t.push("a="+H.ansicht),H.nah&&t.push("e=1"),H.repo>=0&&t.push("repo="+encodeURIComponent($e.repos[H.repo].roh));let e=no();e!==Wn&&t.push("t="+Math.round(e/jn));for(let n of es)n.adresse&&t.push(...n.adresse()||[]);try{history.replaceState(null,"",t.length?"#"+t.join("&"):location.pathname+location.search)}catch{}}var si={ereignis(){Mt.da&&(H.ansicht="himmel",H.nah=!0,H.stern=null,H.repo=-1,no()<Mt.start&&Ct.geh(Wn),_i())},repo(t){H.ansicht==="himmel"&&(H.nah=!1,H.stern=null),H.repo=t,_i()},sprung(t){let e=$e.spruenge[t];js(),H.ansicht="himmel",H.nah=!1,H.stern=null,H.repo=e.repo,Ct.geh(e.ende+de),_i()},stern(t){H.stern=t,_i()},zurueck(){if(H.tabelle)return ba(!1);{let t=du();if(t.zurueck&&t.zurueck())return}H.ansicht!=="himmel"?H.ansicht="himmel":H.stern?H.stern=null:Pe&&Pe.istFrei()&&!H.nah&&H.repo<0||(H.nah?H.nah=!1:H.repo=-1),_i()},ansicht(t){H.ansicht=t,H.stern=null,_i()}},ts=new Map,$i=(t,e)=>{ts.get(t)!==e&&(ts.set(t,e),t.innerHTML=e)},Js=$e.sterne.length?$e.sterne[0]:null,Dd=$e.sterne[999],sy=[...$e.repos.filter(t=>!t.leer).map(t=>({t:t.start,dauer:115*de,satz:_(Js&&Js.repo===t.i?"haupt.kapitelErster":"haupt.kapitelRepo",t.name),stufe:_(Js&&Js.repo===t.i?"haupt.kapitelInnen":"haupt.kapitelArm")})),...$e.spruenge.map(t=>({t:t.t,dauer:80*de,satz:_("haupt.sprungSatz",$e.repos[t.repo].name,t.n,t.tage),stufe:Gd(t)})),...Dd?[{t:Dd.t,dauer:50*de,satz:_("haupt.kapitelTausend")}]:[],...$e.besVon<$e.RECN?[{t:$e.REC0+$e.besVon*de,dauer:40*de,satz:_("haupt.kapitelBesucher"),stufe:_("haupt.kapitelDavor")}]:[],...Mt.da?[{t:Mt.start,dauer:9*de,satz:_("haupt.kapitelSprung",$e.repos[Mt.repo].name,Mt.vorher,Mt.vorher+$e.repos[Mt.repo].sterne.filter(t=>t.sprung).length),stufe:_("haupt.kapitelWarum")}]:[]].sort((t,e)=>t.t-e.t);function Gd(t){let e=$e.repos[t.repo].roh,n=$e.roh.publications.filter(i=>i.repo===e&&i.published_at&&Date.parse(i.published_at)>=t.t-2*de&&Date.parse(i.published_at)<=t.ende).length;return n?_("haupt.offenNahe",n):_($e.T_ERW==null||t.ende<$e.T_ERW?"haupt.offenDamals":"haupt.offenNichts")}function ry(t,e){let n=t.kand[0];if(!n||e<t.ende)return null;let i=null;for(let a of n.stufen)a.ab<=e&&(i=a.stufe);if(!i)return null;let s=`${ie.kurz(n.t)} ${ie.uhr(n.t)} ${_("zeit.utc")}`,r=n.roh;return t.offen&&i!=="supported"?{satz:_("haupt.spurKanal",t.offen.kanal,t.offen.besucher,n.wer,s),id:_l($e.repos[t.repo].roh+"|"+r.url),knopf:_("haupt.zurErwaehnung")}:{satz:i==="supported"?_("haupt.spurGestuetzt",n.wer,s,r.visitors_sent_14d,r.visitors_14d,n.kanal):_(i==="probable"?"haupt.spurWahrscheinlich":"haupt.spurMoeglich",n.wer,s,r.stars_after,r.stars_before),id:_l($e.repos[t.repo].roh+"|"+r.url),knopf:_(r.source==="x"?"haupt.zumPost":"haupt.zurErwaehnung")}}var Fd=(t,e)=>t<=e+2*Math.sqrt(Math.max(e,1))+1,ay=(t,e)=>{let n=$e.repos.map(i=>[$e.woche(t,i.i),i]).sort((i,s)=>s[0]-i[0])[0];return n&&n[0]*2>=e?_("haupt.meisteBei",Ys(n[1]),n[0]):_("haupt.keinsStichtHeraus")},Ml={critical:0,warning:1,notice:2,chance:3};function Ui(){let t=Ct.Z.T,e=Mt.lage(t),n=$e.zaehle(t),i=Mt.da?$e.repos[Mt.repo]:null,s=$e.repos.filter(x=>x.start<=t).length,r=!$e.repos.length&&!$e.roh.listed_at?"?":ie.zahl(n),a=_($e.demo?"haupt.unterDemo":"haupt.unterAlle",s),o="",l="",c="",f="",d="",u=$e.bekanntBis(t),p=x=>{if(u<0)return null;let v=null;for(let b=Math.max(0,u-13);b<=u;b++)for(let A of $e.repos)(x<0||A.i===x)&&$e.bes[A.i][b]!=null&&(v=(v||0)+$e.bes[A.i][b]);return v},g=(x,v,b)=>{let A=ie.uhr(x.veroeffentlicht),I=x===Mt.kand[0]?e.danach:$e.repos[Mt.repo].sterne.filter(se=>se.sprung&&se.t<=t&&se.t>=x.t).length,U=e.neu-I;return v==="gestuetzt"?_("haupt.gestuetzt",x.geschickt,x.besucher14,x.kurz,A):v==="wahrscheinlich"?_(b?"haupt.wahrscheinlichNah":"haupt.wahrscheinlich",x.kurz,A,I,U):_("haupt.moeglich",x.kurz,A,I,U)+(x.reichweite==null&&x.geschickt==null?" "+_("haupt.dagegenReichweite"):"")},y=()=>{o=H.nah?_("haupt.sprungNah",Mt.vorher,e.gesamt,Mt.ueblich):_("haupt.sprungFern",i.name,e.neu,`${ie.wt(Mt.start)} ${ie.uhr(Mt.start)}`);let x=H.nah&&H.kandidat==="k1"&&Mt.kand[1]&&Mt.stufeVon(Mt.kand[1],t)?Mt.kand[1]:Mt.kand[0];e.stufe==="offen"?l=$e.T_ERW==null?_("haupt.offenNie"):_("haupt.offenJetzt"):l=g(x,x===Mt.kand[0]?e.stufe:Mt.stufeVon(x,t),H.nah),f=e.stufe==="offen"?"":_("haupt.naehe"),Mt.ohneZeit&&(f=(f?f+" ":"")+_("haupt.ohneZeit",Mt.ohneZeit))},m=e?null:$e.auffaellig(t),h=x=>{let v=$e.repos[x.repo];o=_("haupt.sprungSatz",v.name,x.n,x.sprung.tage)+" "+_("haupt.ueblichWaren",x.m);let b=ry(x.sprung,t);l=b?b.satz:Gd(x.sprung),b&&(f=_("haupt.naehe"),c=b.knopf,d=b.id)};if(H.ansicht!=="himmel")ii&&(r=ii.kopf[0],a=ii.kopf[1]);else if(H.spielt){let x=[...sy].reverse().find(b=>b.t<=t&&t-b.t<b.dauer),v=n-$e.zaehle(t-30*de);o=x?x.satz:n?`${ie.monat(t)}.`:_("haupt.keinStern"),l=x&&x.stufe?x.stufe:n?_("haupt.in30",qa(v)):Js?_("haupt.ersterZuendet",ie.tag(Js.t)):""}else if(H.stern){let x=H.stern,v=$e.repos[x.repo],b=(t-x.t)/de;r=ie.zahl(x.nr),a=_("haupt.sternNr",x.nr,Ys(v))+nu(v),o=b>=0?_("haupt.lichtAlt",ie.dauer(b)):_("haupt.nochNicht"),l=`${ie.wt(x.t)} ${ie.tag(x.t)}${Wd(x)} · ${_("haupt.sternKonto",ie.zahl(x.gnr))}${x.klasse?" · "+_("haupt.meilenstein"):""}. ${x.login?_("haupt.sternVon",x.login):_("haupt.sternNamenlos")}`,f=zt?"":_("haupt.sternTasten")}else if(H.nah&&e)r=String(e.neu),a=_("haupt.unterSprung",Ys(i),`${ie.wt(Mt.start)} ${ie.uhr(Mt.start)}`),y();else if(H.repo>=0&&!(H.repo===Mt.repo&&e)){let x=$e.repos[H.repo],v=$e.zaehle(t,x.i),b=p(x.i);if(r=ie.zahl(v),a=(x.leer?_("haupt.unterRepoLeer",Ys(x)):zt&&x.roh.length>12?_("haupt.unterRepoKurz",Ys(x)):_("haupt.unterRepo",Ys(x),ie.tag(x.start)))+nu(x),m&&m.repo===x.i)h(m);else{let A=$e.woche(t,x.i),I=$e.median8(t,x.i);o=x.leer?_("haupt.repoLeer"):v?I==null?_("haupt.wocheJung",qa(A)):_("haupt.woche",qa(A),I):_("haupt.repoNochNicht"),l=b==null?_("haupt.besucherNichts"):_("haupt.besucher14",ie.zahl(b),ie.kurz($e.REC0+u*de))+(I!=null&&Fd(A,I)?" "+_("haupt.nichtsUngewoehnlich"):"")}}else if(e)H.repo===Mt.repo&&(r=String(e.gesamt),a=(zt&&i.roh.length>12?_("haupt.unterRepoKurz",Ys(i)):_("haupt.unterRepo",Ys(i),ie.tag(i.start)))+nu(i)),y();else if(m)h(m);else{let x=$e.woche(t,-1),v=$e.median8(t,-1),b=v!=null&&Fd(x,v),A=$e.hinweise.some(I=>Ml[I.severity]<2);o=$e.repos.length?n?_(v==null?"haupt.ersteWochen":b?"haupt.ruhig":"haupt.mehrLicht"):_("haupt.keinStern"):_("haupt.keinRepo"),l=$e.repos.length?n?v==null?_("haupt.wocheJung",qa(x)):_("haupt.woche",qa(x),v)+" "+(b?A?"":_("haupt.nichtsZuTun"):ay(t,x)):Js?_("haupt.ersterZuendet",ie.tag(Js.t)):_("haupt.keinSternMehr"):_("haupt.keinRepoMehr")}$i(ot("jahr"),H.spielt&&t>=$e.E0?String(new Date(t).getUTCFullYear()):""),$i(ot("zahl"),r),$i(ot("unter"),a),$i(ot("lese"),H.ansicht!=="himmel"&&ii&&ii.lies||""),$i(ot("satz"),o),$i(ot("stufe"),l),$i(ot("folge"),f);let C=ot("tat");$i(C,c),C.className=c?"da leise":"",C.dataset.id=d,ot("hin").disabled=!(e&&!H.nah&&!H.stern&&H.ansicht==="himmel"&&!H.spielt),ot("hin").tabIndex=ot("hin").disabled?-1:0,ot("anker").style.display=o&&H.ansicht==="himmel"?"":"none";{let x=Math.abs(t-Wn)<jn?_("haupt.jetzt"):_("haupt.zurueck",ie.dauer((Wn-t)/de));$i(ot("uhr"),zt||Tn?`${ie.wt(t)} ${ie.kurz(t)} · ${ie.uhr(t)}<span>${new Date(t).getUTCFullYear()} · ${x}${Math.abs(t-Wn)<jn?" · "+_("zeit.utc"):""}</span>`:`${ie.wt(t)} ${ie.tag(t)} · ${ie.uhr(t)} ${_("zeit.utc")}<span>${x}</span>`)}let E=$e.quellenStand(),M=$e.hinweise.filter(x=>H.repo<0||!x.repo||x.repo===$e.repos[H.repo].roh).sort((x,v)=>Ml[x.severity]-Ml[v.severity]),W=E.map(x=>x.kurz+x.zustand).join("|")+"|"+M.length+"|"+H.repo;if(ts.get("q")!==W){ts.set("q",W);let x=E.filter(B=>B.zustand==="frisch").length,v=E.filter(B=>B.zustand!=="frisch").map(B=>B.zustand==="gestoert"?`<b>${_("haupt.qGestoert",B.name)}</b>`:`${B.name} ${B.kurz}`),b=M.length,A=M.filter(B=>Ml[B.severity]<2).length,I=b?A?`<b>${_("haupt.hinweise",b)}</b>`:_("haupt.hinweise",b):"",U=ot("qknopf"),se=E.find(B=>B.zustand==="gestoert")||E.find(B=>B.zustand!=="frisch"),fe=`${_("haupt.quellen")}: ${_("haupt.qFrisch",x)} · ${v.join(" · ")||_("haupt.qAlleFrisch")}${I?" · "+I:""}`,re=E.filter(B=>B.zustand==="gestoert"),Ae=re.length?`<b>${re.length===1&&re[0].name.length<=9?_("haupt.qGestoert",re[0].name):_("haupt.qGestoertN",re.length)}</b>`:A?I:se?_("haupt.qNichtFrisch",E.length-x):I||_("haupt.qKurzFrisch");U.innerHTML=zt||Tn?Ae:`${_("haupt.quellen")}: ${_("haupt.qFrisch",x)} · ${v.join(" · ")||_("haupt.qAlleFrisch")}${I?" · "+I:""}`,U.setAttribute("aria-label",fe.replace(/<[^>]+>/g,"")),document.documentElement.style.setProperty("--qb",Math.ceil(U.getBoundingClientRect().width)+"px");let N=B=>{let te=er(B.url),ae=bn(B[Gi].title);return te?`<a href="${bn(te)}" target="_blank" rel="noopener noreferrer">${ae}</a>`:ae};ot("qtafel").innerHTML=`<button class="zu" data-zu="qtafel" aria-label="${_("haupt.qSchliessen")}">${_("haupt.schliessen")}</button><h2>${_("haupt.qTitel")}</h2>`+E.map(B=>`<p data-z="${B.zustand}">${B.text}</p>`).join("")+($e.roh.synced_at?`<p>${_("haupt.qStand",`${ie.wt(Date.parse($e.roh.synced_at))} ${ie.tag(Date.parse($e.roh.synced_at))}, ${ie.uhr(Date.parse($e.roh.synced_at))} ${_("zeit.utc")}`)}</p>`:"")+`<h2>${_("haupt.hTitel")}</h2>`+(b?M.map(B=>`<p data-h="${B.severity}"><b>${_("haupt.schwere."+B.severity)}</b> · ${N(B)}<br>${bn(B[Gi].action)}</p>`).join(""):`<p>${_("haupt.hKeine")}</p>`)}let P=`${r} ${a.replace(/<[^>]+>/g,"")}. ${o.replace(/<[^>]+>/g,"")} ${l.replace(/<[^>]+>/g,"")}`;!Ct.Z.greif&&!Ct.Z.spiel&&Ct.Z.ziel==null&&Ct.Z.v===0&&$i(ot("lies"),P);{let x=no();for(let v of document.querySelectorAll("[data-zeit]"))v.setAttribute("aria-current",String(Math.abs(Qa[v.dataset.zeit]-x)<jn))}let X=`${ie.wt(t)} ${ie.tag(t)}, ${ie.uhr(t)}`;if(ts.get("ar")!==X){ts.set("ar",X);let x=ot("ring");x.setAttribute("aria-valuetext",X),x.setAttribute("aria-valuenow",Math.round((t-Ct.T_MIN)/jn))}}var Wd=t=>t.genau?", "+ie.uhr(t.t):t.art==="seen"?", "+_("haupt.gesehen",ie.uhr(t.t)):", "+_("haupt.nurTag"),qd=$e.repos.map(t=>{let e=document.createElement("button");return e.className="name",e.dataset.repo=t.i,e.dataset.treffer="",e.style.setProperty("--c",ki(Ln[t.i])),ot("namen").appendChild(e),{r:t,b:e,w:0,text:""}}),va=new Map,au=0,Ka={},Al=1;function Xa(t,e,n,i,s="",r=null){let a=va.get(t);if(!a){if(a={el:document.createElement(r?"button":"div")},a.el.dataset.key=t,r){a.el.dataset.treffer="";for(let o in r)a.el.dataset[o]=r[o]}ot("marken").appendChild(a.el),va.set(t,a)}return(a.html!==i||a.cls!==s)&&(a.html=i,a.el.innerHTML=i,a.cls=s,a.el.className="marke "+s,a.w=a.el.offsetWidth,a.h=a.el.offsetHeight),a.el.style.transform=`translate(${Math.round(e)}px,${Math.round(n)}px) translate(${s.includes("rechts")?"-100%":/ mitte|^mitte/.test(s)?"-50%":"0"},${s.includes("ueber")?"-100%":s.includes("mittig")?"-50%":"0"})`,a.lauf=au,a.el}var ha=(t,e)=>t[0]<e[2]&&t[2]>e[0]&&t[1]<e[3]&&t[3]>e[1],Rl=()=>qt-ga,br=null;function oy(t,e){if(!(zt||Tn)||!Pe)return br=null;let n=H.ansicht==="himmel"&&H.nah&&Pe.BOGEN.nahM()>.8,i=H.ansicht!=="himmel"&&Zt&&Zt.name===H.ansicht&&Pe.morph()>.9;if(!n&&!i)return br=null;let s=Pe.kam,r=[n?"nah":Zt.key,Xt,qt,Math.round(e/6e4),s.dist.toFixed(1),s.az.toFixed(3),s.pol.toFixed(3),s.sx.toFixed(3),s.sy.toFixed(3),s.x.toFixed(1),s.z.toFixed(1)].join("|");if(br&&br.sig===r)return br;let a=8,o=Math.ceil(Xt/a),l=Math.ceil(qt/a),c=new Uint8Array(o*l),f=[],d=(g,y)=>{g<0||y<0||g>=Xt||y>=qt||(c[(y/a|0)*o+(g/a|0)]=1,f.push(g,y))},u=g=>{let y=t(g);y&&d(y[0],y[1])},p=(g,y)=>{let m=t(g),h=t(y);if(!m||!h)return;let C=Math.max(1,Math.ceil(Math.hypot(h[0]-m[0],h[1]-m[1])/6));if(!(C>400))for(let E=0;E<=C;E++)d(m[0]+(h[0]-m[0])*E/C,m[1]+(h[1]-m[1])*E/C)};if(n){let g=Pe.BOGEN;for(let y of $e.repos[Mt.repo].sterne)y.nah&&y.t<=e&&u(y.nah);for(let y=g.H0+.3;y<g.H1-.3;y+=.12)u(g.punkt(y,g.LAGE.reifO)),u(g.punkt(y,g.LAGE.reifU)),u(g.punkt(y,g.LAGE.reifO,-.75))}else{for(let h of $e.sterne){if(h.t>e)break;h.alt&&h.alt[3]>0&&u(h.alt)}if(Zt.korn){let h=0;for(let C of $e.koerner){if(++h%2)continue;let E=Zt.korn(C);if(E)if(E.length>5&&Zt.fluss)for(let M of[.1,.3,.5,.7,.9]){let W=1-M;u([W*W*E[0]+2*W*M*(E[6]??(E[0]+E[3])/2)+M*M*E[3],W*W*E[1]+2*W*M*(E[7]??(E[1]+E[4])/2)+M*M*E[4],W*W*E[2]+2*W*M*(E[8]??(E[2]+E[5])/2)+M*M*E[5]])}else u(E)}}let g=Zt.zeichnung(),y=g.lp||[],m=g.lc||[];for(let h=0;h+5<y.length;h+=6)Math.max(m[h],m[h+1],m[h+2])>.2&&p([y[h],y[h+1],y[h+2]],[y[h+3],y[h+4],y[h+5]]);if(Zt.figur)for(let h of Zt.figur())u(h)}return br={sig:r,z:a,cols:o,rows:l,c,pk:f}}function ly(){au++;let t=Ct.Z.T,e=Mt.lage(t),n=[],i=x=>Pe.projiziere(x[0],x[1],x[2]),s=Pe.morph(),r=H.ansicht==="himmel"&&s<.15,a=H.ansicht!=="himmel"&&s>.9&&Zt&&Zt.name===H.ansicht,o=ot("kopf").getBoundingClientRect(),l=x=>{x.sperr=!0,n.push(x)};if(l([o.left-10,o.top,o.right+10,o.bottom+6]),Tn||zt){let x=ot("werk").getBoundingClientRect();l([x.left-6,0,Xt,x.bottom+2])}let c=ot("anker");if(zt?c.style.top&&(c.style.top=""):c.style.top=Math.round(o.bottom+(Tn?8:26))+"px",document.body.classList.contains("tief"))for(let x of["zurueck","blaettern"]){let v=ot(x).getBoundingClientRect();v.width&&l(zt?[v.left-14,v.top-8,v.right+14,v.bottom+12]:[v.left-6,v.top+4,v.right+6,v.bottom-4])}if(c.style.display!=="none"){let x=c.getBoundingClientRect();l([x.left-8,x.top-8,x.right+8,x.bottom+8]);let v=e&&!H.nah?i(Mt.mitte):null;Al+=((v&&v[0]>x.left-30&&v[0]<x.right+30&&v[1]>x.top-24&&v[1]<x.bottom+24?.12:1)-Al)*.12}else Al=1;{let x=(v,b=6,A=4)=>{v&&n.push([v.l-b,v.t-A,v.r+b,v.b+A])};if(zt)n.push([0,jt.frei.b-2,Xt,qt]);else{Tn&&n.push([0,Rl()-40,Xt,qt]),x(jt.nav,10,4),x(jt.uhr,10,2),x(jt.werk,8,4),n.push([0,jt.rad.zeiger-4,Xt,qt]);let v=ot("fuss").getBoundingClientRect();n.push([v.left-8,v.top-6,v.right+8,v.bottom+6])}}{let x=[];if(H.ansicht==="himmel"&&!H.vorspiel){if(x.push([o.left,o.top,o.right,o.bottom]),c.style.display!=="none"){let v=c.getBoundingClientRect();x.push([v.left,v.top,v.right,v.bottom])}jt.nav&&x.push([jt.nav.l+6,jt.nav.t+8,jt.nav.r-6,jt.nav.b-8])}Pe.setzeSchutz(x)}if(zt)document.body.classList.remove("ohnelegende","ohnefolge");else{let x=c.style.display!=="none"?c.getBoundingClientRect().bottom:0,v=document.body,b=ot("legende").getBoundingClientRect(),A=v.classList.contains("ohnefolge"),I=ot("folge").offsetHeight||28,U=x-(A?0:I),se=jt.quelle?jt.quelle.t:qt;v.classList.toggle("ohnelegende",b.height>0&&U+6>b.top&&U>0),v.classList.toggle("ohnefolge",U+I+4>(v.classList.contains("ohnelegende")||!b.height?se:b.top))}let f=[];if(r&&!H.nah&&!H.stern)for(let x of $e.sterne){if(x.t>t)break;let v=i(x.pos);v&&f.push(v[0],v[1])}let d=x=>{for(let v=0;v<f.length;v+=2)if(f[v]>x[0]-5&&f[v]<x[2]+5&&f[v+1]>x[1]-4&&f[v+1]<x[3]+4)return!0;return!1},u="",p="",g=oy(i,t),y=x=>{if(!g)return 0;let v=0,b=Math.max(0,(x[0]+5)/g.z|0),A=Math.min(g.cols-1,(x[2]-5)/g.z|0),I=Math.max(0,(x[1]+3)/g.z|0),U=Math.min(g.rows-1,(x[3]-3)/g.z|0);for(let se=I;se<=U;se++)for(let fe=b;fe<=A;fe++)v+=g.c[se*g.cols+fe];return v},m=(x,v,b,A,I={})=>{let U=Xa(x,v[0],v[1],b,A,I.knopf||null),se=va.get(x),fe=O=>O[2]?A.replace(/\b(rechts|mitte)\b ?/g,"").trim()+(O[2]==="links"?"":" "+O[2]):A,re=O=>O.includes("rechts")?-se.w:/ mitte|^mitte/.test(O)?-se.w/2:0,Ae=A.includes("ueber")?-se.h:A.includes("mittig")?-se.h/2:0,N=[[I.dx||0,I.dy||0],...I.aus||[]];se.platz&&N.unshift(se.platz);let B=null,te=null,ae=null;for(let O of N){let me=re(fe(O)),$=v[0]+O[0]+me,pe=v[1]+O[1]+Ae;I.klemm?$=ci($,I.xmin??8,da()-se.w-8):Tn&&$+se.w>da()&&($=da()-se.w-1);let Ne=[$-3,pe-1,$+se.w+3,pe+se.h+1];if(I.hart){B=[$-me-v[0],O[1],O[2]],te=Ne;break}if(!($>4&&$+se.w<Xt-4&&pe>4&&pe+se.h<qt-4&&!n.some(Xe=>ha(Ne,Xe))))continue;let Ue=I.aufFigur?0:y(Ne),je={ok:[$-me-v[0],O[1],O[2]],bx:Ne,nf:Ue};if(!Ue){ae=je;break}(!ae||Ue<ae.nf)&&(ae=je)}if(!B&&ae&&(ae.nf<=(I.figurMax??0)||I.pflicht)&&(B=ae.ok,te=ae.bx),te&&n.push(te),se.platz=B&&!I.klemm?B:null,U.style.visibility=B?"visible":"hidden",I.aufFigur?U.dataset.af="1":U.dataset.af&&delete U.dataset.af,B&&(B[0]||B[1]||B[2])&&Xa(x,v[0]+B[0],v[1]+B[1],b,fe(B),I.knopf||null),B&&I.fuehr){let O=ci(v[0],te[0],te[2]),me=ci(v[1],te[1],te[3]),$=Math.hypot(O-v[0],me-v[1]);$>16&&(u+=`M${(v[0]+(O-v[0])/$*5).toFixed(1)},${(v[1]+(me-v[1])/$*5).toFixed(1)}L${(O-(O-v[0])/$*3).toFixed(1)},${(me-(me-v[1])/$*3).toFixed(1)}`)}return te};if(r&&H.nah&&e&&Pe.BOGEN.nahM()>.8&&Pe.kam.dist<140){let x=Pe.BOGEN,v=zt||Tn||Xt<1100,b=qt/(2*Math.tan(Pe.kam.fov*Math.PI/360)*Pe.kam.dist),A=H.kandidat!=="k1",I=c.style.display!=="none"&&!zt?c.getBoundingClientRect().right+12:8;if(e.stufe==="offen"){let U=i(x.offen()),se=b*2.2;U&&m("offen",zt?[U[0]+se+12,U[1]-6]:[U[0],U[1]-se-14],`<b><u class="st-offen">${Ud.offen}</u></b><br>${_("haupt.offenMarke")}`,zt?"mittig auflicht":"mitte ueber auflicht",{klemm:!0,xmin:I,aus:zt?[[0,-14],[0,14],[20,-28],[40,0]]:[[0,-12],[0,14],[0,-26],[60,0],[120,0]]})}else Mt.kand.forEach((U,se)=>{let fe=i(x.koerper(se));if(!fe)return;let re=U.id==="k1",Ae=Mt.stufeVon(U,t)||"moeglich",N=H.kandidat===U.id?" wahl":"",B=b*Pe.koerperGr(se)*(re?.55:.3)+8,te=$e.repos[Mt.repo].sterne.filter(Ue=>Ue.sprung&&Ue.t<=t&&Ue.t>=U.t).length,ae=e.neu-te,O=Ae==="gestuetzt"?_("haupt.argGestuetzt",U.geschickt,U.besucher14,ae):_("haupt.argZeit",te,ae)+"<br>"+_(U.geschickt==null?"haupt.argOhneBesucher":"haupt.argWenigBesucher",U.geschickt),me=Ue=>`<b>${ie.uhr(U.veroeffentlicht)} ${U.kurz}</b>${zt&&re?"<br>":" · "}<u class="st-${Ae}">${Ud[Ae]}</u>${v||Ue?"":`<span class="arg"><br>${O}</span>`}`,$=(re?"rechts ":"")+"ueber auflicht"+N,pe=[fe[0]+(re?14:-14),fe[1]-B],Ne={knopf:{k:U.id},klemm:!0,xmin:I,pflicht:!0,aus:[[0,-10],[0,10],[0,-22],[re?40:30,0],[re?90:60,8],[re?140:0,14]]};!m("k-"+U.id,pe,me(Ka[U.id]),$,Ne)&&!v&&!Ka[U.id]&&(Ka[U.id]=!0,m("k-"+U.id,pe,me(!0),$,Ne))});if(e.stufe!=="offen")for(let[U,se,fe]of x.klammern()){let re=i(x.punkt((U+se)/2,x.LAGE.marke,-x.tief()));if(!re)continue;let Ae=fe==="davor"?e.davor:A?e.danach:e.neu;m(fe,[re[0],re[1]+2],fe==="davor"?`<b>${_("haupt.davor",Ae)}</b>${zt?"":"<br>"+_("haupt.imSchatten")}`:`<b>${_("haupt.danach",Ae)}</b>${zt?"":"<br>"+_("haupt.imLicht")}`,"mitte"+(fe==="danach"?" auflicht":""),{klemm:!0,aus:[[0,8],[0,18],[0,30]],pflicht:!0})}{let U=[];for(let se=Math.ceil((Mt.h0+.6)/3)*3;se<=Mt.h1-.6;se+=3)U.push(se);U.forEach((se,fe)=>{let re=i(x.punkt(se,x.LAGE.stunde));re&&m("st"+se,re,String(se).padStart(2,"0")+(fe===U.length>>1?" "+_("haupt.uhr"):""),"mitte "+(zt?"jahr":"leise"),{aufFigur:!0})})}}if(a&&Zt.sperr)for(let x of Zt.sperr)n.push(x);if(a)for(let x of Zt.marken){let v=x.fest?x.fest(Xt,qt,o,i):i(x.p);v&&m("a-"+x.key,v,x.html,x.cls,x)}if(r&&!H.nah&&!H.stern&&!H.spielt&&!document.body.classList.contains("vorspiel")&&$e.spruenge.forEach((x,v)=>{if(x.t>t||H.repo>=0&&H.repo!==x.repo||zt&&H.repo<0)return;let b=$e.repos[x.repo],A=i(x.pos);if(!A)return;let I=null,U=!1,se=null;for(let re of[1,-1,1.6,-1.6,2.3,-2.3])for(let Ae of[2,-5,9]){if(I)break;let N=i($e.punkt(b,x.rad+Ae,re*(b.breite*1.4+5),0));if(!N)continue;let B=N[0]<A[0],te=B?[N[0]-124,N[1]-10,N[0]-4,N[1]+10]:[N[0]+4,N[1]-10,N[0]+124,N[1]+10];te[0]<4||te[2]>Xt-4||te[1]<58||te[3]>Rl()-30||n.some(ae=>ha(te,ae))||d(te)||(I=N,U=B,se=te)}if(!I)return;n.push(se),Xa("sp"+v,I[0]+(U?-6:6),I[1],`<b>+${x.n}</b> ${ie.monat(x.t)}`,(U?"rechts ":"")+"mittig leise",{sprung:v});let fe=Math.hypot(I[0]-A[0],I[1]-A[1]);fe>26&&(u+=`M${(A[0]+(I[0]-A[0])/fe*14).toFixed(1)},${(A[1]+(I[1]-A[1])/fe*14).toFixed(1)}L${I[0].toFixed(1)},${I[1].toFixed(1)}`)}),r&&(H.nah||H.repo>=0)&&!H.stern){let x=$e.repos[H.nah?Mt.repo:H.repo];Pe.RINGE.forEach((v,b)=>{if(v.rad<x.radStart-4||H.nah&&v.jahr||v.rad>$e.radius(t)+1)return;let A=i($e.punkt(x,v.rad,-(x.breite*2.4+3),0));A&&A[0]>20&&A[0]<Xt-80&&A[1]>70&&A[1]<Rl()-40&&!n.some(I=>ha([A[0],A[1]-18,A[0]+64,A[1]+6],I))&&(n.push([A[0],A[1]-18,A[0]+64,A[1]+6]),Xa("ring"+b,A[0]+4,A[1]-17,v.name,"leise"))})}let h=r&&!H.nah&&!H.stern||a&&Zt.namen,C=i([0,0,0]),E=Math.max(16,Math.min(100,$e.radius(t))),M=[...qd].sort((x,v)=>(v.r.i===H.repo)-(x.r.i===H.repo)||(e&&v.r.i===Mt.repo?1:0)-(e&&x.r.i===Mt.repo?1:0)||v.r.n-x.r.n);for(let x of M){let v=h&&x.r.start<=t&&!document.body.classList.contains("vorspiel"),b=0,A=0,I="",U=$e.zaehle(t,x.r.i),se=r&&e&&x.r.i===Mt.repo?`<em>${_("haupt.seit",e.neu,ie.uhr(Mt.start))}</em>`:"",fe=`<b>${x.r.name}</b>${a&&Zt.nurName?"":`<i>${ie.zahl(U)}</i>`}${se}`;if(x.text!==fe&&(x.text=fe,x.b.innerHTML=fe,x.w=x.b.offsetWidth),v&&a){let re=Zt.namen(x.r,U),Ae=re&&i(re);if(Ae){b=Math.min(Ae[0],da()-x.w-6),v=!1;for(let N of[0,18,-18,36,-36])if(A=Ae[1]-12+N,!n.some(B=>ha([b,A+3,b+x.w,A+21],B))){v=!0;break}}else v=!1}else if(v){let re=x.r.sterne[Math.max(0,Math.floor(U*.88)-1)],Ae=Math.min(E,re?re.rad:E);v=!1;let N=[];for(let B of[7,11,16,22,29,36])for(let te of[0,.08,-.08,.17,-.17,.28,-.28,.4,-.4])N.push([te,B,B+Math.abs(te)*Ae*1.1]);N.sort((B,te)=>B[2]-te[2]),x.platz&&x.platz[2]<=16&&N.unshift(x.platz);for(let[B,te]of N){let ae=$e.winkel(x.r,Ae)+B,O=Math.cos(ae),me=Math.sin(ae),$=i([(Ae+te)*O,0,(Ae+te)*me]),pe=i([(Ae+3)*O,0,(Ae+3)*me]);if(!$||!pe||!C)break;b=$[0]<C[0]?$[0]-x.w-5:$[0]+5,A=$[1]-12,(zt||Tn)&&(b=ci(b,6,da()-x.w-6));let Ue=[b,A+2,b+x.w,A+22];if(b<6||b+x.w>Xt-6||A<56||A>qt-30||n.some(Xe=>ha(Ue,Xe))||d(Ue))continue;v=!0,x.platz=[B,te,te+Math.abs(B)*Ae*1.1];let je=Math.hypot($[0]-pe[0],$[1]-pe[1]);je>14&&je<120&&(I=`M${pe[0].toFixed(1)},${pe[1].toFixed(1)}L${(pe[0]+($[0]-pe[0])*.82).toFixed(1)},${(pe[1]+($[1]-pe[1])*.82).toFixed(1)}`);break}}v&&(n.push([b-4,A-2,b+x.w+4,A+26]),u+=I),x.b.style.visibility=v?"visible":"hidden",x.b.tabIndex=v?0:-1,v&&(x.b.style.transform=`translate(${Math.round(b)}px,${Math.round(A)}px)`),x.b.classList.toggle("wahl",x.r.i===H.repo),x.b.classList.toggle("fern",r&&H.repo>=0&&x.r.i!==H.repo)}r&&!H.nah&&!H.stern&&H.repo<0&&!document.body.classList.contains("vorspiel")&&Pe.RINGE.forEach((x,v)=>{if(!(!x.jahr||x.rad>$e.radius(t)))for(let b of[.5,.2,.8,-.1,1.1,-.4,1.5,-.8]){let A=Pe.kam.az+b,I=i([x.rad*Math.cos(A),0,x.rad*Math.sin(A)]);if(!I)continue;let U=[I[0]-20,I[1]-10,I[0]+20,I[1]+10];if(!(U[0]<8||U[2]>Xt-8||n.some(se=>ha(U,se))||d(U))){n.push(U),Xa("jr"+v,I[0],I[1],x.name,"mitte mittig jahr");break}}});for(let[x,v]of va)v.lauf!==au&&(v.el.remove(),va.delete(x));ts.get("klammer")!==p&&(ts.set("klammer",p),ot("klammer").setAttribute("d",p)),ts.get("fuehr")!==u&&(ts.set("fuehr",u),ot("fuehr").setAttribute("d",u));let W=ot("kreuz"),P=r&&H.stern?i(Pe.ort(H.stern)):null;W.classList.toggle("da",!!P),P&&W.setAttribute("transform",`translate(${P[0].toFixed(1)},${P[1].toFixed(1)})`),document.body.classList.toggle("tief",H.ansicht==="himmel"&&(H.nah||H.repo>=0||!!H.stern||Pe.istFrei()&&!H.spielt)),document.body.classList.toggle("amrepo",H.ansicht==="himmel"&&(H.repo>=0||H.nah)&&!H.stern);let X=_(H.stern?"haupt.zurueckKnopf":"haupt.ganzerHimmel");ot("zurueck").textContent!==X&&(ot("zurueck").textContent=X)}function ba(t=!H.tabelle){H.tabelle=t;let e=ot("tabelle");if(e.hidden=!t,!t){my(),ot("tab").focus({preventScroll:!0});return}let n=ii&&H.ansicht!=="himmel"?ii.tabelle():cy();e.innerHTML=`<button id="tzu">${_("haupt.tabelleZu")}</button><table><caption>${n.titel}</caption><thead><tr>${n.kopf.map((i,s)=>`<th scope="col" class="${s?"z":""}">${i}</th>`).join("")}</tr></thead><tbody>${n.zeilen.map(i=>`<tr>${i.map((s,r)=>r?`<td class="z">${s}</td>`:`<th scope="row">${s}</th>`).join("")}</tr>`).join("")}</tbody></table><p class="tfuss">${n.fuss||""}${$e.demo?" "+_("haupt.demodaten")+".":""}</p>`,ot("tzu").focus()}function cy(){let t=r=>r==null?"–":ie.zahl(r),e=(r,a)=>r==null||a==null||r===a?"":r>a?" ▲":" ▼",n=!!$e.roh.total.pypi,i=(r,a)=>[r,t(a.stars),t(a.stars_7d)+e(a.stars_7d,a.stars_previous7),t(a.visitors.last7)+e(a.visitors.last7,a.visitors.previous7),t(a.views.last7),t(a.cloners.last7),t(a.downloads),...n?[a.pypi?t(a.pypi.last30):"–"]:[],a.conversion14==null?"–":ie.komma(a.conversion14)+" %",t(a.open_issues),t(a.open_prs),t(a.forks),t(a.watchers),a.last_release?ie.tag(Date.parse(a.last_release)):"–"],s=[...$e.repos].sort((r,a)=>a.n-r.n||(a.summe.visitors.last7||0)-(r.summe.visitors.last7||0));return{titel:_("haupt.tabTitel"),kopf:[_("haupt.tabRepo"),..._("haupt.tabKopf").filter((r,a)=>n||a!==6)],zeilen:[...s.map(r=>{let a=er(r.url),o=(a?`<a href="${bn(a)}" target="_blank" rel="noopener noreferrer">${r.voll}</a>`:r.voll)+(r.privat?` <small>${_("haupt.privat")}</small>`:"")+(r.ci?` <small>${_("haupt.ciRot",bn(r.ci))}</small>`:"");return i(o,r.summe)}),...$e.repos.length>1?[i(_("haupt.tabAlle"),$e.roh.total)]:[]],fuss:_("haupt.tabFuss",ie.kurz(Date.parse($e.roh.window_end)))}}var pa={tasten:"hilfe",qtafel:"qknopf",dtafel:"demo"};function fa(t,e){let n=ot(t);e==null&&(e=n.hidden);for(let s in pa)s!==t&&(ot(s).hidden=!0,ot(pa[s]).setAttribute("aria-expanded","false"));let i=!n.hidden;n.hidden=!e,ot(pa[t]).setAttribute("aria-expanded",String(e)),e?(n.scrollTop=0,n.querySelector(".zu").focus({preventScroll:!0})):i&&n.contains(document.activeElement)&&ot(pa[t]).focus({preventScroll:!0})}var Xd=()=>{let t=!1;for(let e in pa)ot(e).hidden||(t=!0,fa(e,!1));return t},Za=0,Pl=!1,Zd=-9,ou=NaN,Ya=!0,yr=[],pu=qn.get("q")!=null,Is=pu?+qn.get("q"):2,ua={n:0,sum:0},Sl=null,hy=0,ma=0,zl=0,El=!1,ps=0,lu=0,cu=!1,wr=null,Il=!1,uy=+(qn.get("lupe")||1),Bd=qn.has("wiege")?+qn.get("wiege"):null;function Zn(){Zd=performance.now()/1e3,!Pl&&!document.hidden&&(Pl=!0,Za=performance.now(),requestAnimationFrame(Cl))}function so(){Ka={},Mr=null;for(let e of va.values())e.platz=null;for(let e of qd)e.platz=null;Xt=innerWidth,qt=innerHeight,zt=ja.matches,Tn=!zt&&Ll.matches,ga=ot("ring").getBoundingClientRect().height||150;let t=Math.min(devicePixelRatio||1,Is===2?2:Is===1?1.5:1);Pe&&(Pe.qualitaet(Is),Pe.groesse(Xt,qt,t)),Ct.groesse(Xt,ga,Math.min(devicePixelRatio||1,2),zt,parseFloat(getComputedStyle(ot("rand")).paddingBottom)||0),ot("zeichnung").setAttribute("viewBox",`0 0 ${Xt} ${qt}`),Ya=!0,ts.delete("q"),jt=to(),fy(),jt=to(),gu()}function fy(){let t=ot("fuss"),e=ot("werk");if(zt||Tn||!jt){t.style.bottom=e.style.bottom="";return}let n=jt.rad,i=a=>n.cy-Math.sqrt(Math.max(0,n.Rr*n.Rr-(a-n.cx)**2)),s=t.getBoundingClientRect(),r=e.getBoundingClientRect();t.style.bottom=Math.round(Math.max(52,qt-i(Math.min(s.right,n.cx))+14))+"px",e.style.bottom=Math.round(Math.max(10,qt-i(Math.max(r.left,n.cx))+2))+"px"}function Cl(t){if(document.hidden){Pl=!1;return}if((innerWidth!==Xt||innerHeight!==qt||ja.matches!==zt||(!ja.matches&&Ll.matches)!==Tn)&&dispatchEvent(new Event("resize")),!Xt||!qt){Za=t,requestAnimationFrame(Cl);return}if((Tl||ma&&t>ma)&&(Tl||(ma=zl>t?zl:0),Tl=!1,iy()),Pe&&H.ansicht!=="himmel"&&!Hi&&Zt&&Zt===ii&&ii.pose&&!Pe.istFrei()){let o=ii.pose,l=Pe.soll;["dist","pol","x","y","z","sx","sy","fov"].some(c=>Math.abs(o[c]-l[c])>1e-4*Math.max(1,Math.abs(o[c])))&&Pe.flieg(o,li,3.6)}let e=t-Za,n=t/1e3-Zd;if(!li&&n>40&&!H.spielt&&++hy%2){requestAnimationFrame(Cl);return}let i=Math.min(.05,(t-Za)/1e3)*uy;Za=t,ty=t/1e3,ps+=i;let s=Ct.schritt(i),r=Ct.Z.T;if(H.vorspiel&&(!cu&&ps>lu+.5&&(cu=!0,Ct.spiele(Kd,Wn,2)),ps>lu+2.9&&ro()),r!==ou){ou=r,wr||Ls(),Pe&&Pe.setzeZeit(r,ps,li),Ya=!0;let o=$e.bekanntBis(r);if(o!==Sl&&(Pe&&Pe.setzeStaubHi(o,Sl==null||Math.abs(o-Sl)>1),Sl=o),H.ansicht!=="himmel"&&ii&&!Hi){let l=ru(H.ansicht);ii=l,Zt&&l.key!==Zt.key?io():Pe&&(Zt=l,Pe.setzeZeichnung(l.zeichnung()))}Ui()}if(Hi&&Pe.morph()<.34){let o=Hi;Hi=null,o()}let a=!0;if(Pe){let o=li||Il?0:ci((n-1.6)/3,0,1);if(H.ansicht==="himmel"&&!H.vorspiel&&Pe.treib(i*o*(H.spielt?.05:H.nah?0:H.stern?.02:.014)),H.ansicht==="himmel")Pe.neige(H.nah&&!li?Math.sin(ps*.21)*.035*o:0,0);else{let f=wr?wr[0]/Xt-.5:0,d=wr?wr[1]/qt-.5:0,u=Zt&&Zt.neig!=null?Zt.neig:1;Pe.neige(Bd!=null?Bd*.07*u:li?0:(Math.sin(ps*.16)*.07+f*.16)*u,li?0:-d*.1*u)}if(H.ansicht==="himmel"&&eo()==="ueber"&&!H.vorspiel&&!Pe.istFrei()){let f=Vi("ueber"),d=ci(($e.radius(r)+6)/104,.2,1);Pe.soll.dist=f.dist*(.14+.86*d),H.spielt&&(Pe.soll.pol=f.pol-(1-d)*.22)}if(H.ansicht==="himmel"&&!H.nah&&!H.stern&&!H.spielt&&Pe.istFrei()){let f=Pe.soll.dist;if(f<80&&H.repo<0){let d=Pe.naechsterBei();d&&(H.repo=d.repo,El=!0,Pe.setzeWahl(H.repo),xa(),Ui())}else f>135&&El&&H.repo>=0&&(H.repo=-1,Pe.setzeWahl(-1),xa(),Ui());H.repo<0&&(El=!1)}let l=Mt.lage(r),c=$e.bekanntBis(r);a=Pe.bild(i,li?1e3:ps,{T:r,repo:H.ansicht==="himmel"?H.nah?Mt.repo:H.repo:-1,stern:!!H.stern,lage:l,radJetzt:Math.min($e.radius(r),$e.radius(Wn)+.9),ereignisNah:H.nah&&H.ansicht==="himmel",kandidat:H.nah?H.kandidat:"k0",ringe:H.ansicht==="himmel"&&(H.nah||H.repo>=0),jahre:H.ansicht==="himmel"&&!H.nah&&!H.stern&&!H.vorspiel,reich:El&&Pe.istFrei(),fluss:!!(Zt&&Zt.fluss)&&H.ansicht==="herkunft"&&!Hi,staubLo:H.ansicht!=="himmel"&&!Hi?0:c-13,novaDimm:Al}),ly()}for(let o of es)o.bild&&o.bild(i,li?1e3:ps);if((Ya||s)&&(Ct.zeichne({repo:H.nah?Mt.repo:H.repo}),Ya=!1),yr.push(e),yr.length>240&&yr.shift(),!pu&&e<200&&n<=40&&(ua.n++,ua.sum+=e,ua.n>=90)){let o=ua.sum/ua.n;ua={n:0,sum:0},o>26&&Is>0&&(Is--,so())}if(!ot("diag").hidden&&Pe){let o=[...yr].sort((c,f)=>c-f),l=Pe.stats();ot("diag").textContent=_("haupt.diag",(yr.reduce((c,f)=>c+f,0)/yr.length).toFixed(1),o[Math.floor(o.length*.95)].toFixed(1),Is,l.aufrufe,Pe.zahlSichtbar(),$e.zaehle(r),l.nebel,l.dunkel,l.fern)}!li||!a||s||Ct.Z.greif||Hi||ma||n<1.5?requestAnimationFrame(Cl):Pl=!1}document.addEventListener("visibilitychange",()=>{document.hidden||Zn()});addEventListener("resize",()=>setTimeout(()=>{let t=ot("ansichten").querySelector("[aria-current=page],[aria-current=true],[aria-selected=true],[aria-pressed=true]");t&&ep(t),gu()},260));addEventListener("resize",()=>{so(),H.ansicht!=="himmel"&&Pe?(Nl(),io(),Pe.flieg(Vi("diagramm"),!0)):Pe&&Pe.flieg(Vi(eo()),!0),Ui(),ma=performance.now()+220,zl=performance.now()+700,Zn()});for(let t of[ja,Ll])t.addEventListener?.("change",()=>dispatchEvent(new Event("resize")));addEventListener("orientationchange",()=>{ma=performance.now()+120,zl=performance.now()+600,Zn()});{let t=()=>{Tl=!0,Zn()};if(window.visualViewport&&visualViewport.addEventListener("resize",()=>{innerWidth!==Xt||innerHeight!==qt?dispatchEvent(new Event("resize")):t()}),window.ResizeObserver){let e=new ResizeObserver(t);for(let n of["kopf","ansichten","fuss","uhrzeile","ring","rand","anker"])e.observe(ot(n))}}var Kd=Math.max($e.E0,Mt.da&&Wn-Mt.start<3*de?Mt.start-25*jn:Wn-2*de);function dy(){H.vorspiel=!0;let t=Vi("ueber");Pe.flieg({...t,az:t.az-.55,dist:t.dist*.5,pol:1.28,sx:t.sx*.4,sy:0},!0),Pe.setzeDefokus(.4,!0),Ct.Z.T=Kd,Pe.setzeZeit(Ct.Z.T,0,!0),requestAnimationFrame(()=>{Pe.flieg(t,!1,1.7),Pe.setzeDefokus(0)}),lu=ps,cu=!1}function ro(t){H.vorspiel&&(H.vorspiel=!1,document.body.classList.remove("vorspiel"),t&&(Ct.geh(Wn,!0),Pe.setzeDefokus(0,!0),Pe.flieg(Vi("ueber"),!0)))}function py(){let t=[...$e.repos.filter(s=>!s.leer&&s.start>$e.E0).slice(0,12).map(s=>[s.start-4*de,s.start+24*de,1]),...$e.spruenge.map(s=>[s.t-2*de,s.ende+3*de,2.3]),...$e.besVon<$e.RECN?[[$e.REC0+$e.besVon*de-2*de,$e.REC0+$e.besVon*de+12*de,1.2]]:[],...Mt.da?[[Mt.start-3*de,Wn,2.8]]:[]].filter(s=>s[1]<=Wn+1).sort((s,r)=>s[0]-r[0]),e=[],n=$e.E0-2*de;for(let[s,r,a]of t)s<=n||(e.push([n,s,Math.max(.3,(s-n)/de/110)]),e.push([s,r,a]),n=r);let i=e.reduce((s,r)=>s+r[2],0);return{dauer:i,bahn:s=>{let r=s*i;for(let[a,o,l]of e){if(r<=l)return a+(o-a)*(r/l);r-=l}return Wn}}}function js(){H.spielt&&(H.spielt=!1,document.body.classList.remove("reise"),ot("spiel").classList.remove("laeuft"),ot("spiel").textContent=_("haupt.vonAnfang"),Ui())}function mu(){if(H.spielt){Ct.halt(),js(),H.ansicht==="himmel"&&_i();return}H.ansicht==="himmel"&&(H.nah=!1,H.stern=null,H.repo=-1,_i()),H.spielt=!0,document.body.classList.add("reise"),ot("spiel").classList.add("laeuft"),ot("spiel").textContent=_("haupt.anhalten");let t=py();if(Ct.spieleBahn(t.bahn,t.dauer),Pe&&(Pe.setzeZeit(Ct.Z.T,ps,!0),Pe.schnitt(),ou=Ct.Z.T,H.ansicht==="himmel")){let n=Vi("ueber");Pe.flieg({...n,dist:n.dist*.2,pol:n.pol-.2},!0)}Ui();let e=()=>{if(H.spielt)if(Ct.Z.spiel)setTimeout(e,300);else{let n=H.ansicht==="himmel";js(),n&&Mt.lage(Ct.Z.T)&&si.ereignis()}};setTimeout(e,400),Zn()}for(let t of["gesturestart","gesturechange","gestureend"])document.addEventListener(t,e=>{(!e.target.closest||!e.target.closest("#tabelle"))&&e.preventDefault()},{passive:!1});document.addEventListener("touchmove",t=>{t.touches.length>1&&!(t.target.closest&&t.target.closest("#tabelle"))&&t.preventDefault()},{passive:!1});function my(){let t=window.visualViewport,e=document.querySelector('meta[name="viewport"]');if(!t||!e||t.scale<1.02)return;let n=e.getAttribute("content");e.setAttribute("content",n+",minimum-scale=1,maximum-scale=1"),setTimeout(()=>e.setAttribute("content",n),350)}function Yd(t,e,n){for(let i of document.querySelectorAll("[data-treffer]")){if(i.disabled||i.style.visibility==="hidden")continue;let s=i.getBoundingClientRect();if(s.width&&t>=s.left-n&&t<=s.right+n&&e>=s.top-n&&e<=s.bottom+n)return i}return null}function Jd(t){t.dataset.repo!=null&&+t.dataset.repo===Mt.repo&&H.ansicht==="himmel"&&!H.nah&&Mt.lage(Ct.Z.T)?si.ereignis():t.dataset.repo!=null?si.repo(+t.dataset.repo===H.repo&&H.ansicht==="himmel"?-1:+t.dataset.repo):t.dataset.k?(H.kandidat=t.dataset.k,Ui()):t.dataset.sprung!=null?si.sprung(+t.dataset.sprung):t.id==="hin"&&si.ereignis()}var Jn=ot("himmel"),ns=new Map,En=null,Ja=0,kl=null;Jn.addEventListener("contextmenu",t=>t.preventDefault());Jn.addEventListener("pointerdown",t=>{if(Zn(),Il=!0,H.vorspiel&&ro(!0),Xd(),Ct.greif(t.clientX,t.clientY)){Jn.setPointerCapture(t.pointerId),En={ring:!0},js();return}if(ns.set(t.pointerId,[t.clientX,t.clientY]),Jn.setPointerCapture(t.pointerId),ns.size===1)En={x:t.clientX,y:t.clientY,t:performance.now(),vx:0,vy:0,weg:0,schieb:t.button===2||t.shiftKey};else{let[e,n]=[...ns.values()];Ja=Math.hypot(e[0]-n[0],e[1]-n[1]),kl=[(e[0]+n[0])/2,(e[1]+n[1])/2],En=null}Jn.classList.add("zieht")});Jn.addEventListener("pointermove",t=>{if(En&&En.ring){Ct.bewege(t.clientX),Zn();return}if(ns.has(t.pointerId)){if(ns.set(t.pointerId,[t.clientX,t.clientY]),Zn(),ns.size>=2){let[e,n]=[...ns.values()],i=Math.hypot(e[0]-n[0],e[1]-n[1]),s=[(e[0]+n[0])/2,(e[1]+n[1])/2];Pe&&Ja&&(Pe.zoom(Ja/i,s[0],s[1]),Pe.schieb(s[0]-kl[0],s[1]-kl[1])),Ja=i,kl=s}else if(En){let e=t.clientX-En.x,n=t.clientY-En.y,i=performance.now(),s=Math.max(1,i-En.t);En.weg+=Math.abs(e)+Math.abs(n),En.vx=En.vx*.5+e/s*500,En.vy=En.vy*.5+n/s*500,En.x=t.clientX,En.y=t.clientY,En.t=i,En.weg>5&&Pe&&(ms(),En.schieb?Pe.schieb(e,n):Pe.dreh(e,n),Ls())}return}t.pointerType==="mouse"&&(wr=[t.clientX,t.clientY],Qd(t.clientX,t.clientY),li&&Zn())});var jd=t=>{if(En&&En.ring){Ct.los(),En=null,Il=!1,xa(),Zn();return}ns.has(t.pointerId)&&(ns.delete(t.pointerId),Jn.classList.remove("zieht"),Ja=0,ns.size===0&&(Il=!1),En&&ns.size===0&&(En.weg<=6?gy(t.clientX,t.clientY,t.pointerType!=="mouse"):!En.schieb&&performance.now()-En.t<80&&Pe&&Pe.schwung(En.vx,En.vy)),En=null,Zn())};Jn.addEventListener("pointerup",jd);Jn.addEventListener("pointercancel",jd);Jn.addEventListener("wheel",t=>{if(t.preventDefault(),Zn(),H.vorspiel&&ro(!0),Ct.bandBei(t.clientX,t.clientY)){Ct.rad(Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:t.deltaY),js();return}Pe&&H.ansicht==="himmel"&&(ms(),Pe.zoom(Math.exp(ci(t.deltaY,-160,160)*.0022),t.clientX,t.clientY))},{passive:!1});Jn.addEventListener("dblclick",t=>{Pe&&H.ansicht==="himmel"&&!Ct.bandBei(t.clientX,t.clientY)&&!Pe.greifStern(t.clientX,t.clientY,14)&&Pe.zoom(.45,t.clientX,t.clientY)});Jn.addEventListener("pointerleave",t=>{t.pointerType==="mouse"&&(Ls(),wr=null,Pe&&Pe.setzeHi())});Jn.addEventListener("webglcontextlost",t=>{t.preventDefault(),ot("stoer").hidden=!1,ot("schicht").style.visibility=ot("zeichnung").style.visibility="hidden"});Jn.addEventListener("webglcontextrestored",()=>{ot("stoer").hidden=!0,ot("schicht").style.visibility=ot("zeichnung").style.visibility="",so(),_i(!0),Zn()});var da=()=>jt?jt.frei.r:Xt;function Ls(){ot("tipp").classList.remove("da"),ot("lese").classList.remove("weicht"),ot("unter").classList.remove("weicht")}function ms(){H.spielt&&(Ct.halt(),js())}var hu=" · "+_("haupt.licht")+" ";function Od(t){let e=Ct.Z.T;return`<b>${$e.repos[t.repo].name}</b> · ${_("haupt.sternKurz",t.nr)} · ${ie.tag(t.t)}${Wd(t)}${hu}${_("haupt.alt",ie.dauer(Math.max(0,(e-t.t)/de)))}`}function Qd(t,e){let n=ot("tipp"),i=null,s=t,r=e,a={},o=!1;if(Ct.bandBei(t,e)){Jn.style.cursor="ew-resize",Ls();return}if(Jn.style.cursor="",Pe&&H.ansicht!=="himmel"){if(Zt&&Zt.zeiger&&Pe.morph()>.95&&Zt.zeiger(t,e)){Ls(),Pe.setzeHi(),Jn.classList.add("zeigt");return}if(Zt&&Pe.morph()>.95){let l=Pe.greifStern(t,e,9);if(l&&l.alt){i=Od(l);let c=Pe.projiziere(l.alt[0],l.alt[1],l.alt[2]);c&&(s=c[0],r=c[1]),a={repo:H.ansicht==="verlauf"?l.repo:-1}}else{let c=Zt.zeig(t,e,Pe.projiziere);if(c){let f=Pe.projiziere(...c.p);i=c.html,f&&(s=f[0],r=f[1]),a={tag:c.tag??-1,quelle:c.quelle??-1,repo:c.repo??-1}}}}}else if(Pe){let l=H.stern?null:Pe.greifStern(t,e,12),c=l?null:Yd(t,e,3);if(l){i=Od(l);let f=Pe.projiziere(...Pe.ort(l));f&&(s=f[0],r=f[1]),o=!0}else if(c)o=!0,c.dataset.repo!=null&&H.repo<0&&!H.nah&&(a={repo:+c.dataset.repo});else if(!H.nah&&!H.stern){let f=Pe.projiziere(0,0,0);f&&Math.hypot(f[0]-t,f[1]-e)<Math.min(30,4e3/Pe.kam.dist)&&(i=_("haupt.kern",ie.zahl($e.zaehle(Ct.Z.T))),s=f[0],r=f[1])}}if(Pe&&Pe.setzeHi(a),Jn.classList.toggle("zeigt",o),i){$i(n,i);let l=ot("lese"),c=H.ansicht!=="himmel",f=Xt<700&&c&&l.textContent?l.getBoundingClientRect():null,d=Tn&&c&&jt&&jt.uhr,u=!!(f&&f.height>20||d);n.classList.toggle("zeile",u),n.classList.toggle("quer",!!d),n.classList.toggle("schmal",!u&&Xt<700),l.classList.toggle("weicht",u&&!d);let p=ot("unter");if(p.classList.remove("weicht"),u){let g,y;if(d){g=Math.round(jt.kopf.l),n.style.width=Math.round(Math.max(200,jt.kopf.r-jt.kopf.l))+"px";let m=n.offsetHeight,h=jt.uhr.t;m>36&&i.includes(hu)&&($i(n,i.slice(0,i.lastIndexOf(hu))),m=n.offsetHeight);for(let C of document.querySelectorAll(".marke")){if(C.style.visibility==="hidden")continue;let E=C.getBoundingClientRect();E.left<jt.kopf.r+6&&E.top>jt.kopf.b-20&&(h=Math.min(h,E.top))}y=Math.round(Math.min(jt.kopf.b+6,h-m-4)),y<jt.kopf.b-1&&p.classList.add("weicht")}else g=Math.round(f.left),y=Math.round(f.top),n.style.width=Math.round(Math.min(f.width,Xt-2*g))+"px";n.style.setProperty("--mx",Math.round(s-g)+"px"),n.style.setProperty("--my",Math.round(r-y)+"px"),n.style.transform=`translate(${g}px,${y}px)`}else{n.style.width="";let g=n.offsetWidth,y=n.offsetHeight,m=Xt<700;n.style.transform=`translate(${Math.round(Math.max(12,Math.min(m?s-g/2:s+14,da()-g-12)))}px,${Math.round(Math.max(60,m?r-y-22:r-32))}px)`}n.classList.add("da")}else Ls()}function gy(t,e,n){if(!Pe)return;if(H.ansicht!=="himmel"){if(Zt&&Zt.tipp&&Zt.tipp(t,e,n))return;Qd(t,e);return}let i=Pe.greifStern(t,e,n?24:14),s=i&&!n?null:Yd(t,e,n?12:4);if(s&&!(n&&Pe.greifStern(t,e,10)))return Ls(),Jd(s);if(!i){Ls();return}if(ms(),Mt.lage(Ct.Z.T)&&i.repo===Mt.repo&&i.sprung&&!H.nah)return si.ereignis();H.nah||H.repo===i.repo||H.stern?si.stern(i):si.repo(i.repo)}function vy(t){let e=H.stern?H.stern.repo:H.nah?Mt.repo:H.repo,n=(e>=0?$e.repos[e].sterne:$e.sterne).filter(s=>s.t<=Ct.Z.T);if(!n.length)return;let i=H.stern?n.indexOf(H.stern):t>0?-1:n.length;H.ansicht="himmel",si.stern(n[ci(i+t,0,n.length-1)])}for(let[t,e,,n]of fu){let i=document.createElement("button");i.dataset.a=t,i.textContent=e,n||i.setAttribute("aria-disabled","true"),ot("ansichten").appendChild(i)}function gu(){let t=ot("ansichten"),e=t.scrollWidth-t.clientWidth;t.classList.toggle("mehr-l",t.scrollLeft>4),t.classList.toggle("mehr-r",t.scrollLeft<e-4)}function ep(t){let e=ot("ansichten");if(e.scrollWidth<=e.clientWidth+1)return;let n=ci(t.offsetLeft-(e.clientWidth-t.offsetWidth)/2,0,e.scrollWidth-e.clientWidth);Math.abs(n-e.scrollLeft)>2&&e.scrollTo({left:n,behavior:li?"auto":"smooth"})}ot("ansichten").addEventListener("scroll",gu,{passive:!0});document.addEventListener("click",t=>{Zn();let e=t.target.closest("button");if(e)if(H.vorspiel&&ro(!0),e.dataset.a){if(e.getAttribute("aria-disabled")==="true")return;ms(),si.ansicht(e.dataset.a)}else if(e.dataset.treffer!=null)Jd(e);else if(e.dataset.zu)fa(e.dataset.zu,!1);else if(e.id==="qknopf")fa("qtafel");else if(e.id==="zurueck")ms(),si.zurueck();else if(e.id==="spiel")mu();else if(e.id==="tab")ba();else if(e.id==="tzu")ba(!1);else if(e.id==="hilfe")fa("tasten");else if(e.id==="demo")fa("dtafel");else if(e.id==="tat"){let n=e.dataset.id;ms(),du("erw").oeffne(n),si.ansicht("erw")}else e.id==="neu"?location.reload():e.id==="sprache"?Bl():e.id==="bild"||e.id==="pzu"?(ms(),document.body.classList.toggle("aufnahme")):e.id==="png"?$d(!1):e.id==="png2"?$d(!0):e.dataset.zeit&&Qa[e.dataset.zeit]!=null?(ms(),fa("dtafel",!1),Ct.geh(Qa[e.dataset.zeit]),H.ansicht!=="himmel"?(xa(),Zn()):e.dataset.zeit!=="ruhig"?si.ereignis():(H.nah=!1,H.stern=null,H.repo=-1,H.ansicht="himmel",_i())):e.dataset.blatt&&tp(+e.dataset.blatt)});function tp(t){let e=$e.repos.filter(s=>s.start<=Ct.Z.T).sort((s,r)=>s.basis-r.basis),n=H.nah?Mt.repo:H.repo,i=e.findIndex(s=>s.i===n);e.length&&(ms(),H.ansicht="himmel",si.repo(e[(i+t+e.length)%e.length].i))}addEventListener("keydown",t=>{if(t.metaKey||t.ctrlKey)return;if(Zn(),H.tabelle){let i=ot("tabelle"),s=t.key;return s==="Escape"||s==="t"||s==="T"?ba(!1):s==="Tab"?(ot("tzu").focus(),t.preventDefault()):s==="ArrowDown"||s==="ArrowUp"||s==="PageDown"||s==="PageUp"||s===" "?(i.scrollBy(0,s==="ArrowDown"?60:s==="ArrowUp"?-60:s==="PageUp"?-.8*qt:.8*qt),t.preventDefault()):s==="Home"?i.scrollTop=0:s==="End"&&(i.scrollTop=i.scrollHeight),void 0}{let i=Object.keys(pa).find(s=>!ot(s).hidden);if(i&&t.key==="Tab"){let s=[...ot(i).querySelectorAll("button")],r=s.indexOf(document.activeElement);s[(r+(t.shiftKey?-1:1)+s.length)%s.length].focus(),t.preventDefault();return}}H.vorspiel&&ro(!0);let e=t.key.length===1?t.key.toLowerCase():t.key,n=no();if(e==="ArrowLeft"||e==="ArrowRight"){let i=e==="ArrowLeft"?-1:1;if(js(),t.altKey){let s=[...Ct.rastFein(),...Ct.sprungTage].sort((a,o)=>a-o),r=i>0?s.find(a=>a>n+jn):s.reverse().find(a=>a<n-jn);r!=null&&Ct.geh(r)}else Ct.geh(n+i*(t.shiftKey?hn:de));t.preventDefault(),setTimeout(xa,50)}else if(e==="Home")Ct.geh($e.E0);else if(e==="End"||e==="j")js(),Ct.geh(Wn);else if(e==="Escape"||e==="0")document.body.classList.contains("aufnahme")?document.body.classList.remove("aufnahme"):Xd()||(ms(),si.zurueck());else if(e>="1"&&e<="9")$e.repos[+e-1]&&si.repo(+e-1);else if(e==="l")Bl();else if(e==="e")si.ereignis();else if(e==="n"||e==="p")vy(e==="n"?1:-1);else if(e==="ArrowUp"||e==="ArrowDown"){let i=du(),s=e==="ArrowUp"?-1:1;i.schritt?i.schritt(s):tp(s),t.preventDefault()}else if(e===" "&&t.target.tagName!=="BUTTON")mu(),t.preventDefault();else if((e==="+"||e==="-")&&Pe)Pe.zoom(e==="+"?.75:1.33,Xt/2,qt/2);else if(e==="t")ba();else if(e==="a")document.body.classList.toggle("aufnahme");else if(e==="d")ot("diag").hidden=!ot("diag").hidden;else if(e==="q")Is=(Is+2)%3,pu=!0,so();else{let i=fu.find(s=>s[2]===e&&s[3]);i&&si.ansicht(i[0])}});function $d(t){if(!Pe)return;let e=Pe.standbild(),n=new Image;n.onload=()=>{let i=document.createElement("canvas"),s=n.width/Xt,r=Pe.projiziere(Pe.kam.x,0,Pe.kam.z)||[Xt/2,qt/2],a=Mt.lage(Ct.Z.T)&&!H.nah&&H.repo<0?Pe.projiziere(...Mt.mitte):null,o=a?[r[0]*.74+a[0]*.26,r[1]]:r,l=t?Math.min(n.width,Math.round(n.height*.8)):n.width,c=t?Math.round(l*1.25):n.height,f=0;i.width=l,i.height=c;let d=i.getContext("2d"),u=t?l/(430*s):1;if(t){let C=Math.min(n.width,Math.round(l*1.24)),E=Math.round(ci(o[0]*s-C/2,0,n.width-C)),M=l/C,W=Math.round(n.height*M);if(d.fillStyle="#000",d.fillRect(0,0,l,c),W<=c){let P=Math.round((c-W)*.56);d.drawImage(n,E,0,C,n.height,0,P,l,W);for(let[X,x]of[[P,P+W*.14],[P+W,P+W*.86]]){let v=d.createLinearGradient(0,X,0,x);v.addColorStop(0,"#000"),v.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=v,d.fillRect(0,Math.min(X,x)-1,l,Math.abs(x-X)+2)}}else{let P=Math.round(c/M),X=Math.round(ci(o[1]*s-P*.52,0,n.height-P));d.drawImage(n,E,X,C,P,0,0,l,c)}}else d.drawImage(n,f,0,l,c,0,0,l,c);let p=s*Math.min(1,u),g=48*p;d.fillStyle="#eef0f5",d.font=`200 ${Math.round(104*p)}px ${getComputedStyle(ot("zahl")).fontFamily}`,d.fillText(ot("zahl").textContent,g,148*p),d.font=`400 ${Math.round(16*p)}px -apple-system,system-ui,sans-serif`,d.fillStyle="rgba(238,240,245,.82)",d.fillText(ot("unter").textContent,g+3*p,182*p);let y=g+13*p,m=c-44*p;d.lineWidth=3*p,d.strokeStyle="#6b717c",d.beginPath(),d.arc(y,m,11*p,0,6.2832),d.stroke(),d.fillStyle="#fff3dc",d.beginPath(),d.arc(y,m,2.6*p,0,6.2832),d.fill(),d.strokeStyle="#ffb326",d.lineWidth=2.4*p,d.beginPath(),d.moveTo(y,m-15*p),d.lineTo(y,m-7*p),d.stroke(),d.fillStyle="#eef0f5",d.font=`600 ${Math.round(13*p)}px -apple-system,system-ui,sans-serif`;try{d.letterSpacing=`${(3*p).toFixed(1)}px`}catch{}d.fillText("STERNWARTE",y+24*p,m+5*p);try{d.letterSpacing="0px"}catch{}d.fillStyle="rgba(238,240,245,.82)",d.font=`400 ${Math.round(13*p)}px -apple-system,system-ui,sans-serif`,d.textAlign="right",d.fillText(`${ie.wt(Ct.Z.T)} ${ie.tag(Ct.Z.T)}${$e.demo?" · "+_("haupt.demodaten"):""}`,l-g,m+5*p);let h=document.createElement("a");h.download=t?"sternwarte-4x5.png":"sternwarte.png",h.href=i.toDataURL("image/png"),window.__aufnahme={w:i.width,h:i.height},qn.get("probe")!=="1"?h.click():window.__aufnahme.url=h.href},n.src=e}function Hd(){let t=Jn.getContext("2d")||document.createElement("canvas").getContext("2d");if(Jn.width=Xt*2,Jn.height=qt*2,!t)return;t.setTransform(2,0,0,2,0,0),t.globalCompositeOperation="source-over",t.fillStyle="#000",t.fillRect(0,0,Xt,qt);let e=_r+(zt?.2:.74),n=zt?Math.min(1.6,Xt/250):Math.min(3.4,qt/265,(Xt-420)/250),i=Xt*(zt?.5:.58),s=zt?qt*.36:qt*.45,r=Ct.Z.T,a=Math.sin(e),o=Math.cos(e),l=u=>[i+(u[0]*a-u[2]*o)*n,s-(u[0]*o+u[2]*a)*n*.55-u[1]*n],c=(u,p,g,y,m)=>{let h=t.createRadialGradient(u,p,0,u,p,g);h.addColorStop(0,y.replace("A",m)),h.addColorStop(1,y.replace("A",0)),t.fillStyle=h,t.fillRect(u-g,p-g,2*g,2*g)};t.globalCompositeOperation="lighter";let f=0;for(let u of $e.sterne){if(u.t>r||(f++,u.gnr%5))continue;let[p,g]=l(u.pos),y=Ln[u.repo];c(p,g,20*n,`rgba(${Math.round(y[0]*255)},${Math.round(y[1]*255)},${Math.round(y[2]*255)},A)`,.014)}if(f){let[u,p]=l([0,0,0]);c(u,p,26*n,"rgba(255,226,180,A)",.3),c(u,p,7*n,"rgba(255,250,240,A)",.8)}for(let u of $e.sterne){if(u.t>r)continue;let[p,g]=l(u.pos),y=(r-u.t)/de,m=y<1.5?"170,205,255":y<60?"255,246,234":y<400?"255,214,140":"250,130,70",h=y<1.5?2.1:1+u.klasse*.45;c(p,g,h*3.4,`rgba(${m},A)`,.2),t.fillStyle=`rgb(${m})`,t.beginPath(),t.arc(p,g,h,0,6.3),t.fill()}if(Mt.lage(r)){let[u,p]=l(Mt.mitte);t.strokeStyle="rgba(190,215,255,.7)",t.lineWidth=1.2;for(let g of[14,22])t.beginPath(),t.ellipse(u,p,g,g*.55,0,0,6.3),t.stroke()}t.globalCompositeOperation="source-over"}{let t={D:$e,S:H,ring:Ct,himmel:Pe,ruhig:uu,P:qn,weck:()=>Zn(),zeige:()=>_i(),angewandt:()=>Zt,setzeRepo:e=>{H.repo=e,_i()},buehne:()=>jt,stelle:()=>{H.ansicht!=="himmel"&&Pe&&!Hi&&(Nl(),io(),Pe.flieg(Vi("diagramm"),li,3.6),Zn())}};for(let e of es)e.start&&e.start(t)}ot("ring").setAttribute("aria-valuemax",Math.round((Un-Ct.T_MIN)/jn));so();{let t=qn.get("t");if(t){let e=Qa[t]??(/^\d+$/.test(t)?+t*jn:NaN);Number.isFinite(e)&&(Ct.Z.T=ci(e,Ct.T_MIN,Un))}qn.get("repo")&&(H.repo=$e.repos.findIndex(e=>e.roh===qn.get("repo"))),qn.get("a")&&fu.some(e=>e[0]===qn.get("a")&&e[3])&&(H.ansicht=qn.get("a")),qn.get("e")==="1"&&H.ansicht==="himmel"&&Mt.lage(Ct.Z.T)&&(H.nah=!0,H.repo=-1),qn.get("k")==="k1"&&Mt.kand[1]&&(H.kandidat="k1"),qn.get("diag")&&(ot("diag").hidden=!1)}Pe?li||qn.get("intro")==="0"||location.hash.length>1&&!qn.get("lupe")&&qn.get("intro")!=="1"?(document.body.classList.remove("vorspiel"),Pe.setzeZeit(Ct.Z.T,0,!0),_i(!0)):(_i(!0),dy()):(document.body.classList.remove("vorspiel"),ot("namen").style.display="none",Ui(),zt||(ot("anker").style.top=Math.round(ot("kopf").getBoundingClientRect().bottom+26)+"px"),Hd(),Ct.zeichne({repo:-1}),ot("legende").textContent=_("haupt.ohneGl"),setInterval(()=>{Ct.schritt(.05)&&(Ui(),Hd(),Ct.zeichne({repo:-1}))},50));Zn();Pu(()=>Math.abs(no()-Wn)<jn&&!H.spielt&&!H.tabelle);window.__sternwarte={D:$e,S:H,ring:Ct,himmel:Pe,geh:si,zeige:_i,weck:Zn,spiele:mu,pose:Vi,buehne:()=>jt,ansicht:()=>Zt,figur:()=>br,zahlen:()=>({gezeichnet:Pe?Pe.zahlSichtbar():null,daten:$e.zaehle(Ct.Z.T),lage:Mt.lage(Ct.Z.T),zeiten:[...yr],stufe:Is})};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
