# The page

The dashboard is one page, "the instrument": a sky, a time wheel and eight views of the same stars and grains.
Its sources are here; what the service serves is in `sternwarte/static/`:

| File | What it is |
|---|---|
| `sternwarte/static/index.html`, `instrument.css` | written by hand, served as they are |
| `sternwarte/static/instrument.js` | the bundle of `src/haupt.js` and three.js 0.170 (MIT), built by esbuild, **checked in** |
| `src/` | the sources of the bundle |
| `src/texte/` | every sentence, German and English side by side |
| `check/` | checks against a running page; need Chrome, not needed to build |

Identifiers in `src/` are German, as the design was written; comments and everything outside are English.

```bash
npm ci --ignore-scripts    # esbuild and three.js, pinned in package-lock.json
npm test                   # both languages have the same keys, no sentence is left in the code
npm run build              # writes ../sternwarte/static/instrument.js
npm run check              # fails if the bundle in the repository does not match the sources (CI runs this)
```

## Modules

| Module | Job |
|---|---|
| `daten.js` | fetches `api/instrument.json` and turns it into what the views read; places stars and grains |
| `zahl-daten.js`, `erw-daten.js` | downloads, clones, PyPI, issues, pages; publications with the verdict of the day shown |
| `haupt.js` | state, sentences, labels, input, sources and warnings, the table of the galaxy |
| `himmel.js`, `bild.js`, `erw-himmel.js` | the scene in WebGL 2 |
| `ring.js` | the time wheel |
| `ansichten.js` | registration of the views |
| `ansichten-raum.js` | growth, shares, origin |
| `ansichten-rad.js` | hours, visitors |
| `ansichten-umlauf.js` | orbit: downloads, clones, PyPI, open issues and pull requests |
| `erwaehnungen.js`, `erw-stil.js` | mentions: publications and what followed them |
| `buehne.js` | measures the free field between the controls; no view works with fixed sizes |
| `i18n.js` | language, formats, escaping |

Rules the code keeps:

- **The page judges nothing.** Verdicts, jumps and stages come from the server (`sternwarte/instrument.py`,
  `metrics.py`). The page counts rows and picks the state that held at the moment of the wheel.
- **Unknown is never zero.** A null from the server is drawn as a dashed empty frame and the word, never as 0.
- **Text of strangers is escaped once**, where it enters (`daten.js`, `erw-daten.js`, through `esc()`), and links are
  made only from `http` and `https` addresses, with `rel="noopener noreferrer"`.
- **No time of day without a source.** Only a star GitHub named a moment for (`precision: exact`) stands on an hour.

## Where the parts of the old dashboard went

| Old dashboard | Now |
|---|---|
| Galaxy, time lapse, zoom, click on a constellation | Galaxy; "From the start"; drag, wheel, pinch; click on a name or star |
| Slider for the moment | the time wheel, in every view |
| "Needs attention": warnings with a suggested action | the line "Sources … · n warnings" at the wheel opens a panel: state of the sources, then every warning with its level, link and action. It follows the chosen repository |
| "As of …" (last collection) | the same panel, per group of sources and for all |
| Tiles: stars, new in 7 days | head of the galaxy and its sentence |
| Tiles: visitors, views, cloners, downloads, star rate, issues, forks, PyPI | table of the galaxy (key T): one row per repository and one for all, with arrows against the week before; visitors also in "Visitors", downloads, cloners, PyPI, issues and pull requests in "Orbit" |
| Watchers (were collected, never shown) | table of the galaxy |
| Curves of the last 14 days in the tiles | "Visitors" (per day), "Orbit" (30 days per lane) |
| Chart "Stars over time" | "Growth" |
| Rings "Which repository carries what" | "Shares" |
| Charts "Views and visitors", "Clones" | "Visitors" (visitors per day; views are in its table), "Orbit" (clones and cloners) |
| Charts "Downloads over time", "Downloads from PyPI" | "Orbit" |
| Marks for releases and publications in the charts | notches on the lane of downloads in "Orbit"; bodies in "Mentions" |
| Card "Publications and their effect" | "Mentions": list, verdict, before and after, by repository |
| Table "Repositories compared" | table of the galaxy |
| Lists "Where visitors come from", "Most popular pages" | "Origin" and its table |
| Red CI of a repository | a warning in the panel, and a note beside the name in the table of the galaxy |
| Filter by repository | click on a name, keys 1 to 9, arrow up and down; it holds in every view |
| Range of the charts (14, 30, 90 days, all) | the time wheel; each view shows the span it can show honestly |
| Language button | in "Help", and key L |
| "Demo with simulated data" | "Demo data, all invented" beside the name, with the moments of the demo's jump |
| Hover: who gave a star | sentence of the chosen star, where GitHub names the person |
| Foot note on how GitHub counts | "Help" and the foot of each table |
| Private repositories (the old page had no mark for them) | the word "private" beside the name in head lines and tables |

## Checks against a running page

They take the address of a running Sternwarte and a free port for a headless Chrome of their own. Start at most two at a time.

```bash
sternwarte demo site && python3 -m http.server -d site 8000 &          # or a real `sternwarte serve`
sh check/all.sh http://127.0.0.1:8000/ en                              # overlap in 16 sizes, about 7 minutes
LANG_PAGE=de node check/overlap.mjs http://127.0.0.1:8000/ 9801 6/16   # one size (1440 x 900), about a minute
node check/tap.mjs http://127.0.0.1:8000/ 9801                         # tapped values stay on screen and off other text
sh check/sway.sh http://127.0.0.1:8000/ 12                             # with side insets and the drift held at both ends
node check/behaviour.mjs http://127.0.0.1:8000/ 9801                   # keys, tables, reduced motion, no WebGL, figures against the payload
node check/look.mjs http://127.0.0.1:8000/ 9801 /tmp name=1440x900@1:a=umlauf
```

| Check | What it finds |
|---|---|
| `overlap.mjs`, `all.sh` | text on text, text cut off or off screen, the figure under bar, sources or clock, labels on figures, a text key or `NaN` shown, console errors and refusals of the content security policy. The states follow from the data shown, so it runs against the demo, a real database and the cases below |
| `tap.mjs` | the value shown after a tap lies on screen and touches no visible text |
| `sway.sh` | the same as `overlap.mjs` with the slow drift of the views held at either end, landscape with side insets |
| `behaviour.mjs` | arrow keys and the wheel as a slider, every view has a table, reduced motion draws only on change, without WebGL lists and tables remain, the figures in the head lines equal sums over the payload |
| `texte.test.mjs` | no browser: the two languages match |

Edge cases as invented databases (nothing, one repository, forty, no star, ten thousand, longest names, gaps, no
traffic, failing sources, private, midnight): `uv run python tests/cases.py <folder>` writes one static page per case.

Known limits: more than 64 repositories are not drawn (size of the colour table in the shaders); a frame time on phones
has not been measured; Safari and Firefox have been tried by nobody yet.
