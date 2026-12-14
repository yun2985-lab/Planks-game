extends Control

signal board_tapped(world_position: Vector2)
const SkillFx = preload("res://scripts/skill_fx.gd")
const FONT = preload("res://assets/BelcatKorean.otf")
const Ribbon = preload("res://scripts/belcat_ribbon.gd")
const ReferenceActors = preload("res://scripts/reference_actors.gd")
const SPACE_BACKDROP = preload("res://assets/space-backdrop-v12.jpg")
const INK = Color("071124")
const WHITE = Color("edf7ff")
const GOLD = Color("ffda8f")
const ROSE = Color("f5a3bd")
var sim
var render_timeline
var view_scale: float = 1.0
var presentation_world_width:= 460.0
var show_navigation:= false
var view_origin:= Vector2.ZERO
var world_view_size:= Vector2(460, 640)
var view_camera:= Vector2.ZERO
var stars: Array = []
var trails: Dictionary = {}
var last_elapsed: float = -1.0
var draw_count: int = 0
var glow_texture: GradientTexture2D

static var _shared_ribbon_meshes: Dictionary = {}
var _ribbon_material: ShaderMaterial
var _ribbon_states:= PackedVector4Array()
var _ribbon_draws:= 0
var _giant_ufo_mesh: ArrayMesh
var _giant_ufo_beam_mesh: ArrayMesh
var _giant_ufo_marker_mesh: ArrayMesh
var _giant_ufo_mesh_builds:= 0
var _giant_ufo_draws:= 0
var _giant_ufo_beam_length:= 0.0


var _ball_mesh_cache: Dictionary = {}
var _ball_mesh_builds:= 0
var _ball_mesh_updates:= 0
var _chip_mesh: ArrayMesh
var _shortcut_mesh: ArrayMesh
var _shortcut_arrow_mesh: ArrayMesh
var _shortcut_geometry_cache: Dictionary = {}
var _damage_feedback: Dictionary = {}
var _damage_feedback_draws:= 0
const DAMAGE_FEEDBACK_SECONDS:= 0.38
const DAMAGE_FEEDBACK_COOLDOWN:= 0.65
const DAMAGE_FEEDBACK_VISIBLE_LIMIT:= 8
const GIANT_UFO_BEAM_MAX_LENGTH:= 220.0

const TRAIL_CAPACITY:= 9
const MAX_STYLE_CACHE:= 48
const TRACK_CHUNK_SEGMENTS:= 24
const PARTICLE_DRAW_CAPACITY:= 160
const PARTICLE_SCAN_CAPACITY:= 640
const PARTICLE_SCAN_LIMITS:= [640, 384, 256]
const TRACK_TOP:= Color("666382")
const TRACK_BOTTOM:= Color("454c69")
var _nav_path:= PackedVector2Array([Vector2(377, 40), Vector2(377, 62), Vector2(383, 69), Vector2(429, 69)])


class TrailBuffer extends RefCounted:
	var points:= PackedVector2Array()
	var head:= 0
	var count:= 0
	func _init() -> void:
		points.resize(TRAIL_CAPACITY)
	func add_point(p: Vector2) -> void:
		if count > 0 and p.distance_squared_to(points[(head + count - 1) % TRAIL_CAPACITY]) <= 4.0:
			return
		if count < TRAIL_CAPACITY:
			points[(head + count) % TRAIL_CAPACITY] = p
			count += 1
		else:
			points[head] = p
			head = (head + 1) % TRAIL_CAPACITY

class TrackStrip extends RefCounted:
	var kind:= ""
	var samples:= PackedFloat32Array()
	var rest_outer:= PackedVector2Array()
	var rest_inner:= PackedVector2Array()
	var wave_phase:= PackedFloat32Array()
	var wave_amplitude:= PackedFloat32Array()
	var shake_weight:= PackedFloat32Array()
	var outer:= PackedVector2Array()
	var inner:= PackedVector2Array()
	var points:= PackedVector2Array()
	var colors:= PackedColorArray()
	var indices:= PackedInt32Array()
	var bounds:= Rect2()
	var last_update_ms:= - INF
	var deformed:= false
	var wall_revision:= -1
	var wall_fingerprint:= 0
	var wall_outer:= PackedFloat64Array()
	var wall_inner:= PackedFloat64Array()


	var rail_points:= PackedVector2Array()
	var rail_colors:= PackedColorArray()
	var rail_indices:= PackedInt32Array()
	var lamp_samples:= PackedInt32Array()
	var retained_mesh: ArrayMesh
	var retained_updates:= 0
	var retained_upload_bytes:= 0


class StaticGeometry extends RefCounted:
	var points:= PackedVector2Array()
	var colors:= PackedColorArray()
	var indices:= PackedInt32Array()
	func polygon(vertices: PackedVector2Array, top: Color, bottom: Color, bounds: Rect2, fringe: float = 0.0) -> void:
		var start:= points.size()
		var count:= vertices.size()
		for vertex in vertices:
			points.append(vertex)
			colors.append(top.lerp(bottom, clampf((vertex.y - bounds.position.y) / maxf(bounds.size.y, 0.001), 0.0, 1.0)))
		for i in range(1, count - 1):
			indices.append_array(PackedInt32Array([start, start + i, start + i + 1]))
		if fringe <= 0.0: return

		for i in range(count):
			var previous:= vertices[(i + count - 1) % count]
			var vertex:= vertices[i]
			var following:= vertices[(i + 1) % count]
			var a:= (vertex - previous).normalized().orthogonal()
			var b:= (following - vertex).normalized().orthogonal()
			var outward:= (a + b).normalized()
			points.append(vertex + outward * fringe / maxf(0.5, outward.dot(a)))
			colors.append(Color(colors[start + i], 0.0))
			var next:= (i + 1) % count
			indices.append_array(PackedInt32Array([start + i, start + count + i, start + next, start + next, start + count + i, start + count + next]))
	func rounded_rect(rect: Rect2, radius: float, top: Color, bottom: Color, fringe: float = 0.0) -> void:
		var r:= minf(radius, minf(rect.size.x, rect.size.y) * 0.5)
		var vertices:= PackedVector2Array()
		for corner in range(4):
			var center:= rect.position + Vector2(r if corner == 0 or corner == 3 else rect.size.x - r, r if corner < 2 else rect.size.y - r)
			for step in range(4):
				var angle:= PI + corner * PI * 0.5 + step * PI / 6.0
				vertices.append(center + Vector2(cos(angle), sin(angle)) * r)
		polygon(vertices, top, bottom, rect, fringe)
	func circle(center: Vector2, radius: float, color: Color, fringe: float = 0.0) -> void:
		var vertices:= PackedVector2Array()
		for i in range(8):
			var angle:= i * TAU / 8.0
			vertices.append(center + Vector2(cos(angle), sin(angle)) * radius)
		polygon(vertices, color, color, Rect2(center - Vector2.ONE * radius, Vector2.ONE * radius * 2.0), fringe)
	func mesh() -> ArrayMesh:
		var result:= ArrayMesh.new()
		if points.is_empty(): return result
		var arrays:= []
		arrays.resize(Mesh.ARRAY_MAX)
		arrays[Mesh.ARRAY_VERTEX] = points
		arrays[Mesh.ARRAY_COLOR] = colors
		arrays[Mesh.ARRAY_INDEX] = indices
		result.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)
		return result

class PegRow extends RefCounted:
	var mesh: ArrayMesh
	var bounds:= Rect2()
	var content_hash:= 0
	var count:= 0

var _trait_meshes: Dictionary = {}
var championship_round:= 0
var skill_fx = SkillFx.new()
var quality_level:= 1 if OS.has_feature("web") or OS.has_feature("mobile") else 0
var adaptive_quality:= true
var frame_ms:= 0.0
var draw_cpu_ms:= 0.0
var board_process_cpu_ms:= 0.0
var _slow_seconds:= 0.0
var _fast_seconds:= 0.0
var _frame_samples:= 0
var _measurement_seconds:= 0.0


var _last_frame_tick_usec:= -1
var _frame_timing_suspended:= false
var _frame_visibility_resets:= 0
var _native_focus_lost:= false
var _native_paused:= false
var _web_frame_window: JavaScriptObject
var _web_frame_visibility_callback: JavaScriptObject
var _pacing_samples:= PackedFloat32Array()
var _pacing_cursor:= 0


var _quality_samples:= PackedFloat32Array()
var _quality_cursor:= 0
var _cadence_run_ms:= 0.0
var _cadence_run_seconds:= 0.0
var _cadence_run_count:= 0
var _cadence_run_min_ms:= 0.0
var _cadence_run_max_ms:= 0.0
var _pressure_check_seconds:= 0.0
var _pacing_cadence_ms:= 1000.0 / 60.0
var _frame_miss_ratio:= 0.0
var _last_mode:= ""
var _tracked_sim
var _tracked_state: Dictionary = {}
var _track_sim
var _track_strips: Array[TrackStrip] = []
var _round_styles: Array[StyleBoxFlat] = []
var _label_widths: Dictionary = {}
var _ellipse_mesh: ArrayMesh
var _ellipse_units:= PackedVector2Array()
var _ellipse_points:= PackedVector2Array()
var _ellipse_indices:= PackedInt32Array()
var _solid_color:= PackedColorArray([Color.WHITE])
var _curve_weights: Array[Vector4] = []
var _curve_points:= PackedVector2Array()
var _track_samples_updated:= 0
var _track_strips_drawn:= 0
var _track_edge_groups: Array = []
var _track_cache_builds:= 0
var _world_offset:= Vector2.ZERO
var _world_view:= Rect2()
var _wall_draw_hash:= 0
var _wall_draw_valid:= false
var _wall_draw_revision:= 0
var _wall_draw_groups: Array = [[], [], [], [], [], []]
var _wall_draw_offsets: Array = [{}, {}, {}, {}, {}, {}]
var _wall_offset_evaluations:= 0
var _funnel_rest: Dictionary = {}
var _star_meshes: Array[ArrayMesh] = []
var _star_tile_size:= Vector2.ZERO
var _star_cache_builds:= 0
var _star_mesh_draws:= 0
var _peg_sim
var _peg_state: Dictionary = {}
var _peg_content_hash:= 0
var _peg_rows: Dictionary = {}
var _peg_cache_builds:= 0
var _peg_row_builds:= 0
var _peg_mesh_draws:= 0
var _pegs_drawn:= 0
var _particle_candidates:= PackedInt32Array()
var _particle_candidate_count:= 0
var _particle_scan_budget:= 640
var _particle_regular_indices:= PackedInt32Array()
var _particle_cue_indices:= PackedInt32Array()
var _particle_regular_count:= 0
var _particle_cue_count:= 0
var _particle_draw_budget:= PARTICLE_DRAW_CAPACITY
var _particles_drawn:= 0
var _particle_cues_drawn:= 0
var _windmill_geometry_cache: Dictionary = {}
var _windmill_geometry_builds:= 0
var _belcat_body_mesh: ArrayMesh
var _worker_meshes: Array[ArrayMesh] = []
var _worker_arms: Array[ArrayMesh] = []
var _worker_mesh_builds:= 0
var _worker_draws:= 0
const WORKER_X:= [386.0, 438.0, 490.0, 542.0]
const WORKER_SCALE:= 0.82
var _belcat_circlets: Dictionary = {}
var _belcat_circlet_builds:= 0
const BELCAT_CIRCLET_CACHE_CAPACITY:= 1

class TrackEdgeGroup extends RefCounted:
	var kind:= ""
	var outer:= PackedVector2Array()
	var inner:= PackedVector2Array()

class WindmillGeometry extends RefCounted:
	var mesh: ArrayMesh
	var shadow_mesh: ArrayMesh
	var highlights:= PackedVector2Array()
	var hp:= 100.0

func _windmill_geometry(hp: float) -> WindmillGeometry:
	if _windmill_geometry_cache.has(hp): return _windmill_geometry_cache[hp]
	var cached:= WindmillGeometry.new()
	cached.hp = hp
	var geometry:= StaticGeometry.new()
	var shadow:= StaticGeometry.new()
	var length:= 23.0 * maxf(0.0, hp / 100.0)
	for i in range(4):
		var angle:= i * PI / 2.0
		var axis:= Vector2(cos(angle), sin(angle))
		var side:= axis.orthogonal()
		var shape:= PackedVector2Array([axis * 4 - side * 3, axis * length - side * 3.5, axis * (length + 2) + side * 1.5, axis * 5 + side * 4])
		var top:= Color("ffe7a0") if hp > 30 else Color("9d8465")
		var bottom:= Color("ffc269") if hp > 30 else Color("896953")
		geometry.polygon(shape, top, bottom, Rect2(- Vector2.ONE * 26, Vector2.ONE * 52))
		shadow.polygon(shape, Color(0.035, 0.04, 0.09, 0.37), Color(0.035, 0.04, 0.09, 0.37), Rect2(- Vector2.ONE * 26, Vector2.ONE * 52), 2.0)
		cached.highlights.append(axis * 6 - side * 2); cached.highlights.append(axis * length - side * 2)
	cached.mesh = geometry.mesh()
	shadow.circle(Vector2.ZERO, 7.5, Color(0.035, 0.04, 0.09, 0.3), 2.0)
	cached.shadow_mesh = shadow.mesh()

	if _windmill_geometry_cache.size() >= 16: _windmill_geometry_cache.erase(_windmill_geometry_cache.keys()[0])
	_windmill_geometry_cache[hp] = cached
	_windmill_geometry_builds += 1
	return cached

class CircletGeometry extends RefCounted:
	var mesh: ArrayMesh
	var highlights:= PackedVector2Array()
	var phase:= 0.0

func _ensure_belcat_body_mesh() -> void:
	if _belcat_body_mesh == null:
		_belcat_body_mesh = ReferenceActors.build_belcat_mesh()

func _ensure_worker_meshes() -> void:
	if not _worker_meshes.is_empty(): return
	for variant in range(4):
		_worker_meshes.append(ReferenceActors.build_worker_mesh(variant, false))
		for side in [-1, 1]: _worker_arms.append(ReferenceActors.build_worker_arm_mesh(side, variant))
		_worker_mesh_builds += 3

func worker_pose(index: int, render_ms: float) -> Dictionary:
	var x: float = WORKER_X[index]
	var bounds: Dictionary = sim.horizontal_bounds(x, render_ms)
	var state: Dictionary = sim.worker_shake_state(render_ms)
	var effort: float = state.envelope * sin(state.phase / sim.WORKER_SHAKE_DURATION * TAU * sim.WORKER_SHAKE_OSCILLATIONS)
	return {"position": Vector2(x, bounds.bot + 34.0 + effort * 2.2),
		"rotation": effort * 0.085, "lift": - state.envelope * 3.0 - effort * 1.7,
		"wall": Vector2(x, bounds.bot), "active": state.active, "effort": effort}

func _draw_workers(_t: float) -> void:
	_ensure_worker_meshes()
	_worker_draws = 0
	var render_ms:= get_render_time_ms()
	for index in range(4):
		var pose:= worker_pose(index, render_ms)
		var p: Vector2 = pose.position
		if not _visible(p, 45.0): continue


		var wall: Vector2 = pose.wall
		draw_mesh(_worker_meshes[index], null, Transform2D(pose.rotation, Vector2.ONE * WORKER_SCALE, 0, p))
		for arm_index in range(2):
			var side: float = -1.0 if arm_index == 0 else 1.0
			var shoulder: Vector2 = ReferenceActors.WORKER_SHOULDER_LEFT if side < 0 else ReferenceActors.WORKER_SHOULDER_RIGHT
			var at: Vector2 = p + (shoulder * WORKER_SCALE).rotated(pose.rotation) + Vector2(0, pose.lift)
			var arm_transform:= Transform2D(pose.rotation - side * pose.effort * 0.16, Vector2.ONE * WORKER_SCALE, 0, at)
			var handle: Vector2 = arm_transform * Vector2(side * 7.0, -18.0)
			draw_line(wall + Vector2(side * 15.0, 1.0), handle, Color("705531"), 3.4, true)
			draw_line(wall + Vector2(side * 15.0 - 0.7, 1.0), handle - Vector2(0.7, 0), Color("e7bd77"), 1.1, true)
			draw_mesh(_worker_arms[index * 2 + arm_index], null, arm_transform)
		_worker_draws += 3
		var warning:= worker_warning_state(render_ms)
		if warning.active:
			var alpha: float = 0.5 + 0.45 * sin(warning.progress * PI * 7.0)
			draw_arc(p + Vector2(0, -36), 12, - PI, 0, 12, Color(1, 0.75, 0.25, alpha), 2.5, true)
			_label("!", p + Vector2(0, -40), 18, Color(1, 0.82, 0.34, alpha))

func _belcat_circlet(_t: float, _scale: float) -> CircletGeometry:


	if _belcat_circlets.has(0): return _belcat_circlets[0]
	var cached:= CircletGeometry.new()
	var geometry:= StaticGeometry.new()
	for i in range(9):
		var angle:= i * TAU / 9.0
		var axis:= Vector2(cos(angle), sin(angle))
		var center:= axis * 25.0
		var tangent:= axis.orthogonal()
		var points:= PackedVector2Array([center - axis * 3 - tangent * 5, center + axis * 4 - tangent * 4, center + axis * 6 + tangent * 3, center - axis * 3 + tangent * 5])
		var color:= Color("cda16d") if i % 2 else GOLD
		geometry.polygon(points, color, color, Rect2(- Vector2.ONE * 36, Vector2.ONE * 72))
		cached.highlights.append(points[0]); cached.highlights.append(points[1])
	cached.mesh = geometry.mesh()
	_belcat_circlets[0] = cached
	_belcat_circlet_builds += 1
	return cached

