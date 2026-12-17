// Your Pillow Texts You at Midnight
// A one-line make.fun entry: the midnight text your pillow sends you.
//
// The joke, briefly: everyone rehearses tomorrow's argument at 1 a.m.,
// and everyone does it muffled into the pillow. The pillow has heard
// both sides of that argument, because you wrote both of them --
// and somehow you still lost. Only a pillow could send this text.

import * as fs from "node:fs";
import * as path from "node:path";

// The entry line. Gate rules: UTF-8, 1-140 characters, ends with a period.
const line =
  "Stop rehearsing tomorrow's argument into me. You scripted both sides and somehow still lost.";

// Sanity-check the gate rules before writing anything.
if (line.length < 1 || line.length > 140) {
  throw new Error(`Entry line must be 1-140 characters, got ${line.length}.`);
}
if (!line.endsWith(".")) {
  throw new Error("Entry line must finish with a period.");
}

// The grader points MAKEFUN_OUTPUT_DIR at its output folder;
// fall back to /output for a plain local run.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

// Make sure the output directory exists, however deep it is.
fs.mkdirSync(outputDir, { recursive: true });

// Write the line plus a single trailing newline. The line is well
// under 139 characters, so the newline keeps the file within 140.
const entryPath = path.join(outputDir, "entry.txt");
fs.writeFileSync(entryPath, line + "\n", "utf8");

// A little confirmation for whoever runs it by hand.
console.log(`Wrote ${line.length} characters to ${entryPath}:`);
console.log(line);
