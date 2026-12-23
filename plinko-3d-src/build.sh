#!/bin/bash
set -e; cd /home/claude/g3d; python3 gd2js.py /home/claude/planks-game/plinko-godot-src/scripts src >/dev/null
rm -rf out && mkdir -p out/plinko-3d && cp assets/*.webp assets/apartment.exr out/plinko-3d/ && cp page.html out/plinko-3d.html
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/plinko-3d/game.js 2>&1 | tail -4
