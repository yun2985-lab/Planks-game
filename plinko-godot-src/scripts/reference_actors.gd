extends RefCounted


const WORKER_SCALE:= 0.72
const WORKER_COLORS:= [Color("438fd2"), Color("e77e78"), Color("79984e"), Color("efb03d")]
const CREAM:= Color("fff0cf")
const STRAW:= Color("e9bc71")
const PURPLE:= Color("593066")
const GOLD:= Color("e7bb70")
const MAGENTA:= Color("c92da6")
const WORKER_SHOULDER_LEFT:= Vector2(-11.5, 5.0)
const WORKER_SHOULDER_RIGHT:= Vector2(11.5, 5.0)
static var _worker_meshes: Dictionary = {}
static var _worker_arms_meshes: Dictionary = {}
static var _worker_raised_arm_meshes: Dictionary = {}
static var _belcat_meshes: Dictionary = {}

class Geometry extends RefCounted:
	var points:= PackedVector2Array()
	var colors:= PackedColorArray()
	var indices:= PackedInt32Array()
	var scale:= 1.0

	func vertex(p: Vector2, color: Color) -> int:
		var index:= points.size()
		points.append(p * scale)
		colors.append(color)
		return index

	func triangle(a: int, b: int, c: int) -> void:
		indices.append_array(PackedInt32Array([a, b, c]))

	func polygon(shape: PackedVector2Array, top: Color, bottom: Color, fringe: float = 0.0) -> void:
		if shape.size() < 3: return
		var bounds:= Rect2(shape[0], Vector2.ZERO)
		for p in shape: bounds = bounds.expand(p)
		var start:= points.size()
		for p in shape:
			vertex(p, top.lerp(bottom, clampf((p.y - bounds.position.y) / maxf(bounds.size.y, 0.001), 0.0, 1.0)))

		var topology:= Geometry2D.triangulate_polygon(shape)
		for index in topology: indices.append(start + index)
		if fringe <= 0.0: return
		var clockwise:= Geometry2D.is_polygon_clockwise(shape)
		for i in range(shape.size()):
			var p:= shape[i]
			var previous:= shape[(i + shape.size() - 1) % shape.size()]
			var following:= shape[(i + 1) % shape.size()]
			var before:= (p - previous).normalized().orthogonal()
			var after:= (following - p).normalized().orthogonal()
			var outward:= (before + after).normalized() * (-1.0 if clockwise else 1.0)
			vertex(p + outward * fringe / maxf(0.55, absf(outward.dot(before))), Color(colors[start + i], 0.0))
		for i in range(shape.size()):
			var next:= (i + 1) % shape.size()
			triangle(start + i, start + shape.size() + i, start + next)
			triangle(start + next, start + shape.size() + i, start + shape.size() + next)

	func ellipse(center: Vector2, radius: Vector2, base: Color, rotation: float = 0.0, segments: int = 36, rings: int = 5, fringe: float = 0.45) -> void:


		var start:= vertex(center, _surface_color(base, Vector3(0, 0, 1)))
		for ring in range(1, rings + 1):
			var r:= float(ring) / rings
			for sample in range(segments):
				var angle:= sample * TAU / segments
				var local:= Vector2(cos(angle), sin(angle)) * r
				var normal:= Vector3(local.x, local.y, sqrt(maxf(0.0, 1.0 - r * r)))
				vertex(center + (local * radius).rotated(rotation), _surface_color(base, normal))
		for sample in range(segments): triangle(start, start + 1 + sample, start + 1 + (sample + 1) % segments)
		for ring in range(rings - 1):
			var a:= start + 1 + ring * segments
			var b:= a + segments
			for sample in range(segments):
				var next:= (sample + 1) % segments
				triangle(a + sample, b + sample, a + next)
				triangle(a + next, b + sample, b + next)
		if fringe <= 0.0: return
		var outer:= start + 1 + (rings - 1) * segments
		var feather:= points.size()
		for sample in range(segments):
			var angle:= sample * TAU / segments
			var direction:= Vector2(cos(angle), sin(angle))
			vertex(center + (direction * (radius + Vector2.ONE * fringe)).rotated(rotation), Color(base, 0.0))
		for sample in range(segments):
			var next:= (sample + 1) % segments
			triangle(outer + sample, feather + sample, outer + next)
			triangle(outer + next, feather + sample, feather + next)

	func glow(center: Vector2, radius: Vector2, color: Color, rotation: float = 0.0, segments: int = 28) -> void:
		var start:= vertex(center, color)
		for ring in range(1, 4):
			var r:= ring / 3.0
			var tint:= Color(color, color.a * pow(1.0 - r, 1.5))
			for sample in range(segments):
				var angle:= sample * TAU / segments
				vertex(center + (Vector2(cos(angle), sin(angle)) * radius * r).rotated(rotation), tint)
		for sample in range(segments): triangle(start, start + 1 + sample, start + 1 + (sample + 1) % segments)
		for ring in range(2):
			var a:= start + 1 + ring * segments
			var b:= a + segments
			for sample in range(segments):
				var next:= (sample + 1) % segments
				triangle(a + sample, b + sample, a + next)
				triangle(a + next, b + sample, b + next)

	func stroke(path: PackedVector2Array, width: float, color: Color, fringe: float = 0.3) -> void:
		if path.size() < 2: return
		var start:= points.size()
		for i in range(path.size()):
			var before:= path[maxi(0, i - 1)]
			var after:= path[mini(path.size() - 1, i + 1)]
			var normal:= (after - before).normalized().orthogonal()
			vertex(path[i] + normal * (width * 0.5 + fringe), Color(color, 0.0))
			vertex(path[i] + normal * width * 0.5, color)
			vertex(path[i] - normal * width * 0.5, color)
			vertex(path[i] - normal * (width * 0.5 + fringe), Color(color, 0.0))
		for i in range(path.size() - 1):
			for band in range(3):
				var a:= start + i * 4 + band
				triangle(a, a + 4, a + 1)
				triangle(a + 1, a + 4, a + 5)

	func bevel(shape: PackedVector2Array, light: Color, dark: Color, width: float = 0.9) -> void:
		var center:= Vector2.ZERO
		for p in shape: center += p
		center /= shape.size()
		var shadow:= PackedVector2Array()
		for p in shape: shadow.append(p + Vector2(0.65, 1.0))
		polygon(shadow, dark.darkened(0.22), dark.darkened(0.36), 0.35)
		polygon(shape, light, dark, 0.2)
		var inset:= PackedVector2Array()
		for p in shape: inset.append(p + (center - p).normalized() * width)
		polygon(inset, light.lightened(0.1), dark.lightened(0.12))
		for i in range(shape.size()):
			var next:= (i + 1) % shape.size()
			var edge:= (shape[next] - shape[i]).normalized()
			var shade:= light.lightened(0.28) if edge.x > 0.1 or edge.y < -0.1 else dark
			polygon(PackedVector2Array([shape[i], shape[next], inset[next], inset[i]]), shade, shade.darkened(0.08))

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

	static func _surface_color(base: Color, normal: Vector3) -> Color:
		var light:= Vector3(-0.43, -0.57, 0.7).normalized()
		var strength:= 0.69 + maxf(0.0, normal.dot(light)) * 0.36
		var shade:= Color(base.r * strength, base.g * strength, base.b * strength, base.a)
		var rim:= pow(maxf(0.0, normal.x * 0.63 - normal.y * 0.12), 4.0) * 0.18
		return shade.lerp(Color(0.96, 0.79, 0.93, base.a), rim)

