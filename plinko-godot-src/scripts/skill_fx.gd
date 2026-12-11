extends RefCounted


const MAX_RACERS:= 50
const MAX_SPARKS:= 128
const MAX_RINGS:= 24
const MAX_BOMBS:= 64
const MAX_CASTERS:= 16
const SPARK_LIMITS:= [128, 80, 40]
const RING_LIMITS:= [24, 18, 12]
const DRAW_LIMITS:= [560, 360, 260]
const SPAWN_LIMITS:= [48, 32, 20]
const MAGNET:= 0
const ICE:= 1
const GROW:= 2
const BOMB:= 3
const BELCAT:= 4
const LASER_CHARGE:= 5
const LASER_FIRE:= 6
const BOSS:= 7
const COLORS:= [Color("ff8eca"), Color("9aefff"), Color("c59aff"),
	Color("ffc170"), Color("e7a3ff"), Color("ffdca2"), Color("ffb1ef"), Color("ffdda4")]

class Spark extends RefCounted:
	var active:= false
	var p:= Vector2.ZERO
	var velocity:= Vector2.ZERO
	var life:= 0.5
	var age:= 0.0
	var color:= Color.WHITE
	var shard:= false

class Pulse extends RefCounted:
	var active:= false
	var p:= Vector2.ZERO
	var life:= 0.65
	var age:= 0.0
	var radius:= 12.0
	var phase:= 0.0
	var kind:= MAGNET
	var follow_id:= -1

var _sparks: Array[Spark] = []
var _rings: Array[Pulse] = []
var _balls: Array = []
var _bombs: Array = []
var _seen:= PackedByteArray()
var _freeze:= PackedFloat32Array()
var _radius:= PackedFloat32Array()
var _magnet:= PackedFloat32Array()
var _knock:= PackedFloat32Array()
var _grow_time:= PackedFloat32Array()
var _caster_anim:= PackedFloat32Array()
var _emitted:= PackedInt32Array()
var _hex:= PackedVector2Array()
var _diamond:= PackedVector2Array()
var _curve:= PackedVector2Array()
var _rng:= RandomNumberGenerator.new()
var _spark_cursor:= 0
var _ring_cursor:= 0
var _bomb_count:= 0
var _quality:= 0
var _last_elapsed:= -1.0
var _last_visual_elapsed:= -1.0
var _last_time:= -1.0
var _last_start = null
var _last_mode:= ""
var _sim_id:= 0
var _state_ref: Dictionary = {}
var _spawn_left:= 0
var _draw_left:= 0
var _laser_stage:= 0
var _laser_origin:= Vector2.ZERO
var _laser_dest:= Vector2.ZERO
var _boss_stage:= 0
var _boss_origin:= Vector2.ZERO
var _boss_dest:= Vector2.ZERO
var last_draw_commands:= 0
var last_core_draw_commands:= 0
var peak_sparks:= 0
var peak_rings:= 0
var reset_count:= 0

func _init() -> void:
	for _i in range(MAX_SPARKS):
		_sparks.append(Spark.new())
	for _i in range(MAX_RINGS):
		_rings.append(Pulse.new())
	_balls.resize(MAX_RACERS)
	_bombs.resize(MAX_BOMBS)
	_seen.resize(MAX_RACERS)
	_freeze.resize(MAX_RACERS)
	_radius.resize(MAX_RACERS)
	_magnet.resize(MAX_RACERS)
	_knock.resize(MAX_RACERS)
	_grow_time.resize(MAX_RACERS)
	_caster_anim.resize(MAX_CASTERS)
	_emitted.resize(8)
	_hex.resize(7)
	_diamond.resize(5)
	_curve.resize(13)
	reset()

func reset() -> void:
	for spark in _sparks: spark.active = false
	for pulse in _rings: pulse.active = false
	_balls.fill(null)
	_bombs.fill(null)
	_seen.fill(0)
	_freeze.fill(0.0)
	_radius.fill(0.0)
	_magnet.fill(0.0)
	_knock.fill(0.0)
	_grow_time.fill(0.0)
	_caster_anim.fill(0.0)
	_emitted.fill(0)
	_bomb_count = 0
	_spark_cursor = 0
	_ring_cursor = 0
	_laser_stage = 0
	_boss_stage = 0
	_last_elapsed = -1.0
	_last_visual_elapsed = -1.0
	_last_time = -1.0
	_last_start = null
	_last_mode = ""
	_sim_id = 0
	_state_ref = {}
	_spawn_left = 0
	_draw_left = 0
	last_draw_commands = 0
	last_core_draw_commands = 0
	peak_sparks = 0
	peak_rings = 0
	_rng.seed = 99540135
	reset_count += 1