func get_performance_stats() -> Dictionary:
	var pacing:= _pacing_samples.duplicate()
	pacing.sort()
	var median_ms:= pacing[pacing.size() / 2] if not pacing.is_empty() else 0.0
	var p95_ms:= pacing[mini(pacing.size() - 1, int(pacing.size() * 0.95))] if not pacing.is_empty() else 0.0
	var long_frames:= 0
	for sample in pacing:
		if sample > maxf(median_ms * 1.5, 8.0): long_frames += 1
	var trail_points:= 0
	for trail in trails.values():
		trail_points += trail.count
	return {"frame_ms": frame_ms, "frame_fps": 1000.0 / frame_ms if _frame_samples > 0 else 0.0,
		"frame_median_ms": median_ms, "frame_p95_ms": p95_ms,
		"frame_p99_ms": pacing[mini(pacing.size() - 1, int(pacing.size() * 0.99))] if not pacing.is_empty() else 0.0,
		"frame_max_ms": pacing[-1] if not pacing.is_empty() else 0.0,
		"frame_miss_ratio": _frame_miss_ratio, "observed_cadence_ms": _pacing_cadence_ms, "frame_long_count": long_frames, "frame_window_samples": pacing.size(),
		"frame_samples": _frame_samples, "frame_visibility_resets": _frame_visibility_resets,
		"frame_timing_suspended": _frame_timing_suspended,
		"draw_cpu_ms": draw_cpu_ms, "board_process_cpu_ms": board_process_cpu_ms, "quality_level": quality_level,
		"worker_mesh_builds": _worker_mesh_builds, "worker_mesh_draws": _worker_draws,
		"ball_mesh_builds": _ball_mesh_builds, "ball_mesh_updates": _ball_mesh_updates, "ball_mesh_cache_size": _ball_mesh_cache.size(),
		"ribbon_source_submissions": _ribbon_draws, "ribbon_mesh_cache_size": _shared_ribbon_meshes.size(), "belcat_circlet_builds": _belcat_circlet_builds, "belcat_circlet_cache_size": _belcat_circlets.size(),
		"track_samples_updated": _track_samples_updated, "track_strips_drawn": _track_strips_drawn, "track_edge_groups": _track_edge_groups.size(),
		"windmill_geometry_builds": _windmill_geometry_builds, "windmill_geometry_cache_size": _windmill_geometry_cache.size(),
		"track_cache_builds": _track_cache_builds, "wall_offset_evaluations": _wall_offset_evaluations, "style_cache_size": _round_styles.size(),
		"star_cache_builds": _star_cache_builds, "star_mesh_draws": _star_mesh_draws,
		"peg_cache_builds": _peg_cache_builds, "peg_row_builds": _peg_row_builds,
		"peg_mesh_draws": _peg_mesh_draws, "pegs_drawn": _pegs_drawn,
		"legacy_particle_budget": _particle_draw_budget, "legacy_particle_scan_budget": _particle_scan_budget, "legacy_particles_scanned": _particle_candidate_count, "legacy_particles_drawn": _particles_drawn,
		"legacy_particle_cues_drawn": _particle_cues_drawn,
		"trail_points": trail_points, "trail_capacity": TRAIL_CAPACITY * 50,
		"fx": skill_fx.diagnostics()}

func _sample_frame_timing(now_usec: int) -> void:
	if _frame_timing_suspended:
		return
	var previous:= _last_frame_tick_usec
	_last_frame_tick_usec = now_usec
	if previous >= 0 and now_usec > previous:
		_update_quality(float(now_usec - previous) / 1000000.0)

func _set_frame_timing_suspended(suspended: bool) -> void:
	if suspended == _frame_timing_suspended:
		return
	_frame_timing_suspended = suspended
	_frame_visibility_resets += 1
	_last_frame_tick_usec = -1
	_cadence_run_count = 0
	_cadence_run_seconds = 0.0

func _on_web_frame_visibility(args: Array) -> void:
	if not args.is_empty():
		_set_frame_timing_suspended(not bool(args[0]))

func _notification(what: int) -> void:


	if OS.has_feature("web"):
		return
	match what:
		NOTIFICATION_APPLICATION_FOCUS_OUT: _native_focus_lost = true
		NOTIFICATION_APPLICATION_FOCUS_IN: _native_focus_lost = false
		NOTIFICATION_APPLICATION_PAUSED: _native_paused = true
		NOTIFICATION_APPLICATION_RESUMED: _native_paused = false
		_: return
	_set_frame_timing_suspended(_native_focus_lost or _native_paused)

func _exit_tree() -> void:
	if _web_frame_window != null:
		_web_frame_window.plinkoSetFrameVisibilityCallback(null)
		_web_frame_window = null
		_web_frame_visibility_callback = null

func _update_quality(dt: float) -> void:
	if dt <= 0.0 or _frame_timing_suspended:
		return


	if _pacing_samples.size() < 180:
		_pacing_samples.append(dt * 1000.0)
	else:
		_pacing_samples[_pacing_cursor] = dt * 1000.0
		_pacing_cursor = (_pacing_cursor + 1) % 180
	if _quality_samples.size() < 180:
		_quality_samples.append(dt * 1000.0)
	else:
		_quality_samples[_quality_cursor] = dt * 1000.0
		_quality_cursor = (_quality_cursor + 1) % 180
	_observe_stable_cadence(dt)
	frame_ms = dt * 1000.0 if _frame_samples == 0 else lerpf(frame_ms, dt * 1000.0, 0.05)
	_frame_samples += 1
	_measurement_seconds += minf(dt, 1.0)
	_pressure_check_seconds += minf(dt, 1.0)
	if _pressure_check_seconds >= 0.75 and _quality_samples.size() >= 30:
		_pressure_check_seconds = 0.0
		var window:= _quality_samples.duplicate()
		window.sort()


		_pacing_cadence_ms = clampf(window[int(window.size() * 0.25)], 1000.0 / 240.0, 1000.0 / 60.0)
		var misses:= 0
		for sample in window:
			if sample > _pacing_cadence_ms * 1.4: misses += 1
		_frame_miss_ratio = float(misses) / window.size()
	if not adaptive_quality or DisplayServer.get_name() == "headless" or _measurement_seconds < 1.5:
		return
	_adapt_quality(minf(dt, 1.0))

func _observe_stable_cadence(dt: float) -> void:
	var sample_ms:= dt * 1000.0


	if sample_ms < 1000.0 / 240.0 - 0.2 or sample_ms > 1000.0 / 60.0 + 0.2:
		_cadence_run_count = 0
		_cadence_run_seconds = 0.0
		return
	var run_min:= minf(_cadence_run_min_ms, sample_ms)
	var run_max:= maxf(_cadence_run_max_ms, sample_ms)
	if _cadence_run_count == 0 or run_max - run_min > maxf(0.3, _cadence_run_ms * 0.08):
		_cadence_run_ms = sample_ms
		_cadence_run_min_ms = sample_ms
		_cadence_run_max_ms = sample_ms
		_cadence_run_seconds = dt
		_cadence_run_count = 1
	else:
		_cadence_run_ms = (_cadence_run_ms * _cadence_run_count + sample_ms) / (_cadence_run_count + 1)
		_cadence_run_min_ms = run_min
		_cadence_run_max_ms = run_max
		_cadence_run_seconds += dt
		_cadence_run_count += 1
	if _cadence_run_count < 20 or _cadence_run_seconds < 0.3 or absf(_cadence_run_ms - _pacing_cadence_ms) < _pacing_cadence_ms * 0.12:
		return


	var count:= mini(_cadence_run_count, _quality_samples.size())
	var end:= _quality_cursor if _quality_samples.size() == 180 else _quality_samples.size()
	var recent:= PackedFloat32Array()
	for i in range(count): recent.append(_quality_samples[(end - count + i + _quality_samples.size()) % _quality_samples.size()])
	_quality_samples = recent
	_quality_cursor = 0
	_pacing_cadence_ms = clampf(_cadence_run_ms, 1000.0 / 240.0, 1000.0 / 60.0)
	_frame_miss_ratio = 0.0
	_pressure_check_seconds = 0.0
	_slow_seconds = 0.0
	_fast_seconds = 0.0

func _adapt_quality(dt: float) -> void:

	var slow_limit:= 21.0 if quality_level == 0 else 26.0


	var burst_pressure:= _quality_samples.size() >= 40 and _frame_miss_ratio >= 0.12
	_slow_seconds = _slow_seconds + dt * (3.0 if burst_pressure else 1.0) if (frame_ms > slow_limit or burst_pressure) else maxf(0.0, _slow_seconds - dt * 2.0)
	_fast_seconds = _fast_seconds + dt if frame_ms < minf(17.6, _pacing_cadence_ms * 1.1) and _frame_miss_ratio < 0.04 else 0.0
	if _slow_seconds >= 3.0 and quality_level < 2:
		quality_level += 1
		_slow_seconds = 0.0
		_fast_seconds = 0.0
	elif _fast_seconds >= 8.0 and quality_level > 0:
		quality_level -= 1
		_slow_seconds = 0.0
		_fast_seconds = 0.0

func _ready() -> void:
	_ensure_belcat_body_mesh()
	_ensure_worker_meshes()
	_ensure_ribbon_material()
	_ensure_giant_ufo_mesh()
	if OS.has_feature("web"):
		_web_frame_window = JavaScriptBridge.get_interface("window")
		if _web_frame_window != null and _web_frame_window.plinkoSetFrameVisibilityCallback != null:
			_web_frame_visibility_callback = JavaScriptBridge.create_callback(_on_web_frame_visibility)
			_web_frame_window.plinkoSetFrameVisibilityCallback(_web_frame_visibility_callback)
		else:
			_web_frame_window = null
	_particle_candidates.resize(PARTICLE_SCAN_CAPACITY)
	_particle_regular_indices.resize(PARTICLE_DRAW_CAPACITY)
	_particle_cue_indices.resize(PARTICLE_DRAW_CAPACITY)
	_ellipse_units.resize(36)
	_ellipse_points.resize(36)
	_ellipse_indices.resize(34 * 3)
	for i in range(34):
		_ellipse_indices[i * 3] = 0
		_ellipse_indices[i * 3 + 1] = i + 1
		_ellipse_indices[i * 3 + 2] = i + 2
	for i in range(36):
		_ellipse_units[i] = Vector2(cos(i * TAU / 36.0), sin(i * TAU / 36.0))


	var ellipse_arrays:= []
	ellipse_arrays.resize(Mesh.ARRAY_MAX)
	ellipse_arrays[Mesh.ARRAY_VERTEX] = _ellipse_units
	ellipse_arrays[Mesh.ARRAY_INDEX] = _ellipse_indices
	_ellipse_mesh = ArrayMesh.new()
	_ellipse_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, ellipse_arrays)
	_curve_points.resize(17)
	for i in range(17):
		var u:= i / 16.0
		_curve_weights.append(Vector4(pow(1.0 - u, 3), 3.0 * pow(1.0 - u, 2) * u, 3.0 * (1.0 - u) * u * u, u * u * u))
	clip_contents = true
	mouse_filter = Control.MOUSE_FILTER_STOP
	custom_minimum_size = Vector2.ZERO
	var rng:= RandomNumberGenerator.new()
	rng.seed = 271828
	for i in range(350):
		stars.append(Vector4(rng.randf_range(0, 2250), rng.randf_range(0, 1900), rng.randf_range(0.5, 1.6), rng.randf()))
	var gradient:= Gradient.new()
	gradient.colors = PackedColorArray([Color(1, 1, 1, 0.45), Color(1, 1, 1, 0.08), Color(1, 1, 1, 0)])
	gradient.offsets = PackedFloat32Array([0.0, 0.36, 1.0])
	glow_texture = GradientTexture2D.new()
	glow_texture.gradient = gradient
	glow_texture.width = 96
	glow_texture.height = 96
	glow_texture.fill = GradientTexture2D.FILL_RADIAL
	glow_texture.fill_from = Vector2(0.5, 0.5)
	glow_texture.fill_to = Vector2(1.0, 0.5)

func screen_to_world(local_pos: Vector2) -> Vector2:
	_update_view()
	return (local_pos - view_origin) / view_scale + view_camera

func _update_view() -> void:


	var view_width:= maxf(presentation_world_width, 380.0)
	view_scale = maxf(0.01, size.x / view_width)
	world_view_size = Vector2(view_width, size.y / view_scale)
	view_origin = Vector2.ZERO
	view_camera = Vector2.ZERO
	if sim != null:
		view_camera = Vector2(sim.state.cameraX, sim.state.cameraY)
		if render_timeline != null: view_camera = render_timeline.camera(sim)
		view_camera.x += (460.0 - view_width) * 0.5
		if _peek_weight > 0.001:
			var peek_cam:= _peek_target - world_view_size * 0.5
			peek_cam.x = clampf(peek_cam.x, -60.0, float(sim.world_w()) - world_view_size.x + 60.0)
			peek_cam.y = clampf(peek_cam.y, -40.0, float(sim.world_h()) - world_view_size.y + 40.0)
			var w:= smoothstep(0.0, 1.0, _peek_weight)
			view_camera = view_camera.lerp(peek_cam, w)
			return


		var source_view_height:= size.y / maxf(0.01, size.x / 460.0)
		var close_up_inset:= (source_view_height - world_view_size.y) * 0.5
		view_camera.y += (maxf(0.0, 640.0 - source_view_height) + close_up_inset) * clampf(view_camera.y / 640.0, 0.0, 1.0)

func _gui_input(event: InputEvent) -> void:

	if event is InputEventMouseButton and event.button_index == MOUSE_BUTTON_LEFT and event.pressed:
		_update_view()
		var view_point: Vector2 = (event.position - view_origin) / view_scale
		if sim != null and not _minimap_outline.is_empty() and minimap_rect().has_point(view_point):
			_start_minimap_peek(view_point)
			accept_event()
			return
		if Rect2(Vector2.ZERO, size).has_point(event.position):
			board_tapped.emit(screen_to_world(event.position))
			accept_event()

func _process(dt: float) -> void:
	var process_started:= Time.get_ticks_usec()
	_sample_frame_timing(Time.get_ticks_usec())
	if sim != null:
		if sim != _tracked_sim or not is_same(_tracked_state, sim.state) or sim.state.elapsed < last_elapsed or (sim.state.mode == "PLACEMENT" and _last_mode != "PLACEMENT"):
			trails.clear()
			_ball_mesh_cache.clear()
			_damage_feedback.clear()
			skill_fx.reset()
			_tracked_sim = sim
			_tracked_state = sim.state
			for strip in _track_strips: strip.last_update_ms = - INF
		last_elapsed = sim.state.elapsed
		_last_mode = sim.state.mode
		for b in sim.balls:
			if int(b.get("shape_revision", 0)) > 0: _update_damage_feedback(b, dt)
			if not trails.has(b.id):
				trails[b.id] = TrailBuffer.new()
			var position:= get_ball_position(b)
			var trail: TrailBuffer = trails[b.id]
			if trail.count > 0 and position.distance_squared_to(trail.points[(trail.head + trail.count - 1) % TRAIL_CAPACITY]) > 128.0 * 128.0:
				trail.count = 0
			trail.add_point(position)
		var visual_elapsed: float = sim.state.elapsed
		if render_timeline != null and sim.state.mode == "RACING":
			visual_elapsed = maxf(0.0, visual_elapsed - render_timeline.lag_seconds(sim))
		skill_fx.update(sim, dt, quality_level, visual_elapsed)
	if sim != null:
		var target_extra: float = float(sim.finish_extra)
		if target_extra < _goal_render - 1.0: _goal_render = target_extra
		else: _goal_render = move_toward(_goal_render, target_extra, dt * 260.0)
	if sim != null and sim.state.mode == "RACING" and float(sim.extend_at) > _last_extend_seen:
		# goal moved: show the new goal for a moment
		_last_extend_seen = float(sim.extend_at)
	elif sim != null and float(sim.extend_at) < _last_extend_seen:
		_last_extend_seen = float(sim.extend_at)
	if sim != null and sim.state.mode == "RACING":
		# laser-fox hit: swing the camera to the hit ball so the effect is actually seen
		for b in sim.balls:
			var hit_at: float = float(b.get("ufo_hit_at", -1.0))
			if hit_at > _last_fox_hit:
				_last_fox_hit = hit_at
				_peek_follow_id = int(b.id)
				_peek_time = float(sim.FOX_WARP_TIME) + 0.9
	elif sim != null and sim.state.elapsed < _last_fox_hit:
		_last_fox_hit = -1.0
	if _peek_follow_id >= 0 and sim != null:
		var followed = sim.ball_by_id(_peek_follow_id)
		if followed != null:
			# keep the fox in frame too: aim between the ball and the fox's mouth
			var bp:= get_ball_position(followed)
			if float(followed.get("warp_t", -1.0)) >= 0.0:
				bp = Vector2(followed.x, followed.y)
			_peek_target = bp
	if _peek_time > 0.0:
		_peek_time = maxf(0.0, _peek_time - dt)
		_peek_weight = minf(1.0, _peek_weight + dt / 0.25)
	elif _peek_weight > 0.0:
		_peek_weight = maxf(0.0, _peek_weight - dt / 0.45)
		if _peek_weight <= 0.0: _peek_follow_id = -1
	if is_visible_in_tree():
		queue_redraw()
	board_process_cpu_ms = lerpf(board_process_cpu_ms, float(Time.get_ticks_usec() - process_started) / 1000.0, 0.1)

