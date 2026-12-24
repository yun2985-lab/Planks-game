#!/bin/bash
# builds the test page into out/
set -e; cd /home/claude/rally; mkdir -p out/rally; cp page.html out/rally.html; cp assets/* out/rally/
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --outfile=out/rally/game.js --log-level=warning
node_modules/.bin/esbuild src/net.js --bundle --minify --format=esm --target=es2022 --legal-comments=eof --outfile=out/rally/net.js --log-level=warning
