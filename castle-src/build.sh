#!/bin/bash
# builds the test page into out/
set -e; cd /home/claude/world; mkdir -p out/castle out/pick; cp page.html out/castle.html; cp assets/* out/castle/; cp /home/claude/planks-game/pick/* out/pick/ 2>/dev/null || true; [ -f pick/castle.webp ] && cp pick/castle.webp out/pick/ || true
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=out/castle/game.js --log-level=warning
node_modules/.bin/esbuild src/bots.js --bundle --minify --format=iife --target=es2022 --outfile=out/castle/bots.js --log-level=warning
node_modules/.bin/esbuild src/net.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/castle/net.js --log-level=warning
