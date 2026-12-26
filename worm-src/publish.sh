#!/bin/bash
# copies the four pages and this game's sources into the repository; $1: file with the message (without it: only shows what would change)
set -e; S=/home/claude/worm; R=/home/claude/planks-game; cd $R; git fetch -q origin main; test -z "$(git log HEAD..origin/main --oneline)"
mkdir -p worm worm-src/src worm-src/gen; cp $S/out/worm.html .; rm -f $S/out/worm/mini.js; cp $S/out/worm/* worm/; cp $S/src/*.js worm-src/src/; rm -f worm-src/src/try.js; cp $S/gen/*.c $S/gen/*.py worm-src/gen/; cp $S/page.html $S/build.sh $S/publish.sh $S/SOURCE.md $S/*.test.mjs $S/human.mjs $S/pg.py $S/sizes.py $S/touch.py $S/mp.py $S/mp8.py $S/real.py $S/hear.py $S/cost.py worm-src/
for g in g3d:plinko-3d dh:downhill rally:rally; do d=/home/claude/${g%%:*}; n=${g##*:}; cp $d/out/$n.html .; cp $d/out/$n/*.js $n/; cp $d/src/*.js $n-src/src/; cp $d/page.html $n-src/; done
git add worm.html worm worm-src pick plinko-3d.html plinko-3d plinko-3d-src downhill.html downhill downhill-src rally.html rally rally-src; git status --short | head -90
if [ -n "$1" ]; then git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -F "$1"; git push origin HEAD 2>&1 | tail -1; fi
