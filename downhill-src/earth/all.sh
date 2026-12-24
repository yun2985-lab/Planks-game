#!/bin/bash
# from the joined heights to the finished pictures
set -e; cd /home/claude/earth/gen; for a in "w0 3072 8 -12288" "w1 4096 30 -61440" "w2 4096 120 -245760" "w3 6144 1000 -3072000"; do case " ${ONLY:-w0 w1 w2 w3} " in *" ${a%% *} "*) ./bake $a | tail -1;; esac; done
python3 polar.py; python3 packrings.py light mask heights
if [ -z "$NOVIEW" ]; then ./view ../raw/pa.f32 3072 1605; ./view ../raw/ps.f32 1024 535 sky; cp ../raw/pa.f32 ../raw/ps.f32 /home/claude/dh/raw/; cd /home/claude/dh; python3 gen/pack.py pano:above:pa.f32:3072:1605:1 pano:sky:ps.f32:1024:535:1; fi
