import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Pack 1.5 oz each grated sharp cheddar and Gruyère between two ½-inch sourdough slices, brush thin mayo outside, cook low in a buttered pan 4 min lidded, flip to brown 3 min, and rest on a wire rack.";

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
