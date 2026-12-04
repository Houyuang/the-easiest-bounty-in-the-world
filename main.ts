// Node 22 runner: prints the stored submission word, unchanged.
//
// The payload sits in a file right next to this script. This
// program's single responsibility is to load that file and copy
// its contents onto standard output, byte for byte.

import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import process from "node:process";

// Anchor the lookup to this script's own location rather than the
// caller's working directory, so the entry is found no matter
// where the command happens to be launched from.
const entryPath = fileURLToPath(new URL("entry.txt", import.meta.url));

let payload;
try {
  payload = await readFile(entryPath);
} catch (err) {
  // Nothing sensible can be printed without the entry, so report
  // the problem and fail loudly instead of emitting partial output.
  const reason = err instanceof Error ? err.message : String(err);
  console.error(`Could not read the entry file at ${entryPath}: ${reason}`);
  process.exit(1);
}

process.stdout.write(payload);
