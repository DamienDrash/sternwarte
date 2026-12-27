#!/bin/sh
# Landscape with side insets (a camera island) and the slow drift of the views held at both of its ends.
#   sh check/sway.sh <address> <k> [de|en]     k is a size of overlap.mjs: 12 and 14 are landscape phones, 0 is upright
# Two Chrome at once, one for each end of the drift.
cd "$(dirname "$0")/.." || exit 1
base=$1; k=$2; export LANG_PAGE=${3:-en}
[ "$k" -ge 12 ] && export SIDE=62
out=$(mktemp -d)
EXTRA="&wiege=1" node check/overlap.mjs "$base" $((9840 + k * 2)) "$k/16" > "$out/a.txt" 2>&1 &
EXTRA="&wiege=-1" node check/overlap.mjs "$base" $((9841 + k * 2)) "$k/16" > "$out/b.txt" 2>&1 &
wait
cat "$out/a.txt" "$out/b.txt"; rm -r "$out"
