const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const { test } = require("node:test");
const ts = require("typescript");

const code = ts.transpileModule(
  readFileSync(path.join(__dirname, "../lib/project-brief.ts"), "utf8"),
  { compilerOptions: { module: ts.ModuleKind.CommonJS, esModuleInterop: true } },
).outputText;
const mod = { exports: {} };
new Function("module", "exports", code)(mod, mod.exports);
const { buildBriefSummary, buildBriefFile } = mod.exports;

test("summarises only answered questions in order with trimmed text", () => {
  const summary = buildBriefSummary({
    build: "  A booking portal  ",
    today: "",
    timeline: "March",
    have: "  ",
  });
  assert.equal(
    summary,
    "1. What do you want to build or change?\nA booking portal\n\n2. What is your timeline?\nMarch",
  );
});

test("returns an empty summary when nothing is answered", () => {
  assert.equal(buildBriefSummary({ build: "", today: "", timeline: "", have: "" }), "");
});

test("wraps an edited summary in a downloadable project brief", () => {
  const file = buildBriefFile("  Edited summary  ");
  assert.match(file, /^CLEPSYDRA TECHNOLOGIES\nSoftware project brief\n\nEdited summary\n/);
  assert.match(file, /clepsydratechnologies\.com\/project-planning\n$/);
});
