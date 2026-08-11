import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

test("game and browser titles use the 2048 Puzzle name", () => {
  const header = readFileSync(new URL("../src/components/Header.ts", import.meta.url), "utf8");
  const page = readFileSync(new URL("../index.html", import.meta.url), "utf8");

  assert.match(header, /title\.textContent = "2048 Puzzle"/);
  assert.match(page, /<title>2048 Puzzle<\/title>/);
});
