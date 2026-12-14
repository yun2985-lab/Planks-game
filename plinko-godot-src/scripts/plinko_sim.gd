class_name PlinkoSimulation
extends RefCounted


const W = 460.0
const VH = 640.0
const PLAY_L = 70.0
const PLAY_R = 390.0
const CX = 230.0
const NECK_W = 82.0
const NECK_L = CX - NECK_W / 2.0
const NECK_R = CX + NECK_W / 2.0
const ELBOW_START_Y = 1420.0
const ELBOW_R = 110.0
const TUBE_HALF = 41.0
const ELBOW_CX = CX + ELBOW_R
const ELBOW_CY = ELBOW_START_Y
const HORIZ_CY = ELBOW_START_Y + ELBOW_R
const HORIZ_START_X = CX + ELBOW_R
const HORIZ_LEN = 1500.0
const FINISH_X = HORIZ_START_X + HORIZ_LEN
const GOAL_X = FINISH_X + 100.0
const WORLD_W = GOAL_X + 100.0
const WORLD_H = HORIZ_CY + 120.0
const GRAV = 345.0
const REST = 0.42
const WALL_REST = 0.55
const MAX_SPEED = 320.0
const BASE_R = 8.5
const CONTACT_FRICTION:= 0.24
const WALL_FRICTION:= 0.16
const REST_SPEED:= 16.0
const ANGULAR_DRAG:= 0.18
const MAX_ANGULAR_SPEED:= 120.0


const BALL_SHAPE_VERTICES:= 32
const BALL_SHAPE_POINTS:= BALL_SHAPE_VERTICES
const BALL_SHAPE_MIN:= 0.56
const BALL_SHAPE_MEAN_MIN:= 0.74
const SURFACE_CHIP_IMPACT:= 150.0
const SURFACE_CHIP_COOLDOWN:= 0.18
const BALL_CHIP_IMPACT:= 65.0
const BALL_CHIP_COOLDOWN:= 0.22
const WALL_DENT_IMPACT:= 180.0
const WALL_DENT_COOLDOWN:= 0.24
const DEFORMATION_PARTICLE_LIMIT:= 96
const WALL_PROFILE_REACH:= 3.0

# v27: laser fox under the horizontal track. Hit balls get dragged back toward the UFO.
const FOX_CYCLE:= 12.0
const FOX_CHARGE_AT:= 8.5
const FOX_FIRE_AT:= 9.3
const FOX_FIRE_END:= 11.0
const FOX_SIZE:= 190.0
const FOX_PULL_TIME:= 1.3
const FOX_WARP_TIME:= 1.6
const FOX_WARP_DROP:= Vector2(CX, 840.0)
const FOX_BEAM_HALF:= 10.0
const FOX_BEAM_TILT:= 0.62
# v29: after 30s the goal moves farther away every 7s
const EXTEND_START:= 30.0
const EXTEND_EVERY:= 7.0
const EXTEND_STEP:= 220.0
const EXTEND_MAX:= 2200.0
const EXT_MIN_Y:= 760.0
const EXT_MAX_Y:= 2500.0
const EXT_FLOW:= 240.0
var finish_extra:= 0.0
var ext_path:= PackedVector2Array()
var _ext_rng:= RandomNumberGenerator.new()
const EXT_FILLET:= 85.0
var _ext_line:= PackedVector2Array()
var _ext_line_count:= -1
var _ext_line_len:= 0.0
var extend_count:= 0
var extend_at:= -100.0
const GIANT_UFO_INTERVAL:= 10.0
const GIANT_UFO_DURATION:= 2.0
const GIANT_UFO_ACCELERATION:= 900.0
const GIANT_UFO_MAX_PULL_SPEED:= 260.0
const GIANT_UFO_POSITION:= Vector2(CX, 760.0)
const GIANT_UFO_CLOCK_EPSILON:= 1e-08


const WORKER_SHAKE_INTERVAL:= 4.0
const WORKER_SHAKE_DURATION:= 1.6
const WORKER_SHAKE_AMPLITUDE:= 28.0
const WORKER_SHAKE_OSCILLATIONS:= 3.0
const WORKER_SHAKE_TAPER:= 180.0
const WORKER_CLOCK_EPSILON:= 1e-08

const TRAIT_KEYS = ["heavy", "bouncy", "small"]
const TRAIT_NAMES = {"heavy": "무거움", "bouncy": "탄력", "small": "작음"}
const TRAIT_DATA = {
	"heavy": {"name": "무거움", "desc": "밀도 1.7배 · 같은 충격에 덜 밀림", "density": 1.7, "restitution": 0.0, "radius_scale": 1.0},
	"bouncy": {"name": "탄력", "desc": "반발력 +0.16 · 벽과 공에서 더 튀어 오름", "density": 1.0, "restitution": 0.16, "radius_scale": 1.0},
	"small": {"name": "작음", "desc": "반지름 0.8배 · 좁은 틈 통과", "density": 1.0, "restitution": 0.0, "radius_scale": 0.8},
}
const COURSE_NAMES = ["기본 코스", "돌풍 코스", "촘촘 코스"]
const SHORTCUT_Y:= 718.0
const SHORTCUT_END_Y:= 836.0
const SHORTCUT_OPENING:= 14.0
const OVERTAKE_SAMPLE_INTERVAL:= 0.1
const OVERTAKE_HYSTERESIS:= 3.0
const OVERTAKE_PAIR_COOLDOWN:= 1.2
const OVERTAKE_DISPLAY_DURATION:= 1.15
const SKILL_KEYS = ["magnet", "ice", "grow"]
const PLAYER_SKILLS = {
	"magnet": {"name": "🧲 자석", "desc": "6초마다 가까운 상대 1명을 3초간 끌어당깁니다."},
	"ice": {"name": "❄ 얼리기", "desc": "6초마다 상대 1명을 2초간 움직이지 못하게 합니다."},
	"grow": {"name": "🟣 커져라", "desc": "6초마다 상대 1명의 반지름을 한 단계(+3) 키웁니다. 최대 34."},
}

var state: Dictionary = {}
var balls: Array = []
var pegs: Array = []
var bombs: Array = []
var windmills: Array = []
var ufos: Array = []
var giant_ufo: Dictionary = {}
var _giant_ufo_rng:= RandomNumberGenerator.new()
var mushrooms: Array = []
var particles: Array = []
var wall_hits: Array = []
var skill_choices: Array = []
var player_count: int = 8
var course_index: int = 0
var _trait_rng:= RandomNumberGenerator.new()
var race_serial: int = 0
var overtake_event: Dictionary = {"serial": 0, "winner_id": -1, "passed_id": -1, "remaining": 0.0}
var _overtake_accumulator:= 0.0
var _overtake_clock:= 0.0
var _overtake_next_event:= 0.0
var _overtake_previous_progress: Dictionary = {}
var _overtake_previous_edges: Array = []
var _overtake_pair_sides: Dictionary = {}
var _overtake_pair_cooldowns: Dictionary = {}
var _overtake_ignore_ids: Dictionary = {}
var windX: float = 0.0
var windY: float = 0.0
var windTimer: float = 0.6
var shake: float = 0.0
var globalFlash: float = 0.0
var time_ms: float = 0.0

var _wall_time_ms: float = -1.0
var _worker_shake_cache_elapsed: float = INF
var _worker_shake_cache_mode: String = ""
var _worker_shake_cache: Dictionary = {}
var announcement: String = ""
var announcement_time: float = 0.0
var announcement_serial: int = 0
var initial_seed: int = 12345
var rng = RandomNumberGenerator.new()
var events = preload("res://scripts/events.gd").new()


var _collision_grid: Dictionary = {}
var _collision_used_cells: Array[Vector2i] = []
var _collision_seen: Dictionary = {}
var _pair_chip_times: Dictionary = {}
var _confinement_ids: Dictionary = {}
var _deformation_rng:= RandomNumberGenerator.new()
var _deformation_particle_pool: Array = []
var _deformation_particle_count:= 0
var deformation_fx_enabled:= true
var _shape_directions:= PackedVector2Array()
var _magnet_sources: Array = []


var _camera_follow = preload("res://scripts/camera_follow.gd").new()
var _frame_collision_cache_active: bool = false
var _wall_hit_groups: Array = [[], [], [], [], [], []]
var _wall_profile_fields: Array = [PackedFloat64Array(), PackedFloat64Array(), PackedFloat64Array(), PackedFloat64Array(), PackedFloat64Array(), PackedFloat64Array()]
var _peg_collision_bands: Dictionary = {}
var _empty_peg_band: Array = []
const PEG_BAND_HEIGHT: float = 64.0

func _init() -> void:
	for i in range(BALL_SHAPE_VERTICES):
		_shape_directions.append(Vector2.from_angle(TAU * i / BALL_SHAPE_VERTICES))
	events.init(self)
	reset()

func rand(a: float, b: float) -> float:
	return rng.randf_range(a, b)

func color_value(value) -> Color:
	if value is Color:
		return value
	var parts: PackedStringArray = str(value).split(",")
	if parts.size() >= 3:
		return Color(float(parts[0]) / 255.0, float(parts[1]) / 255.0, float(parts[2]) / 255.0)
	return Color.from_string(str(value), Color.WHITE)

func player_color(index: int, count: int = -1) -> Color:

	var n: int = player_count if count < 1 else count
	var h: float = round(float(index) * 360.0 / n) / 360.0
	var light: float = 0.61
	var sat: float = 0.74
	var value: float = light + sat * minf(light, 1.0 - light)
	return Color.from_hsv(fposmod(h, 1.0), 2.0 * (1.0 - light / value), value)

func set_player_count(n: int) -> bool:
	if state.get("mode", "PLACEMENT") != "PLACEMENT":
		return false
	player_count = clampi(n, 1, 50)
	while skill_choices.size() < player_count:
		skill_choices.append("magnet")
	return true

func set_skill(i: int, key: String) -> bool:
	if state.get("mode", "PLACEMENT") == "RACING" or i < 0 or i >= player_count or not SKILL_KEYS.has(key):
		return false
	while skill_choices.size() < player_count:
		skill_choices.append("magnet")
	skill_choices[i] = key
	return true

func set_course(index: int) -> bool:
	if state.get("mode", "PLACEMENT") != "PLACEMENT" or index < 0 or index >= COURSE_NAMES.size():
		return false
	if course_index == index:
		return true
	course_index = index

	var previous_rng_state: int = rng.state
	rng.seed = initial_seed
	build_pegs()
	rng.state = previous_rng_state
	windX = 0.0
	windY = 0.0
	windTimer = 0.0
	return true

func reset(n: int = 8, seed_value: int = 12345) -> void:
	_camera_follow.reset()
	initial_seed = seed_value
	rng.seed = seed_value
	_trait_rng.seed = seed_value ^ 362157263188
	race_serial = 0
	_reset_overtakes()
	state = {"mode": "PLACEMENT", "startTs": null, "elapsed": 0.0,
		"cameraX": 0.0, "cameraY": 0.0, "dropX": CX, "finishOrder": [],
		"selected": null, "placed": 0}
	player_count = clampi(n, 1, 50)
	while skill_choices.size() < player_count:
		skill_choices.append("magnet")
	balls.clear()
	pegs.clear()
	bombs.clear()
	particles.clear()
	mushrooms.clear()
	_reset_deformation()
	_collision_grid.clear()
	_collision_used_cells.clear()
	_collision_seen.clear()
	_magnet_sources.clear()
	_frame_collision_cache_active = false
	_peg_collision_bands.clear()
	for group in _wall_hit_groups:
		group.clear()
	windmills = []
	var positions: Array = [[CX - 45, 350], [CX + 40, 460], [CX, 590], [CX - 45, 710], [CX + 40, 850], [CX, 970], [CX - 45, 1080], [CX + 40, 1200], [CX, 1320]]
	for i in range(positions.size()):
		windmills.append({"x": float(positions[i][0]), "y": float(positions[i][1]), "a": i * 0.47,
			"s": (0.85 + i * 0.04) * (1.0 if i % 2 == 0 else -1.0), "hp": 100.0, "player": false})
	for i in range(2):
		var a: float = [2.78, 2.05][i]
		windmills.append({"x": ELBOW_CX + cos(a) * ELBOW_R, "y": ELBOW_CY + sin(a) * ELBOW_R,
			"a": 0.0, "s": 1.1 if i == 0 else -1.15, "hp": 100.0, "player": false})
	ufos = []
	_reset_giant_ufo()
	windX = 0.0
	windY = 0.0
	windTimer = 0.6
	shake = 0.0
	globalFlash = 0.0
	time_ms = 0.0
	_wall_time_ms = -1.0
	_worker_shake_cache_elapsed = INF
	_worker_shake_cache_mode = ""
	_worker_shake_cache.clear()
	announcement = ""
	announcement_time = 0.0
	announcement_serial = 0
	build_pegs()
	events.reset()

