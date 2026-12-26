#!/bin/bash
# builds the test page into out/
set -e; cd /home/claude/worm; mkdir -p out/worm out/pick; cp page.html out/worm.html; cp assets/* out/worm/; cp /home/claude/planks-game/pick/* out/pick/ 2>/dev/null || true
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=out/worm/game.js --log-level=warning
node_modules/.bin/esbuild src/net.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/worm/net.js --log-level=warning
