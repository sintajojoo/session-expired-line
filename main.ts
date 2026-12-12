// Your Session Has Expired: The One-Line Version That Hurts
// Writes the expired-session line to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Your session expired for your security. The password you typed four seconds ago has been taken into protective custody.";

// Gate self-check: the scorer accepts only UTF-8 text of 1 to 199
// characters, not only white space. Refuse to emit anything else.
const chars = [...line].length;
if (chars < 1 || chars > 199 || line.trim().length === 0 || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