func build_pegs() -> void:
	pegs.clear()
	for row in range(22):
		var y: float = 128.0 + row * 59.0

		if y >= SHORTCUT_Y - 12.0 and y <= SHORTCUT_END_Y + 12.0:
			continue
		var bounds: Dictionary = funnel_bounds(y)
		var width: float = bounds.right - bounds.left
		var holes: int = maxi(2, int(round([14.0, 11.0, 9.0][course_index] * width / (PLAY_R - PLAY_L))))
		var cuts: Array = []
		for _i in range(holes):
			var cut: float = rand(bounds.left + 12.0, bounds.right - 12.0)

			if course_index == 2:
				cut = lerpf(cut, bounds.left + width * (0.32 if row % 2 == 0 else 0.68), 0.25)
			cuts.append(cut)
		cuts.sort()
		var cur: float = bounds.left + 3.0
		for hx in cuts:
			var hs: float = hx - rand(10.0, 15.0)
			var he: float = hx + rand(10.0, 15.0)
			if hs - cur > 10.0:
				pegs.append({"x": (cur + hs) / 2.0, "y": y, "hw": (hs - cur) / 2.0, "hh": 3.5})
			cur = he
		if bounds.right - cur > 10.0:
			pegs.append({"x": (cur + bounds.right - 3.0) / 2.0, "y": y, "hw": (bounds.right - 3.0 - cur) / 2.0, "hh": 3.5})

	for peg in shortcut_geometry().rects:
		pegs.append(peg.duplicate())

func shortcut_geometry() -> Dictionary:


	var left_edge:= CX - 136.0 + 3.0
	var right_edge:= CX + 136.0 - 3.0
	var opening_left:= CX - SHORTCUT_OPENING * 0.5
	var opening_right:= CX + SHORTCUT_OPENING * 0.5
	var gate_outer:= 55.0
	var shelf_inner:= 44.0
	var rects: Array = [
		{"x": (CX - gate_outer + opening_left) * 0.5, "y": SHORTCUT_Y, "hw": (opening_left - CX + gate_outer) * 0.5, "hh": 3.5, "shortcut": "gate"},
		{"x": (CX + gate_outer + opening_right) * 0.5, "y": SHORTCUT_Y, "hw": (CX + gate_outer - opening_right) * 0.5, "hh": 3.5, "shortcut": "gate"},
		{"x": (left_edge + CX - shelf_inner) * 0.5, "y": SHORTCUT_END_Y, "hw": (CX - shelf_inner - left_edge) * 0.5, "hh": 3.5, "shortcut": "detour"},
		{"x": (right_edge + CX + shelf_inner) * 0.5, "y": SHORTCUT_END_Y, "hw": (right_edge - CX - shelf_inner) * 0.5, "hh": 3.5, "shortcut": "detour"},
	]
	return {"center_x": CX, "gate_y": SHORTCUT_Y, "opening_width": SHORTCUT_OPENING,
		"opening_left": opening_left, "opening_right": opening_right, "gate_half_height": 3.5,
		"chute_end_y": SHORTCUT_END_Y, "chute_left": CX - shelf_inner, "chute_right": CX + shelf_inner,
		"detour_gaps": [Vector2(left_edge, CX - gate_outer), Vector2(CX + gate_outer, right_edge)], "rects": rects}

func _rebuild_wall_hit_groups() -> void:
	for group in _wall_hit_groups:
		group.clear()
	for hit in wall_hits:
		if hit.kind in ["v", "h", "e"] and (hit.side == -1 or hit.side == 1):
			var index: int = (0 if hit.kind == "v" else (2 if hit.kind == "h" else 4)) + (0 if hit.side == -1 else 1)
			_wall_hit_groups[index].append(hit)


	for group_index in range(6):
		var fields:= PackedFloat64Array()
		for hit: Dictionary in _wall_hit_groups[group_index]:
			fields.append(hit.pos)
			fields.append(maxf(1.0, hit.w))
			fields.append(hit.power)
		_wall_profile_fields[group_index] = fields

func _rebuild_peg_collision_bands() -> void:
	_peg_collision_bands.clear()


	var maximum_radius:= 34.0
	for ball in balls: maximum_radius = maxf(maximum_radius, ball.r)
	for index in range(pegs.size()):
		var y: float = pegs[index].y
		var reach: float = pegs[index].hh + maximum_radius
		for band in range(floori((y - reach) / PEG_BAND_HEIGHT), floori((y + reach) / PEG_BAND_HEIGHT) + 1):
			if not _peg_collision_bands.has(band):
				_peg_collision_bands[band] = []
			_peg_collision_bands[band].append(index)

func wall_profile_contribution(pos: float, hit: Dictionary) -> float:


	var d: float = (pos - hit.pos) / maxf(1.0, hit.w)
	if absf(d) >= WALL_PROFILE_REACH:
		return 0.0
	var t: float = 1.0 - d * d / 9.0
	return hit.power * t * t

func wall_seam_weight(kind: String, pos: float) -> float:


	var distance: float = 60.0
	if kind == "v": distance = ELBOW_START_Y - pos
	elif kind == "h": distance = pos - HORIZ_START_X
	elif kind == "e": distance = minf(pos - ELBOW_R * PI / 2.0, ELBOW_R * PI - pos)
	var t: float = clampf(distance / (38.0 if kind == "e" else 60.0), 0.0, 1.0)
	return t * t * (3.0 - 2.0 * t)

func wall_offset(kind: String, pos: float, side: int) -> float:
	var off: float = 0.0
	if _frame_collision_cache_active and kind in ["v", "h", "e"] and (side == -1 or side == 1):
		var group_index: int = (0 if kind == "v" else (2 if kind == "h" else 4)) + (0 if side == -1 else 1)
		var fields: PackedFloat64Array = _wall_profile_fields[group_index]
		for field in range(0, fields.size(), 3):
			var d: float = (pos - fields[field]) / fields[field + 1]
			if absf(d) >= WALL_PROFILE_REACH:
				continue
			var t: float = 1.0 - d * d / 9.0
			off += fields[field + 2] * t * t
	else:
		for hit: Dictionary in wall_hits:
			if hit.kind == kind and hit.side == side:
				off += wall_profile_contribution(pos, hit)
	var cap: float = 24.0 if kind == "v" else (18.0 if kind == "e" else 28.0)
	return clampf(off, 0.0, cap) * wall_seam_weight(kind, pos)

func deform_wall(kind: String, pos: float, side: int, energy: float = 1.0) -> void:
	if not kind in ["v", "h", "e"] or not side in [-1, 1]:
		return
	var power: float = clampf(energy, 0.7, 7.0)
	var width: float = (22.0 if kind == "e" else (32.0 if kind == "v" else 44.0)) + power * 3.0


	var closest = null
	var closest_distance:= INF
	var group_count:= 0
	for hit: Dictionary in wall_hits:
		if hit.kind == kind and hit.side == side:
			group_count += 1
			var distance: float = absf(hit.pos - pos)
			if distance < closest_distance:
				closest = hit
				closest_distance = distance
	if closest != null and (closest_distance < 20.0 or group_count >= 13):
		closest.power = minf(28.0, closest.power + power)
		closest.w = maxf(closest.w, maxf(width, closest_distance / 2.0))
	else:
		wall_hits.append({"kind": kind, "pos": pos, "side": side, "power": power, "w": width, "age": 0.0})
	if _frame_collision_cache_active:
		_rebuild_wall_hit_groups()
	var at:= Vector2.ZERO
	if kind == "v":
		var bounds:= funnel_bounds(pos)
		at = Vector2(bounds.left if side < 0 else bounds.right, pos)
	elif kind == "h":
		var bounds:= horizontal_bounds(pos)
		at = Vector2(pos, bounds.top if side < 0 else bounds.bot)
	else:
		var angle:= pos / ELBOW_R
		var bounds:= elbow_bounds(angle)
		at = Vector2(ELBOW_CX, ELBOW_CY) + Vector2.from_angle(angle) * (bounds.inner if side < 0 else bounds.outer)
	_deformation_burst(at, Color(1.0, 0.73, 0.86), 5)

func elbow_bounds(angle: float) -> Dictionary:
	var pos: float = angle * ELBOW_R
	return {"inner": ELBOW_R - TUBE_HALF - wall_offset("e", pos, -1),
		"outer": ELBOW_R + TUBE_HALF + wall_offset("e", pos, 1)}

func _wall_impact(ball: Dictionary, kind: String, pos: float, side: int, normal: Vector2, wall_velocity: Vector2 = Vector2.ZERO) -> void:
	var impact: float = - (Vector2(ball.vx, ball.vy) - wall_velocity).dot(normal)
	if impact <= WALL_DENT_IMPACT:
		return
	var key: String = kind + str(side)
	var contacts: Dictionary = ball.get("wall_contacts", {})
	if state.elapsed < contacts.get(key, - INF) + WALL_DENT_COOLDOWN:
		return
	contacts[key] = state.elapsed
	ball.wall_contacts = contacts
	deform_wall(kind, pos, side, 0.7 + (impact - WALL_DENT_IMPACT) / 95.0)

func _sync_body(ball: Dictionary) -> void:


	var density: float = maxf(0.05, ball.get("trait_density", 1.0))
	if ball.get("body_radius", -1.0) == ball.r and ball.get("body_density", -1.0) == density:
		return
	var mass: float = maxf(0.05, density * ball.r * ball.r / (BASE_R * BASE_R))
	ball.mass = mass
	ball.inertia = 0.5 * mass * ball.r * ball.r
	ball.inv_mass = 1.0 / mass
	ball.inv_inertia = 1.0 / ball.inertia
	ball.body_radius = ball.r
	ball.body_density = density
	if not ball.has("omega"): ball.omega = 0.0

func ball_contact_offset(ball: Dictionary, direction: Vector2) -> Vector2:


	if ball.get("shape_revision", 0) == 0:
		return direction * ball.r
	var local:= direction.rotated(- ball.rot)
	var nearest:= roundi(local.angle() * BALL_SHAPE_VERTICES / TAU)
	var support:= - INF
	var point:= Vector2.ZERO
	var ties:= 0
	for offset in range(-4, 5):
		var index:= posmod(nearest + offset, BALL_SHAPE_VERTICES)
		var vertex: Vector2 = _shape_directions[index] * ball.shape[index] * ball.r
		var projection:= vertex.dot(local)
		if projection > support + 1e-05:
			support = projection; point = vertex; ties = 1
		elif absf(projection - support) <= 1e-05:
			point += vertex; ties += 1
	return (point / maxf(1.0, ties)).rotated(ball.rot)

func _contact_velocity(ball: Dictionary, arm: Vector2) -> Vector2:
	return Vector2(ball.vx, ball.vy) + Vector2(- arm.y, arm.x) * ball.get("omega", 0.0)

func _apply_impulse(ball: Dictionary, impulse: Vector2, arm: Vector2) -> void:
	ball.vx += impulse.x * ball.inv_mass
	ball.vy += impulse.y * ball.inv_mass
	ball.omega += arm.cross(impulse) * ball.inv_inertia

func _surface_impulse(ball: Dictionary, normal: Vector2, surface_velocity: Vector2 = Vector2.ZERO, restitution: float = REST, friction: float = CONTACT_FRICTION) -> float:
	_sync_body(ball)
	var arm:= ball_contact_offset(ball, - normal)
	var relative:= _contact_velocity(ball, arm) - surface_velocity
	var approaching:= relative.dot(normal)
	if approaching >= 0.0: return 0.0
	var tilt: float = _local_slope_tilt(ball, normal)
	if tilt != 0.0 and approaching < - REST_SPEED:
		normal = normal.rotated(tilt)
		approaching = minf(relative.dot(normal), -0.001)
	restitution *= 1.0 - clampf(float(ball.get("shape_damage", 0.0)) * 1.0, 0.0, 0.25)
	var cross_n:= arm.cross(normal)
	var effective_mass: float = ball.inv_mass + cross_n * cross_n * ball.inv_inertia
	var bounce: float = clampf(restitution + ball.get("trait_restitution", 0.0), 0.0, 0.95) if approaching < - REST_SPEED and restitution > 0.0 else 0.0
	var normal_impulse:= - (1.0 + bounce) * approaching / effective_mass
	_apply_impulse(ball, normal * normal_impulse, arm)
	var tangent:= Vector2(- normal.y, normal.x)
	var cross_t:= arm.cross(tangent)
	var slip:= (_contact_velocity(ball, arm) - surface_velocity).dot(tangent)
	var tangent_impulse: float = clampf(- slip / (ball.inv_mass + cross_t * cross_t * ball.inv_inertia), - friction * normal_impulse, friction * normal_impulse)
	_apply_impulse(ball, tangent * tangent_impulse, arm)
	return - approaching