func _draw() -> void:
	_ribbon_draws = 0
	_damage_feedback_draws = 0
	var draw_started:= Time.get_ticks_usec()
	draw_count += 1
	_update_view()
	draw_rect(Rect2(Vector2.ZERO, size), INK)
	if sim == null: return
	var camera:= view_camera
	_world_view = Rect2(camera, world_view_size).grow(40)
	var t: float = get_render_time_ms() / 1000.0
	draw_set_transform(view_origin, 0, Vector2.ONE * view_scale)
	draw_rect(Rect2(Vector2.ZERO, world_view_size), Color("070f22"))
	_draw_space(camera, t)
	_world_offset = view_origin - camera * view_scale
	if sim.shake > 0.1:
		_world_offset += Vector2(sin(t * 74), cos(t * 93)) * minf(6.0, sim.shake * 0.23) * view_scale
	draw_set_transform(_world_offset, 0, Vector2.ONE * view_scale)
	_draw_track(t)
	_draw_workers(t)
	_draw_pegs()
	_draw_obstacles(t)
	_draw_giant_ufo(t)
	_draw_fox(t)


	_draw_shortcut(t)
	_draw_actors(t)
	_draw_finish(t)
	_draw_belcats(t)
	_draw_projectiles(t)
	_draw_escorts(t)
	_draw_fox_beam(t)
	_draw_particles(false)
	_draw_skills(t)
	for b in sim.balls: _draw_ball(b, t)
	if sim.state.mode == "PLACEMENT" and sim.balls.is_empty(): _draw_preview(t)
	_draw_particles(true)
	_draw_overtake(t)
	_draw_boss_counter(t)
	draw_set_transform(view_origin, 0, Vector2.ONE * view_scale)
	_draw_navigation(t)
	_draw_race_legend(t)
	if sim.globalFlash > 0.01:
		draw_rect(Rect2(Vector2.ZERO, world_view_size), Color(0.75, 0.38, 1, minf(0.16, sim.globalFlash * 0.14)))
	draw_set_transform(Vector2.ZERO)
	draw_cpu_ms = lerpf(draw_cpu_ms, float(Time.get_ticks_usec() - draw_started) / 1000.0, 0.1)

func _visible(p: Vector2, margin: float = 80.0) -> bool:
	return p.x >= view_camera.x - margin and p.x <= view_camera.x + world_view_size.x + margin and p.y >= view_camera.y - margin and p.y <= view_camera.y + world_view_size.y + margin

func get_ball_position(ball: Dictionary) -> Vector2:
	return render_timeline.ball_position(sim, ball) if render_timeline != null else Vector2(ball.x, ball.y)

func get_render_time_ms() -> float:
	return render_timeline.time_ms(sim) if render_timeline != null else sim.time_ms

func get_actor_position(kind: String, actor: Dictionary, index: int = -1) -> Vector2:
	return render_timeline.actor_position(sim, kind, actor, index) if render_timeline != null else Vector2(actor.x, actor.y)

func get_actor_time(kind: String, actor: Dictionary, index: int = -1) -> float:
	return render_timeline.actor_time(sim, kind, actor, index) if render_timeline != null else actor.get("t", 0.0)

func get_particle_position(particle: Dictionary) -> Vector2:
	return render_timeline.particle_position(sim, particle) if render_timeline != null else Vector2(particle.x, particle.y)

func get_particle_age(particle: Dictionary) -> float:
	return render_timeline.particle_age(sim, particle) if render_timeline != null else particle.age

func _glow(p: Vector2, r: float, c: Color) -> void:
	if glow_texture:
		draw_texture_rect(glow_texture, Rect2(p - Vector2.ONE * r, Vector2.ONE * r * 2), false, c)

func _label(text: String, p: Vector2, sz: int = 12, c: Color = WHITE, center: bool = true) -> void:
	var x: float = p.x
	if center:

		if not _label_widths.has(sz): _label_widths[sz] = {}
		var by_size: Dictionary = _label_widths[sz]
		if not by_size.has(text):
			if by_size.size() >= 192: by_size.clear()
			by_size[text] = FONT.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x
			_label_widths[sz] = by_size
		x -= float(by_size[text]) * 0.5
	draw_string_outline(FONT, Vector2(x, p.y), text, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, 3, Color(0.02, 0.03, 0.08, 0.9))
	draw_string(FONT, Vector2(x, p.y), text, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, c)

func _round(rect: Rect2, c: Color, radius: int = 8, border: Color = Color.TRANSPARENT, bw: int = 1) -> void:
	var border_width:= bw if border.a > 0 else 0
	for style in _round_styles:
		if style.bg_color == c and style.border_color == border and style.corner_radius_top_left == radius and style.border_width_left == border_width:
			draw_style_box(style, rect)
			return
	var box:= StyleBoxFlat.new()
	box.bg_color = c
	box.set_corner_radius_all(radius)
	box.border_color = border
	box.set_border_width_all(border_width)
	if _round_styles.size() < MAX_STYLE_CACHE:
		_round_styles.append(box)
	draw_style_box(box, rect)

func _draw_space(camera: Vector2, t: float) -> void:


	var texture_size:= Vector2(SPACE_BACKDROP.get_width(), SPACE_BACKDROP.get_height())
	var cover:= maxf(world_view_size.x / texture_size.x, world_view_size.y / texture_size.y)
	var painted_size:= texture_size * cover
	draw_texture_rect(SPACE_BACKDROP, Rect2((world_view_size - painted_size) * 0.5, painted_size), false)
	_draw_stars(camera, t)

func _ensure_star_cache() -> void:


	var visible_size: Vector2 = size / maxf(view_scale, 0.01)
	var tile_size:= Vector2(510 + maxf(0.0, ceilf((visible_size.x - 460) / 128.0)) * 128.0,
		690 + maxf(0.0, ceilf((visible_size.y - 640) / 128.0)) * 128.0)
	if not _star_meshes.is_empty() and tile_size == _star_tile_size: return
	_star_tile_size = tile_size
	_star_meshes.clear()
	_star_cache_builds += 1
	for star_count in [350, 230, 140]:
		var geometry:= StaticGeometry.new()
		for i in range(star_count):
			var star: Vector4 = stars[i]
			var p:= Vector2(fposmod(star.x, 510) / 510.0 * tile_size.x, fposmod(star.y, 690) / 690.0 * tile_size.y)
			var alpha: float = 0.18 + star.w * 0.4 + sin(star.x) * 0.04
			geometry.circle(p, star.z, Color(0.69, 0.84, 1, alpha), 0.6)
			if star.w > 0.985:
				geometry.rounded_rect(Rect2(p - Vector2(4, 0.4), Vector2(8, 0.8)), 0.4, Color(0.7, 0.9, 1, 0.3), Color(0.7, 0.9, 1, 0.3))
				geometry.rounded_rect(Rect2(p - Vector2(0.4, 4), Vector2(0.8, 8)), 0.4, Color(0.7, 0.9, 1, 0.3), Color(0.7, 0.9, 1, 0.3))
		_star_meshes.append(geometry.mesh())

func _draw_stars(camera: Vector2, t: float) -> void:
	_ensure_star_cache()
	_star_mesh_draws = 0
	var offset:= Vector2(-25 - fposmod(camera.x * 0.16, _star_tile_size.x), -25 - fposmod(camera.y * 0.16, _star_tile_size.y))
	var visible_size: Vector2 = size / maxf(view_scale, 0.01)
	var tile_view:= Rect2(Vector2.ZERO, visible_size).grow(6)
	var modulation:= Color(1, 1, 1, 0.94 + sin(t * 0.7) * 0.06)
	for y in range(2):
		for x in range(2):
			var at:= offset + Vector2(x, y) * _star_tile_size
			if not Rect2(at, _star_tile_size).grow(5).intersects(tile_view): continue
			draw_mesh(_star_meshes[clampi(quality_level, 0, 2)], null, Transform2D(0, at), modulation)
			_star_mesh_draws += 1

func _build_track_cache() -> void:
	_track_strips.clear()
	_track_sim = sim
	_track_cache_builds += 1
	var vertical:= PackedFloat32Array()
	for y in range(0, 1420, 8): vertical.append(y)
	vertical.append(1420.0)
	_cache_track_section("v", vertical)
	var elbow:= PackedFloat32Array()
	for i in range(33): elbow.append(PI - i / 32.0 * PI / 2.0)
	_cache_track_section("e", elbow)
	var horizontal:= PackedFloat32Array([340.0])
	for x in range(348, 1941, 8): horizontal.append(x)
	_cache_track_section("h", horizontal)

func _cache_track_section(kind: String, parameters: PackedFloat32Array) -> void:
	for start in range(0, parameters.size() - 1, TRACK_CHUNK_SEGMENTS):
		var count:= mini(TRACK_CHUNK_SEGMENTS + 1, parameters.size() - start)
		var strip:= TrackStrip.new()
		strip.kind = kind
		strip.samples = parameters.slice(start, start + count)
		strip.rest_outer.resize(count)
		strip.rest_inner.resize(count)
		strip.outer.resize(count)
		strip.inner.resize(count)
		strip.points.resize(count * 2)
		strip.colors.resize(count * 2)
		strip.indices.resize((count - 1) * 6)
		strip.wall_outer.resize(count)
		strip.wall_inner.resize(count)
		strip.wave_phase.resize(count)
		strip.wave_amplitude.resize(count)
		strip.shake_weight.resize(count)
		for i in range(count):
			var value:= strip.samples[i]
			if kind == "v":

				var half: float = sim.funnel_rest_half(value)
				strip.rest_outer[i] = Vector2(sim.CX - half, value)
				strip.rest_inner[i] = Vector2(sim.CX + half, value)
			elif kind == "e":
				strip.rest_outer[i] = Vector2(340, 1420) + Vector2(cos(value), sin(value)) * 151
				strip.rest_inner[i] = Vector2(340, 1420) + Vector2(cos(value), sin(value)) * 69
			else:
				strip.rest_outer[i] = Vector2(value, sim.HORIZ_CY + sim.TUBE_HALF)
				strip.rest_inner[i] = Vector2(value, sim.HORIZ_CY - sim.TUBE_HALF)
				var u:= clampf((value - sim.HORIZ_START_X) / 180.0, 0.0, 1.0)
				strip.wave_phase[i] = (value - sim.HORIZ_START_X) / 165.0
				strip.wave_amplitude[i] = 14.0 * u * u * (3.0 - 2.0 * u)
				strip.shake_weight[i] = sim.horizontal_shake_weight(value)
			if i < count - 1:
				var k:= i * 6
				strip.indices[k] = i; strip.indices[k + 1] = i + 1; strip.indices[k + 2] = count + i
				strip.indices[k + 3] = i + 1; strip.indices[k + 4] = count + i + 1; strip.indices[k + 5] = count + i
		strip.bounds = Rect2(strip.rest_outer[0], Vector2.ZERO)
		for i in range(count):
			strip.bounds = strip.bounds.expand(strip.rest_outer[i]).expand(strip.rest_inner[i])
		strip.bounds = strip.bounds.grow(46.0 + (sim.WORKER_SHAKE_AMPLITUDE if kind == "h" else 0.0))
		_prepare_rail_strip(strip)
		_update_track_strip(strip, false, false)
		_track_strips.append(strip)

func _prepare_rail_strip(strip: TrackStrip) -> void:


	var count:= strip.samples.size()
	var tones:= PackedColorArray([Color("fff0fc"), Color("cfbee9"), Color("8d7cac"), Color("35415c"), Color("141e35")])
	for side in range(2):
		for i in range(count):
			for band in range(5):
				strip.rail_points.append(Vector2.ZERO)
				var tone: Color = tones[band]
				if side == 1 and band in [1, 2]: tone = tone.darkened(0.1)
				strip.rail_colors.append(tone)
		for i in range(count - 1):
			for band in range(4):
				var at:= side * count * 5 + i * 5 + band
				strip.rail_indices.append_array(PackedInt32Array([at, at + 5, at + 1, at + 5, at + 6, at + 1]))

	for i in range(count - 1):
		var value:= strip.samples[i]
		var selected:= false
		if strip.kind == "v": selected = posmod(roundi(value), 96) == 0 and value > 32.0
		elif strip.kind == "h": selected = posmod(roundi(value) - 348, 96) == 0
		else: selected = posmod(roundi((PI - value) * 32.0 / (PI * 0.5)), 12) == 6
		if selected: strip.lamp_samples.append(i)
	for i in strip.lamp_samples:
		for side in range(2):
			var cyan:= posmod(roundi(strip.samples[i] / 96.0) + side, 3) == 0
			for layer in range(3):
				var at:= strip.rail_points.size()
				var tone:= Color("25334b") if layer == 0 else (Color("75efff") if cyan else Color("ffb36c"))
				if layer == 2: tone = Color("e5fcff") if cyan else Color("fff2c9")
				for vertex in range(4):
					strip.rail_points.append(Vector2.ZERO)
					strip.rail_colors.append(tone)
				strip.rail_indices.append_array(PackedInt32Array([at, at + 1, at + 2, at, at + 2, at + 3]))

func _update_rail_strip(strip: TrackStrip) -> void:


	var count:= strip.samples.size()
	var offsets:= [0.0, 1.5, 5.0, 9.0, 13.0]
	for side in range(2):
		var edge: PackedVector2Array = strip.outer if side == 0 else strip.inner
		var other: PackedVector2Array = strip.inner if side == 0 else strip.outer
		for i in range(count):
			var outward:= (edge[i] - other[i]).normalized()
			for band in range(5):
				strip.rail_points[side * count * 5 + i * 5 + band] = edge[i] + outward * offsets[band]
	var cursor:= count * 10
	for i in strip.lamp_samples:
		for side in range(2):
			var edge: PackedVector2Array = strip.outer if side == 0 else strip.inner
			var other: PackedVector2Array = strip.inner if side == 0 else strip.outer
			var outward:= (edge[i] - other[i]).normalized()
			var tangent:= (edge[mini(i + 1, count - 1)] - edge[maxi(i - 1, 0)]).normalized()
			var center:= edge[i] + outward * 4.0
			for layer in range(3):
				var half_length:= 8.0 if layer == 0 else (6.0 if layer == 1 else 5.0)
				var half_width:= 2.9 if layer == 0 else (1.7 if layer == 1 else 0.65)
				strip.rail_points[cursor] = center - tangent * half_length - outward * half_width
				strip.rail_points[cursor + 1] = center + tangent * half_length - outward * half_width
				strip.rail_points[cursor + 2] = center + tangent * half_length + outward * half_width
				strip.rail_points[cursor + 3] = center - tangent * half_length + outward * half_width
				cursor += 4

func _wall_group_index(kind: String, side: int) -> int:
	return (0 if kind == "v" else 2 if kind == "h" else 4) + (0 if side == -1 else 1)

func _strip_wall_fingerprint(strip: TrackStrip) -> int:
	var lower:= minf(strip.samples[0], strip.samples[-1])
	var upper:= maxf(strip.samples[0], strip.samples[-1])
	if strip.kind == "e": lower *= sim.ELBOW_R; upper *= sim.ELBOW_R
	var relevant:= []
	for side in [-1, 1]:
		for hit in _wall_draw_groups[_wall_group_index(strip.kind, side)]:
			if hit.pos + hit.w * 3.0 >= lower and hit.pos - hit.w * 3.0 <= upper:
				relevant.append(hit)
	return relevant.hash()

func _prepare_wall_draw_cache() -> void:


	_wall_offset_evaluations = 0
	var fingerprint: int = sim.wall_hits.hash()
	if _wall_draw_valid and fingerprint == _wall_draw_hash: return
	_wall_draw_valid = true
	_wall_draw_hash = fingerprint
	var previous_revision:= _wall_draw_revision
	_wall_draw_revision += 1
	for group in _wall_draw_groups: group.clear()
	for offsets in _wall_draw_offsets: offsets.clear()
	for hit in sim.wall_hits:
		if hit.kind not in ["v", "h", "e"] or hit.side not in [-1, 1]: continue
		_wall_draw_groups[_wall_group_index(hit.kind, hit.side)].append(hit.duplicate())
	for strip in _track_strips:
		var local:= _strip_wall_fingerprint(strip)
		if local == strip.wall_fingerprint and strip.wall_revision == previous_revision:
			strip.wall_revision = _wall_draw_revision
		strip.wall_fingerprint = local

func _render_wall_offset(kind: String, pos: float, side: int) -> float:
	var index:= _wall_group_index(kind, side)
	var offsets: Dictionary = _wall_draw_offsets[index]
	if offsets.has(pos): return offsets[pos]
	var result:= 0.0
	for hit in _wall_draw_groups[index]:
		result += sim.wall_profile_contribution(pos, hit)
	result = clampf(result, 0.0, 24.0 if kind == "v" else 28.0 if kind == "h" else 18.0) * sim.wall_seam_weight(kind, pos)
	offsets[pos] = result
	_wall_offset_evaluations += 1
	return result

func _draw_funnel_bounds(y: float) -> Vector2:
	if not _funnel_rest.has(y):
		var half: float = sim.funnel_rest_half(y)
		_funnel_rest[y] = Vector2(sim.CX - half, sim.CX + half)
	var rest: Vector2 = _funnel_rest[y]
	return rest + Vector2(- _render_wall_offset("v", y, -1), _render_wall_offset("v", y, 1))

func _draw_horizontal_bounds(x: float, render_ms: float) -> Vector2:
	var wave: float = sim.tube_wave(x, render_ms) + sim.horizontal_shake_offset(x, render_ms)
	return Vector2(sim.HORIZ_CY - sim.TUBE_HALF + wave - _render_wall_offset("h", x, -1), sim.HORIZ_CY + sim.TUBE_HALF + wave + _render_wall_offset("h", x, 1))

func _update_track_strip(strip: TrackStrip, vertical_hits: bool, horizontal_hits: bool) -> void:
	var count:= strip.samples.size()
	var render_ms:= get_render_time_ms()
	var phase:= render_ms / 520.0
	var worker_offset: float = sim.worker_shake_state(render_ms).offset if strip.kind == "h" else 0.0
	var wall_changed:= strip.wall_revision != _wall_draw_revision
	for i in range(count):
		var outside:= strip.rest_outer[i]
		var inside:= strip.rest_inner[i]
		var value:= strip.samples[i]
		if wall_changed:
			strip.wall_outer[i] = 0.0
			strip.wall_inner[i] = 0.0
			if strip.kind == "v" and vertical_hits and value < sim.ELBOW_START_Y:
				strip.wall_outer[i] = _render_wall_offset("v", value, -1)
				strip.wall_inner[i] = _render_wall_offset("v", value, 1)
			elif strip.kind == "h" and horizontal_hits and value > 340.0:
				strip.wall_outer[i] = _render_wall_offset("h", value, 1)
				strip.wall_inner[i] = _render_wall_offset("h", value, -1)
			elif strip.kind == "e":
				strip.wall_outer[i] = _render_wall_offset("e", value * sim.ELBOW_R, 1)
				strip.wall_inner[i] = _render_wall_offset("e", value * sim.ELBOW_R, -1)
		if strip.kind == "v":
			outside.x -= strip.wall_outer[i]
			inside.x += strip.wall_inner[i]
		elif strip.kind == "e":
			var radial:= Vector2(cos(value), sin(value))
			outside += radial * strip.wall_outer[i]
			inside -= radial * strip.wall_inner[i]
		elif strip.kind == "h":
			var wave: float = sin(strip.wave_phase[i] - phase) * strip.wave_amplitude[i] + worker_offset * strip.shake_weight[i]
			outside.y += wave + strip.wall_outer[i]
			inside.y += wave - strip.wall_inner[i]
		strip.outer[i] = outside
		strip.inner[i] = inside
		strip.points[i] = outside
		strip.points[count + i] = inside
		strip.colors[i] = TRACK_TOP.lerp(TRACK_BOTTOM, clampf(outside.y / 1650.0, 0.0, 1.0))
		strip.colors[count + i] = TRACK_TOP.lerp(TRACK_BOTTOM, clampf(inside.y / 1650.0, 0.0, 1.0))
	strip.wall_revision = _wall_draw_revision
	strip.deformed = vertical_hits if strip.kind == "v" else horizontal_hits
	strip.last_update_ms = render_ms
	_track_samples_updated += count
	_update_rail_strip(strip)
	if strip.kind != "h": _sync_retained_track(strip)

