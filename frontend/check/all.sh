#!/bin/sh
# Runs the overlap measurement in all 16 sizes against a running Sternwarte, two Chrome at a time, each part about a minute.
#   sh check/all.sh <address> [de|en]      e.g.  sh check/all.sh http://127.0.0.1:8080/ de
# Further arguments are passed on (a prefix of state names). Ends with the sum of all problems; 0 is the bar.
cd "$(dirname "$0")/.." || exit 1
base=$1; lang=${2:-en}; shift; shift
out=$(mktemp -d)
for pair in 0 2 4 6 8 10 12 14; do
  LANG_PAGE=$lang node check/overlap.mjs "$base" $((9820 + pair)) "$pair/16" "$@" > "$out/$pair.txt" 2>&1 &
  LANG_PAGE=$lang node check/overlap.mjs "$base" $((9821 + pair)) "$((pair + 1))/16" "$@" > "$out/$((pair + 1)).txt" 2>&1 &
  wait
done
cat "$out"/*.txt | grep -v "^Labels on figures"
echo "SUM $(cat "$out"/*.txt | sed -n 's/^part .*: \([0-9]*\) problems.*/\1/p' | paste -sd+ - | bc) problems ($lang)"
rm -r "$out"
