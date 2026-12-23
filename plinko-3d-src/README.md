# 우주 지렁이 레이스 3D
Three.js r188 화면 + Godot 게임 규칙(plinko-godot-src)을 gd2js.py로 변환한 시뮬레이션.
- 규칙 수정: plinko-godot-src/scripts/*.gd 를 고친 뒤 build.sh 실행 (src/plinko_sim.js, events.js, camera_follow.js는 자동 생성)
- 화면 수정: src/main.js(장면·연출), actors.js(물체·재질), cosmos.js(배경 우주: 은하수, 블랙홀, 태양, 은하, 유성), kit.js(공통)
- 필요: npm i three@0.188 esbuild
- 우주 배경 사진: sky/ 의 파이썬 파일로 만든다 (순서: sky.py hero band → pts.py → deep.py). 원본은 NASA Deep Star Maps 2020(16k 큐브맵)과 Stellarium 성운·은하 사진이며 출처는 ../plinko-3d/CREDITS.txt.
  - sky.py: 은하수 가운데(sky_core)와 하늘을 두르는 띠(sky_band), pts.py: 밝은 별 7000개(stars.bin), deep.py: 은하 사진 모음(sky_deep), cosmos.c: 태양 표면·불기둥·블랙홀 원반의 결(sky_fire)
  - tone.py, inv.py: 게임의 사진 효과를 거꾸로 계산해, 만든 색이 화면에 그대로 나오게 한다. 게임의 노출이나 색 보정을 바꾸면 사진도 다시 만들어야 한다.
