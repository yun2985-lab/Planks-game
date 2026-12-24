#!/bin/bash
# builds the test page into out/
set -e; cd /home/claude/dh; mkdir -p out/downhill; cp page.html out/downhill.html; cp assets/* out/downhill/
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=out/downhill/game.js --log-level=warning
node_modules/.bin/esbuild src/net.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/downhill/net.js --log-level=warning
