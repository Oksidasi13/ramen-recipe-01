// Golden Yolk Miso Ramen - one-line recipe entry
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence =
  "Whisk 1 yolk, 1 tbsp miso, 1 tsp soy, 1 grated garlic clove in bowl, slowly whisk in 400ml hot dashi to temper, add 100g fresh ramen boiled 90s, top scallions, corn, 1 tsp sesame oil: silk, no cream.";

const trimmed = sentence.trim();

if (trimmed.length < 1 || trimmed.length > 200) {
  throw new Error(`Recipe must be 1-200 characters, got ${trimmed.length}`);
}
if (/[\r\n]/.test(trimmed)) {
  throw new Error("Recipe must be a single line");
}
if (!trimmed.endsWith(".") || trimmed.slice(0, -1).includes(".")) {
  throw new Error("Recipe must be exactly one sentence");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), trimmed, "utf8");
console.log(`Wrote ${trimmed.length} characters to ${join(outputDir, "entry.txt")}`);
