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
  assert.doesNotMatch(html, /<script[^>]+src\s*=|<link[^>]+href\s*=|<img[^>]+src\s*=\s*["']https?:/i);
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

test("local React Native design tokens match the v17 print system", () => {
  for (const token of ["#16211D", "#EDEAE1", "#FAF8F2", "#A33427", "#DDE2D7"]) {
    assert.ok(theme.toUpperCase().includes(token), `missing v17 token ${token}`);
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