func _draw_track(t: float) -> void:
	_track_samples_updated = 0
	_track_strips_drawn = 0
	if _track_sim != sim or _track_strips.is_empty(): _build_track_cache()
	_prepare_wall_draw_cache()
	var render_ms:= get_render_time_ms()
	var vertical_hits:= false
	var horizontal_hits:= false
	for hit in sim.wall_hits:
		if hit.kind == "v": vertical_hits = true
		elif hit.kind == "h": horizontal_hits = true
	_track_edge_groups.clear()
	for strip in _track_strips:
		if not strip.bounds.intersects(_world_view): continue
		_track_strips_drawn += 1
		if (strip.kind == "h" and (strip.last_update_ms != render_ms or strip.wall_revision != _wall_draw_revision)) or (strip.kind != "h" and strip.wall_revision != _wall_draw_revision):
			_update_track_strip(strip, vertical_hits, horizontal_hits)


		if strip.retained_mesh != null:
			draw_mesh(strip.retained_mesh, null)
		else:
			RenderingServer.canvas_item_add_triangle_array(get_canvas_item(), strip.indices, strip.points, strip.colors)
			if not strip.rail_indices.is_empty():
				RenderingServer.canvas_item_add_triangle_array(get_canvas_item(), strip.rail_indices, strip.rail_points, strip.rail_colors)


		var group: TrackEdgeGroup = _track_edge_groups[-1] if not _track_edge_groups.is_empty() else null
		if group == null or group.kind != strip.kind or group.outer[-1] != strip.outer[0] or group.inner[-1] != strip.inner[0]:
			group = TrackEdgeGroup.new(); group.kind = strip.kind
			group.outer = strip.outer.duplicate(); group.inner = strip.inner.duplicate()
			_track_edge_groups.append(group)
		else:
			group.outer.append_array(strip.outer.slice(1)); group.inner.append_array(strip.inner.slice(1))
	for group: TrackEdgeGroup in _track_edge_groups:
		_draw_track_edge(group.outer, Color("6aeafa"))
		_draw_track_edge(group.inner, Color("e7a0d7"))

	for y in range(84, 1400, 46):
		if view_camera.x > 400 or y < view_camera.y - 20 or y > view_camera.y + world_view_size.y + 20: continue
		var b:= _draw_funnel_bounds(y)
		draw_line(Vector2(b.x + 4, y), Vector2(b.y - 4, y), Color(0.93, 0.66, 0.8, 0.055), 1, true)
		for x in [b.x + 7, b.y - 7]:
			draw_line(Vector2(x, y - 7), Vector2(x, y + 7), Color(0.9, 0.73, 0.83, 0.45), 2, true)
		if y % 92 == 84:
			_label("%04d" % y, Vector2(b.x - 13, y + 3), 8, Color("53647d"))
	for x in range(385, 1935, 74):
		if view_camera.y < 820 or x < view_camera.x - 30 or x > view_camera.x + world_view_size.x + 30: continue
		var b:= _draw_horizontal_bounds(x, render_ms)
		draw_line(Vector2(x, b.x + 5), Vector2(x, b.y - 5), Color(0.93, 0.66, 0.8, 0.07), 1, true)
		draw_line(Vector2(x - 5, b.x + 7), Vector2(x + 5, b.x + 7), Color(0.9, 0.73, 0.83, 0.45), 2, true)
		draw_line(Vector2(x - 5, b.y - 7), Vector2(x + 5, b.y - 7), Color(0.9, 0.73, 0.83, 0.45), 2, true)
	var elbow:= Vector2(315, 1398)
	if _visible(elbow):
		_label("역풍" if fmod(sim.state.elapsed, 6) < 2 else "회전 관문", elbow, 11, GOLD)
		for i in range(3):
			var p:= Vector2(242 + i * 18, 1497 + i * 6)
			draw_polyline(PackedVector2Array([p + Vector2(-4, -4), p, p + Vector2(-5, 3)]), Color(0.93, 0.78, 0.93, 0.2 + 0.2 * sin(t * 3 - i)), 2, true)

func _draw_track_edge(edge: PackedVector2Array, accent: Color = Color("e7a0d7")) -> void:


	draw_polyline(edge, accent.lightened(0.35), 0.9, true)

func _ensure_peg_cache() -> void:


	var content_hash: int = sim.pegs.hash()
	var reset_cache: bool = _peg_sim != sim or not is_same(_peg_state, sim.state)
	if not reset_cache and content_hash == _peg_content_hash: return
	if reset_cache: _peg_rows.clear()
	_peg_sim = sim
	_peg_state = sim.state
	_peg_content_hash = content_hash
	_peg_cache_builds += 1
	var rows: Dictionary = {}
	for peg in sim.pegs:
		if not rows.has(peg.y): rows[peg.y] = []
		rows[peg.y].append(peg)
	var next_rows: Dictionary = {}
	for y in rows:
		var pegs: Array = rows[y]
		var row_hash:= pegs.hash()
		var row: PegRow = _peg_rows.get(y)
		if row == null or row.content_hash != row_hash:
			row = _build_peg_row(pegs, row_hash)
		next_rows[y] = row
	_peg_rows = next_rows

func _build_peg_row(pegs: Array, content_hash: int) -> PegRow:
	var row:= PegRow.new()
	row.content_hash = content_hash
	row.count = pegs.size()
	var geometry:= StaticGeometry.new()
	for p in pegs:
		var rect:= Rect2(p.x - p.hw, p.y - p.hh, p.hw * 2, p.hh * 2)
		var shadow:= Rect2(rect.position + Vector2(4, 7), rect.size + Vector2(1, 1))
		var extent:= shadow.merge(rect).grow(3.0)
		row.bounds = extent if row.bounds.size == Vector2.ZERO else row.bounds.merge(extent)


		geometry.rounded_rect(shadow, 3.0, Color(0.035, 0.04, 0.09, 0.34), Color(0.035, 0.04, 0.09, 0.34), 2.8)
		geometry.rounded_rect(Rect2(rect.position + Vector2(0, 4), rect.size), 3.0, Color("75628f"), Color("3c365b"), 0.6)
		geometry.rounded_rect(rect, 3.0, Color("e3c0ef"), Color("756991"), 0.6)
		geometry.rounded_rect(rect.grow(-1.0), 2.0, Color("b598c6"), Color("87739e"))
		geometry.rounded_rect(Rect2(rect.position + Vector2(4, 1.3), Vector2(maxf(0.1, rect.size.x - 8), 1.5)), 0.7, Color("fff2bc"), Color("ffba80"), 0.45)
		if p.hw > 10:
			geometry.circle(Vector2(p.x - p.hw + 4, p.y), 1.1, Color("754566"), 0.4)
			geometry.circle(Vector2(p.x + p.hw - 4, p.y), 1.1, Color("754566"), 0.4)
	row.mesh = geometry.mesh()
	_peg_row_builds += 1
	return row

func _draw_pegs() -> void:
	_ensure_peg_cache()
	_peg_mesh_draws = 0
	_pegs_drawn = 0
	for row: PegRow in _peg_rows.values():
		if not row.bounds.intersects(_world_view): continue
		draw_mesh(row.mesh, null)
		_peg_mesh_draws += 1
		_pegs_drawn += row.count

func _draw_obstacles(t: float) -> void:
	for q in sim.bombs:
		var p:= Vector2(q.x, q.y + sin(t * 3.8 + q.w) * 1.2)
		if not _visible(p): continue
		_glow(p, 16, Color(1, 0.29, 0.43, 0.35))
		draw_circle(p + Vector2(0, 2), 8, Color("281c35"))
		draw_circle(p, 6.8, Color("a13768"))
		draw_arc(p, 5, 3.5, 4.8, 12, Color("ffbcbd"), 2, true)
		draw_polyline(PackedVector2Array([p + Vector2(1, -7), p + Vector2(4, -12), p + Vector2(8, -9)]), GOLD, 1.4, true)
		draw_circle(p + Vector2(8, -9), 1.8, Color("fff0bb"))
	for m in sim.mushrooms:
		if m.get("used", false): continue
		var p:= Vector2(m.x, m.y)
		if not _visible(p): continue
		_glow(p, 22, Color(0.2, 1, 0.71, 0.35))
		_round(Rect2(p + Vector2(-2, -4), Vector2(4, 10)), Color("d6fadd"), 2)
		draw_circle(p + Vector2(0, -4), 8, Color("36c6a2"))
		draw_rect(Rect2(p + Vector2(-9, -3), Vector2(18, 5)), Color("4c3c5d"))
		draw_arc(p + Vector2(0, -4), 8, PI, TAU, 24, Color("bcffd3"), 1.6, true)
		draw_circle(p + Vector2(-3, -8), 1.6, Color("e8ffd1")); draw_circle(p + Vector2(3, -6), 1.4, Color("e8ffd1"))
	for windmill_index in range(sim.windmills.size()):
		var w: Dictionary = sim.windmills[windmill_index]
		var p:= Vector2(w.x, w.y)
		if not _visible(p): continue
		var angle: float = render_timeline.windmill_angle(sim, windmill_index) if render_timeline != null else w.a
		var geometry:= _windmill_geometry(w.hp)

		draw_mesh(geometry.shadow_mesh, null, Transform2D(angle, Vector2(1.06, 1.1), 0, p + Vector2(6, 10)))
		_glow(p, 36, Color(1, 0.69, 0.2, 0.16))
		draw_mesh(geometry.mesh, null, Transform2D(angle, p))
		draw_set_transform(_world_offset + p * view_scale, angle, Vector2.ONE * view_scale)
		draw_multiline(geometry.highlights, Color("fff3c8"), 1, true)
		_restore_world(t)
		draw_circle(p + Vector2(0, 2), 7.5, Color("281f43"))
		draw_circle(p, 6, Color("596a8d"))
		draw_arc(p, 5, 3.4, 5.7, 12, Color("edf2ff"), 1.2, true)
		draw_circle(p, 2, Color("e8dcae"))
	for u in sim.ufos:
		var p:= Vector2(u.x, u.y + sin(t * 2.1 + u.x) * 3)
		if not _visible(p): continue
		if u.get("pull", 0) > 0:
			var target = sim.ball_by_id(u.get("pullId", -1))
			if target != null and not target.is_empty():
				var tp:= get_ball_position(target)
				draw_colored_polygon(PackedVector2Array([p + Vector2(-14, 4), p + Vector2(14, 4), tp + Vector2(8, 0), tp - Vector2(8, 0)]), Color(0.26, 0.92, 0.89, 0.1))
		_glow(p, 33, Color(0.28, 0.67, 1, 0.45))
		draw_set_transform_matrix(get_draw_transform(p))
		draw_circle(Vector2(0, -3), 10, Color("487ba1"))
		draw_circle(Vector2(-2, -5), 7, Color("92dbf0"))
		draw_circle(Vector2(-4, -7), 2.5, Color("f1fffe"))
		_ellipse(Vector2(0, 2), Vector2(21, 7), Color("4c609d"))
		_ellipse(Vector2(0, 0), Vector2(21, 5.5), Color("a6bdec"))
		for i in range(5): draw_circle(Vector2(-14 + i * 7, 3), 1.6, Color("77ffe3") if i % 2 == 0 else Color("ffbde7"))
		_restore_world(t)

func _giant_ufo_ellipse(geometry: StaticGeometry, center: Vector2, radii: Vector2, top: Color, bottom: Color) -> void:
	var vertices:= PackedVector2Array()
	for i in range(32):
		vertices.append(center + Vector2(cos(i * TAU / 32.0), sin(i * TAU / 32.0)) * radii)
	geometry.polygon(vertices, top, bottom, Rect2(center - radii, radii * 2.0), 0.7)

func _ensure_giant_ufo_mesh() -> void:
	if _giant_ufo_mesh != null:
		return


	var body:= StaticGeometry.new()
	_giant_ufo_ellipse(body, Vector2(0, 17), Vector2(89, 22), Color("131d39"), Color("090e21"))
	_giant_ufo_ellipse(body, Vector2(0, -14), Vector2(40, 33), Color("a9fff1"), Color("2d697e"))
	_giant_ufo_ellipse(body, Vector2(-8, -22), Vector2(27, 20), Color("e6fff5"), Color("61d6dc"))
	_giant_ufo_ellipse(body, Vector2(0, 9), Vector2(86, 24), Color("8186c6"), Color("30395d"))
	_giant_ufo_ellipse(body, Vector2(0, 1), Vector2(86, 17), Color("e5e7ff"), Color("7c94c9"))
	_giant_ufo_ellipse(body, Vector2(0, 7), Vector2(75, 9), Color("78dfd0"), Color("29465f"))
	_giant_ufo_ellipse(body, Vector2(0, 15), Vector2(24, 6), Color("e3ffe4"), Color("55e7c3"))
	for i in range(9):
		var x:= -65.0 + i * 16.25
		var y:= 9.0 + sqrt(maxf(0.0, 1.0 - pow(x / 75.0, 2.0))) * 5.0
		body.circle(Vector2(x, y), 3.0, Color("b4ffe6") if i % 2 == 0 else Color("ffc9ef"), 0.5)
	body.circle(Vector2(-20, -31), 5.0, Color("f3fff7"), 0.8)
	_giant_ufo_mesh = body.mesh()

	var beam:= StaticGeometry.new()
	beam.polygon(PackedVector2Array([Vector2(0, -1), Vector2(1, -0.18), Vector2(1, 0.18), Vector2(0, 1)]), Color(0.42, 1, 0.8, 0.18), Color(0.42, 1, 0.8, 0.18), Rect2(0, -1, 1, 2))
	for i in range(beam.points.size()):
		beam.colors[i].a *= 1.0 - beam.points[i].x * 0.8
	_giant_ufo_beam_mesh = beam.mesh()
	var marker:= StaticGeometry.new()
	for i in range(24):
		var a:= Vector2(cos(i * TAU / 24.0), sin(i * TAU / 24.0))
		var b:= Vector2(cos((i + 1) * TAU / 24.0), sin((i + 1) * TAU / 24.0))
		marker.polygon(PackedVector2Array([a, a * 1.13, b * 1.13, b]), Color("8effdc"), Color("8effdc"), Rect2(-1.13, -1.13, 2.26, 2.26))
	_giant_ufo_marker_mesh = marker.mesh()
	_giant_ufo_mesh_builds += 1

func _draw_giant_ufo(t: float) -> void:
	_giant_ufo_draws = 0
	_giant_ufo_beam_length = 0.0
	var ufo: Dictionary = sim.giant_ufo
	var p:= Vector2(ufo.x, ufo.y + sin(t * 1.35) * 4.0)
	var saucer_visible:= _visible(p, 95.0)
	var target = sim.ball_by_id(ufo.target_id) if ufo.remaining > 0.0 and ufo.target_id >= 0 else null
	if not saucer_visible and target == null:
		return
	_ensure_giant_ufo_mesh()
	if target != null and not target.landed and not target.recorded:
		var tp:= get_ball_position(target)
		var target_visible:= _visible(tp, 35.0)
		var distance:= p.distance_to(tp)
		if distance > 0.01 and (saucer_visible or target_visible):


			var origin:= p + Vector2(0, 16) if saucer_visible else tp
			var delta:= tp - origin if saucer_visible else p - origin
			var length:= minf(delta.length(), GIANT_UFO_BEAM_MAX_LENGTH if saucer_visible else 64.0)
			draw_mesh(_giant_ufo_beam_mesh, null, Transform2D(delta.angle(), Vector2(length, 20.0 if saucer_visible else 8.0), 0, origin))
			_giant_ufo_draws += 1
			_giant_ufo_beam_length = length
		if target_visible:
			var radius: float = target.r + 5.0 + sin(t * 9.0) * 1.2
			draw_mesh(_giant_ufo_marker_mesh, null, Transform2D(0, Vector2.ONE * radius, 0, tp), Color(1, 1, 1, 0.86))
			_giant_ufo_draws += 1
	if saucer_visible:
		draw_mesh(_giant_ufo_mesh, null, Transform2D(sin(t * 0.9) * 0.025, p))
		_giant_ufo_draws += 1

func get_draw_transform(p: Vector2) -> Transform2D:
	return Transform2D(0, Vector2.ONE * view_scale, 0, _world_offset + p * view_scale)

func _restore_world(_t: float) -> void:
	draw_set_transform(_world_offset, 0, Vector2.ONE * view_scale)

func _ellipse(p: Vector2, r: Vector2, c: Color) -> void:
	draw_mesh(_ellipse_mesh, null, Transform2D(0, r, 0, p), c)

