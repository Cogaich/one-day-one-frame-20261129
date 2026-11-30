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

// The source must be a real PNG (magic number 89 50 4E 47 0D 0A 1A 0A).
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png is not a PNG file (bad magic number)");
}

writeFileSync(join(outDir, "entry.png"), bytes);

// Verify the copy is byte-identical.
const written = readFileSync(join(outDir, "entry.png"));
if (!written.equals(bytes)) {
  throw new Error("output bytes differ from entry.png");
}

// Validate the output is a real PNG (magic number check).
if (!written.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("output is not a PNG file (bad magic number)");
}

console.log(
  `entry.png copied to /output/entry.png (${written.length} bytes, PNG OK)`,
);
