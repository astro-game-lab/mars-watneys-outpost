import assert from "node:assert/strict";
import fs from "node:fs";
import { test } from "node:test";
import { loadUi } from "./load-ui.mjs";

test("the Expeditions placement is on the win screen, with a distinct inbound tag", () => {
  const html = fs.readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const cta = html.match(/<p id="end-expeditions" class="note" hidden>[^\n]+/);
  assert.ok(cta);
  assert.match(cta[0], /href="https:\/\/astro-game-lab\.github\.io\/mars-watneys-outpost-expeditions\/\?from=original-win"/);
  assert.ok(html.indexOf('id="end-next"') < html.indexOf('id="end-expeditions"'));
});
test("early and final wins show the placement; a later loss hides it", () => {
  const ui = loadUi();
  const cta = ui.$el("end-expeditions");
  ui.createState(ui.missionById("first-night"), 1101, "normal");
  ui.endGame("win");
  assert.equal(cta.hidden, false);
  assert.equal(ui.$el("end-next").hidden, false);
  ui.endGame("lose", "blackout");
  assert.equal(cta.hidden, true);
  assert.equal(ui.$el("end-next").hidden, true);
  ui.createState(ui.MISSIONS.at(-1), 1101, "normal");
  ui.endGame("win");
  assert.equal(cta.hidden, false);
  assert.equal(ui.$el("end-next").hidden, true);
});
