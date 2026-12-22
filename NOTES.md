# Design notes — Printer excuse

The excuse works by giving the printer a motive and a sense of timing:
it did not jam at random, it waited deep into the stack, sensed the
deadline, and made the smallest possible gesture of defiance. "Page 47"
is specific enough to feel witnessed rather than invented, and the folded
corner as a tiny white flag turns a mechanical failure into a surrender
the printer chose — protest, not breakdown.

Alternatives considered: the printer claiming it was "thinking about it"
since page one (too generic), and blaming a toner cartridge with stage
fright (funny, but the deadline pressure is what makes printer failures
hurt). The white-flag image carries the joke in one beat.

Implementation: pure Node `main.ts`, no dependencies. Writes the line to
`entry.txt` under `MAKEFUN_OUTPUT_DIR` (creating the directory if needed)
and prints the same line to stdout.