static func _curve(a: Vector2, b: Vector2, c: Vector2, d: Vector2, steps: int = 16) -> PackedVector2Array:
	var path:= PackedVector2Array()
	for sample in range(steps + 1): path.append(a.bezier_interpolate(b, c, d, float(sample) / steps))
	return path

static func _closed_curve(parts: Array) -> PackedVector2Array:
	var result:= PackedVector2Array()
	for part in parts:
		var path:= _curve(part[0], part[1], part[2], part[3], 12)
		result.append_array(path.slice(0, path.size() - 1))
	return result

static func build_worker_mesh(variant: int = 0, include_arms: bool = true) -> ArrayMesh:
	variant = posmod(variant, 4)
	var key:= variant * 2 + int(include_arms)
	if _worker_meshes.has(key): return _worker_meshes[key]
	var g:= Geometry.new()
	g.scale = WORKER_SCALE
	var color: Color = WORKER_COLORS[posmod(variant, 4)]


	g.glow(Vector2(1, 31), Vector2(22, 3.5), Color(0.18, 0.1, 0.06, 0.28))
	for side in [-1, 1]:
		g.polygon(_closed_curve([
			[Vector2(side * 14, 2), Vector2(side * 24, 1), Vector2(side * 28, 8), Vector2(side * 25, 11)],
			[Vector2(side * 25, 11), Vector2(side * 19, 9), Vector2(side * 18, 7), Vector2(side * 14, 2)]]), color.lightened(0.1), color.darkened(0.27), 0.4)
		g.ellipse(Vector2(side * 8, 26), Vector2(8.3, 7.0), CREAM, side * -0.2, 28, 4)
	g.ellipse(Vector2(0, 13), Vector2(18, 18.5), CREAM, 0, 40, 6)
	g.glow(Vector2(-4, 9), Vector2(14, 15), Color(1, 0.97, 0.88, 0.32))

	g.ellipse(Vector2(-0.7, -16), Vector2(31, 9), Color("a6783f"), -0.065, 48, 4)
	g.ellipse(Vector2(-0.5, -6), Vector2(20.5, 19), CREAM, -0.04, 48, 7)
	g.glow(Vector2(-5, -10), Vector2(16, 14), Color(1, 0.98, 0.9, 0.4))
	for side in [-1, 1]:
		g.glow(Vector2(side * 12, -1), Vector2(6.2, 4.1), Color(0.98, 0.55, 0.46, 0.4))

	var eye_y:= -7.0
	for side in [-1, 1]:
		if variant == 1 and side == 1:
			g.stroke(_curve(Vector2(6, -6.5), Vector2(8, -9), Vector2(10, -9), Vector2(11, -6.5), 8), 1.5, Color("3d2b24"))
		else:
			g.ellipse(Vector2(side * 8, eye_y), Vector2(2.0, 2.95), Color("352921"), side * 0.04, 24, 3, 0.25)
			g.ellipse(Vector2(side * 8 - 0.55, eye_y - 1.1), Vector2(0.62, 0.88), Color("fff8e7"), 0, 16, 2, 0.12)
	if variant == 2:
		g.stroke(_curve(Vector2(-3, -0.5), Vector2(-1, 2.5), Vector2(1, 2.5), Vector2(3, -0.5), 10), 1.1, Color("493026"))
	else:
		var mouth:= _closed_curve([
			[Vector2(-3.2, -1), Vector2(-1.5, 0), Vector2(1.5, 0), Vector2(3.2, -1)],
			[Vector2(3.2, -1), Vector2(2.3, 5.8), Vector2(-2.7, 5.8), Vector2(-3.2, -1)]])
		g.polygon(mouth, Color("473026"), Color("643c32"), 0.2)
		g.ellipse(Vector2(0, 2.3), Vector2(1.7, 1.0), Color("e69582"), 0, 20, 3, 0.1)

	g.stroke(_curve(Vector2(-17, 8), Vector2(-6, 14), Vector2(9, 14), Vector2(18, 7), 20), 5.7, color.darkened(0.25), 0.4)
	g.stroke(_curve(Vector2(-17, 7), Vector2(-5, 11.3), Vector2(8, 12), Vector2(18, 6.5), 20), 4.2, color, 0.35)
	g.stroke(_curve(Vector2(-14, 6.1), Vector2(-5, 9.3), Vector2(6, 10), Vector2(13, 7.9), 16), 0.75, color.lightened(0.35), 0.2)
	g.polygon(_closed_curve([
		[Vector2(-1, 10), Vector2(-8, 14), Vector2(-6, 20), Vector2(-2, 23)],
		[Vector2(-2, 23), Vector2(1, 19), Vector2(3, 15), Vector2(-1, 10)]]), color.lightened(0.15), color.darkened(0.18), 0.3)
	g.polygon(_closed_curve([
		[Vector2(1, 10), Vector2(8, 12), Vector2(11, 17), Vector2(8, 19)],
		[Vector2(8, 19), Vector2(4, 18), Vector2(1, 15), Vector2(1, 10)]]), color.lightened(0.24), color.darkened(0.2), 0.3)
	g.ellipse(Vector2(0.5, 11.4), Vector2(3.2, 3.5), color, 0.1, 24, 4)
	_build_straw_hat(g, color)
	if include_arms: _build_worker_arms(g, color)
	var mesh:= g.mesh()
	_worker_meshes[key] = mesh
	return mesh

