import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Fluffy High-Protein Donuts (1 kg flour)
Dough: 1000 g high-protein flour, 11 g instant yeast, 100 g sugar, 10 g salt, 4 eggs (200 g), 400 ml warm milk (35C), 80 g soft butter.
1. Mix flour, yeast, sugar, salt. Add eggs and milk; knead 8 min. Rest 15 min (autolyse) so strong flour hydrates and gluten relaxes.
2. Knead in butter in 3 parts, 7 min more, until smooth and elastic (windowpane test).
3. Cover; proof 60 min at 28C until doubled.
4. Roll 1.5 cm thick, cut rings, rest 10 min, proof 30 min at 28C until puffy.
5. Fry at 175C, 90 sec per side, until deep golden; drain on a rack.
Glaze A - vanilla: 200 g icing sugar, 40 ml milk, 1 tsp vanilla; dip warm donuts twice.
Coating B - cinnamon sugar: 100 g sugar + 2 tsp cinnamon; toss hot donuts to coat.
Tips: 1) Not greasy: hold oil at 170-180C; cool oil soaks in. 2) Rise fully: never skip proof 2; proof warm and draft-free. 3) Stay soft: cool, box airtight; revive with 10 sec in the microwave.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), recipe, "utf8");
