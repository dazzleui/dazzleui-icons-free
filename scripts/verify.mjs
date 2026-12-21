import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import * as esm from "@dazzleui/icons-free";

const require = createRequire(import.meta.url);
const cjs = require("@dazzleui/icons-free");
const catalog = require("@dazzleui/icons-free/catalog.json");
const types = readFileSync(new URL("../dist/index.d.ts", import.meta.url), "utf8");
const declared = Array.from(types.matchAll(/export\s*\{([^}]+)\}/g), m => m[1].split(/\s+as\s+/).pop().trim());
const names = catalog.flatMap(icon => icon.exports).sort();
assert.equal(new Set(names).size, names.length);
assert.equal(new Set(catalog.map(i => i.url)).size, catalog.length);
assert.deepEqual(Object.keys(esm).sort(), names);
assert.deepEqual(Object.keys(cjs).sort(), names);
assert.deepEqual(declared.sort(), names);
for (const icon of catalog) {
  assert.equal(icon.component, icon.exports[0]);
  assert.match(icon.url, /^https:\/\/dazzleui\.pro\/icons\/[a-z0-9-]+$/);
  assert.deepEqual(icon.styles, ["linear"]);
  assert.ok(icon.name && icon.category);
  for (const terms of [icon.keywords, icon.aliases]) {
    assert.ok(terms.length && terms.every(s => typeof s === "string" && s.trim()));
  }
  for (const name of icon.exports) {
    assert.equal(typeof esm[name], "function", name);
    assert.equal(typeof cjs[name], "function", name);
  }
}
console.log("Verified", catalog.length, "Linear icons and", names.length, "ESM, CommonJS and TypeScript exports.");
