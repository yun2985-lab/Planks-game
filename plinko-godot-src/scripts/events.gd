extends RefCounted


const WALKER_SPEED = 82.0
const MAX_WALKERS = 2
const LEFT_BOSS_SPAWN_SECONDS:= 60.0


const LASER_CHIP_INTERVAL:= 0.12
const LASER_CHIP_IMPACT:= 140.0
const LASER_CHIP_EPSILON:= 1e-08
const BOSS_COUNTER_DURATION:= 2.2
const BOSS_STUN_DURATION:= 2.0
const BOSS_COUNTER_RADIUS:= 18.0
const BOSS_COUNTER_EPSILON:= 1e-05

var _sim_ref: WeakRef
var sim:
	get:
		return _sim_ref.get_ref() if _sim_ref else null
var projectiles: Array = []
var laser = null
var fireTimer = 4.5 / 1.5
var qTimer = 6.0
var rTimer = 12.0
var lightningTimer = 7.0
var lightTimer = 7.0
var tornadoTimer = 11.0
var event45Fired = false
var event60Fired = false
var walkers: Array = []
var walkerTimer = 2.2
var healer = null
var healerTimer = 9.0
var mole = null
var moleTimer = 5.5
var missiles: Array = []
var sentries: Array = []
var verticalSentries: Array = []
var belcatAnimA = 0.0
var belcatAnimB = 0.0
var belcatActionA = "idle"
var belcatActionB = "idle"
var goalBelcatEvent: Dictionary = {}
var leftBelcatEvent: Dictionary = {}


var vertical_sentries: Array:
	get:
		return verticalSentries

func init(simulation) -> void:
	_sim_ref = weakref(simulation)
	_build_sentries()
	reset()

func _build_sentries() -> void:
	sentries.clear()
	verticalSentries.clear()
	for i in range(6):
		sentries.append({"x": sim.HORIZ_START_X + 340.0 + floori(i / 2.0) * 430.0,
			"y": sim.HORIZ_CY + (74.0 if i % 2 else -74.0),
			"timer": 2.0 + i * 0.9, "anim": 0.0, "phase": i * 1.7})
	var ys = [280.0, 500.0, 790.0, 1170.0]
	for j in range(ys.size()):
		var y = ys[j]
		var bounds = sim.funnel_bounds(y)
		for i in range(2):
			verticalSentries.append({"x": bounds.left - 20.0 if i == 0 else bounds.right + 20.0,
				"y": y, "timer": 3.0 + j + i * 1.7, "anim": 0.0,
				"phase": j * 1.4 + i, "vertical": true})

func reset() -> void:
	projectiles.clear()
	laser = null
	fireTimer = 4.5 / 1.5
	qTimer = 6.0
	rTimer = 12.0
	lightningTimer = 7.0
	lightTimer = 7.0
	tornadoTimer = 11.0
	event45Fired = false
	event60Fired = false
	walkers.clear()
	walkerTimer = 2.2
	healer = null
	healerTimer = 9.0
	mole = null
	moleTimer = 5.5
	missiles.clear()
	reset_bosses()
	var all_sentries = sentries + verticalSentries
	for i in range(all_sentries.size()):
		var c = all_sentries[i]
		c.timer = (2.0 + i * 0.9) / (1.5 if c.get("vertical", false) else 1.0)
		c.anim = 0.0
	belcatAnimA = 0.0
	belcatAnimB = 0.0
	belcatActionA = "idle"
	belcatActionB = "idle"

func reset_bosses() -> void:
	goalBelcatEvent = _new_boss(false, 6.0)
	leftBelcatEvent = _new_boss(false, 2.2)

func _new_boss(active: bool, shot_delay: float) -> Dictionary:
	return {"active": active, "announced": active, "t": 0.0,
		"shotTimer": shot_delay, "shotT": 0.0, "targetId": null, "hit": {},
		"counter_remaining": 0.0, "stun_remaining": 0.0, "counter_hit": false}

func animate(dt: float) -> void:

	if belcatAnimA > 0.0:
		belcatAnimA = maxf(0.0, belcatAnimA - dt)
		if belcatAnimA == 0.0:
			belcatActionA = "idle"
	if belcatAnimB > 0.0:
		belcatAnimB = maxf(0.0, belcatAnimB - dt)
		if belcatAnimB == 0.0:
			belcatActionB = "idle"