static func build_worker_arms_mesh(variant: int = 0) -> ArrayMesh:
	variant = posmod(variant, 4)
	if _worker_arms_meshes.has(variant): return _worker_arms_meshes[variant]
	var g:= Geometry.new()
	g.scale = WORKER_SCALE
	_build_worker_arms(g, WORKER_COLORS[posmod(variant, 4)])
	var mesh:= g.mesh()
	_worker_arms_meshes[variant] = mesh
	return mesh

static func build_worker_arm_mesh(side: int = 1, variant: int = 0) -> ArrayMesh:


	side = -1 if side < 0 else 1
	variant = posmod(variant, 4)
	var key:= variant * 2 + int(side > 0)
	if _worker_raised_arm_meshes.has(key): return _worker_raised_arm_meshes[key]
	var g:= Geometry.new()
	var color: Color = WORKER_COLORS[variant]
	g.ellipse(Vector2(side * 3.1, -7.4), Vector2(3.7, 9.7), CREAM, side * 0.36, 32, 5)
	g.ellipse(Vector2(side * 7, -17.1), Vector2(4.4, 4.8), CREAM, side * -0.2, 28, 5)
	g.glow(Vector2(side * 6.4 - 1, -18.0), Vector2(2.5, 3.1), Color(1, 0.98, 0.92, 0.35))
	g.stroke(_curve(Vector2(side * -1, -0.5), Vector2(side * 1.3, 1.2), Vector2(side * 2.9, 0.8), Vector2(side * 4.5, -1), 10), 1.5, color, 0.3)
	var mesh:= g.mesh()
	_worker_raised_arm_meshes[key] = mesh
	return mesh