func update(sim, _dt: float, quality_level: int = 0, visual_elapsed: float = -1.0) -> void:
	_quality = clampi(quality_level, 0, 2)
	if sim == null:
		if _sim_id != 0: reset()
		return
	var mode: String = sim.state.mode
	var elapsed: float = sim.state.elapsed
	var sim_id: int = sim.get_instance_id()
	var new_race: bool = _sim_id != sim_id or not is_same(_state_ref, sim.state) or elapsed < _last_elapsed - 1e-05 or sim.time_ms < _last_time - 1e-05
	new_race = new_race or (mode == "PLACEMENT" and _last_mode != "PLACEMENT")
	new_race = new_race or (mode == "RACING" and (_last_mode != "RACING" or sim.state.startTs != _last_start))
	if new_race: reset()
	_sim_id = sim_id
	_state_ref = sim.state


	var visual_time: float = elapsed if visual_elapsed < 0.0 else visual_elapsed
	var dt: float = clampf(visual_time - _last_visual_elapsed, 0.0, 0.1) if _last_visual_elapsed >= 0.0 else 0.0
	_last_visual_elapsed = visual_time
	_last_elapsed = elapsed
	_last_time = sim.time_ms
	_last_mode = mode
	_last_start = sim.state.startTs
	_spawn_left = SPAWN_LIMITS[_quality]

	for i in range(MAX_SPARKS):
		var spark:= _sparks[i]
		if i >= SPARK_LIMITS[_quality]: spark.active = false
		if not spark.active: continue
		spark.age += dt
		spark.p += spark.velocity * dt
		spark.velocity *= maxf(0.0, 1.0 - dt * 1.6)
		if spark.age >= spark.life: spark.active = false
	for i in range(MAX_RINGS):
		var pulse:= _rings[i]
		if i >= RING_LIMITS[_quality]: pulse.active = false
		if not pulse.active: continue
		pulse.age += dt
		if pulse.age >= pulse.life: pulse.active = false
	if mode == "PLACEMENT": return
	_balls.fill(null)
	for b in sim.balls:
		var id: int = b.id
		if id >= 0 and id < MAX_RACERS: _balls[id] = b
	for id in range(MAX_RACERS):
		_grow_time[id] = maxf(0.0, _grow_time[id] - dt)
		var b = _balls[id]
		if b == null: continue
		var p:= Vector2(b.x, b.y)
		var r: float = b.r
		var freeze: float = b.get("freeze", 0.0)
		var magnet: float = b.get("magnetTime", 0.0)
		var knock: float = b.get("knockTime", 0.0)
		if not b.landed and not b.recorded:
			if freeze > 0.0 and (not _seen[id] or freeze > _freeze[id] + 0.1):
				_emit(ICE, p, r + 5.0, id)
			if magnet > 0.0 and (not _seen[id] or magnet > _magnet[id] + 0.1):
				_emit(MAGNET, p, r + 5.0, id)


			if (_seen[id] and r > _radius[id] + 0.75) or (not _seen[id] and r > sim.BASE_R + 0.75):
				_grow_time[id] = 1.1
				_emit(GROW, p, r + 4.0, id)
			if b.get("grow", 0.0) > 0.0: _grow_time[id] = maxf(_grow_time[id], 0.22)
			if _seen[id] and knock > _knock[id] + 0.12:
				_emit(LASER_FIRE if knock > 1.0 else BELCAT, p, r + 3.0, id, false)
		_seen[id] = 1
		_freeze[id] = freeze
		_magnet[id] = magnet
		_radius[id] = r
		_knock[id] = knock
	_observe_hazards(sim)
	var active_sparks:= 0
	var active_rings:= 0
	for spark in _sparks:
		if spark.active: active_sparks += 1
	for pulse in _rings:
		if pulse.active: active_rings += 1
	peak_sparks = maxi(peak_sparks, active_sparks)
	peak_rings = maxi(peak_rings, active_rings)

