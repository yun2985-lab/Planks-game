extends RefCounted

const TELEPORT_DISTANCE_SQUARED:= 128.0 * 128.0
const STEP:= 1.0 / 60.0
const MAX_ACTOR_SNAPSHOTS:= 128
var alpha:= 1.0
var previous_camera:= Vector2.ZERO
var previous_time_ms:= 0.0
var previous_positions: Dictionary = {}
var previous_refs: Dictionary = {}
var previous_rotations: Dictionary = {}
var previous_windmill_angles:= PackedFloat32Array()
var _sim
var _state: Dictionary = {}
var _start = null
var _snapshot_time:= -1.0
var _actor_refs: Dictionary = {}
var _actor_positions: Dictionary = {}
var _actor_times: Dictionary = {}
var _actor_states: Dictionary = {}

func valid(sim) -> bool:
	return sim == _sim and is_same(_state, sim.state) and _start == sim.state.startTs and _snapshot_time <= sim.time_ms and sim.time_ms - _snapshot_time <= 17.0

func reset() -> void:
	_sim = null
	_state = {}
	previous_positions.clear()
	previous_refs.clear()
	previous_rotations.clear()
	previous_windmill_angles.clear()
	_actor_refs.clear()
	_actor_positions.clear()
	_actor_times.clear()
	_actor_states.clear()
	alpha = 1.0

func before_step(sim) -> void:
	_sim = sim
	_state = sim.state
	_start = sim.state.startTs
	_snapshot_time = sim.time_ms
	previous_camera = Vector2(sim.state.cameraX, sim.state.cameraY)
	previous_time_ms = sim.time_ms
	previous_positions.clear()
	previous_refs.clear()
	previous_rotations.clear()
	for b in sim.balls:
		previous_positions[b.id] = Vector2(b.x, b.y)
		previous_refs[b.id] = b
		previous_rotations[b.id] = b.get("rot", 0.0)
	previous_windmill_angles.resize(sim.windmills.size())
	for i in range(sim.windmills.size()): previous_windmill_angles[i] = sim.windmills[i].a


	if "events" in sim and sim.events != null:
		var e = sim.events
		_capture_actors("projectiles", e.projectiles)
		_capture_actors("missiles", e.missiles)
		_capture_actors("walkers", e.walkers)
		_capture_actors("healer", [e.healer] if e.healer != null else [])
		_capture_actors("mole", [e.mole] if e.mole != null else [])

func _capture_actors(kind: String, actors: Array) -> void:
	var refs:= actors.slice(maxi(0, actors.size() - MAX_ACTOR_SNAPSHOTS))
	var positions:= PackedVector2Array()
	var times:= PackedFloat64Array()
	var states:= PackedStringArray()
	positions.resize(refs.size())
	times.resize(refs.size())
	states.resize(refs.size())
	for i in range(refs.size()):
		var actor: Dictionary = refs[i]
		positions[i] = Vector2(actor.get("x", 0.0), actor.get("y", 0.0))
		times[i] = actor.get("t", 0.0)
		states[i] = actor.get("state", "")
	_actor_refs[kind] = refs
	_actor_positions[kind] = positions
	_actor_times[kind] = times
	_actor_states[kind] = states

func _actor_index(kind: String, actor: Dictionary, hint: int) -> int:
	var refs: Array = _actor_refs.get(kind, [])
	if hint >= 0 and hint < refs.size() and is_same(refs[hint], actor): return hint

	for i in range(refs.size()):
		if is_same(refs[i], actor): return i
	return -1

func actor_position(sim, kind: String, actor: Dictionary, hint: int = -1) -> Vector2:
	var current:= Vector2(actor.x, actor.y)
	if not valid(sim): return current
	var index:= _actor_index(kind, actor, hint)
	if index < 0: return current
	var previous: Vector2 = _actor_positions[kind][index]
	return previous.lerp(current, alpha) if previous.distance_squared_to(current) <= TELEPORT_DISTANCE_SQUARED else current

func actor_time(sim, kind: String, actor: Dictionary, hint: int = -1) -> float:
	var current: float = actor.get("t", 0.0)
	if not valid(sim): return current
	var index:= _actor_index(kind, actor, hint)
	if index < 0 or _actor_states[kind][index] != actor.get("state", ""): return current
	return lerpf(_actor_times[kind][index], current, alpha)

func lag_seconds(sim) -> float:
	return clampf((sim.time_ms - time_ms(sim)) * 0.001, 0.0, STEP)

func particle_position(sim, particle: Dictionary) -> Vector2:
	var current:= Vector2(particle.x, particle.y)
	if particle.age < STEP: return current


	return current - Vector2(particle.vx, particle.vy) * (lag_seconds(sim) / 0.94)

func particle_age(sim, particle: Dictionary) -> float:
	return maxf(0.0, particle.age - lag_seconds(sim))

func ball_position(sim, ball: Dictionary) -> Vector2:
	var current:= Vector2(ball.x, ball.y)
	if not valid(sim) or not previous_positions.has(ball.id) or not is_same(previous_refs[ball.id], ball): return current
	var previous: Vector2 = previous_positions[ball.id]

	if previous.distance_squared_to(current) > TELEPORT_DISTANCE_SQUARED: return current
	return previous.lerp(current, alpha)

func ball_rotation(sim, ball: Dictionary) -> float:
	var current: float = ball.get("rot", 0.0)
	if not valid(sim) or not previous_rotations.has(ball.id) or not is_same(previous_refs[ball.id], ball): return current
	if previous_positions[ball.id].distance_squared_to(Vector2(ball.x, ball.y)) > TELEPORT_DISTANCE_SQUARED: return current

	return lerpf(previous_rotations[ball.id], current, alpha)

func camera(sim) -> Vector2:
	var current:= Vector2(sim.state.cameraX, sim.state.cameraY)
	return previous_camera.lerp(current, alpha) if valid(sim) else current

func time_ms(sim) -> float:
	return lerpf(previous_time_ms, sim.time_ms, alpha) if valid(sim) else sim.time_ms

func windmill_angle(sim, index: int) -> float:
	var current: float = sim.windmills[index].a
	return lerpf(previous_windmill_angles[index], current, alpha) if valid(sim) and index < previous_windmill_angles.size() else current