static func get_cache_stats() -> Dictionary:
	return {"worker_meshes": _worker_meshes.size(), "worker_arms_meshes": _worker_arms_meshes.size(), "worker_raised_arm_meshes": _worker_raised_arm_meshes.size(), "belcat_meshes": _belcat_meshes.size()}

static func _build_worker_arms(g: Geometry, color: Color) -> void:
	for side in [-1, 1]:
		g.ellipse(Vector2(side * 17, 13), Vector2(5.7, 8.8), CREAM, side * -0.38, 28, 5)
		g.glow(Vector2(side * 17 - 1, 10), Vector2(3.6, 5.5), Color(1, 0.98, 0.9, 0.3))
		g.stroke(_curve(Vector2(side * 16, 5.5), Vector2(side * 19, 6), Vector2(side * 20, 7), Vector2(side * 20.5, 8.5), 8), 1.5, color.lightened(0.12), 0.3)

static func _build_straw_hat(g: Geometry, color: Color) -> void:


	var crown:= _closed_curve([
		[Vector2(-23, -19), Vector2(-25, -44), Vector2(18, -48), Vector2(24, -20)],
		[Vector2(24, -20), Vector2(13, -13), Vector2(-13, -12), Vector2(-23, -19)]])
	g.polygon(crown, Color("ffe0a0"), Color("c18b45"), 0.4)
	g.glow(Vector2(-6, -32), Vector2(16, 10), Color(1, 0.92, 0.69, 0.36))
	for row in range(4):
		var y:= -35.0 + row * 4.6
		var width: float = [12.0, 18.3, 21.0, 22.0][row]
		g.stroke(_curve(Vector2(- width - 1, y + 1), Vector2(- width * 0.5, y - 2), Vector2(width * 0.5, y - 2), Vector2(width, y), 18), 0.65, Color(0.52, 0.32, 0.14, 0.38), 0.15)
		g.stroke(_curve(Vector2(- width - 1, y + 0.1), Vector2(- width * 0.5, y - 2.9), Vector2(width * 0.5, y - 2.9), Vector2(width, y - 0.9), 18), 0.55, Color(1, 0.88, 0.61, 0.48), 0.15)
	for column in range(-3, 4):
		var x:= column * 6.0
		var top:= -39.0 + absf(column) * 1.25
		g.stroke(_curve(Vector2(x * 0.67 - 1, top), Vector2(x * 0.86 - 0.6, -34), Vector2(x * 1.1, -27), Vector2(x * 1.14, -20), 14), 0.65, Color(0.52, 0.33, 0.15, 0.32), 0.16)

	g.stroke(_curve(Vector2(-22, -23), Vector2(-9, -26), Vector2(12, -26), Vector2(23, -22), 22), 5.7, color.darkened(0.15), 0.3)
	g.stroke(_curve(Vector2(-21.7, -24.1), Vector2(-9, -26.5), Vector2(12, -27), Vector2(22, -23.4), 22), 3.7, color, 0.3)
	g.stroke(_curve(Vector2(-18, -24.9), Vector2(-6, -27.0), Vector2(10, -27.1), Vector2(18, -25.0), 18), 0.65, color.lightened(0.36), 0.15)
	g.ellipse(Vector2(16.3, -23.8), Vector2(5.8, 6.4), color, -0.45, 28, 4)

	g.stroke(_curve(Vector2(-30.5, -15), Vector2(-30, -24), Vector2(11, -26), Vector2(29.7, -13.8), 28), 4.6, Color("ba8745"), 0.45)
	g.stroke(_curve(Vector2(-30, -16.3), Vector2(-29.5, -23.8), Vector2(11, -25.2), Vector2(29.5, -15), 28), 3.7, Color("efc47d"), 0.4)
	g.stroke(_curve(Vector2(-28, -17.6), Vector2(-18, -23.9), Vector2(9, -23.7), Vector2(27.5, -16.4), 26), 1.0, Color("ffe1a5"), 0.2)
	var brim:= _curve(Vector2(-30, -16.3), Vector2(-29.5, -23.8), Vector2(11, -25.2), Vector2(29.5, -15), 28)
	for i in range(1, brim.size() - 1, 2):
		var p: Vector2 = brim[i]
		g.stroke(PackedVector2Array([p + Vector2(-0.5, -1.15), p + Vector2(0.7, 1.0)]), 0.65, Color(0.62, 0.42, 0.2, 0.55), 0.15)
	var shell_center:= Vector2(16.2, -24.9)
	for fan in range(5):
		var angle:= -0.78 + fan * 0.35
		var pos:= shell_center + Vector2(sin(angle) * 2.1, - cos(angle) * 1.2)
		g.ellipse(pos, Vector2(1.0, 2.8), Color("fff8e9"), - angle, 16, 3, 0.1)
	g.ellipse(shell_center + Vector2(0.1, 1.2), Vector2(2.7, 1.1), Color("f6e8d1"), -0.05, 20, 3, 0.1)

