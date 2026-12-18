import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "100g coarse coffee + 500g cold water in a jar; steep 16h. Filter, never squeeze. Dilute 1:2 over ice.";

const dir = process.env.OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), recipe);
