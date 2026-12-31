"use strict";
/* Xgo Map Skills — tests. Run: node test.js */
const fs = require("fs"), path = require("path"), dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const readme = fs.readFileSync(path.join(dir, "README.md"), "utf8");
let pass = 0, fail = 0;
const ok = (c, n) => { if (c) pass++; else { fail++; console.log("FAIL:", n); } };
const has = (s, n) => ok(html.includes(s), n || "has: " + s.slice(0, 60));
const hasnt = (s, n) => ok(!html.toLowerCase().includes(s.toLowerCase()), n || "lacks: " + s);

/* files: exactly 12 */
const files = fs.readdirSync(dir).filter(f => !f.startsWith("."));
ok(files.length === 14, "exactly 14 files (got " + files.length + ": " + files.join(",") + ")");
["index.html","icon.webp","README.md","LICENSE","PRIVACY.md","CODEOWNERS","CONTRIBUTING.md","404.html","BRANCH-PROTECTION.md","CHANGELOG.md","CODE_OF_CONDUCT.md","test.js", "SECURITY.md","SUPPORT.md"]
  .forEach(f => ok(fs.existsSync(path.join(dir, f)), "file exists " + f));
const icon = fs.readFileSync(path.join(dir, "icon.webp"));
ok(icon.slice(0,4).toString() === "RIFF" && icon.slice(8,12).toString() === "WEBP", "icon is webp");
ok(icon.length > 2000 && icon.length < 60000, "icon compressed size sane");
/* icon.webp is 256x256 (VP8L/VP8 header check via dimensions in file is brittle; check embedded copies byte-match) */
const embedded = [...html.matchAll(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/g)].map(m => Buffer.from(m[1], "base64"));
ok(embedded.length >= 4, "embedded webp images >=4 (favicon+apple+watermark+picture), got " + embedded.length);
const iconCopies = embedded.filter(b => b.equals(icon));
ok(iconCopies.length >= 3, "embedded icon byte-matches icon.webp x>=3 (favicon/apple/watermark), got " + iconCopies.length);
const picCopies = embedded.filter(b => !b.equals(icon));
ok(picCopies.length === 2, "picture + v4 hero distinct from icon");
if (picCopies.length) ok(picCopies[0].slice(0,4).toString() === "RIFF" && picCopies[0].length < 80000, "picture is compressed webp");
ok(fs.readFileSync(path.join(dir,"LICENSE"),"utf8").includes("All Rights Reserved"), "license ARR");
ok(fs.readFileSync(path.join(dir,"CODEOWNERS"),"utf8").includes("@xgo-dotcom"), "codeowners");
const contrib = fs.readFileSync(path.join(dir,"CONTRIBUTING.md"),"utf8");
ok(contrib.toLowerCase().includes("ask first"), "contributing ask first");
ok(contrib.includes("Xgo Map Skills"), "contributing named for this app");
ok(contrib.toLowerCase().includes("pull request"), "contributing PR only");

/* identity / style specs */
has("Xgo Map Skills", "title name"); has("v1000.0", "version"); has("A$20/month", "price");
has("By Joel Garland", "byline"); has("Joel Garland / Xgo", "copyright");
has('name="viewport"', "viewport phone");
has("nav.rail", "left rail"); has("perspective:520px", "3d perspective");
has("preserve-3d", "preserve-3d"); has("railPopIn", "pop animation");
has("overflow-y:auto", "rail scrolls"); has("orbitRing", "orbit ring selected");
has("font-size:15.5px", "smaller clearer 15.5px font");
has("font-weight:500", "weight 500"); has("line-height:1.55", "line-height 1.55");
has("font-size:15px", "15px phone font");
has("font-size:11.5px;font-weight:700", "rail labels 11.5px bold");
has("xgo-watermark", "watermark class"); has("opacity:.30", "watermark transparent");
has("clamp(250px,68vw,390px)", "watermark big");
has('rel="apple-touch-icon"', "apple touch icon");
has("AI-generated illustration — not a photograph", "icon labelled AI illustration");
has("AI-generated illustration of a topographic map", "picture alt labelled");
has("prefers-reduced-motion", "reduced motion");
has("How it works — picture guide", "picture guide heading");
has('aria-label="How Map Skills works diagram"', "diagram aria");
["Orient the map","Scale + legend","Grid + compass","Plan the route"].forEach(s => has(s, "diagram step " + s));
ok((html.match(/<svg /g) || []).length >= 6, ">=6 labelled svg diagrams, got " + (html.match(/<svg /g) || []).length);
["Compass rose","Scale bar","Grid reference","Contours and hill profile","Latitude and longitude grid"]
  .forEach(s => has(s, "diagram labelled: " + s));