static func build_belcat_mesh(include_tails: bool = false) -> ArrayMesh:
	if _belcat_meshes.has(include_tails): return _belcat_meshes[include_tails]
	var g:= Geometry.new()
	if include_tails: _build_portrait_tails(g)

	g.ellipse(Vector2(0, 8), Vector2(29.0, 30.0), Color("43234f"), 0, 48, 6)
	for side in [-1, 1]:
		g.ellipse(Vector2(side * 9, 29.5), Vector2(6.5, 9.0), PURPLE, side * -0.22, 28, 5)
		g.ellipse(Vector2(side * 10, 35.6), Vector2(1.55, 2.6), Color("d04da7"), side * 0.25, 20, 3, 0.25)
		g.ellipse(Vector2(side * 6.5, 35.4), Vector2(1.15, 1.75), Color("e367bf"), side * -0.1, 16, 3, 0.2)
		g.ellipse(Vector2(side * 24.3, 17.0), Vector2(7.2, 15.0), PURPLE, side * 0.3, 36, 6)
		g.glow(Vector2(side * 22.7 - 1, 13), Vector2(4, 9), Color(0.73, 0.36, 0.79, 0.25), side * 0.3)
		for pad in range(3):
			g.ellipse(Vector2(side * (21.0 + pad * 2.5), 27.7 - absf(pad - 1) * 0.9), Vector2(1.5, 2.4), Color("cf4aa4"), side * 0.3, 20, 3, 0.15)
	_build_cat_ears(g)

	g.ellipse(Vector2(0, -0.8), Vector2(26.5, 24.8), Color("271430"), -0.055, 56, 7)
	g.ellipse(Vector2(-0.1, -1.4), Vector2(24.0, 22.3), Color("813068"), -0.065, 56, 7)
	g.ellipse(Vector2(-0.6, -2.2), Vector2(22.5, 20.5), MAGENTA, -0.065, 64, 9)
	g.glow(Vector2(-7.5, -10.5), Vector2(17.4, 12.0), Color(1, 0.29, 0.87, 0.76), -0.5, 40)
	g.glow(Vector2(9.0, 9.0), Vector2(15.0, 10.0), Color(0.31, 0.04, 0.26, 0.44), -0.25, 36)
	g.glow(Vector2(-11, -14), Vector2(7.8, 4.6), Color(1, 0.85, 1, 0.82), -0.5, 32)
	g.ellipse(Vector2(-11.3, -14.0), Vector2(3.6, 1.75), Color("ffe2ff"), -0.52, 32, 4, 0.3)
	g.glow(Vector2(-16.3, -8.3), Vector2(2.2, 4.8), Color(1, 0.42, 0.92, 0.7), 0.2, 24)
	g.stroke(_curve(Vector2(-18, -11), Vector2(-13, -24), Vector2(5, -25), Vector2(16, -13), 24), 0.6, Color(0.96, 0.56, 0.9, 0.45), 0.5)
	_build_crescent_grin(g)
	_build_gold_bezel(g)
	_build_cat_crown(g)

	g.ellipse(Vector2(0, 30), Vector2(2.0, 2.3), Color("c59555"), 0, 20, 3)
	g.ellipse(Vector2(0, 32.9), Vector2(2.8, 1.0), Color("edc285"), 0, 20, 3)
	_gem(g, Vector2(-7, 34), Vector2(2.8, 4.2), Color("e952b6"), 0.06)
	_gem(g, Vector2(1, 38), Vector2(2.9, 4.5), Color("c23598"), -0.05)
	var mesh:= g.mesh()
	_belcat_meshes[include_tails] = mesh
	return mesh

