import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse a developer blurts out in the first second after deleting
// the production database — one line, 140 characters max.
const ENTRY_TEXT = "On the bright side, prod is now fully compliant with our data retention policy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY_TEXT + "\n", "utf8");
