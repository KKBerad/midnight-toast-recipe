import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one midnight toast recipe on a single line.
// Revised: named the four pantry ingredients up front so the twist reads as a recipe, not a riddle.
const line =
  "Midnight Miso-Honey Toast: toast one thick slice of bread until deep golden. Mash 1 tbsp butter with 1 tsp miso and 1 tsp honey, spread edge to edge, then finish with a pinch of chili flakes. Sweet, salty, pure umami — tastes like a three-course meal, made half-asleep in four minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