func _observe_hazards(sim) -> void:


	for i in range(_bomb_count):
		var old = _bombs[i]
		var found:= false
		for j in range(mini(sim.bombs.size(), MAX_BOMBS)):
			if is_same(old, sim.bombs[j]):
				found = true
				break
		if not found: _emit(BOMB, Vector2(old.x, old.y), 9.0)
	_bomb_count = mini(sim.bombs.size(), MAX_BOMBS)
	for i in range(MAX_BOMBS):
		_bombs[i] = sim.bombs[i] if i < _bomb_count else null
	var e = sim.events
	_observe_caster(0, Vector2(356, 650), e.belcatAnimA)
	_observe_caster(1, Vector2(438, 1442), e.belcatAnimB)
	var caster:= 2
	for sentry in e.sentries:
		if caster >= MAX_CASTERS: break
		_observe_caster(caster, Vector2(sentry.x, sentry.y), sentry.anim)
		caster += 1
	for sentry in e.verticalSentries:
		if caster >= MAX_CASTERS: break
		_observe_caster(caster, Vector2(sentry.x, sentry.y), sentry.anim)
		caster += 1
	var stage:= 0
	if e.laser != null and not e.laser.is_empty():
		var laser: Dictionary = e.laser
		stage = 1 if laser.age < 0.55 else 2
		_laser_origin = Vector2(laser.x, laser.y)
		_laser_dest = _laser_origin + Vector2.from_angle(laser.angle) * 650.0
		if stage != _laser_stage:
			_emit(LASER_CHARGE if stage == 1 else LASER_FIRE, _laser_origin, 15.0)
	_laser_stage = stage
	stage = 0
	var boss: Dictionary = e.goalBelcatEvent
	if boss.get("active", false):
		var beam: Dictionary = e.goal_belcat_beam()
		_boss_origin = Vector2(beam.sx, beam.sy)
		_boss_dest = Vector2(beam.ex, beam.ey)
		stage = 1
		if boss.get("t", 0.0) >= 4.2 and boss.get("shotTimer", 6.0) < 1.2: stage = 2
		if boss.get("shotT", 0.0) > 0.0: stage = 3
		if _boss_stage == 0: _emit(BOSS, _boss_origin + Vector2(66, 2), 30.0)
		if stage != _boss_stage and stage >= 2:
			_emit(LASER_CHARGE if stage == 2 else LASER_FIRE, _boss_origin, 24.0)
	_boss_stage = stage

func _observe_caster(id: int, p: Vector2, anim: float) -> void:
	if anim > _caster_anim[id] + 0.1: _emit(BELCAT, p, 14.0)
	_caster_anim[id] = anim

func _emit(kind: int, p: Vector2, radius: float, follow_id: int = -1, ring: bool = true) -> void:
	_emitted[kind] += 1
	if ring:
		_ring_cursor %= RING_LIMITS[_quality]
		var pulse:= _rings[_ring_cursor]
		_ring_cursor = (_ring_cursor + 1) % RING_LIMITS[_quality]
		pulse.active = true
		pulse.p = p
		pulse.radius = radius
		pulse.age = 0.0
		pulse.life = 0.9 if kind in [GROW, BOSS, BOMB] else 0.62
		pulse.kind = kind
		pulse.follow_id = follow_id
		pulse.phase = _rng.randf_range(0.0, TAU)
	var count: int = [7, 4, 2][_quality]
	if kind in [BOMB, LASER_FIRE, BOSS]: count *= 2
	count = mini(count, _spawn_left)
	_spawn_left -= count
	for i in range(count):
		_spark_cursor %= SPARK_LIMITS[_quality]
		var spark:= _sparks[_spark_cursor]
		_spark_cursor = (_spark_cursor + 1) % SPARK_LIMITS[_quality]
		var angle: float = TAU * float(i) / maxf(count, 1.0) + _rng.randf_range(-0.2, 0.2)
		var axis:= Vector2.from_angle(angle)
		spark.active = true
		spark.p = p + axis * radius * 0.5
		spark.velocity = axis * _rng.randf_range(32.0, 102.0)
		spark.age = 0.0
		spark.life = _rng.randf_range(0.27, 0.6)
		spark.color = COLORS[kind]
		spark.shard = kind == ICE

func _display_position(host: CanvasItem, ball: Dictionary) -> Vector2:
	return host.get_ball_position(ball) if host.has_method("get_ball_position") else Vector2(ball.x, ball.y)

