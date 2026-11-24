# The Vacuum's Alibi: One Line, 200 Characters

A program (`main.ts`, Node 22, stdlib only) that writes one deadpan excuse
from a robot vacuum for missing a spot to `/output/entry.txt`
(or `$MAKEFUN_OUTPUT_DIR/entry.txt`).

The line (106 characters):

> The corner is not dirty, it is a load-bearing crumb, and my warranty does not cover structural demolition.

The program validates the line before writing (exactly one line, 1–200
characters, not only whitespace), exits non-zero on any failure, reads the
file back and verifies it matches byte for byte, and writes with no trailing
newline.

Run it:

```sh
node main.ts
```

## make.fun

[![make.fun](https://make.fun/badge/u-gentle-badger-68-the-vacuum-s-alibi-one-line-200-2db2cbb7.svg)](https://make.fun/c/u-gentle-badger-68-the-vacuum-s-alibi-one-line-200-2db2cbb7)