func _random_item(items: Array):
	if items.is_empty():
		return null
	return items[mini(items.size() - 1, floori(sim.rand(0.0, float(items.size()))))]

func _target_by_id(id, exclude_recorded: bool = false):
	for b in sim.balls:
		if b.id == id and not b.landed and (not exclude_recorded or not b.recorded):
			return b
	return null

func update_sentries(dt: float) -> void:
	for c in sentries + verticalSentries:
		c.anim = maxf(0.0, c.anim - dt)
		c.timer -= dt
		if c.timer > 0.0:
			continue
		var candidates: Array = []
		for b in sim.balls:
			if b.landed or b.recorded:
				continue
			if c.get("vertical", false):
				if b.zone == "vertical" and absf(b.y - c.y) < 280.0:
					candidates.append(b)
			elif b.zone == "horizontal" and absf(b.x - c.x) < 350.0:
				candidates.append(b)
		if candidates.is_empty():
			c.timer = 0.4
			continue
		var target = _random_item(candidates)
		c.anim = 0.85
		c.timer = (5.5 + c.phase * 0.15) / (1.5 if c.get("vertical", false) else 1.0)
		projectiles.append({"type": "q", "x": c.x, "y": c.y,
			"tx": target.id, "life": 3.0, "angleOff": 0.0})

func trigger_fire() -> void:

	var candidates: Array = []
	for b in sim.balls:
		if not b.landed and not b.recorded and b.zone == "vertical":
			candidates.append(b)
	var target = _random_item(candidates)
	if not target:
		return
	belcatAnimA = 0.85
	belcatActionA = "Q"
	for offset in [-0.22, 0.0, 0.22]:
		projectiles.append({"type": "q", "x": 356.0, "y": 650.0,
			"tx": target.id, "angleOff": offset, "life": 4.0})
	sim.announce("💜 벨켓 Q · 플라즈마 분열 → %s" % target.name)

func apply_laser_hit(b: Dictionary, dx: float, dy: float) -> void:
	sim.skill_knockback(b, dx, dy, 800.0, true)

	if sim.rand(0.0, 1.0) < 0.3:
		b.r = minf(34.0, b.r * 1.35)
		b.grow = maxf(b.get("grow", 0.0), 2.0)
		sim.burst(b.x, b.y, "255,205,115", 16)
		sim.announce("🔮 R 변이 · %s 커져라!" % b.name)

func laser_shape_intersects(b: Dictionary, start: Vector2, end: Vector2, half_width: float) -> bool:
	var axis: Vector2 = end - start
	var center:= Vector2(b.x, b.y)
	var u: float = clampf((center - start).dot(axis) / maxf(1e-06, axis.length_squared()), 0.0, 1.0)
	var toward_beam: Vector2 = start + axis * u - center
	var distance: float = toward_beam.length()
	if distance < 1e-06:
		return true


	var support: float = sim.ball_collision_radius(b, toward_beam / distance) if b.has("shape") else b.r
	return distance < support + half_width

func apply_laser_exposure(beam: Dictionary, b: Dictionary, direction: Vector2, dt: float) -> void:
	if sim.state.mode != "RACING" or b.landed or b.recorded or direction.is_zero_approx():
		return

	if not b.has("shape"):
		return
	if not beam.has("chip_exposure"):
		beam.chip_exposure = {}
	var exposures: Dictionary = beam.chip_exposure
	var exposure: Dictionary = exposures.get(b.id, {"elapsed": 0.0, "ticks": 0})
	exposure.elapsed += maxf(0.0, dt)
	var due_ticks: int = 1 + floori((exposure.elapsed + LASER_CHIP_EPSILON) / LASER_CHIP_INTERVAL)


	while exposure.ticks < due_ticks:
		sim.chip_ball(b, - direction.normalized(), LASER_CHIP_IMPACT)
		exposure.ticks += 1
	exposures[b.id] = exposure

func trigger_q() -> void:
	var target = sim.pick_horizontal_target()
	if not target:
		return
	belcatAnimB = 0.85
	belcatActionB = "Q"
	var sx = sim.HORIZ_START_X + 95.0
	var sy = sim.HORIZ_CY - 84.0
	for offset in [-0.22, 0.0, 0.22]:
		projectiles.append({"type": "q", "x": sx, "y": sy,
			"tx": target.id, "angleOff": offset, "life": 3.0})
	sim.announce("💜 벨켓 Q · 플라즈마 분열")

