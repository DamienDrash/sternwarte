<p align="center">
  <img src="assets/banner.svg" width="100%" alt="Sternwarte. Jeder GitHub-Stern ist ein Stern. Galaxie, Besucherverlauf, Frühwarnung, MCP-Server.">
</p>

<p align="center"><img src="sternwarte/static/icon-256.png" width="112" alt=""></p>

<h1 align="center">Sternwarte</h1>

<p align="center"><a href="README.md" lang="en">English</a> · <b>Deutsch</b></p>

<p align="center">
  Eine selbst gehostete Sternwarte für deine GitHub-Repos: eine Galaxie, in der jeder Stern ein echter ist,<br>
  Zahlen über GitHubs 14 Tage hinaus, Warnungen mit Handlungsvorschlag und ein MCP-Server für dein tägliches Briefing.
</p>

<p align="center">
  <a href="https://damiendrash.github.io/sternwarte/"><b>Live-Demo</b></a> ·
  <a href="docs/DEPLOYMENT.md">Einrichtung</a> ·
  <a href="docs/MCP.md">ChatGPT und Claude</a> ·
  <a href="docs/ALERTS.md">Frühwarnregeln</a>
</p>

<p align="center">
  <img src="docs/images/galaxy.webp" width="100%" alt="Die Seite mit Demodaten: eine Spiralgalaxie, in der jeder helle Punkt ein GitHub-Stern und jeder Arm ein Repo ist, links die Zahl aller Sterne mit einem Satz zur Lage, oben die acht Ansichten, unten das Zeitrad.">
</p>
<p align="center"><sub>Die Seite mit simulierten Demodaten · von der laufenden Seite aufgenommen</sub></p>

GitHub zeigt Besucherzahlen nur 14 Tage lang und nur je Repo, danach sind sie weg. Die Sternwarte holt sie alle sechs
Stunden ab, bewahrt sie in einer SQLite-Datei auf und zeigt alle Repos auf einer Seite. Die Seite ist ein Instrument: eine
Galaxie mit einem Arm je Repo, ein Zeitrad, das sie auf jeden Tag zurückdreht, und acht Ansichten derselben Sterne. Sie sagt,
was sich geändert hat, was jetzt wichtig ist und wie sicher sie sich ist.

> [!NOTE]
> **Stufe Alpha, erste Version vom 2026-12-22.** Schnittstellen können sich noch ändern. Alle bekannten Lücken stehen in der
> [englischen README](README.md#development-status), die auch sonst die ausführlichere ist.

## Auf einen Blick

- **Eine Galaxie, die zählt:** ein heller Punkt je GitHub-Stern, ein Arm je Repo, der Abstand von der Mitte ist das Datum. Das Zeitrad dreht alles auf jeden Tag und jede Stunde zurück.
- **Acht Ansichten derselben Sterne:** Verlauf, Anteile, Stunden, Besucher, Herkunft, Umlauf (Downloads, Klone, PyPI, offene Issues) und Erwähnungen, jede mit einer Tabelle.
- **Sprünge und was sie erklären könnte:** Ein Tag mit so vielen Sternen wie sonst in einer Woche bekommt eine Nahaufnahme mit den Veröffentlichungen in seiner Nähe, von „Ursache offen“ bis „stark gestützt“. Zeitliche Nähe, nie ein Beweis.
- **Verlauf über 14 Tage hinaus** für Aufrufe, Besucher, Klone, Quellen und beliebte Seiten.
- **Unbekannt ist nicht null:** Fehlende Tage sind Lücken, und verglichen wird nur, wenn beide Wochen vollständig sind.
- **16 Frühwarnregeln**, jede mit einem Vorschlag für den nächsten Schritt.
- **Veröffentlichungen und ihre Wirkung:** findet Listeneinträge auf GitHub, Hacker News, Feeds und Websites, die Besucher schicken, und vergleicht die Woche davor mit der Woche danach ([Einzelheiten](docs/PUBLICATIONS.md)).
- **MCP-Server mit sieben Nur-Lese-Werkzeugen**, über HTTPS mit OAuth für ChatGPT und Claude oder lokal über stdio.
- **Zwei getrennte Ports:** Das Dashboard bleibt im privaten Netz, öffentlich ist nur der MCP-Endpunkt.
- **Nichts von fremden Servern:** Die Seite lädt nur vom eigenen Dienst; three.js ist mitgeliefert ([wie sie gebaut wird](frontend/README.md)). Ohne WebGL 2 bleiben Sätze, Zeitrad und Tabellen.

## Ausprobieren

Mit der [GitHub CLI](https://cli.github.com), bei der du schon angemeldet bist:

```bash
git clone https://github.com/DamienDrash/sternwarte && cd sternwarte
export STERNWARTE_OWNER=dein-github-name
python3 -m sternwarte collect --via-gh
python3 -m sternwarte serve
```

Danach <http://127.0.0.1:8080> öffnen. Für den Dauerbetrieb auf einem Server: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Lizenz

[Apache License 2.0](LICENSE). Kein Produkt von GitHub, OpenAI oder Anthropic.