/* pages + rail */
["start","compass","scale","grid","contours","symbols","latlon","route","quiz","log","links","help"].forEach(p => {
  has('data-page="' + p + '"', "rail button " + p);
  has('id="page-' + p + '"', "page " + p);
});
has("showPage", "nav function"); has('data-goto="compass"', "start compass button wired");
has('data-goto="start"', "help back button wired"); has('data-goto="links"', "help links button wired");

/* educational content */
["Never","Soggy","declination","magnetic north","back bearing"].forEach(s => has(s, "compass content " + s));
["1:25,000","1:50,000","scale bar","as the crow flies"].forEach(s => has(s, "scale content " + s));
["along the corridor","up the stairs","eastings first","6-figure"].forEach(s => has(s, "grid content " + s));
["contour interval","index contour","spot height"].forEach(s => has(s, "contour content " + s));
["River / creek","Walking track","Trig point","Campsite","Power line"].forEach(s => has(s, "symbol " + s));
["Equator","Prime Meridian","27.47","111 km"].forEach(s => has(s, "latlon content " + s));
["Naismith","Tell a trusted person","Triple Zero"].forEach(s => has(s, "route/safety " + s));

/* interactive wiring: every control id referenced in JS */
["basicsGrid","basicsDetail","bearingRange","dirRow","needle","bearingOut","dirOut","backOut",
 "scaleSel","customWrap","customScale","mapCm","realKm","scaleOut","scaleWorking",
 "gridPrompt","gridBoard","gridFeedback","gridNew","gridScore",
 "contourRow","contourDetail","symSearch","symGrid","symDetail",
 "latRange","lonRange","latLonOut","latLonNote",
 "legName","legKm","legUp","legAdd","legSample","legClear","legList","routeKm","routeUp","routeTime","routeNote","routeCopy","routeMsg",
 "quizBox","quizScore","quizRestart",
 "logDate","logSkill","logMins","logNote","logAdd","logExport","logCopy","logClear","logMsg","logCount","logTotal","logList",
 "linkList","linkDetail"].forEach(id => {
  has('id="' + id + '"', "control #" + id);
  ok(html.includes('$("#' + id + '")') || html.includes("#" + id), "js uses #" + id);
});
has("addEventListener", "event listeners");
ok((html.match(/addEventListener/g) || []).length >= 25, ">=25 listeners (every button works)");
has("localStorage", "log saved locally"); has("xgoMapSkillsLog.v1", "log key");
has("navigator.clipboard", "copy buttons"); has("createObjectURL", "export download");

/* maths correctness (replicated from app formulas, also string-checked) */
has("function mapToRealM(cm,denom){return cm/100*denom;}", "scale formula map->real");
has("function realToMapCm(m,denom){return m*100/denom;}", "scale formula real->map");
has("function backBearing(deg)", "back bearing fn");
has("function routeTimeHours(km,ascentM){return km/4+ascentM/600;}", "naismith formula");
const mapToRealM = (cm, d) => cm / 100 * d, realToMapCm = (m, d) => m * 100 / d;
ok(mapToRealM(1, 25000) === 250, "1cm @1:25k = 250m");
ok(mapToRealM(4, 25000) === 1000, "4cm @1:25k = 1km");
ok(mapToRealM(2, 50000) === 1000, "2cm @1:50k = 1km");
ok(mapToRealM(1, 100000) === 1000, "1cm @1:100k = 1km");
ok(mapToRealM(4, 10000) === 400, "4cm @1:10k = 400m");
ok(realToMapCm(1000, 25000) === 4, "1km @1:25k = 4cm");
ok(Math.abs(realToMapCm(mapToRealM(7.3, 30000), 30000) - 7.3) < 1e-9, "scale round-trip custom");
const backBearing = d => (((d + 180) % 360) + 360) % 360;
ok(backBearing(45) === 225 && backBearing(270) === 90 && backBearing(0) === 180, "back bearings");
const DIRS = ["N","NE","E","SE","S","SW","W","NW"];
const bearingName = deg => DIRS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
ok(bearingName(0) === "N" && bearingName(90) === "E" && bearingName(180) === "S" && bearingName(315) === "NW", "bearing names cardinal");
ok(bearingName(359) === "N" && bearingName(22) === "N" && bearingName(23) === "NE", "bearing names rounding");
const routeTimeHours = (km, up) => km / 4 + up / 600;
ok(routeTimeHours(8, 600) === 3, "naismith 8km+600m = 3h");
ok(routeTimeHours(4, 0) === 1, "naismith flat 4km = 1h");
ok(Math.abs(routeTimeHours(2.5, 120) - 0.825) < 1e-9, "naismith sample leg");