func _ball_shape_mesh(ball: Dictionary) -> ArrayMesh:
	var revision: int = ball.get("shape_revision", 0)
	var color: Color = ball.color
	var cached: Dictionary = _ball_mesh_cache.get(ball.id, {})
	if not cached.is_empty() and cached.revision == revision and cached.color == color:
		return cached.mesh
	var outline: PackedVector2Array = sim.ball_outline(ball, 1.0, 0.0)
	if revision == 0:


		outline.resize(48)
		for i in range(48): outline[i] = Vector2.from_angle(i * TAU / 48.0)
	var points:= PackedVector2Array([Vector2(-0.2, -0.2)])
	var colors:= PackedColorArray([color.lightened(0.73)])
	var indices:= PackedInt32Array()
	var count:= outline.size()


	for ring in range(3):
		for vertex in outline:
			points.append(vertex * 0.7 + Vector2(-0.03, -0.03) if ring == 0 else vertex * (0.92 if ring == 1 else 1.0))
			var direction:= vertex.normalized()
			var light:= clampf((- direction.x - direction.y) * 0.25 + 0.28, 0.0, 0.65)
			colors.append(color.lightened(light) if ring == 0 else color.darkened(0.23) if ring == 1 else color.lightened(0.56))
	for i in range(count):
		var following:= (i + 1) % count
		indices.append_array(PackedInt32Array([0, 1 + i, 1 + following]))
		for ring in range(2):
			var a:= 1 + ring * count + i
			var b:= 1 + ring * count + following
			indices.append_array(PackedInt32Array([a, a + count, b, b, a + count, b + count]))
	var marker:= points.size()
	points.append_array(PackedVector2Array([Vector2(-0.46, -0.1), Vector2(0.48, -0.1), Vector2(0.57, 0.06), Vector2(-0.46, 0.06)]))
	colors.append_array(PackedColorArray([color.darkened(0.5), color.darkened(0.5), color.lightened(0.88), color.lightened(0.88)]))
	indices.append_array(PackedInt32Array([marker, marker + 1, marker + 2, marker, marker + 2, marker + 3]))
	if revision > 0:
		_append_damage_geometry(ball, outline, points, colors, indices)
	var mesh: ArrayMesh
	if not cached.is_empty() and cached.color == color and cached.outline.size() == outline.size():


		mesh = cached.mesh
		mesh.surface_update_vertex_region(0, 0, points.to_byte_array())
		_ball_mesh_updates += 1
	else:
		mesh = ArrayMesh.new()
		var arrays:= []
		arrays.resize(Mesh.ARRAY_MAX)
		arrays[Mesh.ARRAY_VERTEX] = points
		arrays[Mesh.ARRAY_COLOR] = colors
		arrays[Mesh.ARRAY_INDEX] = indices
		mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays, [], {}, Mesh.ARRAY_FLAG_USE_DYNAMIC_UPDATE)
		_ball_mesh_builds += 1
	if _ball_mesh_cache.size() >= 50 and not _ball_mesh_cache.has(ball.id): _ball_mesh_cache.clear()
	_ball_mesh_cache[ball.id] = {"revision": revision, "color": color, "mesh": mesh, "outline": outline}
	return mesh

func damage_stage(ball: Dictionary) -> int:
	if int(ball.get("shape_revision", 0)) <= 0: return 0
	var loss: float = float(ball.get("shape_damage", 0.0))
	return 3 if loss >= 0.1 else (2 if loss >= 0.035 else 1)

func _damage_quad(vertices: PackedVector2Array, color: Color, points: PackedVector2Array, colors: PackedColorArray, indices: PackedInt32Array) -> void:
	var start:= points.size()
	points.append_array(vertices)
	for _i in range(4): colors.append(color)
	indices.append_array(PackedInt32Array([start, start + 1, start + 2, start, start + 2, start + 3]))

func _damage_line(a: Vector2, b: Vector2, width: float, color: Color, points: PackedVector2Array, colors: PackedColorArray, indices: PackedInt32Array) -> void:
	var side:= (b - a).normalized().orthogonal() * width * 0.5
	_damage_quad(PackedVector2Array([a - side, a + side, b + side, b - side]), color, points, colors, indices)

func _append_damage_geometry(ball: Dictionary, outline: PackedVector2Array, points: PackedVector2Array, colors: PackedColorArray, indices: PackedInt32Array) -> void:


	var shape: PackedFloat32Array = ball.shape
	var deepest:= 0
	for i in range(shape.size()):
		if shape[i] < shape[deepest]: deepest = i
		var following:= (i + 1) % shape.size()
		var exposed:= shape[i] < 0.99 or shape[following] < 0.99
		var a:= outline[i] if exposed else Vector2.ZERO
		var b:= outline[following] if exposed else Vector2.ZERO
		_damage_quad(PackedVector2Array([a * 0.99, b * 0.99, b * 0.77, a * 0.77]), Color("ffc580"), points, colors, indices)
	var direction:= Vector2.from_angle(deepest * TAU / shape.size())
	var tangent:= direction.orthogonal()
	var stage:= damage_stage(ball)
	for branch in range(3):
		var active:= branch < stage
		var angle: float = [0.0, -0.92, 0.92][branch]
		var axis:= direction.rotated(angle)
		var sideways:= axis.orthogonal()
		var path:= PackedVector2Array([axis * 0.59, axis * 0.27 + sideways * 0.12, axis * 0.14 - sideways * 0.1, - axis * (0.08 + stage * 0.1)])
		for segment in range(3):
			var a:= path[segment] if active else Vector2.ZERO
			var b:= path[segment + 1] if active else Vector2.ZERO
			_damage_line(a, b, 0.19, Color("211e32"), points, colors, indices)
			_damage_line(a + tangent * 0.035, b + tangent * 0.035, 0.065, Color("ffe5b5"), points, colors, indices)

func _update_damage_feedback(ball: Dictionary, dt: float) -> void:
	var revision:= int(ball.get("shape_revision", 0))
	var feedback: Dictionary = _damage_feedback.get(ball.id, {})
	if feedback.is_empty(): feedback = {"revision": 0, "remaining": 0.0, "cooldown": 0.0, "shape": sim._new_ball_shape(), "contact_angle": 0.0}
	if revision == int(feedback.revision) and float(feedback.cooldown) <= 0.0 and float(feedback.remaining) <= 0.0: return
	feedback.remaining = maxf(0.0, float(feedback.remaining) - dt)
	feedback.cooldown = maxf(0.0, float(feedback.cooldown) - dt)
	if revision > int(feedback.revision):
		var shape: PackedFloat32Array = ball.shape
		var previous: PackedFloat32Array = feedback.shape
		var contact:= 0
		for i in range(shape.size()):
			if previous[i] - shape[i] > previous[contact] - shape[contact]: contact = i
		feedback.shape = shape.duplicate()
		if float(feedback.cooldown) <= 0.0 and not ball.recorded and not ball.landed:
			feedback.remaining = DAMAGE_FEEDBACK_SECONDS
			feedback.cooldown = DAMAGE_FEEDBACK_COOLDOWN
			feedback.contact_angle = contact * TAU / shape.size()
	feedback.revision = revision
	_damage_feedback[ball.id] = feedback

func _draw_damage_feedback(ball: Dictionary, p: Vector2, rotation: float) -> void:
	var feedback: Dictionary = _damage_feedback.get(ball.id, {})
	var remaining:= float(feedback.get("remaining", 0.0))
	if remaining <= 0.0 or ball.recorded or ball.landed or _damage_feedback_draws >= DAMAGE_FEEDBACK_VISIBLE_LIMIT: return
	_damage_feedback_draws += 1
	var age:= 1.0 - remaining / DAMAGE_FEEDBACK_SECONDS


	var alpha:= minf(1.0, remaining * 7.0)
	var contact_angle: float = rotation + float(feedback.contact_angle)
	for index in range(3):
		var angle:= contact_angle + (index - 1) * 0.65
		var at: Vector2 = p + Vector2.from_angle(angle) * (ball.r + 3.0 + age * 15.0) + Vector2(0, age * age * 8.0)
		draw_mesh(_chip_fragment_mesh(), null, Transform2D(angle + age * 4, Vector2.ONE * (2.6 - age * 0.9), 0, at), Color(1, 0.83, 0.51, alpha))
	if age < 0.42:
		var extent: float = ball.r + 3.0 + age * 10.0
		draw_arc(p, extent, contact_angle - 0.9, contact_angle + 0.9, 8, Color(1, 0.91, 0.67, alpha * (1.0 - age / 0.42)), 2.3, true)

func _chip_fragment_mesh() -> ArrayMesh:
	if _chip_mesh == null:
		var geometry:= StaticGeometry.new()
		geometry.polygon(PackedVector2Array([Vector2(-1.0, -0.6), Vector2(1.0, -0.2), Vector2(-0.3, 1.0)]), Color.WHITE, Color("afbbce"), Rect2(-1, -1, 2, 2))
		_chip_mesh = geometry.mesh()
	return _chip_mesh

func _draw_ball(b: Dictionary, t: float) -> void:
	if float(b.get("warp_t", -1.0)) >= 0.0: return
	var p:= get_ball_position(b)
	if not _visible(p): return
	var c: Color = b.color
	var trail: TrailBuffer = trails.get(b.id)
	if trail != null and trail.count > 1 and not b.landed:
		var visible_count:= mini(trail.count, TRAIL_CAPACITY - quality_level * 2)
		var skip:= trail.count - visible_count
		for i in range(1, visible_count):
			var a:= trail.points[(trail.head + skip + i - 1) % TRAIL_CAPACITY]
			var z:= trail.points[(trail.head + skip + i) % TRAIL_CAPACITY]
			draw_line(a, z, Color(c, 0.1 * i / visible_count), b.r * 1.35, true)
	if quality_level < 2: _glow(p, b.r * 3, Color(c, 0.27))
	var mesh: ArrayMesh = _ball_shape_mesh(b)
	var rotation: float = render_timeline.ball_rotation(sim, b) if render_timeline != null else b.rot
	draw_mesh(mesh, null, Transform2D(rotation, Vector2.ONE * b.r * 1.05, 0, p + Vector2(0, 2)), Color(0.06, 0.06, 0.12, 0.5))
	draw_mesh(mesh, null, Transform2D(rotation, Vector2.ONE * b.r, 0, p))
	_draw_damage_feedback(b, p, rotation)
	if b.burn > 0:
		draw_arc(p, b.r + 4, t * 2, t * 2 + 4.8, 28, Color("ff9e54"), 2, true)
	if b.slow > 0:
		draw_arc(p, b.r + 3, 0, TAU, 32, Color("ec9efa"), 1.5, true)
	if b.get("knockTime", 0) > 0:
		draw_line(p, p - Vector2(b.vx, b.vy) * 0.035, Color(0.99, 0.74, 1, 0.75), 2.4, true)
	_draw_player_tag(str(b.name), p + Vector2(0, - b.r - 5), c, str(b.get("trait", "")), b.recorded)
	if b.recorded:
		draw_arc(p, b.r + 4, - PI, 0, 24, GOLD, 1.4, true)

# ---- v27 laser fox (sprite from the user's video) ------------------------------
const FOX_ATLAS_PATH:= "res://assets/fox_atlas.webp"
const FOX_CELL:= 192
const FOX_COLS:= 6
const FOX_FRAMES:= 36
var _fox_texture: Texture2D = null
var _fox_texture_failed:= false

func _ensure_fox_texture() -> bool:
	if _fox_texture != null: return true
	if _fox_texture_failed: return false
	var bytes:= FileAccess.get_file_as_bytes(FOX_ATLAS_PATH)
	var image:= Image.new()
	if bytes.is_empty() or image.load_webp_from_buffer(bytes) != OK:
		_fox_texture_failed = true
		return false
	_fox_texture = ImageTexture.create_from_image(image)
	return true

func _fox_frame(f: Dictionary) -> int:
	# idle (0-17) ping-pong, charge (18-29), fire (30-35) ping-pong, then back down
	var phase: float = f.phase
	if phase < f.charge:
		var k:= int(phase * 12.0) % 34
		return k if k < 18 else 34 - k
	if phase < f.fire:
		return 18 + clampi(int((phase - f.charge) / (f.fire - f.charge) * 12.0), 0, 11)
	if phase < f.end:
		var k:= int((phase - f.fire) * 10.0) % 10
		return 30 + (k if k < 6 else 10 - k)
	var back:= clampf((phase - f.end) / (f.cycle - f.end), 0.0, 1.0)
	return clampi(29 - int(back * 29.0), 0, 29)

func _draw_fox(t: float) -> void:
	if sim == null or not sim.has_method("fox_position"): return
	var feet: Vector2 = sim.fox_position()
	var size: float = float(sim.FOX_SIZE)
	var rect:= Rect2(feet - Vector2(size * 0.5, size), Vector2(size, size))
	if not rect.grow(40).intersects(_world_view): return
	if not _ensure_fox_texture(): return
	var timing: Dictionary = sim.fox_timing()
	if sim.state.mode != "RACING": timing.phase = 0.0
	var frame:= _fox_frame(timing)
	var src:= Rect2((frame % FOX_COLS) * FOX_CELL, (frame / FOX_COLS) * FOX_CELL, FOX_CELL, FOX_CELL)
	_glow(feet + Vector2(0, -size * 0.35), size * 0.55, Color(0.75, 0.45, 1.0, 0.22))
	draw_texture_rect_region(_fox_texture, rect, src)

func _draw_fox_beam(t: float) -> void:
	if sim == null or not sim.has_method("fox_position") or sim.state.mode != "RACING": return
	var timing: Dictionary = sim.fox_timing()
	var phase: float = timing.phase
	var a: Vector2 = sim.fox_mouth()
	var b: Vector2 = sim.fox_beam_end()
	if not Rect2(a, Vector2.ZERO).expand(b).grow(60).intersects(_world_view): return
	if phase >= timing.charge and phase < timing.end:
		_beam(a, b, phase >= timing.fire, t, 14)
	_draw_shrinks(t)
	_draw_warps(t)

const ESCORT_HOVER:= 64.0
var _escort_pos:= {}

func _draw_escorts(t: float) -> void:
	# a small UFO rides above every ball on the extended track, holding it with a tractor beam
	_ensure_giant_ufo_mesh()
	for ball in sim.balls:
		if ball.zone != "ext":
			_escort_pos.erase(ball.id)
			continue
		var bp:= get_ball_position(ball)
		var since: float = float(sim.state.elapsed) - float(ball.get("escort_at", -10.0))
		var fade:= 1.0
		if ball.landed:
			fade = clampf(1.0 - (float(sim.state.elapsed) - float(ball.get("landed_at", sim.state.elapsed))) / 0.8, 0.0, 1.0)
			if not ball.has("landed_at"): ball.landed_at = sim.state.elapsed
			if fade <= 0.0: continue
		var drop:= clampf(since / 0.45, 0.0, 1.0)
		var hover:= ESCORT_HOVER + (1.0 - drop) * 220.0
		var target:= bp + Vector2(sin(t * 2.3 + ball.id) * 5.0, - hover + sin(t * 3.1 + ball.id) * 3.0)
		var up: Vector2 = _escort_pos.get(ball.id, target)
		up = up.lerp(target, 0.35 if drop >= 1.0 else 1.0)
		_escort_pos[ball.id] = up
		if not _visible(up, 60.0) and not _visible(bp, 30.0): continue
		# tractor beam cone
		var beam_top:= up + Vector2(0, 10)
		var spread: float = float(ball.r) + 9.0
		var cone:= PackedVector2Array([beam_top + Vector2(-9, 0), beam_top + Vector2(9, 0), bp + Vector2(spread, 4), bp + Vector2(- spread, 4)])
		var flicker:= 0.8 + 0.2 * sin(t * 17.0 + ball.id)
		draw_colored_polygon(cone, Color(0.55, 1.0, 0.95, 0.20 * fade * flicker * drop))
		draw_line(beam_top, bp, Color(0.85, 1.0, 0.98, 0.5 * fade * drop), 1.5, true)
		for i in range(3):
			var k:= fposmod(t * 1.4 + i / 3.0, 1.0)
			var ring_at:= bp.lerp(beam_top, k)
			var w:= lerpf(spread, 9.0, k)
			draw_line(ring_at - Vector2(w, 0), ring_at + Vector2(w, 0), Color(0.7, 1.0, 0.95, 0.55 * fade * (1.0 - k) * drop), 1.5, true)
		draw_arc(bp, float(ball.r) + 4.0, 0, TAU, 24, Color(0.6, 1.0, 0.95, 0.6 * fade * drop), 1.5, true)
		# latch flash
		if since >= 0.0 and since < 0.6 and drop >= 1.0:
			var f:= since / 0.6
			_glow(bp, float(ball.r) * 4.0, Color(0.6, 1.0, 0.95, 0.7 * (1.0 - f)))
		draw_mesh(_giant_ufo_mesh, null, Transform2D(sin(t * 1.7 + ball.id) * 0.06, Vector2.ONE * 0.38, 0.0, up), Color(1, 1, 1, fade))

const WARP_SHARDS:= 16

func _draw_shrinks(t: float) -> void:
	# after 90s the fox shrinks balls: cyan implosion rings collapsing into the ball
	for ball in sim.balls:
		var since: float = float(sim.state.elapsed) - float(ball.get("shrink_hit_at", -10.0))
		if since < 0.0 or since > 0.9: continue
		var p:= get_ball_position(ball)
		var f:= since / 0.9
		_glow(p, ball.r * (8.0 - f * 5.0), Color(0.5, 0.95, 1.0, 0.8 * (1.0 - f)))
		for i in range(3):
			var rr:= maxf(ball.r + 2.0, (70.0 - i * 18.0) * (1.0 - f))
			draw_arc(p, rr, 0, TAU, 40, Color(0.75, 1.0, 1.0, (1.0 - f) * (0.9 - i * 0.2)), 3.0, true)
		for i in range(8):
			var ang:= TAU * i / 8.0 + t * 4.0
			var d: float = 60.0 * (1.0 - f) + float(ball.r)
			draw_line(p + Vector2.from_angle(ang) * d, p + Vector2.from_angle(ang) * (d - 14.0), Color(1, 1, 1, 1.0 - f), 2.5, true)
		_label("작아져라!", p + Vector2(0, - ball.r - 36.0), 17, Color(0.7, 1.0, 1.0, 1.0 - f * 0.7))