func _wall_response(ball: Dictionary, normal: Vector2, penetration: float, wall_velocity: Vector2 = Vector2.ZERO) -> void:
	_confinement_ids[ball.id] = true
	ball.x += normal.x * penetration
	ball.y += normal.y * penetration
	ball.last_touch = state.elapsed
	var wall_hit: float = _surface_impulse(ball, normal, wall_velocity, WALL_REST, WALL_FRICTION)
	_surface_chip(ball, normal, wall_hit)

func _peg_response(ball: Dictionary, collision: Dictionary) -> void:
	_confinement_ids[ball.id] = true
	var normal:= Vector2(collision.nx, collision.ny)
	ball.x += normal.x * collision.pen
	ball.y += normal.y * collision.pen
	ball.last_touch = state.elapsed
	var peg_hit: float = _surface_impulse(ball, normal)
	_surface_chip(ball, normal, peg_hit)

func funnel_rest_half(y: float) -> float:
	if y >= ELBOW_START_Y:
		return NECK_W * 0.5
	var t: float = clampf(y / ELBOW_START_Y, 0.0, 1.0)
	var full: float = (PLAY_R - PLAY_L) / 2.0
	var neck: float = NECK_W / 2.0
	var wave: float = cos(t * PI * 6.0) * 54.0 * (1.0 - t * 0.82)
	var half: float = clampf(full + (neck - full) * t + wave, neck, full)


	var chamber: float = smoothstep(590.0, 675.0, y) * (1.0 - smoothstep(850.0, 960.0, y))
	half += maxf(0.0, 136.0 - half) * chamber
	return half

func funnel_bounds(y: float) -> Dictionary:
	if y >= ELBOW_START_Y:
		return {"left": NECK_L, "right": NECK_R}
	var half:= funnel_rest_half(y)
	return {"left": CX - half - wall_offset("v", y, -1), "right": CX + half + wall_offset("v", y, 1)}

func tube_wave(x: float, t: float = -1.0) -> float:
	if t < 0.0:
		t = time_ms
	var u: float = clampf((x - HORIZ_START_X) / 180.0, 0.0, 1.0)
	return sin((x - HORIZ_START_X) / 165.0 - t / 520.0) * 14.0 * u * u * (3.0 - 2.0 * u)

func worker_shake_state(t: float = -1.0) -> Dictionary:
	var sample_ms: float = (_wall_time_ms if _wall_time_ms >= 0.0 else time_ms) if t < 0.0 else t
	var elapsed: float = maxf(0.0, state.elapsed + (sample_ms - time_ms) / 1000.0)
	if elapsed == _worker_shake_cache_elapsed and state.mode == _worker_shake_cache_mode:
		return _worker_shake_cache
	var cycle: int = floori((elapsed + WORKER_CLOCK_EPSILON) / WORKER_SHAKE_INTERVAL)
	var phase: float = maxf(0.0, elapsed - cycle * WORKER_SHAKE_INTERVAL)
	var active: bool = state.mode == "RACING" and cycle > 0 and phase < WORKER_SHAKE_DURATION - WORKER_CLOCK_EPSILON
	var result:= {"active": active, "cycle": cycle, "phase": phase,
		"offset": 0.0, "velocity": 0.0, "envelope": 0.0,
		"next_trigger": (cycle + 1) * WORKER_SHAKE_INTERVAL}
	if not active:
		return result

	var u: float = phase / WORKER_SHAKE_DURATION
	var envelope: float = sin(PI * u) * sin(PI * u)
	var wave: float = sin(TAU * WORKER_SHAKE_OSCILLATIONS * u)
	var envelope_velocity: float = PI / WORKER_SHAKE_DURATION * sin(TAU * u)
	var wave_velocity: float = TAU * WORKER_SHAKE_OSCILLATIONS / WORKER_SHAKE_DURATION * cos(TAU * WORKER_SHAKE_OSCILLATIONS * u)
	result.envelope = envelope
	result.offset = WORKER_SHAKE_AMPLITUDE * envelope * wave
	result.velocity = WORKER_SHAKE_AMPLITUDE * (envelope_velocity * wave + envelope * wave_velocity)
	return result

func _cache_worker_shake(t: float) -> void:


	_worker_shake_cache = worker_shake_state(t)
	_worker_shake_cache_elapsed = maxf(0.0, state.elapsed + (t - time_ms) / 1000.0)
	_worker_shake_cache_mode = state.mode

func horizontal_shake_weight(x: float) -> float:
	var u: float = clampf((x - HORIZ_START_X) / WORKER_SHAKE_TAPER, 0.0, 1.0)
	return u * u * (3.0 - 2.0 * u)

func horizontal_shake_offset(x: float, t: float = -1.0) -> float:
	return worker_shake_state(t).offset * horizontal_shake_weight(x)

func horizontal_shake_velocity(x: float, t: float = -1.0) -> float:
	return worker_shake_state(t).velocity * horizontal_shake_weight(x)

func horizontal_wall_velocity(x: float, t: float = -1.0) -> Vector2:
	var sample_ms: float = (_wall_time_ms if _wall_time_ms >= 0.0 else time_ms) if t < 0.0 else t
	var wave_velocity: float = (tube_wave(x, sample_ms + 1.0) - tube_wave(x, sample_ms - 1.0)) * 500.0
	return Vector2(0.0, wave_velocity + horizontal_shake_velocity(x, sample_ms))

func horizontal_bounds(x: float, t: float = -1.0) -> Dictionary:
	if t < 0.0:
		t = _wall_time_ms if _wall_time_ms >= 0.0 else time_ms
	var wave: float = tube_wave(x, t) + horizontal_shake_offset(x, t)
	return {"top": HORIZ_CY - TUBE_HALF + wave - wall_offset("h", x, -1),
		"bot": HORIZ_CY + TUBE_HALF + wave + wall_offset("h", x, 1)}

func nearest_peg(x: float, y: float, max_d: float = 70.0):
	var best = null
	var best_distance: float = max_d
	for peg in pegs:
		var distance: float = Vector2(peg.x - x, peg.y - y).length()
		if distance < best_distance:
			best = peg
			best_distance = distance
	return best

func carve(peg, x: float, width: float = 12.0) -> void:
	if peg == null:
		return
	var idx: int = pegs.find(peg)
	if idx < 0:
		return
	var a: float = peg.x - peg.hw
	var b: float = peg.x + peg.hw
	var h1: float = x - width / 2.0
	var h2: float = x + width / 2.0
	pegs.remove_at(idx)
	if h1 - a > 7.0:
		pegs.append({"x": (a + h1) / 2.0, "y": peg.y, "hw": (h1 - a) / 2.0, "hh": peg.hh})
	if b - h2 > 7.0:
		pegs.append({"x": (h2 + b) / 2.0, "y": peg.y, "hw": (b - h2) / 2.0, "hh": peg.hh})
	if _frame_collision_cache_active:
		_rebuild_peg_collision_bands()

func announce(text: String) -> void:
	announcement = text
	announcement_time = 1.2
	announcement_serial += 1

func burst(x: float, y: float, color = "220,190,255", n: int = 12) -> void:
	var c: Color = color_value(color)
	for _i in range(n):
		var a: float = rand(0.0, TAU)
		var speed: float = rand(50.0, 180.0)
		particles.append({"x": x, "y": y, "vx": cos(a) * speed, "vy": sin(a) * speed,
			"age": 0.0, "life": rand(0.25, 0.55), "c": c})

func _reset_deformation() -> void:
	wall_hits.clear()
	_pair_chip_times.clear()
	_confinement_ids.clear()
	_deformation_rng.seed = initial_seed ^ 1128810832
	_deformation_particle_pool.clear()
	_deformation_particle_count = 0
	for i in range(particles.size() - 1, -1, -1):
		if particles[i].get("debris", false): particles.remove_at(i)
	for group in _wall_hit_groups: group.clear()

func _new_ball_shape() -> PackedFloat32Array:
	var shape:= PackedFloat32Array()
	shape.resize(BALL_SHAPE_VERTICES)
	shape.fill(1.0)
	return shape

func ball_outline(ball: Dictionary, radius: float = -1.0, rotation: float = INF) -> PackedVector2Array:
	var shape: PackedFloat32Array = ball.shape if ball.has("shape") else _new_ball_shape()
	var points:= PackedVector2Array()
	points.resize(BALL_SHAPE_VERTICES)
	var scale: float = ball.r if radius < 0.0 else radius
	var angle: float = ball.get("rot", 0.0) if rotation == INF else rotation
	var transform:= Transform2D(angle, Vector2.ZERO)
	for i in range(BALL_SHAPE_VERTICES):
		points[i] = transform * (_shape_directions[i] * shape[i] * scale)
	return points

func ball_collision_radius(ball: Dictionary, world_normal: Vector2) -> float:


	if ball.get("shape_revision", 0) == 0:
		return ball.r
	var local: Vector2 = world_normal.rotated(- ball.get("rot", 0.0)).normalized()
	var shape: PackedFloat32Array = ball.shape
	var support: float = 0.0
	var nearest: int = roundi(local.angle() * BALL_SHAPE_VERTICES / TAU)


	for offset in range(-4, 5):
		var index: int = posmod(nearest + offset, BALL_SHAPE_VERTICES)
		support = maxf(support, _shape_directions[index].dot(local) * shape[index])
	return support * ball.r

func ball_shape_radius(ball: Dictionary, world_angle: float) -> float:
	return ball_collision_radius(ball, Vector2.from_angle(world_angle))

func chip_ball(ball: Dictionary, world_contact_normal: Vector2, impact: float) -> bool:
	# v26: each hit leaves a local, jagged dent. Repeated hits stack, so the ball gets
	# gradually more irregular instead of being shaved by flat cuts.
	if impact <= BALL_CHIP_IMPACT:
		return false
	var shape: PackedFloat32Array = ball.shape if ball.has("shape") else _new_ball_shape()
	var sum: float = 0.0
	for radius in shape: sum += radius
	var budget: float = sum - BALL_SHAPE_VERTICES * BALL_SHAPE_MEAN_MIN
	if budget <= 0.0001:
		return false
	var local: Vector2 = world_contact_normal.rotated(- ball.get("rot", 0.0)).normalized()
	var center: float = local.angle() + _deformation_rng.randf_range(-0.18, 0.18)
	var strength: float = clampf((impact - BALL_CHIP_IMPACT) / 260.0, 0.0, 1.0)
	var depth: float = lerpf(0.018, 0.085, strength) * _deformation_rng.randf_range(0.75, 1.25)
	var spread: float = lerpf(0.22, 0.55, strength) * _deformation_rng.randf_range(0.8, 1.2)
	var changed:= false
	for i in range(BALL_SHAPE_VERTICES):
		var d: float = absf(angle_difference(center, TAU * i / BALL_SHAPE_VERTICES))
		if d > spread * 2.2: continue
		var falloff: float = exp(- (d * d) / (2.0 * spread * spread * 0.45))
		var jag: float = _deformation_rng.randf_range(0.55, 1.35)
		var loss: float = minf(depth * falloff * jag, budget)
		loss = minf(loss, shape[i] - BALL_SHAPE_MIN)
		if loss > 1e-05:
			shape[i] -= loss
			budget -= loss
			changed = true
	# a hard knock can also push the opposite side out a little (squash), keeping it lumpy
	if changed and strength > 0.45:
		var opposite: int = posmod(roundi((center + PI) * BALL_SHAPE_VERTICES / TAU), BALL_SHAPE_VERTICES)
		shape[opposite] = minf(1.04, shape[opposite] + depth * 0.25)
	if not changed:
		return false
	ball.shape = shape
	ball.shape_revision = ball.get("shape_revision", 0) + 1
	ball.chip_count = ball.get("chip_count", 0) + 1
	var remaining: float = 0.0
	for radius in shape: remaining += radius
	ball.shape_damage = clampf(1.0 - remaining / BALL_SHAPE_VERTICES, 0.0, 1.0)
	ball.irregularity = shape_irregularity(shape)
	_deformation_burst(Vector2(ball.x, ball.y) + world_contact_normal * ball.r, ball.color, 3 + int(strength * 3.0))
	return true

