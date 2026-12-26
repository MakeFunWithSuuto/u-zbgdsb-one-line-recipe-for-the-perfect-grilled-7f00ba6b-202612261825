import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Pack 3 oz grated 1:1 sharp cheddar and Gruyère between ½-inch sourdough slices, coat outsides in thin mayo, pan-cook low 4 min covered, flip and brown 3 min uncovered, and rest 1 min on a wire rack.";

export function buildEntry(): string {
  return ENTRY;
}

function main(): void {
  const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
  const text = buildEntry();
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, text, "utf8");
}

main();