func trigger_r() -> void:
	var target = sim.pick_horizontal_target()
	if not target:
		return
	belcatAnimB = 0.85
	belcatActionB = "R"
	var sx = sim.HORIZ_START_X + 120.0
	var sy = sim.HORIZ_CY - 84.0
	laser = {"age": 0.0, "life": 2.2, "x": sx, "y": sy,
		"targetId": target.id, "angle": atan2(target.y - sy, target.x - sx), "locked": false}
	sim.announce("🔮 벨켓 R 조준 → %s" % target.name)

func projectiles_step(dt: float) -> void:
	for i in range(projectiles.size() - 1, -1, -1):
		var p = projectiles[i]
		p.life -= dt
		var target = _target_by_id(p.tx)
		if not target or p.life <= 0.0:
			projectiles.remove_at(i)
			continue
		var angle = atan2(target.y - p.y, target.x - p.x) + p.get("angleOff", 0.0)
		var speed = 285.0 if p.type == "fire" else 340.0
		var mx = cos(angle) * speed * dt
		var my = sin(angle) * speed * dt
		var length_squared = mx * mx + my * my
		var denominator = length_squared if length_squared != 0.0 else 1.0
		var u = clampf(((target.x - p.x) * mx + (target.y - p.y) * my) / denominator, 0.0, 1.0)
		var hit = Vector2(target.x - p.x - mx * u, target.y - p.y - my * u).length() < target.r + 9.0
		p.x += mx
		p.y += my
		if hit:
			sim.skill_knockback(target, mx, my, 780.0 if p.type == "fire" else 720.0)
			if p.type == "fire":
				target.burn = 5.0
			sim.damage(target, 1)
			projectiles.remove_at(i)
	if not laser:
		return
	var previous_age: float = laser.age
	laser.age += dt
	var exposure_dt: float = maxf(0.0, minf(laser.age, laser.life) - maxf(previous_age, 0.55))
	var target = _target_by_id(laser.targetId)
	if target and (target.zone == "horizontal" or target.zone == "elbow") and laser.age < 0.55:
		var desired = atan2(target.y - laser.y, target.x - laser.x)
		var diff = fmod(desired - laser.angle + PI * 3.0, TAU) - PI
		laser.angle += diff * minf(1.0, dt * 8.5)
	var dx = cos(laser.angle)
	var dy = sin(laser.angle)
	for b in sim.balls:
		if b.landed or not (b.zone == "horizontal" or b.zone == "elbow"):
			continue
		var px = b.x - laser.x
		var py = b.y - laser.y
		var projection = px * dx + py * dy
		if projection < 0.0 or projection > 650.0:
			continue
		var perpendicular = absf(px * dy - py * dx)
		if laser.age + LASER_CHIP_EPSILON >= 0.55 and previous_age < laser.life and perpendicular < b.r + 8.0:
			if not laser.has("hits"):
				laser.hits = {}
			if not laser.hits.has(b.id):
				apply_laser_hit(b, dx, dy)
				laser.hits[b.id] = true
			var beam_start:= Vector2(laser.x, laser.y)
			if laser_shape_intersects(b, beam_start, beam_start + Vector2(dx, dy) * 650.0, 8.0):
				apply_laser_exposure(laser, b, Vector2(dx, dy), exposure_dt)
	if laser.age >= laser.life:
		laser = null

func start_walker() -> void:
	if walkers.size() >= MAX_WALKERS:
		return
	var target = sim.pick_active()
	if not target:
		return
	var peg = sim.nearest_peg(target.x, target.y + sim.rand(90.0, 230.0), 180.0)
	if not peg:
		peg = _random_item(sim.pegs)
	if not peg:
		return
	var from_left = sim.rand(0.0, 1.0) < 0.5
	walkers.append({"x": sim.PLAY_L - 28.0 if from_left else sim.PLAY_R + 28.0,
		"y": peg.y - 11.0, "targetX": clampf(peg.x, sim.PLAY_L + 20.0, sim.PLAY_R - 20.0),
		"dir": 1 if from_left else -1, "state": "enter", "t": 0.0, "peg": peg})