func shape_irregularity(shape: PackedFloat32Array) -> float:
	# average step between neighbouring radii plus spread around the mean: 0 = perfect circle
	var mean: float = 0.0
	for radius in shape: mean += radius
	mean /= float(shape.size())
	var spread: float = 0.0
	var steps: float = 0.0
	for i in range(shape.size()):
		spread += absf(shape[i] - mean)
		steps += absf(shape[i] - shape[(i + 1) % shape.size()])
	return clampf((spread / shape.size()) * 6.0 + (steps / shape.size()) * 4.0, 0.0, 1.0)

func _surface_chip(ball: Dictionary, normal: Vector2, impact: float) -> void:
	# walls, pegs and windmills chip the ball too when the hit is hard enough
	if impact <= SURFACE_CHIP_IMPACT: return
	if state.elapsed < ball.get("last_surface_chip", - INF) + SURFACE_CHIP_COOLDOWN: return
	ball.last_surface_chip = state.elapsed
	chip_ball(ball, - normal, BALL_CHIP_IMPACT + (impact - SURFACE_CHIP_IMPACT) * 0.8)

func _local_slope_tilt(ball: Dictionary, normal: Vector2) -> float:
	# a dented, lumpy spot touching the surface deflects the bounce sideways
	if ball.get("shape_revision", 0) == 0: return 0.0
	var shape: PackedFloat32Array = ball.shape
	var local: Vector2 = (- normal).rotated(- ball.get("rot", 0.0))
	var index: int = posmod(roundi(local.angle() * BALL_SHAPE_VERTICES / TAU), BALL_SHAPE_VERTICES)
	var slope: float = shape[posmod(index + 1, BALL_SHAPE_VERTICES)] - shape[posmod(index - 1, BALL_SHAPE_VERTICES)]
	return clampf(slope * 1.8, -0.3, 0.3)

func _deformation_burst(at: Vector2, color: Color, count: int) -> void:
	if not deformation_fx_enabled:
		return
	for i in range(mini(count, DEFORMATION_PARTICLE_LIMIT - _deformation_particle_count)):
		var particle: Dictionary = _deformation_particle_pool.pop_back() if not _deformation_particle_pool.is_empty() else {}
		var angle: float = _deformation_rng.randf_range(0.0, TAU)
		var speed: float = _deformation_rng.randf_range(30.0, 100.0)
		particle.merge({"x": at.x, "y": at.y, "vx": cos(angle) * speed, "vy": sin(angle) * speed,
			"age": 0.0, "life": _deformation_rng.randf_range(0.18, 0.42), "c": color, "debris": true, "chip": true, "angle": angle, "size": 1.5}, true)
		particles.append(particle)
		_deformation_particle_count += 1

func damage(ball: Dictionary, amount: float = 1.0) -> void:
	ball.hit = minf(30.0, ball.get("hit", 0.0) + amount)

func place_obstacle(type: String, x: float, y: float) -> bool:
	if state.mode != "PLACEMENT" or state.placed >= player_count or not ["bomb", "windmill", "ufo", "mushroom"].has(type):
		return false
	if y < ELBOW_START_Y:
		var bounds: Dictionary = funnel_bounds(y)
		x = clampf(x, bounds.left + 24.0, bounds.right - 24.0)
		y = clampf(y, 35.0, ELBOW_START_Y - 20.0)
	else:
		x = clampf(x, HORIZ_START_X + 28.0, FINISH_X - 30.0)
		y = HORIZ_CY + tube_wave(x)
	match type:
		"bomb": bombs.append({"x": x, "y": y, "w": rand(0.0, 6.28), "peg": nearest_peg(x, y, 85.0)})
		"windmill": windmills.append({"x": x, "y": y, "a": rand(0.0, 6.28), "s": 0.8 if rand(0.0, 1.0) < 0.5 else -0.8, "hp": 100.0, "player": true})
		"ufo": ufos.append({"x": x, "y": y, "t": rand(3.0, 7.0), "pull": 0.0, "pullId": -1, "player": true})
		"mushroom": mushrooms.append({"x": x, "y": y, "r": 7.0, "seed": rand(0.0, 6.28), "used": false})
	state.placed += 1
	state.selected = null
	burst(x, y, "205,220,255", 10)
	return true

func tap_world(pos: Vector2) -> void:
	if state.selected != null:
		place_obstacle(str(state.selected), pos.x, pos.y)
	elif state.mode == "PLACEMENT":
		state.dropX = clampf(pos.x, PLAY_L + 45.0, PLAY_R - 45.0)

func start_race() -> bool:
	if state.mode == "RACING":
		return false
	balls.clear()
	_reset_deformation()
	state.finishOrder = []
	race_serial += 1
	_reset_overtakes()
	for i in range(player_count):
		var trait_key: String = TRAIT_KEYS[_trait_rng.randi_range(0, TRAIT_KEYS.size() - 1)]
		var trait_data: Dictionary = TRAIT_DATA[trait_key]
		var row: int = i / 15
		var col: int = i % 15
		var row_n: int = mini(15, player_count - row * 15)
		var sx: float = state.dropX - (row_n - 1) * 19.0 / 2.0
		balls.append({"id": i, "name": "P%d" % (i + 1), "color": player_color(i),
			"x": clampf(sx + col * 19.0, PLAY_L + 20.0, PLAY_R - 20.0), "y": 30.0 + row * 19.0,
			"vx": rand(-25.0, 25.0), "vy": 0.0, "r": BASE_R * trait_data.radius_scale, "skill": skill_choices[i],
			"trait": trait_key, "trait_density": trait_data.density, "trait_restitution": trait_data.restitution,
			"trait_radius_scale": trait_data.radius_scale,
			"skillTimer": 6.0, "magnetTime": 0.0, "magnetTarget": -1,
			"zone": "vertical", "landed": false, "recorded": false, "hit": 0.0, "rot": 0.0, "omega": 0.0,
			"freeze": 0.0, "burn": 0.0, "grow": 0.0, "slow": 0.0, "stuckT": 0.0,
			"lastProg": 30.0, "knockTime": 0.0, "hitGuard": 0.0,
			"shape": _new_ball_shape(), "shape_revision": 0, "chip_count": 0, "shape_damage": 0.0, "wall_contacts": {}})
	for ball in balls: _sync_body(ball)
	state.mode = "RACING"
	state.startTs = time_ms
	state.elapsed = 0.0
	_reset_giant_ufo()

	events.laser = null
	events.reset_bosses()
	announce("🏁 레이스 시작!")
	return true

func _reset_giant_ufo() -> void:
	finish_extra = 0.0
	ext_path = PackedVector2Array()
	_ext_line_count = -1
	_ext_rng.seed = initial_seed ^ 77123
	extend_count = 0
	extend_at = -100.0


	_giant_ufo_rng.seed = initial_seed ^ 306171694676
	giant_ufo = {"x": GIANT_UFO_POSITION.x, "y": GIANT_UFO_POSITION.y,
		"target_id": -1, "remaining": 0.0, "next_trigger": GIANT_UFO_INTERVAL,
		"trigger_count": 0, "last_trigger": 0.0, "last_target_id": -1}

func update_giant_ufo() -> void:
	if state.mode != "RACING":
		return


	while state.elapsed + GIANT_UFO_CLOCK_EPSILON >= giant_ufo.next_trigger:
		giant_ufo.last_trigger = giant_ufo.next_trigger
		giant_ufo.next_trigger += GIANT_UFO_INTERVAL
		giant_ufo.target_id = -1
		giant_ufo.last_target_id = -1
		var eligible_count:= 0
		for ball in balls:
			if not ball.landed and not ball.recorded:
				eligible_count += 1
		if eligible_count == 0:
			continue

		var chosen:= _giant_ufo_rng.randi_range(0, eligible_count - 1)
		for ball in balls:
			if ball.landed or ball.recorded:
				continue
			if chosen == 0:
				giant_ufo.target_id = ball.id
				giant_ufo.last_target_id = ball.id
				giant_ufo.trigger_count += 1
				break
			chosen -= 1
	giant_ufo.remaining = clampf(giant_ufo.last_trigger + GIANT_UFO_DURATION - state.elapsed, 0.0, GIANT_UFO_DURATION) if giant_ufo.target_id >= 0 else 0.0
	if giant_ufo.remaining <= GIANT_UFO_CLOCK_EPSILON:
		giant_ufo.remaining = 0.0
		giant_ufo.target_id = -1
	elif giant_ufo.target_id >= 0:
		var target = ball_by_id(giant_ufo.target_id)
		if target == null or target.landed or target.recorded:
			giant_ufo.target_id = -1
			giant_ufo.remaining = 0.0


func giant_ufo_targets(ball: Dictionary) -> bool:
	return giant_ufo.target_id == ball.id and giant_ufo.remaining > 0.0 and not ball.landed and not ball.recorded

func apply_giant_ufo(ball: Dictionary, dt: float) -> void:
	if not giant_ufo_targets(ball):
		return
	_pull_toward_ufo(ball, dt)

func _pull_toward_ufo(ball: Dictionary, dt: float) -> void:
	var direction:= Vector2.ZERO
	if ball.zone == "ext" and has_extension():
		direction = - Vector2(ext_project(Vector2(ball.x, ball.y)).tangent)
	elif ball.zone == "horizontal":


		direction = Vector2.LEFT
	elif ball.zone == "elbow":
		var angle:= clampf(atan2(ball.y - ELBOW_CY, ball.x - ELBOW_CX), PI / 2.0, PI)
		direction = Vector2(- sin(angle), cos(angle))
	else:
		var delta:= GIANT_UFO_POSITION - Vector2(ball.x, ball.y)

		direction = delta / maxf(40.0, delta.length())
	var impulse:= direction * GIANT_UFO_ACCELERATION * dt


	if impulse.x < 0.0: ball.vx = maxf(- GIANT_UFO_MAX_PULL_SPEED, ball.vx + impulse.x) if ball.vx > - GIANT_UFO_MAX_PULL_SPEED else ball.vx
	elif impulse.x > 0.0: ball.vx = minf(GIANT_UFO_MAX_PULL_SPEED, ball.vx + impulse.x) if ball.vx < GIANT_UFO_MAX_PULL_SPEED else ball.vx
	if impulse.y < 0.0: ball.vy = maxf(- GIANT_UFO_MAX_PULL_SPEED, ball.vy + impulse.y) if ball.vy > - GIANT_UFO_MAX_PULL_SPEED else ball.vy
	elif impulse.y > 0.0: ball.vy = minf(GIANT_UFO_MAX_PULL_SPEED, ball.vy + impulse.y) if ball.vy < GIANT_UFO_MAX_PULL_SPEED else ball.vy

func has_extension() -> bool:
	return ext_path.size() >= 2

func finish_x() -> float:
	return ext_path[ext_path.size() - 1].x if has_extension() else FINISH_X

func goal_x() -> float:
	return GOAL_X

func ext_end() -> Vector2:
	return ext_path[ext_path.size() - 1] if has_extension() else Vector2(FINISH_X, HORIZ_CY)

func ext_end_dir() -> Vector2:
	if not has_extension(): return Vector2.RIGHT
	return (ext_path[ext_path.size() - 1] - ext_path[ext_path.size() - 2]).normalized()

func world_w() -> float:
	var w:= WORLD_W
	for p in ext_path: w = maxf(w, p.x + 220.0)
	return w

func world_h() -> float:
	var h:= WORLD_H
	for p in ext_path: h = maxf(h, p.y + 260.0)
	return h

func _segment_clear(a: Vector2, b: Vector2) -> bool:
	# the new piece must stay inside the play space and away from every older piece
	if b.y < EXT_MIN_Y or b.y > EXT_MAX_Y: return false
	var gap:= TUBE_HALF * 2.0 + 46.0
	# keep clear of the original horizontal tube (except where we start from it)
	if b.y < HORIZ_CY + gap and b.y > HORIZ_CY - gap and b.x < FINISH_X + 40.0: return false
	for i in range(ext_path.size() - 2):
		var c:= ext_path[i]
		var d:= ext_path[i + 1]
		for k in range(1, 5):
			var q:= a.lerp(b, k / 4.0)
			if q.distance_to(Geometry2D.get_closest_point_to_segment(q, c, d)) < gap: return false
	return true

func update_extension() -> void:
	if state.elapsed < EXTEND_START: return
	var steps:= floori((state.elapsed - EXTEND_START) / EXTEND_EVERY) + 1
	while extend_count < steps and finish_extra < EXTEND_MAX - 0.5:
		_add_extension()