func draw_effects(host: CanvasItem, sim, t: float, quality_level: int = 0) -> void:
	var quality: int = clampi(quality_level, 0, 2)
	_draw_left = DRAW_LIMITS[quality]
	last_draw_commands = 0
	last_core_draw_commands = 0
	if sim == null or sim.state.mode == "PLACEMENT": return

	for i in range(mini(sim.balls.size(), MAX_RACERS)):
		var b: Dictionary = sim.balls[i]
		if b.landed or b.recorded: continue
		var id: int = b.id
		var p:= _display_position(host, b)
		var visible: bool = host._visible(p, 55.0)
		if visible:
			if b.freeze > 0.0:
				_hexagon(p, b.r + 5.0, PI / 6.0)
				_poly(host, _hex, Color(COLORS[ICE], 0.9), 1.65)
			if id >= 0 and id < MAX_RACERS and _grow_time[id] > 0.0:

				_make_diamond(p, b.r + 7.0 + sin(t * 13.0) * 1.4)
				_poly(host, _diamond, Color(COLORS[GROW], 0.75), 1.7)
			if b.get("knockTime", 0.0) > 0.0:
				var velocity:= Vector2(b.vx, b.vy)
				if velocity.length_squared() > 100.0:
					_line(host, p - velocity.normalized() * (b.r + 24.0), p - velocity.normalized() * b.r, Color(1.0, 0.84, 1.0, 0.72), 2.0)
		if b.get("magnetTime", 0.0) <= 0.0: continue
		var target = _ball(b.get("magnetTarget", -1))
		if target == null or target.landed or target.recorded: continue
		var dest:= _display_position(host, target)
		if not visible and not _segment_visible(sim, p, dest): continue
		_line(host, p, dest, Color(COLORS[MAGNET], 0.34), 1.25)
		if visible:
			var angle: float = (dest - p).angle()
			_arc(host, p, b.r + 4.0, angle + 0.48, angle + TAU - 0.48, 14, Color(COLORS[MAGNET], 0.95), 2.4)
	last_core_draw_commands = DRAW_LIMITS[quality] - _draw_left

	_draw_pulses(host, quality, true)
	_draw_attack_details(host, sim, t, quality)
	_draw_skill_details(host, sim, t, quality)
	_draw_pulses(host, quality, false)
	for i in range(SPARK_LIMITS[quality]):
		var spark:= _sparks[i]
		if not spark.active or _draw_left <= 0 or not host._visible(spark.p, 10.0): continue
		var fade: float = 1.0 - spark.age / spark.life
		var tail: Vector2 = spark.velocity.normalized() * (3.0 + fade * 5.0)
		_line(host, spark.p - tail, spark.p, Color(spark.color, fade * 0.8), 1.7 if spark.shard else 1.2)
	last_draw_commands = DRAW_LIMITS[quality] - _draw_left

func _draw_pulses(host: CanvasItem, quality: int, major: bool) -> void:
	for i in range(RING_LIMITS[quality]):
		var pulse:= _rings[i]
		if not pulse.active or _draw_left <= 0 or (pulse.kind >= BOMB) != major: continue
		var p: Vector2 = pulse.p
		var target = _ball(pulse.follow_id)
		if target != null: p = _display_position(host, target)
		if not host._visible(p, 110.0): continue
		_draw_pulse(host, pulse, p, quality)

func _draw_skill_details(host: CanvasItem, sim, t: float, quality: int) -> void:
	var detail_limit: int = [18, 12, 6][quality]
	var details:= 0
	for i in range(mini(sim.balls.size(), MAX_RACERS)):
		if details >= detail_limit or _draw_left < 12: break
		var b: Dictionary = sim.balls[i]
		if b.landed or b.recorded: continue
		var p:= _display_position(host, b)
		if not host._visible(p, 55.0): continue
		var active:= false
		if b.freeze > 0.0:

			for j in range(3):
				var axis: Vector2 = Vector2.from_angle(j * PI / 3.0 + PI / 6.0) * (b.r + 3.0)
				_line(host, p - axis, p + axis, Color(COLORS[ICE], 0.25), 1.0)
			active = true
		if b.get("magnetTime", 0.0) > 0.0:
			var target = _ball(b.get("magnetTarget", -1))
			if target != null and not target.landed and not target.recorded:
				var dest:= _display_position(host, target)
				var normal:= (dest - p).normalized().orthogonal()
				for j in range(_curve.size()):
					var u: float = float(j) / float(_curve.size() - 1)
					_curve[j] = p.lerp(dest, u) + normal * sin(u * PI) * sin(u * TAU * 2.0 - t * 10.0) * 3.5
				_poly(host, _curve, Color(COLORS[MAGNET], 0.55), 1.0)

				for j in range(2 if quality == 2 else 3):
					var u: float = fposmod(t * 1.25 + float(j) / 3.0, 1.0)
					var packet: Vector2 = dest.lerp(p, u)
					_line(host, packet, packet + (p - dest).normalized() * 4.0, Color("fff0f9"), 2.0)
				active = true
		var id: int = b.id
		if id >= 0 and id < MAX_RACERS and _grow_time[id] > 0.0:
			var radius: float = b.r + 7.0
			for j in range(3):
				var angle: float = t * 1.8 + j * TAU / 3.0
				_arc(host, p, radius, angle, angle + 0.9, 8, Color(COLORS[GROW], 0.75), 2.0)
			active = true
		if active: details += 1

