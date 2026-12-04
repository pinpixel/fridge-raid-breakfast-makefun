import { mkdirSync, writeFileSync } from "node:fs";

// A 10-minute, high-protein student breakfast from a basic fridge, written to be cooked.
const line = "EGG-CLOUD OAT PANCAKE STACK - the 10-minute fridge raid. Ingredients (1 serving): 2 eggs; 40g oats; 100g Greek yogurt; 1 slice bread, torn; 50g frozen peas; 1 tsp oil; salt, pepper, chili flakes. Steps: 1) Blend oats to flour; stir in yogurt, eggs, salt and pepper. 2) Fold in peas and bread pieces. 3) Heat oil in one pan on medium; pour in the mix, cover, cook 4 minutes. 4) Flip once, cook 2 more minutes until set and golden. 5) Slide out, add chili flakes, eat straight from the pan. Protein: about 31g per serving.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