func _add_extension() -> void:
	if ext_path.is_empty(): ext_path.append(Vector2(FINISH_X, HORIZ_CY))
	var last:= ext_path[ext_path.size() - 1]
	var prev_dir:= ext_end_dir() if ext_path.size() >= 2 else Vector2.ZERO
	var options:= []
	if ext_path.size() >= 2:
		for d in [Vector2.UP, Vector2.DOWN, Vector2.RIGHT]:
			if d == - prev_dir: continue
			if d == prev_dir and _ext_rng.randf() < 0.5: continue  # prefer turning
			if _segment_clear(last, last + d * EXTEND_STEP): options.append(d)
	var dir:= Vector2.RIGHT
	if not options.is_empty(): dir = options[_ext_rng.randi_range(0, options.size() - 1)]
	ext_path.append(last + dir * EXTEND_STEP)
	finish_extra += EXTEND_STEP
	extend_count += 1
	extend_at = state.elapsed
	shake = maxf(shake, 6.0)
	var names:= {Vector2.UP: "위쪽", Vector2.DOWN: "아래쪽", Vector2.RIGHT: "오른쪽"}
	announce("🏁 골 지점이 %s으로 멀어졌어요! (+%dm)" % [names.get(dir, "앞"), int(EXTEND_STEP / 10.0)])

func ext_centerline() -> PackedVector2Array:
	# the extension's centre line with rounded corners (cached until the path grows)
	if _ext_line_count == ext_path.size(): return _ext_line
	_ext_line_count = ext_path.size()
	var line:= PackedVector2Array()
	if ext_path.size() >= 2:
		line.append(ext_path[0])
		for i in range(1, ext_path.size() - 1):
			var a:= ext_path[i - 1]
			var c:= ext_path[i]
			var b:= ext_path[i + 1]
			var din:= (c - a).normalized()
			var dout:= (b - c).normalized()
			if din.dot(dout) > 0.99:
				line.append(c); continue
			var r:= minf(EXT_FILLET, minf(a.distance_to(c), c.distance_to(b)) * 0.5)
			var p0:= c - din * r
			var center:= p0 + dout * r
			var a0:= (p0 - center).angle()
			var a1:= (c + dout * r - center).angle()
			var sweep:= angle_difference(a0, a1)
			for k in range(0, 9):
				line.append(center + Vector2.from_angle(a0 + sweep * k / 8.0) * r)
		line.append(ext_path[ext_path.size() - 1])
	_ext_line = line
	_ext_line_len = 0.0
	for i in range(line.size() - 1): _ext_line_len += line[i].distance_to(line[i + 1])
	return _ext_line

func ext_project(p: Vector2) -> Dictionary:
	# nearest point on the extension path: {point, tangent, along (distance from start), seg}
	var line:= ext_centerline()
	var best:= {"point": line[0], "tangent": Vector2.RIGHT, "along": 0.0, "dist": INF, "seg": 0}
	var acc:= 0.0
	for i in range(line.size() - 1):
		var a:= line[i]
		var b:= line[i + 1]
		var q:= Geometry2D.get_closest_point_to_segment(p, a, b)
		var d:= p.distance_to(q)
		if d < float(best.dist) - 0.001:
			best = {"point": q, "tangent": (b - a).normalized(), "along": acc + a.distance_to(q), "dist": d, "seg": i}
		acc += a.distance_to(b)
	return best

func ext_length() -> float:
	ext_centerline()
	return _ext_line_len

func _ext_physics(ball: Dictionary, dt: float, slow: float) -> void:
	# the escort UFO's tractor beam holds the ball against gravity and tows it along the track
	var latch: float = clampf((state.elapsed - float(ball.get("escort_at", state.elapsed))) / 0.4, 0.0, 1.0)
	ball.vy -= GRAV * dt * slow * latch
	var info:= ext_project(Vector2(ball.x, ball.y))
	var tangent: Vector2 = info.tangent
	ball.vx += tangent.x * EXT_FLOW * latch * dt
	ball.vy += tangent.y * EXT_FLOW * latch * dt
	# light drag sideways so balls follow turns
	var side:= Vector2(- tangent.y, tangent.x)
	var lateral:= Vector2(ball.vx, ball.vy).dot(side)
	ball.vx -= side.x * lateral * 1.5 * dt
	ball.vy -= side.y * lateral * 1.5 * dt
	var p:= Vector2(ball.x, ball.y)
	var offset: Vector2 = p - info.point
	var dist: float = offset.length()
	var limit: float = TUBE_HALF - ball_collision_radius(ball, offset / maxf(0.001, dist)) - 0.5
	if dist > limit and dist > 0.001:
		_wall_response(ball, - offset / dist, dist - limit)
	if int(info.seg) == 0 and float(info.along) < 1.0 and Vector2(ball.vx, ball.vy).dot(tangent) < 0.0:
		ball.vx = maxf(ball.vx, 40.0)
	var total:= ext_length()
	var along: float = float(info.along)
	if along > total - ball.r:
		var end:= ext_path[ext_path.size() - 1]
		var dir:= ext_end_dir()
		var back: Vector2 = end - dir * float(ball.r)
		ball.x = back.x if absf(dir.x) > 0.5 else ball.x
		ball.y = back.y if absf(dir.y) > 0.5 else ball.y
		var v:= Vector2(ball.vx, ball.vy)
		if v.dot(dir) > 0.0:
			v -= dir * v.dot(dir) * 1.3
			ball.vx = v.x; ball.vy = v.y
	if not ball.recorded and along >= total - 40.0:
		ball.recorded = true
		state.finishOrder.append({"id": ball.id, "name": ball.name, "color": ball.color, "time": state.elapsed, "trait": ball.get("trait", "")})
		announce("%d등 도착 · %s" % [state.finishOrder.size(), ball.name])
	if ball.recorded and along >= total - ball.r - 6.0:
		ball.landed = true
		ball.vx = 0.0
		ball.vy = 0.0
		ball.omega = 0.0

func fox_position() -> Vector2:
	# feet of the fox, sitting in space just below the middle of the horizontal tube
	return Vector2(HORIZ_START_X + HORIZ_LEN * 0.47, HORIZ_CY + TUBE_HALF + FOX_SIZE * 0.97)

const FOX_SHRINK_FROM:= 90.0

func fox_shrink_mode() -> bool:
	return state.elapsed >= FOX_SHRINK_FROM

func fox_timing() -> Dictionary:
	# before 90s: every 6s, hit = break apart and warp to the UFO
	# from 90s:   every 10s, hit = the ball shrinks
	if not fox_shrink_mode():
		return {"cycle": FOX_CYCLE, "charge": FOX_CHARGE_AT, "fire": FOX_FIRE_AT, "end": FOX_FIRE_END,
			"phase": fposmod(state.elapsed, FOX_CYCLE), "index": floori(state.elapsed / FOX_CYCLE)}
	var e: float = state.elapsed - FOX_SHRINK_FROM
	return {"cycle": 20.0, "charge": 16.5, "fire": 17.3, "end": 19.0, "phase": fposmod(e, 20.0), "index": 1000 + floori(e / 20.0)}

func fox_phase() -> float:
	return fox_timing().phase

func fox_firing() -> bool:
	var f:= fox_timing()
	return state.mode == "RACING" and f.phase >= f.fire and f.phase < f.end

func fox_mouth() -> Vector2:
	var feet:= fox_position()
	return feet + Vector2((0.4375 - 0.5) * FOX_SIZE, - FOX_SIZE + 0.25 * FOX_SIZE)

func fox_beam_end() -> Vector2:
	var m:= fox_mouth()
	var dir:= Vector2(sin(FOX_BEAM_TILT), - cos(FOX_BEAM_TILT))
	var top: float = HORIZ_CY - TUBE_HALF - 30.0
	return m + dir * ((m.y - top) / cos(FOX_BEAM_TILT))

func fox_step() -> void:
	if not fox_firing(): return
	var a:= fox_mouth()
	var b:= fox_beam_end()
	for ball in balls:
		if ball.landed or ball.recorded or ball.zone != "horizontal": continue
		if float(ball.get("warp_t", -1.0)) >= 0.0: continue
		var p:= Vector2(ball.x, ball.y)
		var closest:= Geometry2D.get_closest_point_to_segment(p, a, b)
		if p.distance_to(closest) <= ball.r + FOX_BEAM_HALF:
			if fox_shrink_mode():
				var cycle_index: int = fox_timing().index
				if int(ball.get("fox_cycle_hit", -1)) == cycle_index: continue
				ball.fox_cycle_hit = cycle_index
				ball.r = maxf(4.0, ball.r * 0.72)
				ball.grow = 0.0
				ball.shrink_hit_at = state.elapsed
				_sync_body(ball)
				var away:= (p - closest).normalized() if p != closest else Vector2.RIGHT
				apply_center_impulse(ball, away * 260.0 + Vector2(0, -120), 820.0, true)
				shake = maxf(shake, 5.0)
				globalFlash = maxf(globalFlash, 0.35)
				burst(ball.x, ball.y, "180,240,255", 22)
				announce("🔻 %s 고양이 광선 · 작아져라!" % ball.name)
				continue
			ball.ufo_hit_at = state.elapsed
			ball.warp_t = 0.0
			ball.warp_from_x = ball.x
			ball.warp_from_y = ball.y
			ball.vx = 0.0
			ball.vy = 0.0
			ball.omega = 0.0
			shake = maxf(shake, 7.0)
			globalFlash = maxf(globalFlash, 0.5)
			damage(ball)
			burst(ball.x, ball.y, "255,170,255", 26)
			burst(ball.x, ball.y, "255,255,255", 10)
			announce("✨ %s 레이저 직격! 분해되어 UFO로 전송" % ball.name)

func warp_progress(ball: Dictionary) -> float:
	var w: float = float(ball.get("warp_t", -1.0))
	return -1.0 if w < 0.0 else clampf(w / FOX_WARP_TIME, 0.0, 1.0)

func _warp_step(ball: Dictionary, dt: float) -> void:
	# the ball's pieces travel to the UFO; its logical position rides along the path
	ball.warp_t = float(ball.warp_t) + dt
	var k: float = clampf(float(ball.warp_t) / FOX_WARP_TIME, 0.0, 1.0)
	var from:= Vector2(ball.warp_from_x, ball.warp_from_y)
	var e: float = k * k * (3.0 - 2.0 * k)
	var pos:= from.lerp(FOX_WARP_DROP, e) + Vector2(0, -260.0 * sin(PI * e))
	ball.x = pos.x
	ball.y = pos.y
	ball.vx = 0.0
	ball.vy = 0.0
	if k >= 1.0:
		ball.warp_t = -1.0
		ball.warp_done_at = state.elapsed
		ball.x = FOX_WARP_DROP.x + _deformation_rng.randf_range(-20.0, 20.0)
		ball.y = FOX_WARP_DROP.y
		ball.zone = "vertical"
		ball.vx = _deformation_rng.randf_range(-40.0, 40.0)
		ball.vy = 60.0
		burst(ball.x, ball.y, "200,255,240", 18)

func ball_by_id(id: int):
	for ball in balls:
		if ball.id == id:
			return ball
	return null

func pick_active():
	var active: Array = balls.filter(func (b): return not b.landed and not b.recorded)
	return active[rng.randi_range(0, active.size() - 1)] if not active.is_empty() else null

func pick_horizontal_target():
	var active: Array = balls.filter(func (b): return not b.landed and b.zone in ["horizontal", "elbow"])
	if active.is_empty():
		return null
	active.sort_custom(func (a, b): return (a.x if a.zone == "horizontal" else 0.0) > (b.x if b.zone == "horizontal" else 0.0))
	var top: int = mini(active.size(), maxi(1, int(ceil(active.size() * 0.55))))
	return active[rng.randi_range(0, top - 1)]

func horizontal_balls_exist() -> bool:
	return balls.any(func (b): return not b.landed and b.zone in ["horizontal", "elbow"])

func respawn_ball(ball: Dictionary) -> void:
	_overtake_ignore_ids[ball.id] = true
	var row: int = ball.id / 15
	var col: int = ball.id % 15
	var row_n: int = mini(15, balls.size() - row * 15)
	var sx: float = state.dropX - (row_n - 1) * 19.0 / 2.0
	ball.x = clampf(sx + col * 19.0, PLAY_L + 20.0, PLAY_R - 20.0)
	ball.y = 30.0 + row * 19.0
	ball.vx = rand(-24.0, 24.0)
	ball.vy = 0.0
	ball.omega = 0.0
	ball.zone = "vertical"
	for key in ["freeze", "burn", "slow", "knockTime"]:
		ball[key] = 0.0
	ball.hitGuard = 0.35
	ball.recorded = false
	ball.landed = false
	ball.lastProg = ball.y
	burst(ball.x, ball.y, "255,150,245", 16)