func _draw_attack_details(host: CanvasItem, sim, t: float, quality: int) -> void:
	if _laser_stage > 0 and _segment_visible(sim, _laser_origin, _laser_dest):
		_draw_beam_details(host, _laser_origin, _laser_dest, _laser_stage == 2, t, 14.0, quality)
	if _boss_stage >= 2 and _segment_visible(sim, _boss_origin, _boss_dest):
		_draw_beam_details(host, _boss_origin, _boss_dest, _boss_stage == 3, t, 23.0, quality)
	var count:= 0
	for projectile in sim.events.projectiles:
		if count >= [32, 20, 12][quality] or _draw_left < 8: break
		var p:= Vector2(projectile.x, projectile.y)
		if not host._visible(p, 40.0): continue
		var target = _ball(projectile.get("tx", -1))
		if target == null: continue
		var direction: Vector2 = (_display_position(host, target) - p).normalized().rotated(projectile.get("angleOff", 0.0))
		_line(host, p - direction * 25.0, p - direction * 5.0, Color(0.8, 0.48, 1.0, 0.3), 4.0)
		_line(host, p - direction * 15.0, p, Color(1.0, 0.83, 1.0, 0.8), 1.0)
		count += 1

func _draw_beam_details(host: CanvasItem, a: Vector2, b: Vector2, firing: bool, t: float, radius: float, quality: int) -> void:
	var aim:= (b - a).normalized()
	var side:= aim.orthogonal()
	if not firing:

		for j in range(3):
			var angle: float = - t * 3.0 + j * TAU / 3.0
			_arc(host, a, radius + 4.0 + sin(t * 10.0) * 2.0, angle, angle + 1.2, 10, Color(COLORS[LASER_CHARGE], 0.8), 1.8)
	else:
		for j in range(2 if quality == 2 else 4):
			var u: float = fposmod(t * 1.8 + float(j) / 4.0, 1.0)
			var p: Vector2 = a.lerp(b, u)
			_line(host, p - side * 5.0 - aim * 4.0, p + aim * 4.0, Color(1.0, 0.92, 1.0, 0.75), 1.5)
			_line(host, p + aim * 4.0, p + side * 5.0 - aim * 4.0, Color(1.0, 0.92, 1.0, 0.75), 1.5)
		_arc(host, a, radius + sin(t * 24.0) * 2.0, 0.0, TAU, 18, Color(COLORS[LASER_FIRE], 0.8), 2.0)

