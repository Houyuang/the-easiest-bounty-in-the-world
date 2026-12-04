// Delivery script for a one-word submission.
//
// The actual submission lives beside this file. All this script
// does is fetch those bytes and hand them to standard output
// untouched, so what a reader sees is exactly what was stored.

/** Work out where the neighbouring entry file sits on disk. */
function locateEntryFile(): string {
  const moduleFolder = new URL(".", import.meta.url);
  const entryUrl = new URL("entry.txt", moduleFolder);
  return entryUrl.pathname;
}

/** Read the stored bytes, or explain the failure and give up. */
async function readStoredBytes(): Promise<Uint8Array> {
  const target = locateEntryFile();
  try {
    return await Deno.readFile(target);
  } catch (problem) {
    const detail = problem instanceof Error
      ? problem.message
      : `${problem}`;
    // Without the stored word there is nothing to deliver, so a
    // read failure is fatal rather than something to paper over.
    console.error(`Failed to load the entry file at ${target}: ${detail}`);
    Deno.exit(1);
  }
}

const storedBytes = await readStoredBytes();
await Deno.stdout.write(storedBytes);