/* grid game + quiz data integrity (parsed from source) */
const feats = [...html.matchAll(/\["([^"]+)","([A-E][1-4])"\]/g)];
ok(feats.length === 12, "12 grid features, got " + feats.length);
ok(new Set(feats.map(f => f[2])).size === 12, "grid feature refs unique");
has("function guessGrid", "grid guess fn"); has("function newGridRound", "grid new round fn");
const quizQs = (html.match(/\["(?:You walk|On a 1:|In a grid|Contour lines|Contours bend|On most|Brisbane|Using Naismith)/g) || []).length;
ok(quizQs === 8, "quiz has 8 questions, got " + quizQs);
has("Score 0 / 8", "quiz score label");

/* links: official + labelled third party, allowlist only */
ok(html.includes('id="xgo-subscribe"') && html.includes('Subscribe with Stripe — A$20/month') && html.includes('Subscribe with PayPal — A$20/month') && !html.includes('Buy Now') && readme.includes('Subscribe with Stripe — A$20/month') && readme.includes('Subscribe with PayPal — A$20/month'), 'subscription-only Stripe+PayPal buttons present');
const urls = [...html.replace(/https:\/\/(?:buy\.stripe\.com|checkout\.stripe\.com|www\.paypal\.com)\/[^\s\"'<]+/g,'').matchAll(/https?:\/\/[^\s"'<]+/g)].map(m => m[0]);
const allowed = ["https://www.ga.gov.au/","https://www.bom.gov.au/",
 "https://www.hydro.gov.au/","https://www.openstreetmap.org/"];
urls.forEach(u => ok(allowed.includes(u), "only allowed url: " + u));
ok(urls.length === allowed.length, "all 4 links present");
has("OFFICIAL", "official label"); has("THIRD PARTY", "third party label");
has('target="_blank"', "links new tab"); has('rel="noopener noreferrer"', "links noopener");
has("Geoscience Australia", "geoscience link");

/* honest limits, no fake claims */
["education only","not</b> a navigation or safety device","does <b>not</b> use live GPS",
 "official, up-to-date maps","Not affiliated","teaching examples, not real places"]
 .forEach(s => has(s, "honest: " + s.slice(0, 40)));
["live GPS tracking enabled","your location is","GPS location detected","guaranteed safe route",
 "official Geoscience Australia app","real-time position"].forEach(s => hasnt(s, "no fake claim: " + s));
hasnt("<iframe", "no iframe"); hasnt("getUserMedia", "no camera");
hasnt("fetch(", "no network fetch"); hasnt("XMLHttpRequest", "no xhr");
hasnt("geolocation", "no geolocation API");
ok(readme.includes("not a navigation"), "readme honest navigation");
ok(readme.includes("A$20/month") && readme.includes("v1000.0") && readme.includes("Joel Garland"), "readme price+version+byline");
ok(readme.includes("AI-generated illustration"), "readme icon label");

/* JS syntax: extract script and compile */
const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
let compiles = true; try { new Function(script); } catch (e) { compiles = false; console.log(e.message); }
ok(compiles, "inline JS compiles");
ok(!html.includes("__ICON_B64__") && !html.includes("__PIC_B64__"), "placeholders replaced");
ok(html.length < 320000, "single file size sane (" + html.length + ")");

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
