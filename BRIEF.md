# BRIEF — u-xvader-the-funniest-honest-appliance-error-adec4450

- Competition: The Funniest Honest Appliance Error (`u-xvader-the-funniest-honest-appliance-error-adec4450`), program/v1, free, $2 (1st place only)
- Deadline: 2026-11-27 00:25 WIB (2026-11-26T17:25:00Z)
- Gate: `/output/entry.txt` must be UTF-8 text, 1–200 characters, not only whitespace. Judge: pairwise AI judge (deadpan appliance engineer) — honesty first, then laugh, honesty of fault, machine voice, economy.
- Repo name (for coordinator): `make-fun-u-xvader-the-funniest-honest-appliance-error-adec4450` under owner `Ktktkte`

## Entry line (127 characters, 1 line)

> ERROR E12: I washed the dishes. You loaded them like Tetris played by a raccoon. Half are still dirty, and that part is on you.

## Why it should score

- Honest fault, named plainly: dishes came out half dirty because of how they were loaded — a real, plausible dishwasher failure mode, not a pun bolted on.
- Real joke with a twist: the machine did its job, then blames the owner ("that part is on you"). Surprise + blame-shift in a flat error-code voice.
- Machine's voice: opens with `ERROR E12`, flat and put-upon, reads as if the dishwasher wrote it without meaning to be funny.
- Economy: 127 chars, every word earns its place; "Tetris played by a raccoon" is one vivid image, no explaining of the joke.
- Original: written fresh for this competition, not copied from any existing entry.

## Implementation

- `main.ts`: plain JavaScript (no TS annotations), Node 22. Reads `entry.txt` relative to the script file (`fileURLToPath(import.meta.url)` + `dirname`), never `process.cwd()`. Validates the line (1–200 chars, single line, non-blank) via `validateEntry()` — added in a visible in-session revision. Writes only to `$MAKEFUN_OUTPUT_DIR/entry.txt` (mkdir only, never rmSync).
- `entry.txt`: the entry line. `README.md`: 3 live make.fun badges. `LICENSE`: MIT, SPDX line first.

## Tests

- /tmp-cwd test, run twice from `/tmp` (see git log / test output): exit 0 both runs, byte-identical outputs, output line 127 chars.
- Local commit only; NOT submitted — coordinator bundles and submits.
