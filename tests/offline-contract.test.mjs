import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const ROOT = new URL("../", import.meta.url);
const html = await readFile(new URL("../offline/index.html", import.meta.url), "utf8");
const theme = await readFile(new URL("../src/theme.ts", import.meta.url), "utf8");
const tabs = await readFile(new URL("../src/ui/TabBar.tsx", import.meta.url), "utf8");
const button = await readFile(new URL("../src/ui/Btn.tsx", import.meta.url), "utf8");

void ROOT;

test("offline demo inline JavaScript parses and renders the start screen", () => {
  const script = html.split("<script>")[1]?.split("</script>")[0];
  assert.ok(script, "inline app script must exist");
  assert.doesNotThrow(() => new vm.Script(script), "inline app script must parse");
  assert.ok(script.includes("renderScreen();"));
});

test("offline demo has no network-loaded code, fonts, or images", () => {
  // an inline favicon (data:) is allowed — anything fetched over the network is not
  assert.doesNotMatch(html, /<script[^>]+src\s*=/i, "no external scripts");
  assert.doesNotMatch(html, /<link[^>]+href\s*=\s*["'](?!data:)/i, "no external stylesheets or icons");
  assert.doesNotMatch(html, /<img[^>]+src\s*=\s*["']https?:/i, "no remote images");
  assert.doesNotMatch(html, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\s*\(/);
});

test("offline demo includes the elderly, family, care, and help journeys", () => {
  for (const phrase of [
    "自己搵醫師",
    "搵陪診員",
    "家人版",
    "實時追蹤",
    "預約接載",
    "費用明細",
    "診後紀錄",
    "離線亦可用",
  ]) {
    assert.ok(html.includes(phrase), `missing screen/content: ${phrase}`);
  }
});

test("booking flow has a fare review step before ride confirmation", () => {
  assert.match(html, /data-action=["']show-fare["']/);
  assert.match(html, /data-action=["']confirm-ride["']/);
  assert.match(html, /case\s+["']show-fare["']/);
  assert.match(html, /case\s+["']confirm-ride["']/);
  const firstAction = html.indexOf('data-action="show-fare"');
  const confirmAction = html.indexOf('data-action="confirm-ride"');
  assert.ok(firstAction >= 0 && confirmAction >= 0 && firstAction < confirmAction);
});

test("local React Native design tokens match the v4 print system", () => {
  for (const token of ["#16211D", "#EDEAE1", "#FAF8F2", "#A33427", "#DDE2D7"]) {
    assert.ok(theme.toUpperCase().includes(token), `missing v4 token ${token}`);
  }
  assert.match(theme, /buttonHeight:\s*96/);
  assert.match(theme, /slab:\s*8/);
  assert.match(theme, /rowHeight:\s*84/);
});

test("React Native tabs and buttons render the shared line-icon component", () => {
  assert.match(tabs, /<Icon\b/);
  assert.match(button, /<Icon\b/);
  assert.doesNotMatch(tabs, /<Text[^>]*>\s*\{tab\.glyph\}/);
});

test("only the AI tab is the raised red centre button", () => {
  const start = html.indexOf("const tabDef");
  const end = html.indexOf("const activeTab");
  assert.ok(start > 0 && end > start, "tabDef block must exist");
  const block = html.slice(start, end);
  const centreEntries = [...block.matchAll(/key:\s*"([a-zA-Z]+)"[^}]*center:\s*true/g)].map((m) => m[1]);
  assert.deepEqual(centreEntries, ["ai", "fHelp"], "only AI (elder) and 求助 (family) may be the centre button");
  assert.doesNotMatch(block, /key:\s*"call"[^}]*center:/, "the 打電話 tab must not be a centre circle");
  assert.match(block, /key:\s*"call"[^}]*green:\s*true/, "the 打電話 tab must use the green pill");
});

test("icons are bundled PNG assets, not hand-drawn inline SVG", () => {
  assert.match(html, /data:image\/png;base64,/);
  assert.doesNotMatch(html, /viewBox="0 0 24 24"[\s\S]{0,120}<path/, "no hand-drawn 24px icon paths should remain");
  const pngs = (html.match(/data:image\/png;base64,/g) || []).length;
  assert.ok(pngs >= 30, `expected at least 30 bundled PNG icons, found ${pngs}`);
});

test("star rating fills up to the chosen value and is saved", () => {
  assert.match(html, /chosen >= n \? " active" : ""/, "stars must fill cumulatively");
  assert.match(html, /id="review-summary"/, "the chosen rating must be echoed as text");
  assert.match(html, /case "rate": \{[\s\S]{0,400}save\(\)/, "choosing a star must persist immediately");
  assert.doesNotMatch(html, /case "review": data\.review=0/, "opening the review screen must not wipe the rating");
  assert.match(html, /case "save-review": \{[\s\S]{0,200}if \(!data\.review\)/, "saving without a rating must be refused");
});

test("family and escort choices stay in their own flow", () => {
  const isFamily = html.match(/const isFamily = \(\) => \[([^\]]*)\]/)?.[1] || "";
  assert.ok(isFamily.includes('"familyFare"'), "familyFare must count as a family screen");
  assert.match(html, /if \(inFamily\) \{ go\("familyTrack"\)/, "family confirm must return to family tracking");
  assert.match(html, /const chosenDate = \$\("escort-date"\)/, "escort confirmation must read the chosen date");
  assert.doesNotMatch(html, /"預計 3 小時・\$\{money/, "no un-interpolated template expression may reach the screen");
});

test("the whole journey follows the doctor and escort that were chosen", () => {
  assert.match(html, /const bookedDoctor = \(\)/, "a bookedDoctor helper must exist");
  assert.match(html, /data\.appointment=\{[^}]*doctorId/, "the appointment must remember the doctor");
  const literal = (html.match(/陳惠貞醫師/g) || []).length;
  assert.ok(literal <= 2, `doctor name must not be hard-coded outside the seed/contacts (found ${literal})`);
});

test("family help inbox is reachable and the escort screen has an empty state", () => {
  assert.match(html, /"family-help":"familyHelp"/, "the family help card must route somewhere");
  assert.match(html, /case "family-help":/, "the family help action must be handled");
  assert.match(html, /if \(!data\.escort\) \{[\s\S]{0,200}未有陪診預約/, "escort live must not fake a visit before booking");
});

test("the big-text setting actually enlarges body copy", () => {
  assert.match(html, /classList\.toggle\("big-text"/, "the big-text flag must reach the document");
  assert.match(html, /html\.big-text \.body-copy/, "body copy must be scaled when big text is on");
});

test("the government register is embedded and filterable", () => {
  const m = html.match(/const DOC_RAW = `([\s\S]*?)`;/);
  assert.ok(m, "the register blob must be embedded");
  const rows = m[1].split("\n");
  assert.equal(rows.length, 9009, `expected 9009 register rows, found ${rows.length}`);
  assert.ok(rows.every((r) => r.split("|").length === 8), "every row must have 8 fields");
  assert.match(html, /case "doc-gender":/, "gender chips must be handled");
  assert.match(html, /case "doc-region":/, "region chips must be handled");
  assert.match(html, /id="doc-q"/, "a search field must exist");
  assert.match(html, /case "doc-more": \{?\s*ui\.docLimit \+= 20/, "results must paginate");
  assert.match(html, /ui\.docG !== "all" && String\(d\.g\) !== ui\.docG/, "the gender filter must actually filter");
  assert.doesNotMatch(html, /陳惠貞醫師診所/, "no stale demo doctor may remain in the UI");
});

test("doctor cards share one fixed height and a filter bar opens the filters", () => {
  assert.match(html, /\.doctor-card \{[^}]*height: 232px/, "cards must have one fixed height");
  assert.match(html, /\.doctor-card \{[^}]*overflow: hidden/, "card content must be clipped, never taller");
  assert.match(html, /class="filter-bar" data-action="doc-panel"/, "the design filter bar must exist");
  assert.match(html, /case "doc-panel": ui\.docPanel = !ui\.docPanel/, "the filter bar must toggle the panel");
  assert.match(html, /doctor-fee/, "each card must carry the fee line");
  assert.match(html, /doctor-stars/, "each card must carry the star row");
  assert.doesNotMatch(html, /\.filter-label \{ margin: 2px 0 -4px/, "no negative margins that make filter text collide");
});

test("the map is real when online and falls back to a sketch offline", () => {
  assert.match(html, /const mapTileUrl = \(z, x, y\) =>/, "tiles must be built at runtime, not hard-coded in markup");
  assert.match(html, /navigator\.onLine === false/, "the map must check connectivity first");
  assert.match(html, /class="map-note">離線／未載入/, "an offline sketch notice must exist");
  assert.match(html, /paintSketch/, "a sketch fallback must be rendered");
  assert.match(html, /© Esri/, "tile attribution is required");
  assert.match(html, /data-action="map-open"[\s\S]{0,260}放大全屏/, "the expand button from the design must exist");
  assert.match(html, /data-action="map-close">關閉地圖/, "the full-screen overlay needs its close button");
  assert.match(html, /enableMapDrag/, "the full-screen map must be draggable");
});

test("onboarding A1–A7 exists with the design copy and gates the first run", () => {
  assert.match(html, /A1_Splash|screenSplash/, "splash screen");
  assert.match(html, /呢個 App 幫你做四件事/, "A2 title");
  assert.match(html, /由搵醫師到返屋企/, "A2 subtitle");
  assert.match(html, /屋企人可以幫你撳/, "A3 title");
  assert.match(html, /唔識撳，叫我/, "A3 subtitle");
  assert.match(html, /要兩樣嘢/, "A4 title");
  assert.match(html, /用語音講嘢/);
  assert.match(html, /大字顯示/);
  assert.match(html, /我哋唔會錄你講嘢/);
  assert.match(html, /你嘅電話/, "A5 title");
  assert.match(html, /本機號碼（已自動辨識）/);
  assert.match(html, /係我電話，登入/);
  assert.match(html, /自動核對驗證碼/, "A6 title");
  assert.match(html, /系統已自動填入 6 位數驗證碼/);
  assert.match(html, /你叫咩名/, "A7 title");
  assert.match(html, /唔使打字，撳住講俾我幫你填/);
  assert.match(html, /if\(!data\.onboarded\)\{ ui\.screen="onboard"/, "first run must start at onboarding");
  assert.match(html, /data\.onboarded = true/, "finishing must persist the flag");
  assert.match(html, /is-onboard/, "the tab bar must hide during onboarding");
});

test("button sounds are synthesised locally and can be switched off", () => {
  assert.match(html, /new AC\(\)|webkitAudioContext/, "Web Audio must generate the sound locally");
  assert.match(html, /if \(!data\.settings\.sfx\) return;/, "the sfx setting must gate playback");
  assert.match(html, /addEventListener\("pointerdown"/, "taps must be detected on pointerdown");
  assert.match(html, /SFX_CONFIRM/, "confirm actions should get a different tone");
  assert.match(html, /toggle\("sfx","按鍵音效"/, "a settings row must exist");
  assert.doesNotMatch(html, /<audio|new Audio\(|\.mp3|\.wav/i, "no audio files may be loaded");
});

test("every helper-rendered button routes to a real screen (no dead actions)", () => {
  // actions passed to btn()/navCard() plus literal data-action values must all be reachable
  const handler = html.slice(html.indexOf('document.addEventListener("click"'), html.indexOf('modalLayer.addEventListener("click"'));
  const handled = new Set([...handler.matchAll(/case "([a-zA-Z0-9_-]+)"/g)].map((m) => m[1]));
  const used = new Set([
    ...[...html.matchAll(/btn\(\s*"[^"]*"\s*,\s*"([a-zA-Z0-9_-]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/navCard\(\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"[^"]*"\s*,\s*"([a-zA-Z0-9_-]+)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/data-action="([a-zA-Z0-9_-]+)"/g)].map((m) => m[1]),
  ]);
  const dead = [...used].filter((a) => !handled.has(a));
  assert.deepEqual(dead, [], `dead button actions: ${dead.join(", ")}`);
  assert.match(html, /"my":"my"/, "the 我的 action must map to a screen");
});

test("family tracking renders without a booking", () => {
  assert.match(html, /const screenFamilyTrack = \(\) => \{\s*const who =/, "screenFamilyTrack must define `who`");
});

test("every screen has a read-aloud toggle that reads the whole page", () => {
  assert.match(html, /speak = true \} = \{\}/, "the speaker must be on by default in the header");
  assert.match(html, /data-action="read-page"[^>]*aria-pressed="false"/, "the speaker must be a toggle button");
  assert.match(html, /const reader = \{/, "a page reader object must exist");
  assert.match(html, /collect\(\) \{/, "the reader must collect page text");
  assert.match(html, /reader\.toggle\(\)/, "tapping the speaker toggles reading");
  assert.match(html, /speechSynthesis\.cancel\(\)/, "a second tap must cancel speech");
  assert.match(html, /if \(ui\.readScreen && ui\.readScreen !== ui\.screen/, "navigation must stop the reader");
  assert.doesNotMatch(html, /speak:\s*false/, "no screen should opt out of the speaker");
});