func _nearest_skill_target(ball: Dictionary):
	var bx: float = ball.x
	var by: float = ball.y
	var id: int = ball.id
	var best = null
	var best_distance: float = INF
	var tied: bool = false
	var nonfinite: bool = false
	for other: Dictionary in balls:
		if other.id == id or other.landed or other.recorded:
			continue
		var distance: float = Vector2(other.x - bx, other.y - by).length_squared()
		if not is_finite(distance):
			nonfinite = true
		if distance < best_distance:
			best = other
			best_distance = distance
			tied = false
		elif distance == best_distance:
			tied = true
	if tied or nonfinite:
		var targets: Array = balls.filter(func (other): return other.id != ball.id and not other.landed and not other.recorded)
		targets.sort_custom(func (a, b): return Vector2(a.x - ball.x, a.y - ball.y).length_squared() < Vector2(b.x - ball.x, b.y - ball.y).length_squared())
		return targets[0] if not targets.is_empty() else null
	return best

func update_player_skills(dt: float) -> void:
	for ball in balls:
		ball.magnetTime = maxf(0.0, ball.magnetTime - dt)
		if ball.landed or ball.recorded:
			continue
		ball.skillTimer -= dt
		if ball.skillTimer > 0.0:
			continue
		ball.skillTimer += 12.0 if ball.skill == "magnet" else 6.0   # v32: magnet cooldown doubled
		var target = _nearest_skill_target(ball)
		if target == null:
			continue
		match ball.skill:
			"magnet":
				ball.magnetTime = 3.0
				ball.magnetTarget = target.id
			"ice":
				target.freeze = 2.0
				target.vx = 0.0
				target.vy = 0.0
			"grow":
				target.r = minf(34.0, target.r + 3.0)
				burst(target.x, target.y, "225,130,255", 10)
		announce("%s %s → %s" % [ball.name, PLAYER_SKILLS[ball.skill].name, target.name])

func apply_magnet(ball: Dictionary, dt: float, sources = null) -> void:


	for source in balls if sources == null else sources:
		if source.landed or source.recorded or source.magnetTime <= 0.0 or source.magnetTarget != ball.id:
			continue
		var delta = Vector2(source.x - ball.x, source.y - ball.y)
		var distance: float = delta.length()
		if distance > ball.r + source.r:
			ball.vx += delta.x / distance * 420.0 * dt
			ball.vy += delta.y / distance * 420.0 * dt

func apply_center_impulse(ball: Dictionary, impulse: Vector2, speed_limit: float = 820.0, ignore_mass: bool = false) -> void:


	_sync_body(ball)
	# v29: beams (ignore_mass) throw every ball the same, however heavy it got
	var scale: float = 1.0 if ignore_mass else ball.inv_mass
	ball.vx = clampf(ball.vx + impulse.x * scale, - speed_limit, speed_limit)
	ball.vy = clampf(ball.vy + impulse.y * scale, - speed_limit, speed_limit)

func skill_knockback(ball: Dictionary, dx: float, dy: float, power: float = 720.0, ignore_mass: bool = false) -> void:
	if ball.get("hitGuard", 0.0) > 0.0:
		return
	var distance: float = maxf(0.001, Vector2(dx, dy).length())
	apply_center_impulse(ball, Vector2(dx, dy) / distance * power, 820.0, ignore_mass)
	ball.knockTime = 0.72
	ball.hitGuard = 0.16
	ball.slow = 0.0
	burst(ball.x, ball.y, "245,140,255", 18)
	shake = maxf(shake, 5.0)

func rect_coll(ball: Dictionary, peg: Dictionary):
	var cx: float = clampf(ball.x, peg.x - peg.hw, peg.x + peg.hw)
	var cy: float = clampf(ball.y, peg.y - peg.hh, peg.y + peg.hh)
	var delta:= Vector2(ball.x - cx, ball.y - cy)
	var d2: float = delta.length_squared()
	if d2 >= ball.r * ball.r:
		return null
	if d2 <= 1e-06:
		var left: float = ball.x - (peg.x - peg.hw)
		var right: float = peg.x + peg.hw - ball.x
		var top: float = ball.y - (peg.y - peg.hh)
		var bottom: float = peg.y + peg.hh - ball.y
		var depth: float = minf(minf(left, right), minf(top, bottom))
		var normal:= Vector2.LEFT if depth == left else (Vector2.RIGHT if depth == right else (Vector2.UP if depth == top else Vector2.DOWN))
		return {"nx": normal.x, "ny": normal.y, "pen": depth + ball_collision_radius(ball, - normal)}
	var distance: float = sqrt(d2)
	var normal: Vector2 = delta / distance
	var radius: float = ball_collision_radius(ball, - normal)
	return {"nx": normal.x, "ny": normal.y, "pen": radius - distance} if distance < radius else null

func windmill_hit(ball: Dictionary, windmill: Dictionary) -> void:
	var length: float = 23.0 * maxf(0.0, windmill.hp / 100.0)

	var reach: float = length + ball.r + 3.5
	if Vector2(ball.x - windmill.x, ball.y - windmill.y).length_squared() > reach * reach:
		return
	for i in range(4):
		var a: float = windmill.a + i * PI / 2.0
		var c: float = cos(a)
		var s: float = sin(a)
		var dx: float = ball.x - windmill.x
		var dy: float = ball.y - windmill.y
		var lx: float = dx * c + dy * s
		var ly: float = - dx * s + dy * c
		var ddx: float = lx - clampf(lx, 0.0, length)
		var ddy: float = ly - clampf(ly, -3.5, 3.5)
		var distance: float = Vector2(ddx, ddy).length()
		if distance >= ball.r:
			continue
		var local_normal:= Vector2.ZERO
		var face_depth:= 0.0
		if distance > 1e-06:
			local_normal = Vector2(ddx, ddy) / distance
		else:


			var left: float = lx
			var right: float = length - lx
			var top: float = ly + 3.5
			var bottom: float = 3.5 - ly
			face_depth = minf(minf(left, right), minf(top, bottom))
			local_normal = Vector2.LEFT if face_depth == left else (Vector2.RIGHT if face_depth == right else (Vector2.UP if face_depth == top else Vector2.DOWN))
		var normal:= Vector2(local_normal.x * c - local_normal.y * s, local_normal.x * s + local_normal.y * c)
		var radius: float = ball_collision_radius(ball, - normal)
		var penetration: float = radius + face_depth - distance
		if penetration <= 0.0:
			continue
		_confinement_ids[ball.id] = true
		ball.x += normal.x * penetration
		ball.y += normal.y * penetration


		var arm:= ball_contact_offset(ball, - normal)
		var contact:= Vector2(ball.x, ball.y) + arm - Vector2(windmill.x, windmill.y)
		var motor_speed: float = windmill.s * (0.25 + 0.75 * windmill.hp / 100.0)
		_surface_impulse(ball, normal, Vector2(- contact.y, contact.x) * motor_speed, 0.45, WALL_FRICTION)
		if ball.r > 14.0 and windmill.hp > 0.0:
			windmill.hp = maxf(0.0, windmill.hp - 10.0)
			burst(ball.x, ball.y, "255,180,100", 7)

func elbow_physics(ball: Dictionary, dt: float) -> void:
	var dx: float = ball.x - ELBOW_CX
	var dy: float = ball.y - ELBOW_CY

	if dy < 0.0 and dx < 0.0:
		ball.zone = "vertical"
		return
	var raw_angle: float = fposmod(atan2(dy, dx), TAU)
	var angle: float = clampf(raw_angle, PI / 2.0, PI)
	var distance: float = maxf(1.0, Vector2(dx, dy).length())
	var radial_normal:= Vector2.from_angle(angle)
	var bounds:= elbow_bounds(angle)
	var inner: float = bounds.inner + ball_collision_radius(ball, - radial_normal) + 2.0
	var outer: float = bounds.outer - ball_collision_radius(ball, radial_normal) - 2.0
	var target_distance: float = clampf(distance, inner, outer)
	if distance < inner:
		_wall_impact(ball, "e", angle * ELBOW_R, -1, radial_normal)
	elif distance > outer:
		_wall_impact(ball, "e", angle * ELBOW_R, 1, - radial_normal)
	if absf(distance - target_distance) > 0.01 or raw_angle != angle:
		_confinement_ids[ball.id] = true
		ball.x = ELBOW_CX + radial_normal.x * target_distance
		ball.y = ELBOW_CY + radial_normal.y * target_distance
	if distance <= inner + 0.1:
		_surface_impulse(ball, radial_normal, Vector2.ZERO, WALL_REST, WALL_FRICTION)
	elif distance >= outer - 0.1:
		_surface_impulse(ball, - radial_normal, Vector2.ZERO, WALL_REST, WALL_FRICTION)
	var guide: float = -220.0 if fposmod(state.elapsed, 6.0) < 2.0 else 95.0
	ball.vx += sin(angle) * guide * dt
	ball.vy += - cos(angle) * guide * dt
	if ball.x >= HORIZ_START_X - 1e-05:
		ball.zone = "horizontal"
		var horizontal: Dictionary = horizontal_bounds(ball.x)
		ball.y = clampf(ball.y, horizontal.top + ball_collision_radius(ball, Vector2.UP) + 2.0, horizontal.bot - ball_collision_radius(ball, Vector2.DOWN) - 2.0)
		ball.vx = maxf(55.0, absf(ball.vx) * 0.72)

func _vertical_wall_contacts(ball: Dictionary) -> void:
	var bounds:= funnel_bounds(ball.y)

	if ball.x - ball.r * 1.7 >= bounds.left and ball.x + ball.r * 1.7 <= bounds.right:
		return


	var ahead:= funnel_bounds(minf(ball.y + 1.0, ELBOW_START_Y - 0.001)) if ball.y < ELBOW_START_Y else bounds
	var behind:= funnel_bounds(ball.y - 1.0) if ball.y < ELBOW_START_Y else bounds
	for side in [-1, 1]:
		var boundary: float = bounds.left if side < 0 else bounds.right
		var slope: float = ((ahead.left - behind.left) if side < 0 else (ahead.right - behind.right)) * 0.5
		var normal: Vector2 = Vector2(- side, side * slope).normalized()
		var signed_distance: float = Vector2(ball.x - boundary, 0.0).dot(normal)
		var penetration: float = ball_collision_radius(ball, - normal) - signed_distance
		if penetration > 0.0:
			_wall_impact(ball, "v", ball.y, side, normal)
			_wall_response(ball, normal, penetration)

func _horizontal_wall_contacts(ball: Dictionary) -> void:
	var bounds:= horizontal_bounds(ball.x)
	if ball.y - ball.r * 1.5 >= bounds.top and ball.y + ball.r * 1.5 <= bounds.bot:
		return
	var ahead:= horizontal_bounds(ball.x + 1.0)
	var behind:= horizontal_bounds(ball.x - 1.0)
	var wall_velocity:= horizontal_wall_velocity(ball.x)
	for side in [-1, 1]:
		var boundary: float = bounds.top if side < 0 else bounds.bot
		var slope: float = ((ahead.top - behind.top) if side < 0 else (ahead.bot - behind.bot)) * 0.5
		var normal: Vector2 = Vector2(side * slope, - side).normalized()
		var signed_distance: float = Vector2(0.0, ball.y - boundary).dot(normal)
		var penetration: float = ball_collision_radius(ball, - normal) - signed_distance
		if penetration > 0.0:
			_wall_impact(ball, "h", ball.x, side, normal, wall_velocity)
			_wall_response(ball, normal, penetration, wall_velocity)

func _collide_pegs_indexed(ball: Dictionary) -> void:
	var band: int = floori(ball.y / PEG_BAND_HEIGHT)
	var candidates: Array = _peg_collision_bands.get(band, _empty_peg_band)
	var cursor: int = 0
	var next_index: int = 0
	while cursor < candidates.size():
		var index: int = candidates[cursor]
		cursor += 1
		if index < next_index:
			continue
		next_index = index + 1
		var peg: Dictionary = pegs[index]
		if absf(peg.y - ball.y) > peg.hh + ball.r or absf(peg.x - ball.x) > peg.hw + ball.r + 4.0:
			continue
		var collision = rect_coll(ball, peg)
		if collision == null:
			continue
		_peg_response(ball, collision)


		var new_band: int = floori(ball.y / PEG_BAND_HEIGHT)
		if new_band != band:
			band = new_band
			candidates = _peg_collision_bands.get(band, _empty_peg_band)
			cursor = 0

