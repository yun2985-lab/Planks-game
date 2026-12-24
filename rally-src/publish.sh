#!/bin/bash
# copies the page and its sources into the repository and pushes; $1: file with the message
set -e; S=/home/claude/rally; cd /home/claude/planks-game; git fetch -q origin main; test -z "$(git log HEAD..origin/main --oneline)"
mkdir -p rally rally-src/src rally-src/gen; cp $S/out/rally.html .; cp $S/out/rally/* rally/; cp $S/src/*.js rally-src/src/; cp $S/gen/*.c $S/gen/*.h $S/gen/*.py $S/gen/*.mjs rally-src/gen/; cp $S/page.html $S/build.sh $S/publish.sh $S/SOURCE.md $S/sim.test.mjs $S/net.test.mjs $S/human.mjs $S/feel.mjs $S/touch.py $S/lesson.py $S/play.py $S/mp.py $S/mp8.py $S/hear.py rally-src/
D=/home/claude/dh; cp $D/out/downhill.html .; cp $D/out/downhill/*.js downhill/; cp $D/src/*.js downhill-src/src/; cp $D/page.html downhill-src/; G=/home/claude/g3d; cp $G/out/plinko-3d.html .; cp $G/out/plinko-3d/*.js plinko-3d/; cp $G/src/*.js plinko-3d-src/src/; cp $G/page.html plinko-3d-src/
git add rally.html rally rally-src pick downhill.html downhill downhill-src plinko-3d.html plinko-3d plinko-3d-src; git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -F "$1"; git push origin HEAD 2>&1 | tail -1