func update_walkers(dt: float) -> void:
	for i in range(walkers.size() - 1, -1, -1):
		var walker = walkers[i]
		walker.t += dt
		if walker.state == "enter":
			walker.x += walker.dir * WALKER_SPEED * dt
			if (walker.dir > 0 and walker.x >= walker.targetX) or (walker.dir < 0 and walker.x <= walker.targetX):
				walker.x = walker.targetX
				walker.state = "plant"
				walker.t = 0.0
		elif walker.state == "plant" and walker.t > 0.45:
			if sim.bombs.size() < 45:
				sim.bombs.append({"x": walker.x, "y": walker.y - 2.0,
					"w": sim.rand(0.0, 6.28), "peg": walker.peg})
				sim.burst(walker.x, walker.y, "195,180,150", 7)
			walker.state = "leave"
			walker.t = 0.0
		elif walker.state == "leave":
			walker.x += walker.dir * WALKER_SPEED * dt
			if walker.x < sim.PLAY_L - 45.0 or walker.x > sim.PLAY_R + 45.0:
				walkers.remove_at(i)

func start_healer() -> void:
	var target = null
	for b in sim.balls:
		if not b.landed and b.hit > 0 and (not target or b.hit > target.hit):
			target = b
	if not target:
		return
	healer = {"x": sim.PLAY_L - 26.0, "y": clampf(target.y, 80.0, sim.ELBOW_START_Y - 40.0),
		"targetId": target.id, "state": "enter", "t": 0.0}

func update_healer(dt: float) -> void:
	if not healer:
		return
	healer.t += dt
	var target = _target_by_id(healer.targetId)
	if not target:
		healer = null
		return
	var tx = clampf(target.x - 30.0, sim.PLAY_L + 20.0, sim.PLAY_R - 20.0)
	if healer.state == "enter":
		healer.x += WALKER_SPEED * dt
		if healer.x >= tx:
			healer.state = "heal"
			healer.t = 0.0
	elif healer.state == "heal" and healer.t > 0.5:
		target.hit = maxf(0.0, target.hit - 2.0)
		sim.burst(target.x, target.y, "140,255,180", 12)
		healer.state = "leave"
	elif healer.state == "leave":
		healer.x -= WALKER_SPEED * dt
		if healer.x < sim.PLAY_L - 40.0:
			healer = null

func start_mole() -> void:
	var target = sim.pick_active()
	if not target:
		return
	var peg = sim.nearest_peg(target.x, target.y + sim.rand(70.0, 160.0), 170.0)
	if not peg:
		return
	mole = {"x": peg.x, "y": peg.y, "peg": peg, "state": "rise", "t": 0.0}

func update_mole(dt: float) -> void:
	if not mole:
		return
	mole.t += dt
	if mole.state == "rise" and mole.t > 0.3:
		mole.state = "dig"
		mole.t = 0.0
	elif mole.state == "dig" and mole.t > 0.45:
		sim.carve(mole.peg, mole.x, 22.0)
		sim.burst(mole.x, mole.y, "180,150,120", 9)
		mole.state = "sink"
		mole.t = 0.0
	elif mole.state == "sink" and mole.t > 0.3:
		mole = null

func trigger_sky_light() -> void:
	var target = sim.pick_active()
	if not target:
		return
	var blessed = sim.rand(0.0, 1.0) < 0.35
	target.r = clampf(target.r * (0.72 if blessed else 1.38), 4.0, 34.0)
	sim.burst(target.x, target.y, "255,240,150" if blessed else "205,120,255", 15)
	sim.announce(("✨ 작아져라! %s" if blessed else "🔺 커져라! %s") % target.name)

func trigger_tornado() -> void:
	var target = sim.pick_active()
	if not target:
		return
	var angle = sim.rand(0.0, TAU)
	target.vx = cos(angle) * 260.0
	target.vy = sin(angle) * 260.0
	sim.burst(target.x, target.y, "180,220,255", 15)
	sim.announce("🌪️ 회오리 → %s" % target.name)

func trigger_missiles() -> void:
	missiles.clear()
	for i in range(10):
		missiles.append({"x": sim.rand(sim.NECK_L + 8.0, sim.NECK_R - 8.0),
			"y": sim.ELBOW_START_Y - 15.0, "vy": -240.0})
	sim.announce("🚀 45초 기믹 · 미사일 10발!")

func update_missiles(dt: float) -> void:
	for i in range(missiles.size() - 1, -1, -1):
		var missile = missiles[i]
		missile.y += missile.vy * dt
		if missile.y < 0.0:
			missiles.remove_at(i)
			continue
		for b in sim.balls:
			if b.landed:
				continue
			if Vector2(b.x - missile.x, b.y - missile.y).length() < b.r + 5.0:
				b.vy -= 300.0
				b.vx += sim.rand(-90.0, 90.0)
				sim.burst(missile.x, missile.y, "255,190,90", 10)
				missiles.remove_at(i)
				break

