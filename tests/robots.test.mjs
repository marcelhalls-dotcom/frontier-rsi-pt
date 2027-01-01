import test from "node:test";
import assert from "node:assert/strict";
import { isPathAllowed } from "../lib/robots.mjs";

const UA = "FrontierRSI-PT-Collector/1.0";

test("missing rules allow the ranking file", () => {
  assert.equal(isPathAllowed("", UA, "/data.js"), true);
});

test("disallow all blocks the ranking file", () => {
  const txt = "User-agent: *\nDisallow: /\n";
  assert.equal(isPathAllowed(txt, UA, "/data.js"), false);
});

test("specific allow wins over shorter disallow", () => {
  const txt = "User-agent: *\nDisallow: /\nAllow: /data.js\n";
  assert.equal(isPathAllowed(txt, UA, "/data.js"), true);
});

test("collector user-agent group is preferred", () => {
  const txt = [
    "User-agent: *",
    "Disallow:",
    "",
    "User-agent: FrontierRSI-PT-Collector",
    "Disallow: /data.js",
  ].join("\n");
  assert.equal(isPathAllowed(txt, UA, "/data.js"), false);
});