func _draw_pulse(host: CanvasItem, pulse: Pulse, p: Vector2, quality: int) -> void:
	var u: float = clampf(pulse.age / pulse.life, 0.0, 1.0)
	var fade: float = (1.0 - u) * (1.0 - u)
	var radius: float = pulse.radius + (1.0 - (1.0 - u) * (1.0 - u)) * (52.0 if pulse.kind in [BOMB, BOSS] else 24.0)
	var color:= Color(COLORS[pulse.kind], fade * 0.8)
	var segments: int = [28, 22, 16][quality]
	match pulse.kind:
		ICE:
			_hexagon(p, radius, PI / 6.0)
			_poly(host, _hex, color, 1.5)
		GROW:
			_arc(host, p, radius, 0.0, TAU, segments, color, 2.0)
			for j in range(4):
				var axis:= Vector2.from_angle(j * PI / 2.0 + PI / 4.0)
				var point: Vector2 = p + axis * radius
				_line(host, point - axis * 5.0 - axis.orthogonal() * 4.0, point, color, 1.8)
				_line(host, point, point - axis * 5.0 + axis.orthogonal() * 4.0, color, 1.8)
		MAGNET:
			for j in range(2):
				var angle: float = pulse.phase + u * 4.0 + j * PI
				_arc(host, p, radius, angle, angle + 2.1, segments / 2, color, 2.0)
		BOMB:
			_arc(host, p, radius, 0.0, TAU, segments, color, 3.5 * (1.0 - u) + 1.0)
			_arc(host, p, radius * 0.67, 0.0, TAU, segments, Color(1.0, 0.9, 0.7, fade), 1.5)
			_line(host, p - Vector2(radius * 1.2, 0), p + Vector2(radius * 1.2, 0), Color(1.0, 0.7, 0.4, fade * 0.3), 1.5)
		BELCAT:
			for j in range(3):
				var angle: float = pulse.phase + j * TAU / 3.0 + u * 2.0
				_arc(host, p, radius, angle, angle + 1.4, 9, color, 2.0)
		LASER_CHARGE:
			_make_diamond(p, pulse.radius + (1.0 - u) * 22.0)
			_poly(host, _diamond, color, 1.6)
		LASER_FIRE, BOSS:
			_arc(host, p, radius, 0.0, TAU, segments, color, 2.5)
			for j in range(4):
				var axis:= Vector2.from_angle(j * PI / 2.0 + pulse.phase)
				_line(host, p + axis * radius * 0.8, p + axis * (radius + 8.0), color, 2.0)

func _ball(id: int):
	return _balls[id] if id >= 0 and id < MAX_RACERS else null

func _segment_visible(sim, a: Vector2, b: Vector2) -> bool:
	var view:= Rect2(sim.state.cameraX - 30.0, sim.state.cameraY - 30.0, 520.0, 700.0)
	return view.intersects(Rect2(Vector2(minf(a.x, b.x), minf(a.y, b.y)), Vector2(absf(b.x - a.x) + 0.1, absf(b.y - a.y) + 0.1)))

func _hexagon(p: Vector2, radius: float, rotation: float) -> void:
	for i in range(6): _hex[i] = p + Vector2.from_angle(rotation + i * TAU / 6.0) * radius
	_hex[6] = _hex[0]

func _make_diamond(p: Vector2, radius: float) -> void:
	_diamond[0] = p + Vector2(0, - radius)
	_diamond[1] = p + Vector2(radius, 0)
	_diamond[2] = p + Vector2(0, radius)
	_diamond[3] = p + Vector2(- radius, 0)
	_diamond[4] = _diamond[0]

func _line(host: CanvasItem, a: Vector2, b: Vector2, color: Color, width: float) -> void:
	if _draw_left <= 0: return
	_draw_left -= 1
	host.draw_line(a, b, color, width, true)

func _arc(host: CanvasItem, p: Vector2, radius: float, start: float, end: float, segments: int, color: Color, width: float) -> void:
	if _draw_left <= 0: return
	_draw_left -= 1
	host.draw_arc(p, maxf(0.1, radius), start, end, maxi(3, segments), color, width, true)

func _poly(host: CanvasItem, points: PackedVector2Array, color: Color, width: float) -> void:
	if _draw_left <= 0: return
	_draw_left -= 1
	host.draw_polyline(points, color, width, true)

func diagnostics() -> Dictionary:
	var sparks:= 0
	var rings:= 0
	for spark in _sparks:
		if spark.active: sparks += 1
	for pulse in _rings:
		if pulse.active: rings += 1
	return {"active_sparks": sparks, "active_rings": rings, "spark_capacity": _sparks.size(),
		"ring_capacity": _rings.size(), "spark_limit": SPARK_LIMITS[_quality], "ring_limit": RING_LIMITS[_quality],
		"draw_limit": DRAW_LIMITS[_quality], "last_draw_commands": last_draw_commands,
		"last_core_draw_commands": last_core_draw_commands,
		"peak_sparks": peak_sparks, "peak_rings": peak_rings, "reset_count": reset_count,
		"emitted_by_kind": _emitted.duplicate(), "vfx_rng_state": _rng.state,
		"laser_stage": _laser_stage, "boss_stage": _boss_stage}
