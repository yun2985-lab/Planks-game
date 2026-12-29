#!/bin/bash
# the sea and the sand become code for the page
cd /home/claude/world && clang --target=wasm32 -O3 -msimd128 -ffast-math -fno-builtin -nostdlib -Wl,--no-entry -Wl,--export-dynamic -Wl,-z,stack-size=65536 -o assets/sea.wasm src/sea.c 2>&1 | grep -E "error|undefined"; ls -la assets/sea.wasm | awk '{print $5}'