func step(dt: float) -> void:
	if sim.state.mode != "RACING":
		return
	update_sentries(dt)
	fireTimer -= dt
	qTimer -= dt
	rTimer -= dt
	lightningTimer -= dt
	lightTimer -= dt
	tornadoTimer -= dt
	walkerTimer -= dt
	healerTimer -= dt
	moleTimer -= dt
	if fireTimer <= 0.0:
		fireTimer = 14.0 / 1.5
		trigger_fire()
	if qTimer <= 0.0:
		qTimer = 7.0 if sim.horizontal_balls_exist() else 1.0
		if sim.horizontal_balls_exist():
			trigger_q()
	if rTimer <= 0.0:
		rTimer = 18.0 if sim.horizontal_balls_exist() else 1.0
		if sim.horizontal_balls_exist():
			trigger_r()
	if lightningTimer <= 0.0:
		lightningTimer = 8.0
		var target = sim.pick_active()
		if target:
			target.vy -= 220.0
			target.vx += sim.rand(-150.0, 150.0)
			sim.damage(target, 1)
			sim.burst(target.x, target.y, "220,240,255", 15)
			sim.shake = 6.0
			sim.announce("⚡ 낙뢰 → %s" % target.name)
	if lightTimer <= 0.0:
		lightTimer = 10.0
		trigger_sky_light()
	if tornadoTimer <= 0.0:
		tornadoTimer = 13.0
		trigger_tornado()
	if walkerTimer <= 0.0:
		walkerTimer = 2.4
		start_walker()
	if healerTimer <= 0.0:
		healerTimer = 10.0
		start_healer()
	if moleTimer <= 0.0:
		moleTimer = 7.0
		start_mole()
	update_walkers(dt)
	update_healer(dt)
	update_mole(dt)
	for ufo in sim.ufos:
		ufo.t -= dt
		if ufo.get("pull", 0.0) > 0.0:
			ufo.pull -= dt
		if ufo.t <= 0.0:
			ufo.t = 10.0
			var target = sim.pick_active()
			if target:
				ufo.pullId = target.id
				ufo.pull = 1.2
	if not event45Fired and sim.state.elapsed >= 45.0:
		event45Fired = true
		trigger_missiles()
	if not event60Fired and sim.state.elapsed >= 60.0:
		event60Fired = true
		sim.globalFlash = 1.0
		for b in sim.balls:
			if not b.landed:
				b.r = maxf(4.0, b.r * 0.5)
		sim.announce("🟣 60초 기믹 · 모든 공 절반 크기")
	update_missiles(dt)

func is_lower_horizontal_ball(b: Dictionary) -> bool:
	if b.landed or b.recorded or b.zone != "horizontal" or b.x < sim.HORIZ_START_X + 90.0:
		return false
	var bounds = sim.horizontal_bounds(b.x, sim.time_ms)
	return b.y >= bounds.top - b.r - 6.0 and b.y <= bounds.bot + b.r + 6.0

func line_distance(px: float, py: float, ax: float, ay: float, bx: float, by: float) -> float:
	var dx = bx - ax
	var dy = by - ay
	var length_squared = dx * dx + dy * dy
	var denominator = length_squared if length_squared != 0.0 else 1.0
	var u = clampf(((px - ax) * dx + (py - ay) * dy) / denominator, 0.0, 1.0)
	return Vector2(px - (ax + dx * u), py - (ay + dy * u)).length()

func goal_belcat_pos() -> Dictionary:
	var t = goalBelcatEvent.get("t", 0.0)
	var enter = clampf(t / 4.2, 0.0, 1.0)
	return {"x": sim.GOAL_X + 160.0 - enter * 108.0,
		"y": sim.HORIZ_CY - 8.0 + sin(t * 4.2) * 4.0 + sin(t * 10.0) * 3.0 * (1.0 - enter)}

func pick_goal_belcat_target():
	var candidates: Array = []
	for b in sim.balls:
		if is_lower_horizontal_ball(b):
			candidates.append(b)
	return _random_item(candidates)

