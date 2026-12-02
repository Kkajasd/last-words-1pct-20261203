import { mkdirSync, writeFileSync } from "node:fs";

// Last Words at One Percent — one line, 109 characters.
// A phone battery's final words at 1% before the screen goes black.
// Three beats: (1) "You passed three chargers" blames the owner with a
// painfully specific, true image; (2) "I held 1% until the good part"
// is the battery speaking in the first person, doing its dying duty;
// (3) "Goodbye." is the screen going black. Petty, funny, true —
// the kind of line a reader sends straight to a friend.
const ENTRY =
  "You passed three chargers to watch one more video, so this is on you. I held 1% until the good part. Goodbye.";

// Gate: UTF-8 text of 1 to 200 characters, not only whitespace.
const MAX_CHARS = 200;
if (ENTRY.length === 0 || ENTRY.trim().length === 0) {
  throw new Error("entry must not be blank");
}
if ([...ENTRY].length > MAX_CHARS) {
  throw new Error(`entry is ${[...ENTRY].length} chars, over the ${MAX_CHARS} limit`);
}
if (ENTRY.includes("\n")) {
  throw new Error("entry must be a single line");
}

// The line is written exactly as counted: no trailing newline, no
// leading or trailing whitespace.
const text = ENTRY.trim();
if (text !== ENTRY) {
  throw new Error("entry must not have leading or trailing whitespace");
}

// The grader mounts /output as a bind mount: create it if missing,
// never delete it, and overwrite the file in place.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
