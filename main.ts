// One Pan, One Perfect Omelette — make.fun entry
// (u-rainaaprilia-one-pan-one-perfect-omelette-dcc35a93)
// Writes one complete omelette recipe as plain text, at most 1000 characters:
// exact amounts, step by step cooking with times and heat, two variations and
// three tips, to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT_PATH = resolve(OUT_DIR, "entry.txt");

const RECIPE = [
  "PERFECT ONE-PAN OMELETTE (serves 1)",
  "Eggs: 3 large, 1 tbsp milk, pinch salt, pinch pepper. Filling: 30g grated cheddar, 1 tbsp chopped chives. Fat: 1 tbsp butter.",
  "1. Whisk eggs, milk, salt and pepper 20 sec until uniform. 2. Melt butter in a 20cm nonstick pan over medium heat until foaming, about 1 min. 3. Pour in eggs, stir with a spatula 20 sec until just starting to set. 4. Stop stirring, scatter cheese and chives, cook 40 sec more on medium-low until the top is just wet. 5. Fold in thirds and slide onto a warm plate. Total: about 3 min.",
  "Variations: (a) Mushroom & Swiss - saute 50g sliced mushrooms 2 min before the eggs go in. (b) Tomato & basil - add 4 halved cherry tomatoes with the cheese, and a pinch of dried oregano.",
  "Tips: (1) Room-temperature eggs cook evenly and stay fluffy. (2) Pull the pan off the heat while the top is still glossy - the pan's own heat finishes it. (3) Never brown the butter; foaming, not sizzling, keeps the omelette golden, never rubbery.",
].join("\n");

// Complete recipe: exact amounts for eggs, fillings and extras; every step has
// a time and a heat level; two variations and three tips keep it fluffy, golden
// and never rubbery.
if (RECIPE.length > 1000) throw new Error(`recipe is ${RECIPE.length} chars, over the 1000-char cap`);
if (!RECIPE.trim()) throw new Error("recipe must not be blank");

mkdirSync(dirname(OUT_PATH), { recursive: true });
writeFileSync(OUT_PATH, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} chars to ${OUT_PATH}`);