func goal_belcat_beam() -> Dictionary:
	var position = goal_belcat_pos()
	var target = _target_by_id(goalBelcatEvent.get("targetId"), true)
	var sx = position.x - 66.0
	var sy = position.y - 2.0
	if target:
		return {"sx": sx, "sy": sy, "ex": target.x, "ey": target.y, "target": target}
	return {"sx": sx, "sy": sy, "ex": sim.HORIZ_START_X - 28.0,
		"ey": sim.HORIZ_CY, "target": null}

func laser_impact(x: float, y: float) -> void:
	sim.burst(x, y, "255,90,255", 58)
	sim.burst(x, y, "255,235,135", 32)
	sim.particles.append({"x": x, "y": y, "vx": 0.0, "vy": 0.0, "age": 0.0,
		"life": 0.55, "c": Color8(255, 245, 255), "ring": true, "r": 6.0, "top": true})
	sim.particles.append({"x": x, "y": y, "vx": 0.0, "vy": 0.0, "age": 0.0,
		"life": 0.85, "c": Color8(205, 70, 255), "ring": true, "r": 14.0, "top": true})
	sim.particles.append({"x": x, "y": y, "vx": 0.0, "vy": 0.0, "age": 0.0,
		"life": 0.35, "c": Color8(255, 120, 255), "flash": true, "r": 34.0, "top": true})

func goal_step(dt: float) -> void:
	if sim.state.mode != "RACING" or dt < 0.0:
		return
	if not goalBelcatEvent.active and sim.state.elapsed >= 10.0 and sim.state.finishOrder.size() >= 1:
		var has_candidate = false
		for b in sim.balls:
			if is_lower_horizontal_ball(b):
				has_candidate = true
				break
		if has_candidate:
			goalBelcatEvent = _new_boss(true, 2.2)
			sim.announce("보스 몬스터가 등장합니다")
	if not goalBelcatEvent.active:
		return
	goalBelcatEvent.t += dt
	_prepare_boss_counter_step(goalBelcatEvent, "right", dt)
	if goalBelcatEvent.get("stun_remaining", 0.0) > 0.0:
		return
	if goalBelcatEvent.t < 4.2:
		return
	goalBelcatEvent.shotTimer -= dt
	if goalBelcatEvent.shotTimer <= 0.0:
		goalBelcatEvent.shotTimer += 6.0
		var target = pick_goal_belcat_target()
		if target:
			goalBelcatEvent.counter_remaining = 0.0
			goalBelcatEvent.shotT = 0.95
			goalBelcatEvent.targetId = target.id
			goalBelcatEvent.hit = {}
			goalBelcatEvent.chip_exposure = {}
			sim.announce("💜 보스 벨켓 레이저 → %s" % target.name)
	if goalBelcatEvent.shotT > 0.0:
		var exposure_dt: float = minf(maxf(0.0, dt), goalBelcatEvent.shotT)
		goalBelcatEvent.shotT = maxf(0.0, goalBelcatEvent.shotT - dt)
		var beam = goal_belcat_beam()
		_apply_boss_beam(goalBelcatEvent, beam, exposure_dt)
		if goalBelcatEvent.shotT == 0.0 and exposure_dt > 0.0:
			_open_boss_counter(goalBelcatEvent, exposure_dt)

func _apply_boss_beam(boss: Dictionary, beam: Dictionary, exposure_dt: float) -> void:
	for b in sim.balls:
		if b.landed or b.recorded or not is_lower_horizontal_ball(b):
			continue
		if line_distance(b.x, b.y, beam.sx, beam.sy, beam.ex, beam.ey) < b.r + 15.0:
			if laser_shape_intersects(b, Vector2(beam.sx, beam.sy), Vector2(beam.ex, beam.ey), 15.0):
				apply_laser_exposure(boss, b, Vector2(beam.ex - beam.sx, beam.ey - beam.sy), exposure_dt)
			if boss.hit.has(b.id):
				continue
			boss.hit[b.id] = true
			laser_impact(b.x, b.y)
			var dx = b.x - beam.sx
			var dy = b.y - beam.sy
			var distance = Vector2(dx, dy).length()
			if distance == 0.0:
				distance = 1.0
			sim.apply_center_impulse(b, Vector2(dx, dy) / distance * 2400.0, 820.0, true)
			b.knockTime = 1.35
			b.hitGuard = 0.35
			sim.deform_wall("h", b.x, -1 if dy < 0.0 else 1, 10.0)
			sim.shake = maxf(sim.shake, 22.0)
			sim.announce("💜 보스 레이저 · %s 초강력 넉백!" % b.name)