func physics(ball: Dictionary, dt: float, magnet_sources = null) -> void:
	ball.knockTime = maxf(0.0, ball.knockTime - dt)
	ball.hitGuard = maxf(0.0, ball.hitGuard - dt)
	if ball.landed:
		return
	if float(ball.get("warp_t", -1.0)) >= 0.0:
		_warp_step(ball, dt)
		return
	if ball.freeze > 0.0:
		ball.freeze = maxf(0.0, ball.freeze - dt)
		ball.vx = 0.0
		ball.vy = 0.0
		ball.omega = 0.0
		return
	_sync_body(ball)
	var lumpy: float = float(ball.get("irregularity", 0.0))
	ball.omega = clampf(ball.omega, - MAX_ANGULAR_SPEED, MAX_ANGULAR_SPEED) * exp(- (ANGULAR_DRAG + lumpy * 0.9) * dt)
	if lumpy > 0.0 and state.elapsed - float(ball.get("last_touch", - INF)) < 0.06:
		# rolling on a dented edge: flat spots bleed speed and make the ball hop and wobble
		var roll_loss: float = exp(- lumpy * 0.35 * dt)
		ball.vx *= roll_loss
		if absf(ball.omega) > 1.0:
			var bump: float = sin(ball.rot * 3.0 + ball.id) * lumpy * absf(ball.omega) * 1.4
			ball.vy -= absf(bump) * dt * 6.0
			ball.vx += bump * dt * 2.0
		# a damaged ball still rocks forward: flat spots tip over instead of stalling
		if ball.zone == "horizontal" and ball.vx < 90.0:
			ball.vx += lumpy * 120.0 * dt
	ball.rot += ball.omega * dt
	if ball.get("shape_revision", 0) > 0 and absf(ball.omega) > 0.001: _confinement_ids[ball.id] = true
	var giant_pulling:= giant_ufo_targets(ball)
	if float(ball.get("ufo_pull", 0.0)) > 0.0 and not ball.recorded:
		ball.ufo_pull = maxf(0.0, float(ball.ufo_pull) - dt)
		_pull_toward_ufo(ball, dt)
	elif giant_pulling:
		apply_giant_ufo(ball, dt)
	else:
		apply_magnet(ball, dt, magnet_sources)
	if ball.burn > 0.0:
		ball.burn -= dt
		ball.r = maxf(4.0, ball.r - 0.8 * dt)
	if ball.grow > 0.0:
		ball.grow -= dt
		ball.r = minf(34.0, ball.r + 1.2 * dt)
	_sync_body(ball)
	var slow: float = 0.52 if ball.slow > 0.0 else 1.0
	if ball.slow > 0.0:
		ball.slow -= dt
	ball.vy += GRAV * dt * slow
	ball.vx *= 0.997
	ball.vy *= 0.999
	ball.x += ball.vx * dt * slow
	ball.y += ball.vy * dt * slow
	if ball.zone == "vertical":
		_vertical_wall_contacts(ball)
		var top_radius: float = ball_collision_radius(ball, Vector2.UP)
		if ball.y - top_radius < 2.0:
			ball.y = 2.0 + top_radius
			_surface_impulse(ball, Vector2.DOWN, Vector2.ZERO, WALL_REST, WALL_FRICTION)
		if _frame_collision_cache_active:
			_collide_pegs_indexed(ball)
		else:
			for peg in pegs:
				if absf(peg.y - ball.y) > peg.hh + ball.r or absf(peg.x - ball.x) > peg.hw + ball.r + 4.0:
					continue
				var collision = rect_coll(ball, peg)
				if collision != null:
					_peg_response(ball, collision)
		if ball.y >= ELBOW_START_Y:
			ball.x = clampf(ball.x, NECK_L + ball_collision_radius(ball, Vector2.LEFT) + 3.0, NECK_R - ball_collision_radius(ball, Vector2.RIGHT) - 3.0)
			ball.zone = "elbow"
	elif ball.zone == "elbow":
		elbow_physics(ball, dt)
	elif ball.zone == "ext":
		_ext_physics(ball, dt, slow)
	else:
		_horizontal_wall_contacts(ball)
		ball.vx += 145.0 * dt
		ball.vy += sin(time_ms / 520.0 + ball.id) * 30.0 * dt


		if ball.x < HORIZ_START_X:
			ball.x = HORIZ_START_X
			ball.vx = maxf(45.0, absf(ball.vx) * 0.65)
		var nose_radius: float = ball_collision_radius(ball, Vector2.RIGHT)
		if has_extension() and not ball.recorded and ball.x >= FINISH_X - 30.0:
			ball.zone = "ext"
			ball.escort_at = state.elapsed   # an escort UFO latches on and carries the ball
		elif ball.x + nose_radius > GOAL_X:
			ball.x = GOAL_X - nose_radius
			ball.vx = - absf(ball.vx) * 0.3
		if ball.zone == "horizontal" and not ball.recorded and ball.x + nose_radius >= FINISH_X:
			ball.recorded = true
			state.finishOrder.append({"id": ball.id, "name": ball.name, "color": ball.color, "time": state.elapsed, "trait": ball.get("trait", "")})
			announce("%d등 도착 · %s" % [state.finishOrder.size(), ball.name])
		if ball.zone == "horizontal" and ball.recorded and ball.x >= GOAL_X - nose_radius - 8.0:
			ball.landed = true
			ball.vx = 0.0
			ball.vy = 0.0
			ball.omega = 0.0
	ball.vx += windX * 1.65 * dt
	ball.vy += windY * 1.65 * dt
	for ufo in ufos:
		if not giant_pulling and ufo.get("pullId", -1) == ball.id and ufo.get("pull", 0.0) > 0.0:
			var delta = Vector2(ufo.x - ball.x, ufo.y - ball.y)
			var distance: float = maxf(0.001, delta.length())
			ball.vx += delta.x / distance * 180.0 * dt
			ball.vy += delta.y / distance * 180.0 * dt
	for i in range(bombs.size() - 1, -1, -1):
		var bomb: Dictionary = bombs[i]
		var delta = Vector2(ball.x - bomb.x, ball.y - bomb.y)
		var distance: float = delta.length()
		if distance < ball.r + 8.0:
			var divisor: float = distance if distance != 0.0 else 1.0
			ball.vx = delta.x / divisor * 430.0 + rand(-80.0, 80.0)
			ball.vy = delta.y / divisor * 430.0 - 120.0
			damage(ball)
			burst(bomb.x, bomb.y, "255,130,80", 18)
			carve(bomb.get("peg"), bomb.x, 10.0)
			bombs.remove_at(i)
			shake = 8.0
	for mushroom in mushrooms:
		if not mushroom.get("used", false) and Vector2(ball.x - mushroom.x, ball.y - mushroom.y).length() < ball.r + mushroom.r:
			mushroom.used = true
			ball.grow = 4.0
			burst(mushroom.x, mushroom.y, "90,230,140", 11)
	for windmill in windmills:
		windmill_hit(ball, windmill)
	var speed_limit: float = 820.0 if ball.knockTime > 0.0 else MAX_SPEED
	ball.vx = clampf(ball.vx, - speed_limit, speed_limit)
	ball.vy = clampf(ball.vy, - speed_limit, speed_limit)
	ball.stuckT += dt
	if ball.stuckT > 1.4:
		var progress: float = (float(ext_project(Vector2(ball.x, ball.y)).along) + 5000.0 if ball.zone == "ext" else (ball.x if ball.zone == "horizontal" else ball.y))
		if progress - ball.lastProg < 15.0:
			ball.vx += rand(-110.0, 110.0)
			ball.vy += rand(-80.0, 80.0) if ball.zone == "horizontal" else rand(60.0, 110.0)
		ball.lastProg = progress
		ball.stuckT = 0.0

func resolve_balls() -> void:
	for cell in _collision_used_cells:
		_collision_grid[cell].clear()
	_collision_used_cells.clear()
	for ball in balls:
		if ball.landed or float(ball.get("warp_t", -1.0)) >= 0.0:
			continue
		var cell = Vector2i(floori(ball.x / 70.0), floori(ball.y / 70.0))
		if not _collision_grid.has(cell):
			_collision_grid[cell] = []
		if _collision_grid[cell].is_empty():
			_collision_used_cells.append(cell)
		_collision_grid[cell].append(ball)
	_collision_seen.clear()
	for ball in balls:
		if ball.landed or float(ball.get("warp_t", -1.0)) >= 0.0:
			continue
		var cell = Vector2i(floori(ball.x / 70.0), floori(ball.y / 70.0))
		for ox in range(-1, 2):
			for oy in range(-1, 2):
				var neighbors = _collision_grid.get(cell + Vector2i(ox, oy))
				if neighbors == null:
					continue
				for other in neighbors:
					if other.id == ball.id or other.landed or (ball.freeze > 0.0 and other.freeze > 0.0):
						continue
					var key = Vector2i(mini(ball.id, other.id), maxi(ball.id, other.id))
					if _collision_seen.has(key):
						continue
					_collision_seen[key] = true
					var delta = Vector2(other.x - ball.x, other.y - ball.y)
					var distance_squared: float = delta.length_squared()
					var broad_radius: float = ball.r + other.r
					if distance_squared >= broad_radius * broad_radius:
						continue
					var distance: float = sqrt(distance_squared)

					var normal: Vector2 = delta / distance if distance > 0.001 else (Vector2.RIGHT if ball.id < other.id else Vector2.LEFT)
					var minimum_distance: float = ball_collision_radius(ball, normal) + ball_collision_radius(other, - normal)
					if distance >= minimum_distance:
						continue
					var penetration: float = minimum_distance - distance
					_confinement_ids[ball.id] = true
					_confinement_ids[other.id] = true
					_sync_body(ball); _sync_body(other)
					var inv_a: float = ball.inv_mass if ball.freeze <= 0.0 else 0.0
					var inv_b: float = other.inv_mass if other.freeze <= 0.0 else 0.0
					var inv_ia: float = ball.inv_inertia if inv_a > 0.0 else 0.0
					var inv_ib: float = other.inv_inertia if inv_b > 0.0 else 0.0
					var inverse_sum:= inv_a + inv_b
					ball.x -= normal.x * penetration * inv_a / inverse_sum
					ball.y -= normal.y * penetration * inv_a / inverse_sum
					other.x += normal.x * penetration * inv_b / inverse_sum
					other.y += normal.y * penetration * inv_b / inverse_sum


					var ca:= Vector2(ball.x, ball.y)
					var cb:= Vector2(other.x, other.y)
					var contact:= (ca + ball_contact_offset(ball, normal) + cb + ball_contact_offset(other, - normal)) * 0.5
					var ra:= contact - ca
					var rb:= contact - cb
					var relative_velocity: float = (_contact_velocity(other, rb) - _contact_velocity(ball, ra)).dot(normal)
					if relative_velocity < 0.0:
						var rn_a:= ra.cross(normal)
						var rn_b:= rb.cross(normal)
						var pair_restitution: float = REST + maxf(ball.get("trait_restitution", 0.0), other.get("trait_restitution", 0.0))
						var bounce: float = minf(pair_restitution, 0.95) if relative_velocity < - REST_SPEED else 0.0
						var impulse: float = - (1.0 + bounce) * relative_velocity / (inverse_sum + rn_a * rn_a * inv_ia + rn_b * rn_b * inv_ib)
						if inv_a > 0.0: _apply_impulse(ball, - normal * impulse, ra)
						if inv_b > 0.0: _apply_impulse(other, normal * impulse, rb)
						var tangent:= Vector2(- normal.y, normal.x)
						var rt_a:= ra.cross(tangent)
						var rt_b:= rb.cross(tangent)
						var slip:= (_contact_velocity(other, rb) - _contact_velocity(ball, ra)).dot(tangent)
						var friction_impulse: float = clampf(- slip / (inverse_sum + rt_a * rt_a * inv_ia + rt_b * rt_b * inv_ib), - CONTACT_FRICTION * impulse, CONTACT_FRICTION * impulse)
						if inv_a > 0.0: _apply_impulse(ball, - tangent * friction_impulse, ra)
						if inv_b > 0.0: _apply_impulse(other, tangent * friction_impulse, rb)
						if - relative_velocity > BALL_CHIP_IMPACT and state.elapsed >= _pair_chip_times.get(key, - INF) + BALL_CHIP_COOLDOWN:
							_pair_chip_times[key] = state.elapsed
							damage(ball)
							damage(other)
							chip_ball(ball, normal, - relative_velocity)
							chip_ball(other, - normal, - relative_velocity)

