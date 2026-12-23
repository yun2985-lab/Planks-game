# 우주 지렁이 레이스 3D
Three.js r188 화면 + Godot 게임 규칙(plinko-godot-src)을 gd2js.py로 변환한 시뮬레이션.
- 규칙 수정: plinko-godot-src/scripts/*.gd 를 고친 뒤 build.sh 실행 (src/plinko_sim.js, events.js, camera_follow.js는 자동 생성)
- 화면 수정: src/main.js(장면·연출), actors.js(물체·재질), space.js(우주), kit.js(공통)
- 필요: npm i three@0.188 esbuild