static func _build_cat_ears(g: Geometry) -> void:
	for side in [-1, 1]:
		var shape:= _closed_curve([
			[Vector2(side * 12, -22), Vector2(side * 14, -33), Vector2(side * 21, -42), Vector2(side * 29, -44)],
			[Vector2(side * 29, -44), Vector2(side * 34, -36), Vector2(side * 32, -19), Vector2(side * 24, -16)],
			[Vector2(side * 24, -16), Vector2(side * 20, -14), Vector2(side * 16, -17), Vector2(side * 12, -22)]])
		g.polygon(shape, Color("b18abd"), Color("392040"), 0.45)
		var inner:= _closed_curve([
			[Vector2(side * 17, -23), Vector2(side * 18, -31), Vector2(side * 24, -38), Vector2(side * 28, -40)],
			[Vector2(side * 28, -40), Vector2(side * 29, -31), Vector2(side * 28, -22), Vector2(side * 23, -19)],
			[Vector2(side * 23, -19), Vector2(side * 20, -18), Vector2(side * 18, -21), Vector2(side * 17, -23)]])
		g.polygon(inner, Color("231328"), Color("873178"), 0.25)
		g.glow(Vector2(side * 24, -28), Vector2(5.5, 10), Color(1, 0.18, 0.74, 0.9), side * 0.25)
		g.ellipse(Vector2(side * 24, -27), Vector2(2.5, 5.0), Color("ff87db"), side * 0.28, 28, 5, 0.6)
		g.glow(Vector2(side * 23.5, -29), Vector2(2.4, 3.5), Color(1, 0.91, 1, 0.98), side * 0.28)
		g.stroke(_curve(Vector2(side * 15, -25), Vector2(side * 19, -35), Vector2(side * 26, -41), Vector2(side * 29, -43), 16), 0.65, Color("d4a9d6"), 0.25)

