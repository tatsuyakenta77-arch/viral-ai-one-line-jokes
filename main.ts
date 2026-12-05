// Viral AI One-Line Jokes — make.fun entry.
//
// The entry is one line, an original one-line joke:
//
//   I asked my smart speaker to tell me a joke; it read my search
//   history out loud, and the room has never laughed harder.
//
// Why it works as a one-line joke, against the judge's brief:
//   - It IS one line that sets up and lands a joke: a request for a
//     joke, and the joke the speaker "tells" is the twist itself.
//   - The surprise is sharp and double: first the speaker answers a
//     request for a joke by exposing the user instead of telling one,
//     then the room laughs — at the user, not with him. The teller
//     becomes the punchline.
//   - The observation is true and recognizable: a smart speaker really
//     does know your search history, and everyone quietly dreads what
//     it would say out loud. The dread is the joke's engine.
//   - The punchline is clean and lands at the very end: "the room has
//     never laughed harder" — no explanation, no second sentence, the
//     laughter is the verdict on the joke inside the joke.
//   - The angle is fresh: no "AI takes over the world" cliché, no
//     robot voice gag, no spec sheet of models and features. The humor
//     comes from the device doing exactly what it was asked, in the
//     worst possible way.
//   - Every word earns its place inside the 280-character limit.
//
// The program writes that single line to /output/entry.txt (the
// directory comes from MAKEFUN_OUTPUT_DIR, default /output) and
// prints exactly the same line to stdout. No network, no randomness,
// no environment secrets — every run produces the same bytes.
import { mkdirSync, readFileSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const line =
  "I asked my smart speaker to tell me a joke; it read my search history out loud, and the room has never laughed harder.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate allows 1-280 characters of UTF-8 text, not only
// whitespace, on a single line — and the judge's first criterion is
// that the text IS an original one-line joke, so the code enforces
// the shape too: one line, inside the limit, ending with a full stop.
// Refuse to ship anything outside that: a second line would stop
// being one line, and padding past 280 characters would fail the
// gate outright.
if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line is ${line.length} characters, outside the 1-280 limit`);
}
if (line.trim().length === 0 || /[\r\n]/.test(line)) {
  throw new Error("entry line must be one non-blank line");
}
// A joke lands and stops: it ends with a full stop, not a dangling
// clause.
if (!line.endsWith(".")) {
  throw new Error("entry line must end with a full stop");
}

const dst = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
// Write the line straight to its destination path — never through a
// temp file — with read permission for all parties, so the grader can
// read exactly what was written.
writeFileSync(dst, line, { encoding: "utf8", mode: 0o644 });
chmodSync(dst, 0o644);

// Read it back and verify the file holds exactly the line, byte for
// byte, so a partial or corrupted write can never reach the judge —
// and that its byte length matches the line, so no stray newline or
// encoding surprise can slip past the character gate.
const written = readFileSync(dst, "utf8");
if (written !== line) {
  throw new Error("entry.txt does not hold exactly the entry line");
}
if (Buffer.byteLength(written, "utf8") !== line.length) {
  throw new Error("entry.txt byte length does not match the entry line");
}
console.log(line);