func left_belcat_pos() -> Dictionary:
	var t: float = leftBelcatEvent.get("t", 0.0)
	var enter: float = clampf(t / 4.2, 0.0, 1.0)
	return {"x": sim.HORIZ_START_X - 214.0 + enter * 108.0,
		"y": sim.HORIZ_CY - 8.0 + sin(t * 4.2) * 4.0 + sin(t * 10.0) * 3.0 * (1.0 - enter)}

func left_belcat_beam() -> Dictionary:
	var position: Dictionary = left_belcat_pos()
	var target = _target_by_id(leftBelcatEvent.get("targetId"), true)
	if target and not is_lower_horizontal_ball(target):
		target = null

	var sx: float = position.x + 66.0
	var sy: float = position.y - 2.0
	return {"sx": sx, "sy": sy, "ex": target.x if target else sim.GOAL_X - 28.0,
		"ey": target.y if target else sim.HORIZ_CY, "target": target}

func left_step(dt: float) -> void:
	if sim.state.mode != "RACING" or dt <= 0.0:
		return
	var unfinished:= false
	for b in sim.balls:
		if not b.landed and not b.recorded:
			unfinished = true
			break
	if not unfinished:
		leftBelcatEvent.shotT = 0.0
		leftBelcatEvent.targetId = null
		leftBelcatEvent.counter_remaining = 0.0
		return
	if not leftBelcatEvent.active and sim.state.elapsed >= LEFT_BOSS_SPAWN_SECONDS:
		leftBelcatEvent = _new_boss(true, 2.2)
		sim.announce("💜 60초 · 수평 구간 왼쪽에 보스 벨켓 등장!")
	if not leftBelcatEvent.active:
		return
	leftBelcatEvent.t += dt
	_prepare_boss_counter_step(leftBelcatEvent, "left", dt)
	if leftBelcatEvent.get("stun_remaining", 0.0) > 0.0:
		return
	if leftBelcatEvent.t < 4.2:
		return
	leftBelcatEvent.shotTimer -= dt
	if leftBelcatEvent.shotTimer <= 0.0:
		leftBelcatEvent.shotTimer += 6.0
		var target = pick_goal_belcat_target()
		if target:
			leftBelcatEvent.counter_remaining = 0.0
			leftBelcatEvent.shotT = 0.95
			leftBelcatEvent.targetId = target.id
			leftBelcatEvent.hit = {}
			leftBelcatEvent.chip_exposure = {}
			sim.announce("💜 왼쪽 보스 벨켓 레이저 → %s" % target.name)
	if leftBelcatEvent.shotT > 0.0:
		var exposure_dt: float = minf(maxf(0.0, dt), leftBelcatEvent.shotT)
		leftBelcatEvent.shotT = maxf(0.0, leftBelcatEvent.shotT - dt)
		_apply_boss_beam(leftBelcatEvent, left_belcat_beam(), exposure_dt)
		if leftBelcatEvent.shotT == 0.0 and exposure_dt > 0.0:
			_open_boss_counter(leftBelcatEvent, exposure_dt)

func boss_counter_state(boss: Dictionary, side: String) -> Dictionary:


	var x: float = sim.HORIZ_START_X + 105.0 if side == "left" else sim.GOAL_X - 165.0
	var bounds: Dictionary = sim.horizontal_bounds(x, sim.time_ms)
	var remaining: float = maxf(0.0, boss.get("counter_remaining", 0.0))
	var stun: float = maxf(0.0, boss.get("stun_remaining", 0.0))
	var enabled: bool = sim.state.mode == "RACING" and boss.get("active", false)
	return {"active": enabled and remaining > 0.0 and stun <= 0.0 and boss.get("shotT", 0.0) <= 0.0 and not boss.get("counter_hit", false),
		"position": Vector2(x, (bounds.top + bounds.bot) * 0.5),
		"remaining": remaining, "stunned": enabled and stun > 0.0,
		"stun_remaining": stun, "radius": BOSS_COUNTER_RADIUS}

