import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Pure-Node courier: copy the pre-rendered entry.png byte-identically
// to /output/entry.png. No network, fully deterministic.
const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = "/output";

mkdirSync(outDir, { recursive: true });
const bytes = readFileSync(src);
writeFileSync(join(outDir, "entry.png"), bytes);

// Verify the copy is byte-identical.
const written = readFileSync(join(outDir, "entry.png"));
if (!written.equals(bytes)) {
  throw new Error("output bytes differ from entry.png");
}