static func _build_crescent_grin(g: Geometry) -> void:


	var upper:= _curve(Vector2(-11.1, -4.4), Vector2(-7.9, 2.4), Vector2(0, 6.0), Vector2(12.7, -1.0), 28)
	var lower:= _curve(Vector2(-11.1, -4.4), Vector2(-10, 10.1), Vector2(3.4, 12.3), Vector2(12.7, -1.0), 28)
	var start:= g.points.size()
	for i in range(upper.size()):
		g.vertex(upper[i], Color("140d1a"))
		g.vertex(lower[i], Color("0c0a12"))
	for i in range(upper.size() - 1):
		g.triangle(start + i * 2, start + i * 2 + 1, start + i * 2 + 2)
		g.triangle(start + i * 2 + 2, start + i * 2 + 1, start + i * 2 + 3)
	g.stroke(upper, 0.8, Color("351331"), 0.35)
	g.stroke(lower, 0.7, Color("e878c2"), 0.35)
	var glint:= _curve(Vector2(-9, -2.1), Vector2(-6.1, 5), Vector2(1.8, 7), Vector2(9.6, 2.1), 24)
	g.stroke(glint, 0.4, Color(0.99, 0.88, 0.98, 0.68), 0.22)
	for pos in [Vector2(-8.8, -0.4), Vector2(-4.6, 4.0), Vector2(3.5, 5.2), Vector2(8.5, 3.1)]:
		g.ellipse(pos, Vector2(0.42, 0.3), Color("ffe7f9"), 0, 12, 2, 0.1)

static func _build_gold_bezel(g: Geometry) -> void:


	for i in range(9):
		var angle:= - PI * 0.5 + (i + 0.52) * TAU / 9.0
		if i == 8: continue
		var shape:= PackedVector2Array()
		var a:= angle - 0.25
		var b:= angle + 0.25
		var inner:= Vector2(24.0, 22.5)
		var outer:= Vector2(31.3, 29.8)
		shape.append(Vector2(cos(a), sin(a)) * inner + Vector2(0, -1))
		shape.append(Vector2(cos(a - 0.025), sin(a - 0.025)) * outer + Vector2(0, -1))
		shape.append(Vector2(cos(angle), sin(angle)) * (outer + Vector2.ONE * 0.7) + Vector2(0, -1))
		shape.append(Vector2(cos(b + 0.025), sin(b + 0.025)) * outer + Vector2(0, -1))
		shape.append(Vector2(cos(b), sin(b)) * inner + Vector2(0, -1))
		var brightness:= 0.07 if i % 3 == 0 else 0.0
		g.bevel(shape, GOLD.lightened(brightness), Color("ac794b"), 0.85)

	g.bevel(PackedVector2Array([Vector2(-10, 22), Vector2(-3, 27), Vector2(-4, 34), Vector2(-11, 29), Vector2(-13, 24)]), Color("f2cf87"), Color("b28b55"), 0.75)
	_gem(g, Vector2(-8.7, 27.5), Vector2(1.8, 4.0), Color("d759b6"), -0.12)

