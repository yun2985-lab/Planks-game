extends RefCounted


const Batch = preload("res://scripts/draw_batch.gd")
const SHADER = preload("res://scripts/belcat_ribbon.gdshader")
const MAX_ACTORS:= 32
const SAMPLE_COUNT:= 17
const LIMB_COUNT:= 5
const WIDTHS:= [9.0, 6.0, 1.6]
const TINTS:= [Color("321d4c"), Color("713b91"), Color("c580d6")]
const GEM:= [Vector2(0, -7), Vector2(4, 0), Vector2(0, 7), Vector2(-4, 0)]

static func build_mesh(actor_slot: int, scale: float = 1.0) -> ArrayMesh:
	var geometry:= build_geometry(actor_slot, scale)
	var mesh:= ArrayMesh.new()
	if geometry.is_empty():
		return mesh
	var arrays:= []
	arrays.resize(Mesh.ARRAY_MAX)
	arrays[Mesh.ARRAY_VERTEX] = geometry.points
	arrays[Mesh.ARRAY_COLOR] = geometry.colors
	arrays[Mesh.ARRAY_TEX_UV] = geometry.uvs
	arrays[Mesh.ARRAY_INDEX] = geometry.indices
	mesh.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arrays)


	mesh.custom_aabb = AABB(Vector3(-100, -100, -1), Vector3(200, 200, 2))
	return mesh

static func build_geometry(actor_slot: int, scale: float = 1.0) -> Dictionary:
	if actor_slot < 0 or actor_slot >= MAX_ACTORS or not is_finite(scale) or scale <= 0.0:
		return {}
	var batch:= Batch.new()
	var uvs:= PackedVector2Array()
	var topology: PackedInt32Array = batch._polyline_indices(SAMPLE_COUNT, true, false, "ribbon17")
	for limb in range(LIMB_COUNT):
		var code:= -1024.0 - float(actor_slot * 8 + limb)
		for layer in range(WIDTHS.size()):
			var encoded:= PackedVector2Array()
			var vertex_colors:= PackedColorArray()
			encoded.resize(76)
			vertex_colors.resize(76)
			vertex_colors.fill(Color(TINTS[layer], 0.0))
			var half: float = WIDTHS[layer] * 0.5
			for sample in range(SAMPLE_COUNT):
				for side in range(2):
					var offset: float = half if side == 0 else - half
					encoded[sample * 2 + side] = Vector2(sample, offset)
					encoded[34 + sample * 2 + side] = Vector2(sample, offset)
					vertex_colors[sample * 2 + side] = TINTS[layer]
			for side in range(2):
				var offset: float = half if side == 0 else - half
				encoded[68 + side] = Vector2(0, offset)
				encoded[70 + side] = Vector2(0, offset)
				encoded[72 + side] = Vector2(16, offset)
				encoded[74 + side] = Vector2(16, offset)
			batch.add_indexed(topology, encoded, vertex_colors)
			for vertex in range(76):
				var flag:= 0 if vertex < 34 else 1 if vertex < 68 else 2 if vertex < 70 else 3 if vertex < 72 else 4 if vertex < 74 else 5
				uvs.append(Vector2(code, flag))


		var gem:= Batch.new()
		gem.add_polygon(PackedVector2Array(GEM), Color("f9b3ee"))
		batch.add_indexed(gem.indices, gem.points, gem.colors)
		for vertex in range(gem.points.size()):
			uvs.append(Vector2(code, 16))
		gem.reset()
		var closed_gem:= PackedVector2Array(GEM)
		closed_gem.append(GEM[0])
		var scaled:= Transform2D(Vector2(scale, 0), Vector2(0, scale), Vector2.ZERO) * closed_gem
		gem.add_polyline(scaled, Color("ffda8f"), scale, true)
		var local:= Transform2D(Vector2(1.0 / scale, 0), Vector2(0, 1.0 / scale), Vector2.ZERO) * gem.points
		batch.add_indexed(gem.indices, local, gem.colors)
		for vertex in range(gem.points.size()):
			uvs.append(Vector2(code, 16))
	return {"points": batch.points, "colors": batch.colors, "indices": batch.indices, "uvs": uvs}

static func curve_point(sample: float, limb: int, t: float, charge: float) -> Vector2:
	var side:= 1.0 if limb % 2 == 0 else -1.0
	var a:= Vector2(side * 14.0, -9.0 + limb * 6.0)
	var b:= Vector2(side * (46.0 + charge * 8.0), -35.0 + sin(t * 3.0 + limb) * 12.0)
	var c:= Vector2(side * 13.0, 50.0 + cos(t * 2.0 + limb) * 12.0)
	var d:= Vector2(side * (40.0 + 9.0 * sin(t * 3.0 + limb)), 22.0 + 20.0 * cos(t * 2.5 + limb))
	var u:= sample / 16.0
	var v:= 1.0 - u
	return a * (v * v * v) + b * (3.0 * v * v * u) + c * (3.0 * v * u * u) + d * (u * u * u)

static func _safe_direction(delta: Vector2) -> Vector2:
	return delta.normalized() if delta.length_squared() > 1e-10 else Vector2.RIGHT

static func evaluate_vertex(encoded: Vector2, uv: Vector2, state: Vector4) -> Vector2:


	if uv.x >= -1000.0:
		return encoded
	var code:= int(round(- uv.x - 1024.0))
	var limb:= code % 8
	var flag:= int(round(uv.y))
	if flag == 16:
		return encoded + curve_point(16, limb, state.x, state.y)
	var sample:= encoded.x
	var position:= curve_point(sample, limb, state.x, state.y)
	var previous:= _safe_direction(position - curve_point(maxf(0.0, sample - 1.0), limb, state.x, state.y))
	var following:= _safe_direction(curve_point(minf(16.0, sample + 1.0), limb, state.x, state.y) - position)
	var offset: Vector2
	if sample < 0.5:
		previous = following
		offset = following.orthogonal()
	elif sample > 15.5:
		following = previous
		offset = previous.orthogonal()
	else:
		offset = Batch._miter(previous, following)
	var scale:= maxf(state.z, 1e-06)
	var feather:= 1.25 * minf(absf(encoded.y) * 2.0 * scale, 1.0) / scale
	var lateral:= encoded.y
	if flag == 1 or flag == 3 or flag == 5:
		lateral += signf(encoded.y) * feather
	position += offset * lateral
	if flag == 2 or flag == 3:
		position -= following * feather
	elif flag == 4 or flag == 5:
		position += previous * feather
	return position
