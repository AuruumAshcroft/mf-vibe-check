import { mkdirSync, writeFileSync } from "node:fs";

// Vibe Check — one funny, specific line naming the vibe this codebase gives off.
const ENTRY =
  "My codebase gives off the vibe of a toolshed where every hammer is labelled DO NOT USE and the only one that still works is called final_final_v2_REAL.";

const text = ENTRY.trim();
if (text.length < 1 || text.length > 199 || text.includes("\n")) {
  throw new Error(`entry length ${text.length} outside 1-199 chars or not one line`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`wrote ${text.length} chars to /output/entry.txt`);
