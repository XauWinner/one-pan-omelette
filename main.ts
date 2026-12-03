// One Pan, One Perfect Omelette — writes the recipe to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `THE BROWNED-BUTTER MUSHROOM OMELETTE
3 large eggs, 1 tbsp cold water, 15 g butter, 100 g sliced mushrooms, 40 g grated Gruyere, 1 tsp thyme, salt, pepper.
1. Fry mushrooms in a 20 cm pan on medium-high heat with half the butter, 3 minutes, until golden. Tip them out.
2. Whisk eggs, water, salt and pepper 20 seconds until mixed - the water steams the eggs fluffy.
3. Melt the rest of the butter on medium-low heat until it foams and smells nutty, 40 seconds. Pour in the eggs and stir slowly with a fork for 20 seconds, then let it set, 30 seconds.
4. Spoon mushrooms, cheese and thyme over the top. When the top is still shiny, fold in thirds, slide onto a warm plate, rest 30 seconds.
VARIATIONS: (1) Smoked salmon + creme fraiche + dill + lemon zest. (2) Kimchi + sharp cheddar + spring onion, patted dry.
TIPS: (1) Brown mushrooms first - wet ones steam eggs grey. (2) Low heat only; high heat is what makes rubber. (3) Pull it off while it still looks wet - carryover heat sets it.`;

// Gate: /output/entry.txt must be UTF-8 text of 1 to 1000 characters,
// not only white space. Multi-line allowed; no trailing newline.
// The scorer counts characters, so check both the character count and
// the byte count (they agree here: the recipe is pure ASCII, 987 chars).
const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`RECIPE must be 1-1000 characters, got ${chars}`);
}
const bytes = Buffer.byteLength(RECIPE, "utf8");
if (bytes < 1 || bytes > 1000) {
  throw new Error(`RECIPE must be 1-1000 bytes, got ${bytes}`);
}
if (RECIPE.trim().length === 0) {
  throw new Error("RECIPE must not be blank");
}
if (RECIPE.includes("\r")) {
  throw new Error("RECIPE must not contain carriage returns");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