static func _build_cat_crown(g: Geometry) -> void:

	g.bevel(PackedVector2Array([Vector2(-10, -25), Vector2(-15, -32), Vector2(-12, -40), Vector2(-6, -37), Vector2(-1, -47), Vector2(8, -38), Vector2(11, -29), Vector2(3, -24)]), Color("efcc87"), Color("ab7844"), 1.0)
	g.bevel(PackedVector2Array([Vector2(-5, -35), Vector2(-1, -47), Vector2(7, -40), Vector2(5, -34), Vector2(0, -31)]), Color("ffe3a4"), Color("b98d53"), 0.7)
	_gem(g, Vector2(0, -39.4), Vector2(2.5, 4.5), Color("eb73ce"), 0.28)
	g.bevel(PackedVector2Array([Vector2(-9, -29), Vector2(-5, -35), Vector2(0, -31), Vector2(3, -28), Vector2(-3, -22)]), Color("e4b96e"), Color("916036"), 0.8)
	_gem(g, Vector2(-4.0, -29), Vector2(3.4, 4.6), Color("a71e94"), -0.04)
	for orb in [[Vector2(-13.3, -37.8), 1.9], [Vector2(0, -48.2), 2.15], [Vector2(11, -35.0), 1.7]]:
		g.ellipse(orb[0], Vector2.ONE * orb[1], Color("a72a8d"), 0, 24, 4, 0.25)
		g.glow(orb[0] + Vector2(-0.5, -0.6), Vector2.ONE * orb[1] * 0.7, Color(1, 0.8, 0.98, 0.95))

static func _gem(g: Geometry, center: Vector2, radius: Vector2, color: Color, angle: float = 0.0) -> void:
	var top:= center + Vector2(0, - radius.y).rotated(angle)
	var right:= center + Vector2(radius.x, 0).rotated(angle)
	var bottom:= center + Vector2(0, radius.y).rotated(angle)
	var left:= center + Vector2(- radius.x, 0).rotated(angle)
	var heart:= center + Vector2(- radius.x * 0.14, - radius.y * 0.05).rotated(angle)
	g.polygon(PackedVector2Array([top, right, bottom, left]), color.lightened(0.2), color.darkened(0.32), 0.4)
	g.polygon(PackedVector2Array([top, heart, left]), color.lightened(0.42), color.lightened(0.14))
	g.polygon(PackedVector2Array([top, right, heart]), color.lightened(0.08), color.darkened(0.16))
	g.polygon(PackedVector2Array([left, heart, bottom]), color.lightened(0.15), color.darkened(0.06))
	g.polygon(PackedVector2Array([heart, right, bottom]), color.darkened(0.03), color.darkened(0.39))
	g.stroke(PackedVector2Array([left, top, right]), 0.4, color.lightened(0.6), 0.2)

static func _build_portrait_tails(g: Geometry) -> void:


	var tails:= [
		[Vector2(-20, 12), Vector2(-66, -9), Vector2(-59, 46), Vector2(-40, 40)],
		[Vector2(19, 19), Vector2(71, 40), Vector2(58, -72), Vector2(30, -50)],
		[Vector2(12, 24), Vector2(28, 57), Vector2(49, 48), Vector2(59, 33)]]
	for tail in tails:
		var curve:= _curve(tail[0], tail[1], tail[2], tail[3], 40)
		g.stroke(curve, 6.5, Color("3c234c"), 0.4)
		g.stroke(curve, 4.5, Color("834188"), 0.3)
		g.stroke(curve, 0.8, Color("ca7cb4"), 0.25)
		var end: Vector2 = tail[3]
		var angle:= (end - curve[-2]).angle() + PI * 0.5
		var shape:= PackedVector2Array()
		for p in [Vector2(0, -7), Vector2(4.7, -1), Vector2(3.5, 5), Vector2(-2.5, 7), Vector2(-4.5, 0)]: shape.append(end + p.rotated(angle))
		g.bevel(shape, Color("f6d48e"), Color("9e764d"), 0.8)
		_gem(g, end, Vector2(2.5, 4.7), Color("d94cb5"), angle)
