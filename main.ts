import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Hot Take — one controversial but true line on AI coding agents.
// Deterministic: no randomness, no clock, no network, no input.

const SUBJECT: string = "AI coding agents";
const CLAIM: string = "already out-code the median professional developer";
const INDICTMENT: string =
  "and the industry's refusal to admit it is protecting salaries, not quality";

function renderLine(): string {
  return `${SUBJECT} ${CLAIM}, ${INDICTMENT}.`;
}

const line: string = renderLine();

if (line.length < 1 || line.length > 199) {
  throw new Error(
    `entry line must be 1-199 chars, got ${line.length}: ${line}`,
  );
}

const outputPath: string =
  process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, line, "utf8");
console.log(line);
