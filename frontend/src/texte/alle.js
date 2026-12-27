// All sentences of the page, by module. Each file holds both languages side by side, so that none is forgotten;
// check/texte.test.mjs fails when the keys of the two differ.
import basis from "./basis.js";
import haupt from "./haupt.js";
import rad from "./rad.js";
import raum from "./raum.js";
import umlauf from "./umlauf.js";
import erw from "./erw.js";

const MODULE = { ...basis, haupt, rad, raum, umlauf, erw };
export const TEXTE = { de: {}, en: {} };
for (const [name, m] of Object.entries(MODULE)) { TEXTE.de[name] = m.de; TEXTE.en[name] = m.en; }
