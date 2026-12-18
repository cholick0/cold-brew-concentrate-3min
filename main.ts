import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g breadcrumb-coarse coffee + 0.5g salt + 500g cold water (1:5) in jar; stir 10s, cover, steep 16h at 20C. Paper-filter twice, never squeeze bitter fines in. Dilute 1:2 over ice.";

if (recipe.length > 180) throw new Error("recipe over the 180 character cap");

const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe);