func _warp_path(from: Vector2, k: float) -> Vector2:
	var e:= k * k * (3.0 - 2.0 * k)
	return from.lerp(sim.FOX_WARP_DROP, e) + Vector2(0, -260.0 * sin(PI * e))

func _draw_warps(t: float) -> void:
	var drop: Vector2 = sim.FOX_WARP_DROP
	for ball in sim.balls:
		var k: float = sim.warp_progress(ball)
		var done_since: float = float(sim.state.elapsed) - float(ball.get("warp_done_at", -10.0))
		var c: Color = ball.color
		if k < 0.0:
			# reassembly flash under the UFO
			if done_since >= 0.0 and done_since < 0.6:
				var p:= get_ball_position(ball)
				var f:= done_since / 0.6
				_glow(p, ball.r * (6.0 - f * 3.0), Color(0.6, 1.0, 0.95, 0.9 * (1.0 - f)))
				draw_arc(p, ball.r + 40.0 * (1.0 - f), 0, TAU, 36, Color(0.8, 1.0, 0.97, 1.0 - f), 3.0, true)
				_label("재조립!", p + Vector2(0, - ball.r - 30.0), 15, Color(0.75, 1.0, 0.95, 1.0 - f))
			continue
		var from:= Vector2(ball.warp_from_x, ball.warp_from_y)
		var r: float = ball.r
		# 1) impact: white core, shock rings, radial spikes
		if k < 0.3:
			var f:= k / 0.3
			_glow(from, r * (9.0 - f * 4.0), Color(1.0, 0.55, 1.0, 0.95 * (1.0 - f)))
			draw_circle(from, r * (2.2 - f * 1.4), Color(1, 1, 1, 0.95 * (1.0 - f)))
			draw_arc(from, r + 8.0 + f * 90.0, 0, TAU, 48, Color(1.0, 0.7, 1.0, 1.0 - f), 5.0 * (1.0 - f) + 1.0, true)
			draw_arc(from, r + 4.0 + f * 55.0, 0, TAU, 40, Color(1, 1, 1, 0.9 * (1.0 - f)), 2.5, true)
			for i in range(12):
				var ang:= TAU * i / 12.0 + 0.3
				var len:= (20.0 + 70.0 * f) * (1.0 if i % 2 == 0 else 0.6)
				draw_line(from + Vector2.from_angle(ang) * r, from + Vector2.from_angle(ang) * (r + len), Color(1.0, 0.85, 1.0, 1.0 - f), 2.5, true)
		# 2) shards: the ball's outline breaks into pieces that spiral along the path to the UFO
		for i in range(WARP_SHARDS):
			var delay:= float(i) / WARP_SHARDS * 0.28
			var ks:= clampf((k - delay) / (1.0 - 0.28), 0.0, 1.0)
			var a0:= TAU * i / WARP_SHARDS
			var scatter:= sin(ks * PI) * (34.0 + 18.0 * sin(i * 1.7))
			var spin:= a0 + ks * 7.0 + t * 2.0
			var at:= _warp_path(from, ks) + Vector2.from_angle(spin) * scatter
			if ks <= 0.0: at = from + Vector2.from_angle(a0) * r * 0.6
			var size:= r * (0.55 - 0.3 * ks)
			var rot:= a0 + ks * 12.0
			var tri:= PackedVector2Array([at + Vector2.from_angle(rot) * size, at + Vector2.from_angle(rot + 2.3) * size * 0.8, at + Vector2.from_angle(rot + 4.1) * size * 0.9])
			var shard_col:= c.lerp(Color(1.0, 0.8, 1.0), 0.35 + 0.4 * ks)
			draw_colored_polygon(tri, shard_col)
			var back:= _warp_path(from, maxf(0.0, ks - 0.06)) + Vector2.from_angle(spin - 0.4) * scatter
			draw_line(back, at, Color(1.0, 0.75, 1.0, 0.55 * (1.0 - ks * 0.5)), 2.0, true)
			if quality_level < 2 and i % 3 == 0: _glow(at, 10.0, Color(1.0, 0.6, 1.0, 0.5))
		# 3) UFO tractor beam catches the pieces
		if k > 0.55:
			var f:= (k - 0.55) / 0.45
			var top:= Vector2(sim.GIANT_UFO_POSITION.x, sim.GIANT_UFO_POSITION.y + 20.0)
			var cone:= PackedVector2Array([top + Vector2(-18, 0), top + Vector2(18, 0), drop + Vector2(46, 20), drop + Vector2(-46, 20)])
			draw_colored_polygon(cone, Color(0.55, 1.0, 0.95, 0.22 * f))
			draw_line(top, drop, Color(0.8, 1.0, 0.98, 0.6 * f), 3.0, true)
			_glow(drop, 40.0 * f, Color(0.6, 1.0, 0.95, 0.6 * f))
		var label_at:= _warp_path(from, k) + Vector2(0, -60.0)
		_label("%s 분해 → UFO 전송!" % str(ball.name), label_at, 16, Color(1.0, 0.85, 1.0, minf(1.0, (1.0 - k) * 3.0 + 0.3)))

const PLAYER_TAG_SIZE:= 17

