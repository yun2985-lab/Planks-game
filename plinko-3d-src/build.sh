#!/bin/bash
set -e; cd /home/claude/g3d; python3 gd2js.py /home/claude/planks-game/plinko-godot-src/scripts src >/dev/null
for f in plinko_sim events camera_follow; do sed -i -E 's/Math\.(sin|cos|atan2|exp|hypot)\(/D.\1(/g; s#^import \{ \$ \} from .*#&\nimport * as D from "./dmath.js";#' src/$f.js; done
rm -rf out && mkdir -p out/plinko-3d && cp assets/*.webp assets/*.bin assets/apartment.exr CREDITS.txt out/plinko-3d/ && cp page.html out/plinko-3d.html
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/plinko-3d/game.js 2>&1 | tail -4

node_modules/.bin/esbuild src/net.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/plinko-3d/net.js 2>&1 | tail -4