func _prepare_boss_counter_step(boss: Dictionary, side: String, dt: float) -> void:


	boss.erase("_counter_open_delay")
	boss.erase("_counter_positions")
	boss.erase("_counter_position")
	if boss.get("stun_remaining", 0.0) > 0.0:
		boss.shotT = 0.0
		boss.targetId = null
		return
	if boss.get("counter_remaining", 0.0) <= 0.0 and boss.get("shotT", 0.0) <= 0.0 and boss.get("shotTimer", 1.0) > dt:
		return
	var positions: Dictionary = {}
	for ball in sim.balls:
		if not ball.landed and not ball.recorded and ball.zone == "horizontal":
			positions[ball.id] = Vector2(ball.x, ball.y)
	boss["_counter_positions"] = positions
	boss["_counter_position"] = boss_counter_state(boss, side).position

func _open_boss_counter(boss: Dictionary, beam_seconds: float) -> void:


	boss.counter_remaining = BOSS_COUNTER_DURATION
	boss.counter_hit = false
	boss["_counter_open_delay"] = beam_seconds

func update_boss_counter(dt: float) -> void:


	if sim.state.mode != "RACING" or dt <= 0.0:
		return
	_update_one_boss_counter(goalBelcatEvent, "right", dt)
	_update_one_boss_counter(leftBelcatEvent, "left", dt)

func _update_one_boss_counter(boss: Dictionary, side: String, dt: float) -> void:
	if not boss.get("active", false):
		return
	var state: Dictionary = boss_counter_state(boss, side)
	if state.stunned:
		boss.stun_remaining = maxf(0.0, state.stun_remaining - dt)
	elif state.active:
		var delay: float = clampf(boss.get("_counter_open_delay", 0.0), 0.0, dt)
		var start_fraction: float = delay / dt
		var end_fraction: float = minf(1.0, (delay + state.remaining) / dt)
		var positions: Dictionary = boss.get("_counter_positions", {})
		var target_before: Vector2 = boss.get("_counter_position", state.position)
		for ball in sim.balls:
			if ball.landed or ball.recorded or not is_lower_horizontal_ball(ball):
				continue
			var after:= Vector2(ball.x, ball.y)
			var before: Vector2 = positions.get(ball.id, after)
			var relative_before: Vector2 = target_before - before
			var relative_after: Vector2 = state.position - after
			if _counter_silhouette_contact(ball, relative_before.lerp(relative_after, start_fraction), relative_before.lerp(relative_after, end_fraction)):
				_hit_boss_counter(boss, side, state.position, ball)
				break
		if not boss.get("counter_hit", false):
			boss.counter_remaining = maxf(0.0, state.remaining - maxf(0.0, dt - delay))
	boss.erase("_counter_open_delay")
	boss.erase("_counter_positions")
	boss.erase("_counter_position")

func _counter_silhouette_contact(ball: Dictionary, start: Vector2, end: Vector2) -> bool:


	if line_distance(0.0, 0.0, start.x, start.y, end.x, end.y) > ball.r + BOSS_COUNTER_RADIUS + BOSS_COUNTER_EPSILON:
		return false
	if not ball.has("shape") or ball.get("shape_revision", 0) == 0 or not sim.has_method("ball_outline"):
		return true
	var outline: PackedVector2Array = sim.ball_outline(ball)
	if Geometry2D.is_point_in_polygon(start, outline) or Geometry2D.is_point_in_polygon(end, outline):
		return true
	for index in range(outline.size()):
		var a: Vector2 = outline[index]
		var b: Vector2 = outline[(index + 1) % outline.size()]
		if Geometry2D.segment_intersects_segment(start, end, a, b) != null:
			return true
		var distance: float = minf(minf(line_distance(start.x, start.y, a.x, a.y, b.x, b.y), line_distance(end.x, end.y, a.x, a.y, b.x, b.y)),
			minf(line_distance(a.x, a.y, start.x, start.y, end.x, end.y), line_distance(b.x, b.y, start.x, start.y, end.x, end.y)))
		if distance <= BOSS_COUNTER_RADIUS + BOSS_COUNTER_EPSILON:
			return true
	return false

func _hit_boss_counter(boss: Dictionary, side: String, position: Vector2, ball: Dictionary) -> void:
	boss.counter_hit = true
	boss.counter_remaining = 0.0
	boss.stun_remaining = BOSS_STUN_DURATION
	boss.shotT = 0.0
	boss.shotTimer = 6.0
	boss.targetId = null
	boss.hit = {}
	boss.chip_exposure = {}

	sim.burst(position.x, position.y, "110,245,255", 12)
	sim.announce("⚡ %s · %s 보스 약점 반격! 2초 기절" % [ball.name, "왼쪽" if side == "left" else "골인"])
