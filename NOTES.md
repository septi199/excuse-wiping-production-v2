# Design notes

The line is built as two beats. The first beat opens with "Relax" — the word a
developer says when they are about to calm a room down — and then confesses the
worst news possible: the production database is deleted. The second beat swerves
to the database nobody in the room cares about, staging, and announces it is
"completely fine", as if that settles the matter. The comedy is that swerve: the
reassurance is aimed at exactly the wrong database, so the panic and the comfort
arrive in the same breath.

The voice is a first-second blurt, not a written joke: no setup, no punchline
marker, just a developer talking while the realisation is still landing. The
production/staging contrast supplies the developer texture the judge brief asks
for, and it is the mechanism of the joke rather than decoration — remove it and
there is no joke left. The line is 82 characters, one sentence, and complete the
moment it ends.

Implementation: `main.ts` holds the two beats in an array, joins them with a
single space, validates the result against the gate (1–140 characters, not only
whitespace) and writes it, byte for byte, to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`). No dependencies, no input, no clock, no network — the
output is identical on every run.