func _draw_player_tag(text: String, bottom_center: Vector2, c: Color, trait_kind: String, done: bool) -> void:
	# v22: bigger, high-contrast player number badge (player colour pill + white number)
	var sz:= PLAYER_TAG_SIZE
	if not _label_widths.has(sz): _label_widths[sz] = {}
	var by_size: Dictionary = _label_widths[sz]
	if not by_size.has(text):
		if by_size.size() >= 192: by_size.clear()
		by_size[text] = FONT.get_string_size(text, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x
	var tw: float = by_size[text]
	var h:= float(sz) + 5.0
	var w:= tw + 12.0
	var rect:= Rect2(bottom_center.x - w * 0.5, bottom_center.y - h, w, h)
	var fill:= c.darkened(0.25)
	fill.a = 0.55 if done else 0.92
	_round(rect, fill, int(h * 0.5), Color(1, 1, 1, 0.85), 1)
	var baseline:= rect.position.y + h * 0.5 + float(sz) * 0.36
	draw_string_outline(FONT, Vector2(rect.position.x + 6.0, baseline), text, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, 3, Color(0.02, 0.03, 0.08, 0.75))
	draw_string(FONT, Vector2(rect.position.x + 6.0, baseline), text, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, Color.WHITE)
	if trait_kind != "":
		_draw_trait(trait_kind, Vector2(rect.end.x + 7.0, rect.position.y + h * 0.5), 0.8)

func _draw_preview(t: float) -> void:
	var n: int = sim.player_count
	for i in range(n):
		var row: int = i / 15
		var col: int = i % 15
		var row_n: int = mini(15, n - row * 15)
		var x: float = clampf(sim.state.dropX - (row_n - 1) * 19 / 2.0 + col * 19, 90, 370)
		var p:= Vector2(x, 30 + row * 19)
		var c: Color = sim.player_color(i, n)
		_glow(p, 20, Color(c, 0.2))
		draw_circle(p, 8.5, Color(c, 0.8)); draw_circle(p + Vector2(-2, -3), 2, Color(1, 1, 1, 0.65))
	var p:= Vector2(sim.state.dropX, 107)
	draw_polyline(PackedVector2Array([p + Vector2(-5, -5), p, p + Vector2(5, -5)]), Color(0.85, 0.97, 1, 0.6 + 0.2 * sin(t * 3)), 2, true)
	_label("터치해서 출발 위치 선택", Vector2(230, 90), 11, Color("c3b6d5"))

func _draw_skills(t: float) -> void:
	skill_fx.draw_effects(self, sim, t, quality_level)

func _draw_actors(t: float) -> void:
	var e = sim.events
	for index in range(e.walkers.size()):
		var w: Dictionary = e.walkers[index]
		var p:= get_actor_position("walkers", w, index)
		if not _visible(p): continue
		var stride: float = sin(get_actor_time("walkers", w, index) * 12) * 3
		draw_line(p + Vector2(-3, 4), p + Vector2(-3 + stride, 11), Color("72cfb4"), 2, true)
		draw_line(p + Vector2(3, 4), p + Vector2(3 - stride, 11), Color("72cfb4"), 2, true)
		_ellipse(p, Vector2(7, 8), Color("3e987e"))
		draw_colored_polygon(PackedVector2Array([p + Vector2(-9, -5), p + Vector2(9, -5), p + Vector2(0, -16)]), Color("86d2a0"))
		draw_circle(p + Vector2(3 * w.dir, -1), 2.4, WHITE)
		draw_circle(p + Vector2(3.5 * w.dir, -1), 1, INK)
	if e.healer != null and not e.healer.is_empty():
		var p:= get_actor_position("healer", e.healer, 0)
		if _visible(p):
			_glow(p, 23, Color(0.35, 1, 0.62, 0.3))
			_ellipse(p, Vector2(8, 10), Color("e7f7f2"))
			draw_rect(Rect2(p + Vector2(-2, -7), Vector2(4, 11)), Color("df668e"))
			draw_rect(Rect2(p + Vector2(-5, -4), Vector2(10, 4)), Color("df668e"))
	if e.mole != null and not e.mole.is_empty():
		var m: Dictionary = e.mole
		var timer:= get_actor_time("mole", m, 0)
		var s: float = clampf(timer / 0.3, 0, 1) if m.state == "rise" else 1 - clampf(timer / 0.3, 0, 1) if m.state == "sink" else 1.0
		var p:= Vector2(m.x, m.y)
		if _visible(p):
			_ellipse(p + Vector2(0, 3), Vector2(11, 4), Color("251f38"))
			_ellipse(p + Vector2(0, -3 * s), Vector2(8, 9 * s), Color("b3877b"))
			draw_circle(p + Vector2(0, -8 * s), 2, Color("ffd4b5"))
			draw_circle(p + Vector2(-4, -4 * s), 1.5, INK); draw_circle(p + Vector2(4, -4 * s), 1.5, INK)
	for index in range(e.missiles.size()):
		var m: Dictionary = e.missiles[index]
		var p:= get_actor_position("missiles", m, index)
		if not _visible(p): continue
		_glow(p + Vector2(0, 12), 22, Color(1, 0.37, 0.17, 0.45))
		draw_colored_polygon(PackedVector2Array([p + Vector2(-3, 5), p + Vector2(0, 21 + sin(t * 40 + m.x) * 5), p + Vector2(3, 5)]), Color("ffc875"))
		draw_colored_polygon(PackedVector2Array([p + Vector2(0, -9), p + Vector2(5, 7), p + Vector2(-5, 7)]), Color("f58f80"))
		draw_line(p + Vector2(0, -4), p + Vector2(0, 5), WHITE, 1.5, true)

func _draw_belcats(t: float) -> void:
	var e = sim.events
	_belcat(Vector2(356, 650), 0.5, t, e.belcatAnimA, 0)
	_belcat(Vector2(438, 1442), 0.44, t + 1.4, e.belcatAnimB, 1)
	for index in range(e.sentries.size()):
		var c: Dictionary = e.sentries[index]
		_belcat(Vector2(c.x, c.y), 0.5, t + c.phase, c.anim, 2 + index)
	for index in range(e.verticalSentries.size()):
		var c: Dictionary = e.verticalSentries[index]
		_belcat(Vector2(c.x, c.y), 0.5, t + c.phase, c.anim, 2 + e.sentries.size() + index)
	if e.goalBelcatEvent.active:
		var pos: Dictionary = e.goal_belcat_pos()
		var p:= Vector2(pos.x, pos.y)
		var firing: bool = e.goalBelcatEvent.shotT > 0
		_belcat(p, 1.44, t + 3.3, 0.5 if firing else 0.0, 16)
		_label("보스 레이저!" if firing else "BOSS · 벨켓", p + Vector2(-6, -94), 12, Color("ffc4ee"))
		if firing or (e.goalBelcatEvent.t >= 4.2 and e.goalBelcatEvent.shotTimer < 1.2):
			var beam: Dictionary = e.goal_belcat_beam()
			_beam(Vector2(beam.sx, beam.sy), Vector2(beam.ex, beam.ey), firing, t, 18)

	if e.leftBelcatEvent.active:
		var pos: Dictionary = e.left_belcat_pos()
		var p:= Vector2(pos.x, pos.y)
		var firing: bool = sim.state.mode == "RACING" and e.leftBelcatEvent.shotT > 0.0
		_belcat(p, 1.44, t + 5.1, 0.5 if firing else 0.0, 17)
		if _visible(p, 130):
			_label("왼쪽 보스 레이저!" if firing else "BOSS · 벨켓", p + Vector2(0, -94), 12, Color("ffc4ee"))
		if sim.state.mode == "RACING" and (firing or (e.leftBelcatEvent.t >= 4.2 and e.leftBelcatEvent.shotTimer < 1.2)):
			var beam: Dictionary = e.left_belcat_beam()
			var a:= Vector2(beam.sx, beam.sy)
			var b:= Vector2(beam.ex, beam.ey)
			if Rect2(a, Vector2.ZERO).expand(b).grow(40.0).intersects(Rect2(view_camera, world_view_size)):
				_beam(a, b, firing, t, 18)

func _belcat(p: Vector2, s: float, t: float, anim: float, actor_slot: int = 0) -> void:
	if not _visible(p, 110): return
	p += Vector2(0, sin(t * 2.8) * 4)
	var target:= p + Vector2(0, 100)
	var distance: float = INF
	for b in sim.balls:
		if b.landed: continue
		var bp:= get_ball_position(b)
		if p.distance_squared_to(bp) < distance: distance = p.distance_squared_to(bp); target = bp
	var aim:= (target - p).normalized()
	var charge: float = maxf(0, sin((1 - anim / 0.85) * PI)) if anim > 0 else 0.0
	_glow(p, 64 * s, Color(0.85, 0.21, 1, 0.33 + charge * 0.3))


	_ensure_ribbon_material()
	_ribbon_states[actor_slot] = Vector4(t, charge, s, 0)
	_ribbon_material.set_shader_parameter("ribbon_states", _ribbon_states)
	draw_mesh(_ribbon_mesh(actor_slot, s), null, Transform2D(0, Vector2.ONE * s, 0, p))
	_ribbon_draws += 1


	var final_start:= p + Vector2(14, 15) * s
	var final_mid1:= p + Vector2(46 + charge * 8, -35 + sin(t * 3 + 4) * 12) * s
	var final_mid2:= p + Vector2(13, 50 + cos(t * 2 + 4) * 12) * s
	var final_end:= p + Vector2(40 + 9 * sin(t * 3 + 4), 22 + 20 * cos(t * 2.5 + 4)) * s
	for sample in range(17):
		_curve_points[sample] = final_start.bezier_interpolate(final_mid1, final_mid2, final_end, sample / 16.0)
	_ensure_belcat_body_mesh()


	draw_mesh(_belcat_body_mesh, null, Transform2D(0, Vector2.ONE * s, 0, p))
	if charge > 0:
		draw_arc(p + aim * 23 * s, (5 + charge * 12) * s, 0, TAU, 36, Color(1, 0.62, 1, charge), 2 * s, true)

func _beam(a: Vector2, b: Vector2, active: bool, t: float, width: float = 12) -> void:
	# v23 laser effect: charge swirl -> layered flickering beam with energy waves, sparks and impact flare
	var hot:= Color("ff6fe0")
	var core:= Color("fff3fd")
	var dir:= (b - a).normalized()
	var side:= Vector2(- dir.y, dir.x)
	var length:= a.distance_to(b)
	if not active:
		# aiming line + energy gathering at the source
		draw_line(a, b, Color(hot, 0.07), width * 1.6, true)
		draw_dashed_line(a, b, Color(1, 0.75, 0.97, 0.55), 1.4, 9, true)
		var gather:= fposmod(t * 1.8, 1.0)
		for i in range(10):
			var ang:= TAU * i / 10.0 + t * 5.0
			var r:= (1.0 - fposmod(gather + i * 0.1, 1.0)) * width * 3.2
			draw_circle(a + Vector2(cos(ang), sin(ang)) * r, 2.0, Color(core, 0.85))
		draw_arc(a, width * (0.9 + 0.35 * sin(t * 20.0)), 0, TAU, 28, Color(hot, 0.9), 2.0, true)
		_glow(a, width * 2.6, Color(hot, 0.7))
		return
	var flick:= 1.0 + 0.16 * sin(t * 47.0) + 0.08 * sin(t * 83.0)
	draw_line(a, b, Color(hot, 0.10), width * 3.2 * flick, true)
	draw_line(a, b, Color(hot, 0.28), width * 1.9 * flick, true)
	draw_line(a, b, Color(hot, 0.85), width * flick, true)
	draw_line(a, b, core, maxf(3.0, width * 0.38) * flick, true)
	# two twisting energy strands around the core
	var steps:= clampi(int(length / 14.0), 6, 60)
	for strand in range(2):
		var pts:= PackedVector2Array()
		var phase:= t * 14.0 + strand * PI
		for i in range(steps + 1):
			var k:= float(i) / steps
			var wobble:= sin(k * length * 0.045 - phase) * width * 0.55
			pts.append(a.lerp(b, k) + side * wobble)
		draw_polyline(pts, Color(1, 0.86, 0.99, 0.75), 1.6, true)
	# sparks flying off the beam
	for i in range(10):
		var k:= fposmod(t * 1.7 + i * 0.137, 1.0)
		var off:= sin(i * 12.9898 + floor(t * 9.0)) * width * 0.9
		var sp:= a.lerp(b, k) + side * off
		draw_line(sp, sp + dir * 7.0 + side * off * 0.25, Color(core, 0.9), 1.6, true)
	# muzzle and impact flares
	var pulse:= 0.75 + 0.25 * sin(t * 31.0)
	_glow(a, width * 3.4 * pulse, Color(hot, 0.95))
	draw_circle(a, width * 0.75 * pulse, core)
	_glow(b, width * 2.6 * pulse, Color(hot, 0.8))
	for i in range(6):
		var ang:= TAU * i / 6.0 + t * 3.0
		draw_line(b, b + Vector2(cos(ang), sin(ang)) * width * 1.4 * pulse, Color(core, 0.7), 1.5, true)

func _draw_projectiles(t: float) -> void:
	var e = sim.events
	for index in range(e.projectiles.size()):
		var q: Dictionary = e.projectiles[index]
		var p:= get_actor_position("projectiles", q, index)
		if not _visible(p): continue
		var c:= Color("ffae64") if q.type == "fire" else Color("e19aff")
		_glow(p, 24, Color(c, 0.8))
		draw_circle(p, 6, c); draw_circle(p - Vector2(1, 1), 2.5, WHITE)
		draw_arc(p, 10, t * 6, t * 6 + 4, 24, Color(c, 0.7), 1.2, true)
	if e.laser != null and not e.laser.is_empty():
		var l: Dictionary = e.laser
		var a:= Vector2(l.x, l.y)
		_beam(a, a + Vector2(cos(l.angle), sin(l.angle)) * 650, l.age >= 0.55, t)

func _prepare_particle_draws() -> void:
	_particle_draw_budget = 160 if quality_level == 0 else 96 if quality_level == 1 else 48
	_particle_scan_budget = PARTICLE_SCAN_LIMITS[clampi(quality_level, 0, 2)]
	_particle_regular_count = 0
	_particle_cue_count = 0
	_particles_drawn = 0
	_particle_cues_drawn = 0
	_particle_candidate_count = mini(sim.particles.size(), _particle_scan_budget)


	var recent:= _particle_candidate_count if sim.particles.size() <= _particle_scan_budget else _particle_scan_budget / 2
	for i in range(recent): _particle_candidates[i] = sim.particles.size() - 1 - i
	var older_count:= _particle_candidate_count - recent
	var older_total: int = sim.particles.size() - recent
	for i in range(older_count):
		_particle_candidates[recent + i] = older_total - 1 - int((i + 0.5) * older_total / older_count)
	var regular_total:= 0
	for candidate in range(_particle_candidate_count):
		var i:= _particle_candidates[candidate]
		var q: Dictionary = sim.particles[i]
		if not _visible(Vector2(q.x, q.y), 120): continue
		if q.get("flash", false) or q.get("ring", false):
			if _particle_cue_count < _particle_draw_budget:
				_particle_cue_indices[_particle_cue_count] = i
				_particle_cue_count += 1
		else:
			regular_total += 1
	var regular_budget:= mini(regular_total, _particle_draw_budget - _particle_cue_count)
	if regular_budget == 0: return
	var spacing:= float(regular_total) / regular_budget
	var next_sample:= spacing * 0.5
	var ordinal:= 0
	for candidate in range(_particle_candidate_count):
		var i:= _particle_candidates[candidate]
		var q: Dictionary = sim.particles[i]
		if q.get("flash", false) or q.get("ring", false) or not _visible(Vector2(q.x, q.y), 120): continue
		if ordinal + 0.5 >= next_sample and _particle_regular_count < regular_budget:
			_particle_regular_indices[_particle_regular_count] = i
			_particle_regular_count += 1
			next_sample += spacing
		ordinal += 1

func _draw_particles(top: bool) -> void:
	if not top: _prepare_particle_draws()
	for selection in range(2):
		var selected:= _particle_regular_indices if selection == 0 else _particle_cue_indices
		var count:= _particle_regular_count if selection == 0 else _particle_cue_count
		for i in range(count):
			var q: Dictionary = sim.particles[selected[i]]
			if bool(q.get("top", false)) != top: continue
			var p:= get_particle_position(q)
			var age:= get_particle_age(q)
			var c: Color = q.c
			c.a *= 1 - clampf(age / q.life, 0, 1)
			if q.get("flash", false): _glow(p, q.r * (1 + age / q.life), c)
			elif q.get("ring", false): draw_arc(p, q.r + age / q.life * (46 if top else 30), 0, TAU, 32 if quality_level > 0 else 48, c, 2 + c.a * 4, true)
			elif q.get("chip", false): draw_mesh(_chip_fragment_mesh(), null, Transform2D(float(q.get("angle", 0.0)) + age * 5.0, Vector2.ONE * float(q.get("size", 2.0)), 0, p), c)
			else: draw_circle(p, 2.0, c)
			_particles_drawn += 1
			if selection == 1: _particle_cues_drawn += 1

var _goal_render:= 0.0
const EXT_FILL:= Color("4d4d6b")
const EXT_RAIL:= Color("d9b6ee")

func _ext_partial(length: float) -> PackedVector2Array:
	# the extension path cut at `length` (for the growing animation)
	var path: PackedVector2Array = sim.ext_centerline()
	var out:= PackedVector2Array()
	if path.size() < 2: return out
	out.append(path[0])
	var left:= length
	for i in range(path.size() - 1):
		var seg:= path[i].distance_to(path[i + 1])
		if left >= seg:
			out.append(path[i + 1]); left -= seg
		else:
			out.append(path[i].lerp(path[i + 1], maxf(0.0, left) / seg)); break
	return out

func _draw_ext_tube(line: PackedVector2Array, t: float) -> void:
	# same look as the main tube, so the new piece reads as the track being extruded
	var half: float = sim.TUBE_HALF
	var render_ms:= get_render_time_ms()
	var count:= line.size()
	var top:= PackedVector2Array(); top.resize(count)
	var bot:= PackedVector2Array(); bot.resize(count)
	for i in range(count):
		var a:= line[maxi(0, i - 1)]
		var b:= line[mini(count - 1, i + 1)]
		var tan:= (b - a).normalized()
		var n:= Vector2(- tan.y, tan.x)
		var c:= line[i]
		# blend into the old tube's moving walls where they meet
		var blend:= clampf((sim.GOAL_X + 40.0 - c.x) / 160.0, 0.0, 1.0) if absf(c.y - sim.HORIZ_CY) < 2.0 else 0.0
		var wave: float = (sim.tube_wave(c.x, render_ms) + sim.horizontal_shake_offset(c.x, render_ms)) * blend
		top[i] = c + Vector2(0, wave) + n * half
		bot[i] = c + Vector2(0, wave) - n * half
	var poly:= PackedVector2Array(top)
	for i in range(count - 1, -1, -1): poly.append(bot[i])
	var tris:= Geometry2D.triangulate_polygon(poly)
	if tris.is_empty():
		for i in range(count - 1):
			draw_colored_polygon(PackedVector2Array([top[i], top[i + 1], bot[i + 1], bot[i]]), EXT_FILL)
	else:
		draw_colored_polygon(poly, EXT_FILL)
	for edge in [top, bot]:
		draw_polyline(edge, Color(0.8, 0.6, 1.0, 0.22), 9.0, true)
		draw_polyline(edge, EXT_RAIL, 3.0, true)
	# rail markers like the main tube
	var acc:= 0.0
	for i in range(count - 1):
		var seg:= line[i].distance_to(line[i + 1])
		var k:= fposmod(-acc, 70.0)
		while k < seg:
			var u:= k / seg
			var dir:= (line[i + 1] - line[i]).normalized()
			for e in [top, bot]:
				var at: Vector2 = e[i].lerp(e[i + 1], u)
				var col:= Color("f3c46b") if int((acc + k) / 70.0) % 2 == 0 else Color("7fe3ff")
				draw_line(at - dir * 6.0, at + dir * 6.0, col, 3.0)
			k += 70.0
		acc += seg

func _draw_finish_gate(at: Vector2, dir: Vector2, t: float) -> void:
	var side:= Vector2(- dir.y, dir.x)
	var half: float = sim.TUBE_HALF
	for i in range(10):
		for j in range(2):
			var a:= at - side * half + side * (2.0 * half) * (i / 10.0) + dir * (j * 8.0 - 8.0)
			var quad:= PackedVector2Array([a, a + dir * 8.0, a + dir * 8.0 + side * (2.0 * half / 10.0 + 0.3), a + side * (2.0 * half / 10.0 + 0.3)])
			draw_colored_polygon(quad, WHITE if (i + j) % 2 else Color("241b37"))
	_glow(at + dir * 30.0, 70, Color(1, 0.75, 0.3, 0.25))
	_label("FINISH", at - side * (half + 16.0) * (1.0 if absf(dir.x) > 0.5 else 0.0) + Vector2(0, -half - 14.0 if absf(dir.x) > 0.5 else 0.0) + (Vector2(half + 40.0, 0) if absf(dir.y) > 0.5 else Vector2.ZERO), 15, GOLD)

func _draw_finish(t: float) -> void:
	if not sim.has_extension():
		var fx:= float(sim.FINISH_X)
		if not _visible(Vector2(fx, 1530), 150): return
		var b:= _draw_horizontal_bounds(fx, get_render_time_ms())
		for i in range(10):
			for j in range(2):
				draw_rect(Rect2(fx - 8 + j * 8, b.x + i * (b.y - b.x) / 10, 8, (b.y - b.x) / 10 + 0.3), WHITE if (i + j) % 2 else Color("241b37"))
		draw_rect(Rect2(fx + 8, b.x, 92, b.y - b.x), Color(1, 0.78, 0.38, 0.09))
		_glow(Vector2(fx + 50, 1530), 70, Color(1, 0.75, 0.3, 0.2))
		_label("FINISH", Vector2(fx, b.x - 14), 15, GOLD)
		return
	var shown:= _ext_partial(_goal_render)
	if shown.size() < 2: return
	_draw_ext_tube(shown, t)
	var half: float = sim.TUBE_HALF
	var end:= shown[shown.size() - 1]
	var dir:= (end - shown[shown.size() - 2]).normalized()
	var growing: bool = float(sim.finish_extra) - _goal_render > 1.0
	var since: float = float(sim.state.elapsed) - float(sim.extend_at)
	if growing or since < 1.8:
		var fade:= 1.0 if growing else clampf(1.0 - (since - 0.9) / 0.9, 0.0, 1.0)
		var seg_start:= shown[maxi(0, shown.size() - 4)]
		var tip_side:= Vector2(- dir.y, dir.x)
		# glowing extrude face at the growing tip
		draw_line(end + tip_side * (half + 6.0), end - tip_side * (half + 6.0), Color(1.0, 0.9, 0.55, 0.95 * fade), 6.0, true)
		for i in range(6):
			var sp:= end + tip_side * (half * (i / 2.5 - 1.0)) + dir * fposmod(t * 140.0 + i * 13.0, 40.0)
			draw_circle(sp, 2.2, Color(1.0, 0.95, 0.7, fade))
		for i in range(4):
			var k:= fposmod(t * 1.6 + i * 0.25, 1.0)
			var at:= seg_start.lerp(end, k)
			var side:= Vector2(- dir.y, dir.x)
			draw_polyline(PackedVector2Array([at - dir * 8.0 + side * 14.0, at + dir * 8.0, at - dir * 8.0 - side * 14.0]), Color(1.0, 0.92, 0.55, 0.95 * fade), 4.0, true)
		_glow(end, 150, Color(1.0, 0.75, 0.3, 0.5 * fade))
		draw_arc(end, 30.0 + fposmod(t * 90.0, 70.0), 0, TAU, 40, Color(1.0, 0.85, 0.45, fade * 0.8), 3.0, true)
		_label("골 지점 연장! +%dm" % int(float(sim.EXTEND_STEP) / 10.0), end + Vector2(0, - half - 50.0), 20, Color(1.0, 0.88, 0.5, fade))
	_draw_finish_gate(end - dir * 40.0, dir, t)

func _draw_navigation(t: float) -> void:
	if sim.state.mode == "PLACEMENT" and sim.state.selected != null:
		var hint_w:= 298.0
		_round(Rect2((world_view_size.x - hint_w) * 0.5, world_view_size.y - 85, hint_w, 35), Color(0.05, 0.11, 0.19, 0.93), 10, Color("5aacac"))
		_label("트랙을 터치해 장애물을 배치하세요", Vector2(world_view_size.x * 0.5, world_view_size.y - 62), 12, Color("c1ffed"))
	_draw_minimap(t)


# ---- v22 minimap -------------------------------------------------------
const MINIMAP_W:= 132.0
const MINIMAP_PAD:= 6.0
var _minimap_world:= Rect2()
var _minimap_extra:= -1.0
var _minimap_course:= -1
var _minimap_scale:= 1.0
var _minimap_outline:= PackedVector2Array()
var _minimap_center:= PackedVector2Array()

func _build_minimap() -> void:
	_minimap_course = sim.course_index
	var inner_w:= MINIMAP_W - MINIMAP_PAD * 2.0
	_minimap_extra = float(sim.finish_extra)
	var world_rect:= Rect2(sim.PLAY_L - 24.0, 0.0, sim.GOAL_X + 30.0 - (sim.PLAY_L - 24.0), sim.HORIZ_CY + sim.TUBE_HALF + 24.0)
	for v in sim.ext_path: world_rect = world_rect.expand(v + Vector2(70, 70)).expand(v - Vector2(0, 70))
	_minimap_world = world_rect
	_minimap_scale = minf(inner_w / _minimap_world.size.x, 150.0 / _minimap_world.size.y)
	var left:= PackedVector2Array()
	var right:= PackedVector2Array()
	var y:= 0.0
	while y <= sim.ELBOW_START_Y:
		var half: float = sim.funnel_rest_half(y)
		left.append(Vector2(sim.CX - half, y))
		right.append(Vector2(sim.CX + half, y))
		y += 30.0
	# elbow: outer edge arcs around the left/bottom, inner edge around the corner
	var outer_r: float = sim.ELBOW_R + sim.TUBE_HALF
	var inner_r: float = maxf(4.0, sim.ELBOW_R - sim.TUBE_HALF)
	for i in range(1, 9):
		var a:= PI - (PI * 0.5) * float(i) / 8.0
		left.append(Vector2(sim.ELBOW_CX, sim.ELBOW_CY) + Vector2(cos(a), - sin(a) * -1.0) * outer_r)
	for i in range(1, 9):
		var a:= PI - (PI * 0.5) * float(i) / 8.0
		right.append(Vector2(sim.ELBOW_CX, sim.ELBOW_CY) + Vector2(cos(a), sin(a)) * inner_r)
	left.append(Vector2(sim.GOAL_X, sim.HORIZ_CY + sim.TUBE_HALF))
	right.append(Vector2(sim.GOAL_X, sim.HORIZ_CY - sim.TUBE_HALF))
	var outline:= PackedVector2Array()
	for v in left: outline.append(v)
	for i in range(right.size() - 1, -1, -1): outline.append(right[i])
	outline.append(left[0])
	_minimap_outline = outline
	var center:= PackedVector2Array()
	y = 0.0
	while y <= sim.ELBOW_START_Y:
		center.append(Vector2(sim.CX, y))
		y += 60.0
	for i in range(1, 9):
		var a:= PI - (PI * 0.5) * float(i) / 8.0
		center.append(Vector2(sim.ELBOW_CX, sim.ELBOW_CY) + Vector2(cos(a), sin(a)) * sim.ELBOW_R)
	center.append(Vector2(sim.FINISH_X, sim.HORIZ_CY))
	_minimap_center = center

const MINIMAP_PEEK_SECONDS:= 2.0
var _peek_time:= 0.0
var _peek_weight:= 0.0
var _peek_target:= Vector2.ZERO
var _peek_follow_id:= -1
var _last_fox_hit:= -1.0
var _last_extend_seen:= -100.0

func _start_minimap_peek(view_point: Vector2) -> void:
	# tap on the minimap: look at that spot for 2 seconds, then glide back to the automatic camera
	var rect:= minimap_rect()
	var origin:= rect.position + Vector2(MINIMAP_PAD, MINIMAP_PAD)
	var world:= _minimap_world.position + (view_point - origin) / _minimap_scale
	world.x = clampf(world.x, 0.0, float(sim.world_w()))
	world.y = clampf(world.y, 0.0, float(sim.world_h()))
	_peek_target = world
	_peek_follow_id = -1
	_peek_time = MINIMAP_PEEK_SECONDS

func is_minimap_peeking() -> bool:
	return _peek_weight > 0.001

func _minimap_point(origin: Vector2, world: Vector2) -> Vector2:
	return origin + (world - _minimap_world.position) * _minimap_scale

func minimap_rect() -> Rect2:
	if _minimap_outline.is_empty(): _build_minimap()
	var h:= MINIMAP_PAD * 2.0 + _minimap_world.size.y * _minimap_scale
	var top:= 56.0 if sim.state.mode != "PLACEMENT" else 10.0
	return Rect2(world_view_size.x - MINIMAP_W - 8.0, top, MINIMAP_W, h)

func _draw_minimap(t: float) -> void:
	if _minimap_course != sim.course_index or _minimap_outline.is_empty() or _minimap_extra != float(sim.finish_extra):
		_build_minimap()
	var rect:= minimap_rect()
	_round(rect, Color(0.02, 0.035, 0.09, 0.88), 10, Color("67e6ee"), 2)
	_label("MAP", rect.position + Vector2(MINIMAP_W - 22.0, 16.0), 10, Color("67e6ee"))
	var origin:= rect.position + Vector2(MINIMAP_PAD, MINIMAP_PAD)
	var pts:= PackedVector2Array()
	for v in _minimap_outline: pts.append(_minimap_point(origin, v))
	draw_colored_polygon(pts, Color("3a3160"))
	draw_polyline(pts, Color("d7a3e8"), 1.4, true)
	# finish line
	var fdir: Vector2 = sim.ext_end_dir()
	var fside:= Vector2(- fdir.y, fdir.x)
	var fend: Vector2 = sim.ext_end()
	if sim.has_extension():
		var mp:= PackedVector2Array()
		for v in sim.ext_path: mp.append(_minimap_point(origin, v))
		draw_polyline(mp, Color("d7a3e8"), maxf(2.0, sim.TUBE_HALF * 2.0 * _minimap_scale + 1.4), true)
		draw_polyline(mp, Color("3a3160"), maxf(1.0, sim.TUBE_HALF * 2.0 * _minimap_scale - 0.6), true)
	var f0:= _minimap_point(origin, fend - fside * sim.TUBE_HALF)
	var f1:= _minimap_point(origin, fend + fside * sim.TUBE_HALF)
	if float(sim.state.elapsed) - float(sim.extend_at) < 1.8:
		var pulse:= 0.5 + 0.5 * sin(t * 20.0)
		draw_circle((f0 + f1) * 0.5, 5.0 + pulse * 3.0, Color(1.0, 0.85, 0.4, 0.85))
	draw_line(f0 + Vector2(0, -3), f1 + Vector2(0, 3), Color.WHITE, 2.0)
	# current camera view
	var cam:= Rect2(view_camera, world_view_size)
	var cam_rect:= Rect2(_minimap_point(origin, cam.position), cam.size * _minimap_scale)
	cam_rect = cam_rect.intersection(rect.grow(-2))
	if cam_rect.has_area():
		draw_rect(cam_rect, Color(0.62, 0.95, 1.0, 0.10))
		draw_rect(cam_rect, Color(0.62, 0.95, 1.0, 0.55), false, 1.0)
	if _peek_time > 0.0:
		var pp:= _minimap_point(origin, _peek_target)
		draw_arc(pp, 7.0, 0, TAU, 24, Color("ffe08a"), 1.6, true)
		var bar_w:= (MINIMAP_W - 16.0) * (_peek_time / MINIMAP_PEEK_SECONDS)
		draw_rect(Rect2(rect.position.x + 8.0, rect.end.y - 5.0, bar_w, 2.5), Color("ffe08a"))
	if sim.balls.is_empty():
		return
	# racers: finished ones dim, others coloured; leader drawn last and larger
	var leader: Dictionary = {}
	var leader_score:= -INF
	for b in sim.balls:
		if b.recorded: continue
		var score: float = minimap_progress(b)
		if score > leader_score:
			leader_score = score
			leader = b
	for b in sim.balls:
		if b == leader: continue
		var p:= _minimap_point(origin, get_ball_position(b))
		p = p.clamp(rect.position + Vector2(3, 3), rect.end - Vector2(3, 3))
		var c: Color = b.color
		if b.recorded: c = Color(c, 0.35)
		draw_circle(p, 4.0, Color(0.02, 0.03, 0.08, 0.9))
		draw_circle(p, 3.0, c)
	if not leader.is_empty():
		var lp:= _minimap_point(origin, get_ball_position(leader))
		lp = lp.clamp(rect.position + Vector2(4, 4), rect.end - Vector2(4, 4))
		var pulse:= 0.5 + 0.5 * sin(t * 6.0)
		draw_arc(lp, 5.5 + pulse * 1.5, 0, TAU, 20, Color(1, 0.86, 0.55, 0.9), 1.4, true)
		draw_circle(lp, 3.8, Color(0.02, 0.03, 0.08, 0.95))
		draw_circle(lp, 3.0, leader.color)
		_label(str(leader.name), Vector2(lp.x, lp.y - 8), 11, GOLD)

func minimap_progress(b: Dictionary) -> float:
	# distance travelled along the L-shaped course
	var vertical:= float(sim.ELBOW_START_Y)
	if b.zone == "ext":
		return vertical + sim.ELBOW_R * PI * 0.5 + (sim.FINISH_X - sim.HORIZ_START_X) + float(sim.ext_project(Vector2(b.x, b.y)).along)
	if b.zone == "horizontal" or float(b.x) > sim.HORIZ_START_X + 2.0 and float(b.y) > sim.ELBOW_START_Y:
		return vertical + sim.ELBOW_R * PI * 0.5 + (float(b.x) - sim.HORIZ_START_X)
	if b.zone == "elbow":
		var d: Vector2 = Vector2(b.x, b.y) - Vector2(sim.ELBOW_CX, sim.ELBOW_CY)
		var a: float = clampf(PI - atan2(d.y, d.x), 0.0, PI * 0.5)
		return vertical + sim.ELBOW_R * (PI * 0.5 - a) * 1.0
	return float(b.y)


func _sync_retained_track(strip: TrackStrip) -> void:


	if strip.retained_mesh == null:
		var points:= strip.points.duplicate()
		points.append_array(strip.rail_points)
		var colors:= strip.colors.duplicate()
		colors.append_array(strip.rail_colors)
		var indices:= strip.indices.duplicate()
		for index in strip.rail_indices: indices.append(index + strip.points.size())
		var arrays:= []
		arrays.resize(Mesh.ARRAY_MAX)
		arrays[Mesh.ARRAY_VERTEX] = points
		arrays[Mesh.ARRAY_COLOR] = colors
		arrays[Mesh.ARRAY_INDEX] = indices
		strip.retained_mesh = ArrayMesh.new()
		strip.retained_mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays, [], {}, Mesh.ARRAY_FLAG_USE_DYNAMIC_UPDATE)
		strip.retained_mesh.custom_aabb = AABB(Vector3(strip.bounds.position.x, strip.bounds.position.y, -1), Vector3(strip.bounds.size.x, strip.bounds.size.y, 2))
		return
	var vertex_stride:= RenderingServer.mesh_surface_get_format_vertex_stride(strip.retained_mesh.surface_get_format(0), strip.retained_mesh.surface_get_array_len(0))
	assert(vertex_stride == 8, "Retained 2D track upload expects two float32 coordinates per vertex")
	var floor_bytes:= strip.points.to_byte_array()
	var rail_bytes:= strip.rail_points.to_byte_array()
	strip.retained_mesh.surface_update_vertex_region(0, 0, floor_bytes)
	strip.retained_mesh.surface_update_vertex_region(0, strip.points.size() * vertex_stride, rail_bytes)
	strip.retained_updates += 1
	strip.retained_upload_bytes += floor_bytes.size() + rail_bytes.size()