func _confine_track_envelope(ball: Dictionary) -> void:


	if ball.landed or float(ball.get("warp_t", -1.0)) >= 0.0 or ball.zone == "ext":
		return
	var center:= Vector2(ball.x, ball.y)
	if ball.zone == "vertical":
		var bounds:= funnel_bounds(ball.y)
		if ball.x - ball.r * 1.7 > bounds.left and ball.x + ball.r * 1.7 < bounds.right:
			return
		var left:= - INF
		var right:= INF
		for vertex in ball_outline(ball):
			var edge:= funnel_bounds(center.y + vertex.y)
			left = maxf(left, edge.left - vertex.x + 0.06)
			right = minf(right, edge.right - vertex.x - 0.06)
		ball.x = clampf(center.x, left, right)
	elif ball.zone == "horizontal":
		var bounds:= horizontal_bounds(ball.x)
		if ball.y - ball.r * 1.5 > bounds.top and ball.y + ball.r * 1.5 < bounds.bot:
			return
		var top:= - INF
		var bottom:= INF
		for vertex in ball_outline(ball):
			var edge:= horizontal_bounds(center.x + vertex.x)
			top = maxf(top, edge.top - vertex.y + 0.06)
			bottom = minf(bottom, edge.bot - vertex.y - 0.06)
		ball.y = clampf(center.y, top, bottom)
	else:
		var origin:= Vector2(ELBOW_CX, ELBOW_CY)
		var relative: Vector2 = center - origin
		var distance: float = relative.length()


		if distance > ELBOW_R - TUBE_HALF + ball.r + 1.0 and distance < ELBOW_R + TUBE_HALF - ball.r - 1.0:
			return
		var outline:= ball_outline(ball)
		for iteration in range(3):
			var corrected:= false
			for vertex in outline:
				var delta: Vector2 = center + vertex - origin

				if delta.y < 0.0 or delta.x > 0.0: continue
				var radial: float = maxf(0.001, delta.length())
				var current:= elbow_bounds(delta.angle())
				var projection: float = clampf(radial, current.inner + 0.06, current.outer - 0.06)
				if absf(projection - radial) > 0.001:
					center += delta / radial * (projection - radial)
					corrected = true
			if not corrected: break
		ball.x = center.x
		ball.y = center.y

func update_wind(dt: float) -> void:
	windTimer -= dt
	if windTimer <= 0.0:
		windTimer = rand(0.7, 1.3)
		var angle: float = rand(0.0, TAU)
		var magnitude: float = rand(0.0, 145.0)
		var wind_scale: float = [1.0, 1.35, 0.65][course_index]
		windX = cos(angle) * magnitude * wind_scale + (45.0 if course_index == 1 else 0.0)
		windY = sin(angle) * magnitude * wind_scale

func wind_label() -> String:
	var magnitude: float = Vector2(windX, windY).length()
	if magnitude < 12.0:
		return "💨 고요"
	return "💨 %s %s" % ["→" if windX > 0.0 else "←", "▮".repeat(maxi(1, int(round(magnitude / 35.0))))]

func camera_progress(ball: Dictionary) -> float:

	if ball.zone == "vertical": return ball.y
	if ball.zone == "horizontal": return ELBOW_START_Y + ELBOW_R * PI / 2.0 + ball.x - HORIZ_START_X
	if ball.zone == "ext": return ELBOW_START_Y + ELBOW_R * PI / 2.0 + FINISH_X - HORIZ_START_X + float(ext_project(Vector2(ball.x, ball.y)).along)
	var angle:= clampf(atan2(maxf(0.0, ball.y - ELBOW_CY), ball.x - ELBOW_CX), PI / 2.0, PI)
	return ELBOW_START_Y + ELBOW_R * (PI - angle)

func _reset_overtakes() -> void:
	overtake_event = {"serial": 0, "winner_id": -1, "passed_id": -1, "remaining": 0.0}
	_overtake_accumulator = 0.0
	_overtake_clock = 0.0
	_overtake_next_event = 0.0
	_overtake_previous_progress.clear()
	_overtake_previous_edges.clear()
	_overtake_pair_sides.clear()
	_overtake_pair_cooldowns.clear()
	_overtake_ignore_ids.clear()

func update_overtakes(dt: float) -> void:
	var elapsed: float = maxf(0.0, dt)
	overtake_event.remaining = maxf(0.0, overtake_event.remaining - elapsed)
	if state.mode != "RACING":
		return
	_overtake_clock += elapsed
	_overtake_accumulator += elapsed
	if _overtake_accumulator + 1e-08 < OVERTAKE_SAMPLE_INTERVAL:
		return
	_overtake_accumulator = fmod(_overtake_accumulator, OVERTAKE_SAMPLE_INTERVAL)


	var ranked: Array = []
	var progress: Dictionary = {}
	for ball in balls:
		if ball.recorded or ball.landed:
			continue
		var value: float = camera_progress(ball)
		progress[ball.id] = value
		ranked.append({"id": ball.id, "progress": value})
	ranked.sort_custom(func (a, b): return a.progress > b.progress if a.progress != b.progress else a.id < b.id)
	var ranks: Dictionary = {}
	var edges: Array = []
	for i in range(ranked.size()):
		ranks[ranked[i].id] = i
		if i > 0:
			edges.append(Vector2i(mini(ranked[i - 1].id, ranked[i].id), maxi(ranked[i - 1].id, ranked[i].id)))
	var candidates: Array = edges.duplicate()
	candidates.append_array(_overtake_previous_edges)
	var checked: Dictionary = {}
	var next_sides: Dictionary = {}
	var winning_pair:= Vector2i(-1, -1)
	var winner_rank:= 51
	for pair: Vector2i in candidates:
		if checked.has(pair) or not progress.has(pair.x) or not progress.has(pair.y):
			continue
		checked[pair] = true
		var delta: float = progress[pair.x] - progress[pair.y]
		var side: int = 0 if absf(delta) < OVERTAKE_HYSTERESIS else (1 if delta > 0.0 else -1)
		var old_side: int = _overtake_pair_sides.get(pair, 0)
		if old_side == 0 and _overtake_previous_progress.has(pair.x) and _overtake_previous_progress.has(pair.y):
			var old_delta: float = _overtake_previous_progress[pair.x] - _overtake_previous_progress[pair.y]
			if absf(old_delta) >= OVERTAKE_HYSTERESIS:
				old_side = 1 if old_delta > 0.0 else -1
		var ignored: bool = _overtake_ignore_ids.has(pair.x) or _overtake_ignore_ids.has(pair.y)


		next_sides[pair] = side if side != 0 else (0 if ignored else old_side)
		if ignored or old_side == 0 or side == 0 or old_side == side:
			continue
		if _overtake_clock < _overtake_next_event or _overtake_clock < _overtake_pair_cooldowns.get(pair, - INF):
			continue
		var winner: int = pair.x if side > 0 else pair.y
		if ranks[winner] < winner_rank:
			winner_rank = ranks[winner]
			winning_pair = Vector2i(winner, pair.y if side > 0 else pair.x)
	if winning_pair.x >= 0:
		var key:= Vector2i(mini(winning_pair.x, winning_pair.y), maxi(winning_pair.x, winning_pair.y))
		_overtake_pair_cooldowns[key] = _overtake_clock + OVERTAKE_PAIR_COOLDOWN
		_overtake_next_event = _overtake_clock + 0.65
		overtake_event = {"serial": overtake_event.serial + 1, "winner_id": winning_pair.x,
			"passed_id": winning_pair.y, "remaining": OVERTAKE_DISPLAY_DURATION}
	_overtake_previous_progress = progress
	_overtake_previous_edges = edges
	_overtake_pair_sides = next_sides
	_overtake_ignore_ids.clear()

func camera_target(ball: Dictionary) -> Vector2:
	if ball.zone == "horizontal": return Vector2(ball.x - W * 0.33, HORIZ_CY - VH * 0.56)
	if ball.zone == "ext": return Vector2(ball.x - W * 0.45, ball.y - VH * 0.5)
	if ball.zone == "elbow":
		var u:= clampf((camera_progress(ball) - ELBOW_START_Y) / (ELBOW_R * PI / 2.0), 0.0, 1.0)
		u = u * u * (3.0 - 2.0 * u)
		return Vector2(maxf(0.0, ball.x - W * 0.33) * u, lerpf(ball.y - VH * 0.38, HORIZ_CY - VH * 0.56, u))
	return Vector2(0.0, ball.y - VH * 0.38)

func update_camera(dt: float) -> void:
	if events.goalBelcatEvent.get("active", false) and events.goalBelcatEvent.get("t", 0.0) < 4.2:
		var pos: Dictionary = events.goal_belcat_pos()
		var tx: float = clampf(pos.x - W * 0.58, 0.0, world_w() - W)
		var ty: float = clampf(pos.y - VH * 0.52, 0.0, WORLD_H - VH)
		_follow_camera(Vector2(tx, ty), dt)
		return
	var leader = null
	for ball in balls:
		if ball.landed:
			continue
		if leader == null or camera_progress(ball) > camera_progress(leader):
			leader = ball
	var tx: float = 0.0
	var ty: float = 0.0
	if leader != null:
		var target:= camera_target(leader)
		tx = target.x
		ty = target.y
	_follow_camera(Vector2(tx, ty), dt)

func _follow_camera(target: Vector2, dt: float) -> void:


	var bounds:= Vector2(world_w() - W, world_h() - VH)
	var position:= _camera_follow.advance(Vector2(state.cameraX, state.cameraY), target.clamp(Vector2.ZERO, bounds), dt, bounds)
	state.cameraX = position.x
	state.cameraY = position.y

func step(dt: float) -> void:


	var elapsed_dt: float = maxf(0.0, dt)
	dt = minf(elapsed_dt, 0.032)
	if dt <= 0.0:
		return
	time_ms += elapsed_dt * 1000.0
	update_camera(dt)
	update_wind(dt)
	announcement_time = maxf(0.0, announcement_time - dt)


	var alive_count: int = 0
	for particle in particles:
		particle.age += dt
		particle.x += particle.vx * dt
		particle.y += particle.vy * dt
		particle.vx *= 0.94
		particle.vy *= 0.94
		if particle.age < particle.life:
			particles[alive_count] = particle
			alive_count += 1
		elif particle.get("debris", false):
			_deformation_particle_count = maxi(0, _deformation_particle_count - 1)
			if _deformation_particle_pool.size() < DEFORMATION_PARTICLE_LIMIT:
				_deformation_particle_pool.append(particle)
	particles.resize(alive_count)
	shake = maxf(0.0, shake - dt * 16.0)
	if globalFlash > 0.0:
		globalFlash = maxf(0.001, globalFlash - dt)
	events.animate(dt)
	if state.mode != "RACING":
		update_overtakes(dt)
		return
	_rebuild_wall_hit_groups()
	_rebuild_peg_collision_bands()
	_frame_collision_cache_active = true
	state.elapsed += elapsed_dt
	_cache_worker_shake(time_ms)
	update_giant_ufo()
	update_extension()
	events.step(dt)
	events.projectiles_step(dt)
	update_player_skills(dt)
	events.goal_step(dt)
	events.left_step(dt)
	fox_step()
	for ufo in ufos:
		if ufo.get("pull", 0.0) > 0.0:
			ufo.pull -= dt
	for windmill in windmills:
		windmill.a += windmill.s * dt * (0.25 + 0.75 * windmill.hp / 100.0)


	_magnet_sources.clear()
	for source in balls:
		if source.magnetTime > 0.0:
			_magnet_sources.append(source)
	_confinement_ids.clear()
	for _substep in range(3):
		_wall_time_ms = time_ms if _substep == 2 else time_ms - dt * 1000.0 + (_substep + 1) * dt * 1000.0 / 3.0
		_cache_worker_shake(_wall_time_ms)
		for ball in balls:
			physics(ball, dt / 3.0, _magnet_sources)
		resolve_balls()
	_wall_time_ms = -1.0
	for ball in balls:


		if _confinement_ids.has(ball.id) or (ball.zone == "vertical" and ball.y + ball.r >= ELBOW_START_Y) or ball.freeze > 0.0:
			_confine_track_envelope(ball)
	update_overtakes(dt)
	if events.has_method("update_boss_counter"):
		events.update_boss_counter(dt)

	if giant_ufo.target_id >= 0:
		var giant_target = ball_by_id(giant_ufo.target_id)
		if giant_target == null or giant_target.recorded or giant_target.landed:
			giant_ufo.target_id = -1
			giant_ufo.remaining = 0.0
	if not balls.is_empty() and balls.all(func (b): return b.landed):
		state.mode = "FINISHED"
		announce("🏁 우승 %s" % (state.finishOrder[0].name if not state.finishOrder.is_empty() else ""))
	_frame_collision_cache_active = false