func _ensure_ribbon_material() -> void:
	if _ribbon_material != null: return
	_ribbon_material = ShaderMaterial.new()
	_ribbon_material.shader = Ribbon.SHADER
	_ribbon_states.resize(Ribbon.MAX_ACTORS)
	_ribbon_states.fill(Vector4(0, 0, 0.5, 0))
	_ribbon_material.set_shader_parameter("ribbon_states", _ribbon_states)
	material = _ribbon_material


	for slot in range(18):
		_ribbon_mesh(slot, 0.44 if slot == 1 else 1.44 if slot >= 16 else 0.5)

func _ribbon_mesh(slot: int, scale: float) -> ArrayMesh:
	var key:= Vector2(slot, scale)
	if _shared_ribbon_meshes.has(key): return _shared_ribbon_meshes[key]
	var mesh: ArrayMesh = Ribbon.build_mesh(slot, scale)


	if _shared_ribbon_meshes.size() >= 96:
		_shared_ribbon_meshes.erase(_shared_ribbon_meshes.keys()[0])
	_shared_ribbon_meshes[key] = mesh
	return mesh


func worker_warning_state(render_ms: float = -1.0) -> Dictionary:
	var stamp: float = get_render_time_ms() if render_ms < 0.0 else render_ms
	var state: Dictionary = sim.worker_shake_state(stamp)
	var elapsed: float = sim.state.elapsed + (stamp - sim.time_ms) / 1000.0
	var remaining: float = state.next_trigger - elapsed
	return {"active": sim.state.mode == "RACING" and not state.active and remaining > 0.0 and remaining <= 0.8,
		"remaining": remaining, "progress": clampf(1.0 - remaining / 0.8, 0.0, 1.0)}

func _trait_mesh(kind: String) -> ArrayMesh:
	if _trait_meshes.has(kind): return _trait_meshes[kind]
	var shape:= StaticGeometry.new()
	shape.circle(Vector2.ZERO, 8.0, Color("071827"))
	var color:= Color("ffd083") if kind == "heavy" else (Color("92f2cd") if kind == "bouncy" else Color("b4c5ff"))
	if kind == "heavy":
		shape.polygon(PackedVector2Array([Vector2(-3, -3), Vector2(3, -3), Vector2(5, 4), Vector2(-5, 4)]), color, color, Rect2(-5, -3, 10, 7))
		shape.circle(Vector2(0, -4), 2.0, color)
		shape.circle(Vector2(0, -4), 0.9, Color("071827"))
	elif kind == "bouncy":
		for y in [-4.0, 0.0, 4.0]:
			shape.polygon(PackedVector2Array([Vector2(-5, y), Vector2(0, y - 2), Vector2(5, y), Vector2(0, y + 2)]), color, color, Rect2(-5, y - 2, 10, 4))
	elif kind == "small":
		shape.circle(Vector2.ZERO, 2.3, color)
		for side in [-1.0, 1.0]:
			shape.polygon(PackedVector2Array([Vector2(side * 7, -3), Vector2(side * 3.5, 0), Vector2(side * 7, 3)]), color, color, Rect2(-7, -3, 14, 6))
	_trait_meshes[kind] = shape.mesh()
	return _trait_meshes[kind]

func _draw_trait(kind: String, at: Vector2, scale: float = 1.0) -> void:
	if kind == "": return
	draw_mesh(_trait_mesh(kind), null, Transform2D(0, Vector2.ONE * scale, 0, at))

func _shortcut_geometry() -> Dictionary:
	if _shortcut_geometry_cache.is_empty(): _shortcut_geometry_cache = sim.shortcut_geometry()
	return _shortcut_geometry_cache

func shortcut_presentation() -> Dictionary:
	var gate: Dictionary = _shortcut_geometry()
	var gate_screen:= (Vector2(gate.center_x, gate.gate_y) - view_camera) * view_scale
	var end_screen:= (Vector2(gate.center_x, gate.chute_end_y) - view_camera) * view_scale
	var ahead:= false
	if sim.state.mode == "RACING" and gate_screen.y > size.y - 24.0:
		for ball in sim.balls:
			if not ball.recorded and not ball.landed and ball.zone == "vertical" and ball.y < gate.gate_y:
				ahead = true
				break
	return {"gate_screen": gate_screen, "end_screen": end_screen,
		"opening_pixels": float(gate.opening_width) * view_scale,
		"show_approach": sim.state.mode == "RACING" and ahead and gate_screen.y > size.y - 24.0 and view_camera.x < gate.center_x,
		"cue_rect": Rect2(12, maxf(72, size.y - 104), minf(250, size.x - 104), 44),
		"title_font_pixels": 20, "cue_font_pixels": 15}

func _ensure_shortcut_mesh() -> ArrayMesh:
	if _shortcut_mesh != null: return _shortcut_mesh
	var gate: Dictionary = _shortcut_geometry()
	var g:= StaticGeometry.new()
	var cyan:= Color("79ffdd")


	g.polygon(PackedVector2Array([Vector2(gate.opening_left, gate.gate_y + 4), Vector2(gate.opening_right, gate.gate_y + 4), Vector2(gate.chute_right - 4, gate.gate_y + 45), Vector2(gate.chute_right - 4, gate.chute_end_y + 6), Vector2(gate.chute_left + 4, gate.chute_end_y + 6), Vector2(gate.chute_left + 4, gate.gate_y + 45)]), Color(0.16, 0.91, 0.71, 0.32), Color(0.12, 0.77, 0.71, 0.12), Rect2(gate.chute_left, gate.gate_y, 88, 124))
	for solid in gate.rects:
		var rect:= Rect2(solid.x - solid.hw, solid.y - solid.hh, solid.hw * 2, solid.hh * 2)
		var color:= cyan if solid.shortcut == "gate" else Color("eab97e")
		g.rounded_rect(rect, 1.2, color, color.darkened(0.28))
		if solid.shortcut == "gate":

			for x in range(int(rect.position.x + 3), int(rect.end.x - 4), 9):
				g.polygon(PackedVector2Array([Vector2(x, rect.position.y), Vector2(x + 4, rect.position.y), Vector2(x + 1, rect.end.y), Vector2(x - 3, rect.end.y)]), Color("15544e"), Color("15544e"), rect)


	for side in [-1.0, 1.0]:
		var x: float = gate.center_x + side * gate.opening_width * 0.5
		g.rounded_rect(Rect2(x + (0 if side > 0 else -3), gate.gate_y - 11, 3, 22), 1, Color("fff0b5"), cyan)
	_shortcut_mesh = g.mesh()
	return _shortcut_mesh

func _draw_shortcut(t: float) -> void:
	if not sim.has_method("shortcut_geometry"): return
	var gate: Dictionary = _shortcut_geometry()
	var p:= Vector2(gate.center_x, gate.gate_y)
	if not _visible(p, 190.0): return
	draw_mesh(_ensure_shortcut_mesh(), null)
	var tint:= Color("79ffdd")


func shortcut_sign_layout() -> Dictionary:
	var gate: Dictionary = _shortcut_geometry()
	var entrance:= _world_offset + Vector2(gate.center_x, gate.gate_y) * view_scale
	var below:= entrance.y - 88.0 * view_scale < 80.0
	var sign:= Vector2(entrance.x, entrance.y + 135.0 * view_scale if below else entrance.y - 88.0 * view_scale)


	sign.y = clampf(sign.y, 80.0, maxf(80.0, size.y - 100.0))
	return {"center": sign, "below": below, "entrance": entrance,
		"visible": entrance.y >= -12.0 and entrance.y < size.y - 24.0 and entrance.x > 35.0 and entrance.x < size.x - 35.0}

func _draw_shortcut_sign(t: float) -> void:
	if sim == null or not sim.has_method("shortcut_geometry"): return
	var layout:= shortcut_sign_layout()
	if not layout.visible: return
	var sign: Vector2 = layout.center
	draw_set_transform(Vector2.ZERO)
	_round(Rect2(sign - Vector2(91, 23), Vector2(182, 46)), Color("0a302e"), 8, Color("79ffdd"))
	_label("지름길", sign + Vector2(-7, -1), 20, Color("bcffec"))
	_draw_shortcut_ui_arrow(sign + Vector2(47, -8), layout.below)
	_label("작거나 깎인 공의 좁은 통로", sign + Vector2(0, 16), 11, Color("e5fff5"))
	_restore_world(t)

func _draw_shortcut_ui_arrow(at: Vector2, up: bool) -> void:
	if _shortcut_arrow_mesh == null:
		var arrow:= StaticGeometry.new()
		arrow.rounded_rect(Rect2(-1.6, -8, 3.2, 10), 0.5, Color("aaffdf"), Color("aaffdf"))
		arrow.polygon(PackedVector2Array([Vector2(-6, 0), Vector2(6, 0), Vector2(0, 8)]), Color("aaffdf"), Color("aaffdf"), Rect2(-6, 0, 12, 8))
		_shortcut_arrow_mesh = arrow.mesh()
	draw_mesh(_shortcut_arrow_mesh, null, Transform2D(PI if up else 0.0, at))

func _draw_shortcut_cue() -> void:
	if sim == null or not sim.has_method("shortcut_geometry"): return
	var display:= shortcut_presentation()
	if not display.show_approach: return
	var box: Rect2 = display.cue_rect
	draw_set_transform(Vector2.ZERO)
	_round(box, Color("0a302e"), 8, Color("79ffdd"))
	_label("아래 중앙에 지름길", box.position + Vector2(12, 19), 15, Color("c4ffee"), false)
	_draw_shortcut_ui_arrow(box.position + Vector2(box.size.x - 18, 15), false)
	_label("작거나 깎인 공이 유리", box.position + Vector2(12, 35), 11, Color("d6f5e9"), false)
	draw_set_transform(view_origin, 0, Vector2.ONE * view_scale)

func _draw_overtake(t: float) -> void:
	if not sim.get("overtake_event") is Dictionary: return
	var event: Dictionary = sim.overtake_event
	if float(event.get("remaining", 0.0)) <= 0.0: return
	var ball = sim.ball_by_id(int(event.get("winner_id", -1)))
	if ball == null or ball.recorded or ball.landed: return
	var at:= get_ball_position(ball)
	if not _visible(at, 35.0): return
	var alpha: float = minf(1.0, float(event.remaining) * 2.0)
	draw_arc(at, ball.r + 9.0, - PI + t * 3, PI + t * 3, 20, Color(1, 0.84, 0.36, alpha), 2.0, true)
	_label("%s 추월!" % ball.name, at + Vector2(0, - ball.r - 36), 13, Color(1, 0.88, 0.5, alpha))

func _draw_boss_counter(t: float) -> void:
	if not sim.events.has_method("boss_counter_state"): return
	for side in ["left", "right"]:
		var boss: Dictionary = sim.events.leftBelcatEvent if side == "left" else sim.events.goalBelcatEvent
		var counter: Dictionary = sim.events.boss_counter_state(boss, side)
		var p: Vector2 = counter.position
		if not _visible(p, 70.0): continue
		if counter.active:
			_glow(p, 33.0, Color(0.44, 1, 0.83, 0.3))
			draw_arc(p, counter.radius, 0, TAU, 24, Color("83ffe0"), 2.0, true)
			draw_line(p + Vector2(-7, 0), p + Vector2(7, 0), Color("e4fff5"), 2, true)
			draw_line(p + Vector2(0, -7), p + Vector2(0, 7), Color("e4fff5"), 2, true)
			_label("반격!", p + Vector2(0, -28), 12, Color("bcffe8"))
		elif counter.stunned:
			_label("보스 기절", p + Vector2(0, -29), 12, Color("ffdf97"))
			for index in range(3):
				draw_circle(p + Vector2(cos(t * 5 + index * TAU / 3) * 19, -14 + sin(t * 5 + index * TAU / 3) * 5), 2.0, Color("ffe0a0"))

func _draw_race_legend(_t: float) -> void:
	if sim.state.mode != "RACING": return
	var y: float = world_view_size.y - 18.0

	var labels:= ["무거움", "탄력", "작음"]
	var kinds:= ["heavy", "bouncy", "small"]
	for index in range(3):
		var x:= 17.0 + index * 72.0
		_draw_trait(kinds[index], Vector2(x, y), 0.8)
		_label(labels[index], Vector2(x + 11, y + 4), 10, Color("bfd2e7"), false)
	if championship_round > 0:
		_label("%d / 3 · %s" % [championship_round, sim.COURSE_NAMES[sim.course_index]], Vector2(12, y - 20), 11, Color("b6f2e8"), false)
	var warning:= worker_warning_state()
	if warning.active and sim.state.cameraX > 20.0:
		_label("벽 흔들림 준비!", Vector2(world_view_size.x * 0.5, 68), 14, Color("ffd381"))
