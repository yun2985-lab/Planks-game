extends RefCounted


const FEATHER_SIZE:= 1.25
const CIRCLE_SEGMENTS:= 64
const ELLIPSE_SEGMENTS:= 36
const MAX_TEMPLATE_ENTRIES:= 64
const MAX_TEMPLATE_VERTICES:= 32768
const MAX_TOPOLOGY_SLOTS:= 2048
const MAX_RETAINED_INDICES:= 262144
const MAX_LOCAL_TOPOLOGIES:= 64

var points:= PackedVector2Array()
var colors:= PackedColorArray()
var indices:= PackedInt32Array()
var source_submissions:= 0
var source_shapes:= 0
var submitted_vertices:= 0
var submitted_triangles:= 0
var topology_builds:= 0
var topology_hits:= 0
var template_builds:= 0
var template_hits:= 0

class Shape extends RefCounted:
	var vertices:= PackedVector2Array()
	var triangles:= PackedInt32Array()
	var solid_count:= 0
	var topology_key:= ""

var _circle_unit:= PackedVector2Array()
var _ellipse_unit:= PackedVector2Array()
var _circle_triangles:= PackedInt32Array()
var _ellipse_triangles:= PackedInt32Array()
var _arc_templates: Dictionary = {}
var _template_vertices:= 0
var _local_topologies: Dictionary = {}
var _topology_slots: Array = []
var _slot_cursor:= 0
var _retained_indices:= 0
var _last_path:= PackedVector2Array()
var _last_clean:= PackedVector2Array()
var _last_directions:= PackedVector2Array()
var _last_offsets:= PackedVector2Array()
var polyline_basis_builds:= 0
var polyline_basis_hits:= 0

func _init() -> void:
	_circle_unit = _unit_ring(CIRCLE_SEGMENTS)
	_circle_triangles = _fan_indices(CIRCLE_SEGMENTS)
	_ellipse_unit = _unit_ring(ELLIPSE_SEGMENTS)
	_ellipse_triangles = _fan_indices(ELLIPSE_SEGMENTS)

func reset() -> void:
	_clear_pending()
	_slot_cursor = 0
	source_submissions = 0
	source_shapes = 0
	submitted_vertices = 0
	submitted_triangles = 0

func _clear_pending() -> void:
	points.clear()
	colors.clear()
	indices.clear()

func flush(canvas_item: RID) -> int:
	if indices.is_empty():
		return 0
	if not canvas_item.is_valid():
		return 0
	RenderingServer.canvas_item_add_triangle_array(canvas_item, indices, points, colors)
	source_submissions += 1
	submitted_vertices += points.size()
	submitted_triangles += indices.size() / 3
	_clear_pending()
	return 1

func add_circle(center: Vector2, radius: float, color: Color, antialiased: bool = false) -> bool:
	if not center.is_finite() or not is_finite(radius) or radius <= 0.0:
		return false
	var vertices:= Transform2D(Vector2(radius, 0), Vector2(0, radius), center) * _circle_unit
	if not antialiased:
		_append_uniform(vertices, _circle_triangles, color, vertices.size(), "circle64")
		return true


	var feather:= FEATHER_SIZE * (radius if radius < 0.5 else 1.0)
	vertices.append_array(Transform2D(Vector2(radius + feather, 0), Vector2(0, radius + feather), center) * _circle_unit)
	_append_uniform(vertices, _ring_fill_indices(CIRCLE_SEGMENTS), color, CIRCLE_SEGMENTS, "circle64aa")
	return true

func add_ellipse(center: Vector2, radii: Vector2, color: Color) -> bool:
	if not center.is_finite() or not radii.is_finite() or radii.x <= 0.0 or radii.y <= 0.0:
		return false

	var vertices:= Transform2D(Vector2(radii.x, 0), Vector2(0, radii.y), center) * _ellipse_unit
	_append_uniform(vertices, _ellipse_triangles, color, vertices.size(), "ellipse36")
	return true

func add_polygon(vertices: PackedVector2Array, color: Color) -> bool:
	if vertices.size() < 3:
		return false
	for vertex in vertices:
		if not vertex.is_finite():
			return false

	var triangles:= Geometry2D.triangulate_polygon(vertices)
	if triangles.is_empty():
		return false
	_append_uniform(vertices, triangles, color, vertices.size(), "polygon:%s" % hash(triangles))
	return true

func add_indexed(triangles: PackedInt32Array, vertices: PackedVector2Array, vertex_colors: PackedColorArray) -> bool:
	if triangles.is_empty() or triangles.size() % 3 != 0 or vertices.is_empty():
		return false
	if vertex_colors.size() != 1 and vertex_colors.size() != vertices.size():
		return false
	for vertex in vertices:
		if not vertex.is_finite():
			return false
	for index in triangles:
		if index < 0 or index >= vertices.size():
			return false
	var base:= points.size()
	points.append_array(vertices)
	if vertex_colors.size() == 1:
		_append_color(vertex_colors[0], vertices.size())
	else:
		colors.append_array(vertex_colors)
	_append_indices(triangles, base, "indexed:%s" % hash(triangles))
	source_shapes += 1
	return true

func add_line(a: Vector2, b: Vector2, color: Color, width: float = 1.0, antialiased: bool = false) -> bool:
	return add_polyline(PackedVector2Array([a, b]), color, width, antialiased)

func add_polyline(path: PackedVector2Array, color: Color, width: float = 1.0, antialiased: bool = false) -> bool:
	if not is_finite(width) or width <= 0.0:
		return false
	var shape:= _make_polyline(path, width, antialiased)
	if shape == null:
		return false
	_append_uniform(shape.vertices, shape.triangles, color, shape.solid_count, shape.topology_key)
	return true

func add_arc(center: Vector2, radius: float, from_angle: float, to_angle: float, count: int, color: Color, width: float = 1.0, antialiased: bool = false) -> bool:
	if not center.is_finite() or not is_finite(radius) or radius <= 0.0 or count < 2 or not is_finite(width) or width <= 0.0 or not is_finite(from_angle) or not is_finite(to_angle):
		return false
	var span:= clampf(to_angle - from_angle, - TAU, TAU)
	if is_zero_approx(span):
		return false


	var key:= Vector4(radius, width, span, count if antialiased else - count)
	var shape: Shape = _arc_templates.get(key)
	if shape == null:
		var path:= PackedVector2Array()
		path.resize(count)
		for i in range(count):
			var angle:= float(i) / float(count - 1) * span
			path[i] = Vector2(cos(angle), sin(angle)) * radius
		if is_equal_approx(absf(span), TAU):
			path[count - 1] = path[0]
		shape = _make_polyline(path, width, antialiased)
		if shape == null:
			return false
		template_builds += 1
		if shape.vertices.size() <= MAX_TEMPLATE_VERTICES:
			while not _arc_templates.is_empty() and (_arc_templates.size() >= MAX_TEMPLATE_ENTRIES or _template_vertices + shape.vertices.size() > MAX_TEMPLATE_VERTICES):
				var oldest: Variant = _arc_templates.keys()[0]
				_template_vertices -= _arc_templates[oldest].vertices.size()
				_arc_templates.erase(oldest)
			_arc_templates[key] = shape
			_template_vertices += shape.vertices.size()
	else:
		template_hits += 1
	_append_uniform(Transform2D(from_angle, center) * shape.vertices, shape.triangles, color, shape.solid_count, shape.topology_key)
	return true

func _append_color(color: Color, count: int) -> void:
	if count <= 0:
		return
	var block:= PackedColorArray()
	block.resize(count)
	block.fill(color)
	colors.append_array(block)

func _append_uniform(vertices: PackedVector2Array, triangles: PackedInt32Array, color: Color, solid_count: int, key: String) -> void:
	var base:= points.size()
	points.append_array(vertices)
	_append_color(color, solid_count)
	_append_color(Color(color, 0.0), vertices.size() - solid_count)
	_append_indices(triangles, base, key)
	source_shapes += 1

func _append_indices(local_indices: PackedInt32Array, base: int, key: String) -> void:


	var block:= PackedInt32Array()
	var slot: Dictionary = _topology_slots[_slot_cursor] if _slot_cursor < _topology_slots.size() else {}
	if slot.get("base", -1) == base and slot.get("key", "") == key and slot.get("local", PackedInt32Array()) == local_indices:
		block = slot.block
		topology_hits += 1
	else:
		block.resize(local_indices.size())
		for i in range(local_indices.size()):
			block[i] = local_indices[i] + base
		topology_builds += 1
		if _slot_cursor < MAX_TOPOLOGY_SLOTS and _slot_cursor <= _topology_slots.size():
			var old_count: int = slot.get("count", 0)
			if _retained_indices - old_count + block.size() <= MAX_RETAINED_INDICES:
				_retained_indices += block.size() - old_count
				var replacement:= {"base": base, "key": key, "count": block.size(), "block": block, "local": local_indices}
				if _slot_cursor == _topology_slots.size():
					_topology_slots.append(replacement)
				elif _slot_cursor < _topology_slots.size():
					_topology_slots[_slot_cursor] = replacement
	indices.append_array(block)
	_slot_cursor += 1

static func _unit_ring(count: int) -> PackedVector2Array:
	var ring:= PackedVector2Array()
	ring.resize(count)
	for i in range(count):
		var angle:= float(i) * TAU / float(count)
		ring[i] = Vector2(cos(angle), sin(angle))
	return ring

static func _fan_indices(count: int) -> PackedInt32Array:
	var triangles:= PackedInt32Array()
	triangles.resize((count - 2) * 3)
	for i in range(count - 2):
		triangles[i * 3] = 0
		triangles[i * 3 + 1] = i + 1
		triangles[i * 3 + 2] = i + 2
	return triangles

func _ring_fill_indices(count: int) -> PackedInt32Array:
	var key:= "fill_ring:%d" % count
	if _local_topologies.has(key):
		return _local_topologies[key]
	var result:= _fan_indices(count)
	for i in range(count):
		var following:= (i + 1) % count
		result.append_array(PackedInt32Array([i, count + i, following, following, count + i, count + following]))
	_remember_local_topology(key, result)
	return result

func _remember_local_topology(key: String, topology: PackedInt32Array) -> void:

	if topology.size() > 8192:
		return
	if _local_topologies.size() >= MAX_LOCAL_TOPOLOGIES:
		_local_topologies.erase(_local_topologies.keys()[0])
	_local_topologies[key] = topology

static func _miter(previous: Vector2, following: Vector2) -> Vector2:


	var normal:= following.orthogonal()
	var summed:= previous.orthogonal() + normal
	if summed.length_squared() < 1e-10:
		return normal
	var direction:= summed.normalized()
	return direction * minf(3.0, 1.0 / maxf(direction.dot(normal), 1e-06))

func _make_polyline(path: PackedVector2Array, width: float, antialiased: bool) -> Shape:
	if path.size() < 2:
		return null


	var clean:= _last_clean
	var directions:= _last_directions
	var offsets:= _last_offsets
	if path == _last_path:
		polyline_basis_hits += 1
	else:
		clean = PackedVector2Array()
		for vertex in path:
			if not vertex.is_finite():
				return null
			if clean.is_empty() or vertex.distance_squared_to(clean[clean.size() - 1]) > 1e-12:
				clean.append(vertex)
		directions = PackedVector2Array()
		offsets = PackedVector2Array()
	if clean.size() < 2:
		return null
	var loop:= clean[0].is_equal_approx(clean[clean.size() - 1])
	var count:= clean.size()
	if loop:
		clean[count - 1] = clean[0]
	var shape:= Shape.new()
	shape.solid_count = count * 2
	shape.vertices.resize(count * (4 if antialiased else 2) + (8 if antialiased and not loop else 0))
	if offsets.is_empty():
		directions.resize(count - 1)
		for i in range(count - 1):
			directions[i] = (clean[i + 1] - clean[i]).normalized()
		offsets.resize(count)
		for i in range(count):
			if i == 0:
				offsets[i] = _miter(directions[count - 2], directions[0]) if loop else directions[0].orthogonal()
			elif i == count - 1:
				offsets[i] = _miter(directions[count - 2], directions[0]) if loop else directions[count - 2].orthogonal()
			else:
				offsets[i] = _miter(directions[i - 1], directions[i])
		polyline_basis_builds += 1
		if count <= 4096:
			_last_path = path.duplicate()
			_last_clean = clean
			_last_directions = directions
			_last_offsets = offsets
	var half:= width * 0.5
	var feather:= FEATHER_SIZE * minf(width, 1.0)
	for i in range(count):
		var offset:= offsets[i]
		shape.vertices[i * 2] = clean[i] + offset * half
		shape.vertices[i * 2 + 1] = clean[i] - offset * half
		if antialiased:
			shape.vertices[count * 2 + i * 2] = clean[i] + offset * (half + feather)
			shape.vertices[count * 2 + i * 2 + 1] = clean[i] - offset * (half + feather)
	if antialiased and not loop:
		var start:= count * 4
		for side in range(2):
			shape.vertices[start + side] = shape.vertices[side] - directions[0] * feather
			shape.vertices[start + 2 + side] = shape.vertices[count * 2 + side] - directions[0] * feather
			shape.vertices[start + 4 + side] = shape.vertices[(count - 1) * 2 + side] + directions[count - 2] * feather
			shape.vertices[start + 6 + side] = shape.vertices[count * 2 + (count - 1) * 2 + side] + directions[count - 2] * feather
	shape.topology_key = "polyline:%d:%s:%s" % [count, antialiased, loop]
	shape.triangles = _polyline_indices(count, antialiased, loop, shape.topology_key)
	return shape

func _polyline_indices(count: int, antialiased: bool, loop: bool, key: String) -> PackedInt32Array:
	if _local_topologies.has(key):
		return _local_topologies[key]
	var result:= PackedInt32Array()


	for i in range(count - 1):
		var a:= i * 2
		result.append_array(PackedInt32Array([a, a + 1, a + 2, a + 2, a + 1, a + 3]))
	var cap:= count * 4
	var last:= (count - 1) * 2
	if antialiased and not loop:
		result.append_array(PackedInt32Array([cap, cap + 1, 0, 0, cap + 1, 1, last, last + 1, cap + 4, cap + 4, last + 1, cap + 5]))
	if antialiased:
		for side in range(2):
			for i in range(count - 1):
				var a:= i * 2 + side
				var outer:= count * 2 + a
				result.append_array(PackedInt32Array([a, outer, a + 2, a + 2, outer, outer + 2]))
			if not loop:

				result.append_array(PackedInt32Array([side, cap + side, cap + 2 + side, side, cap + 2 + side, count * 2 + side, last + side, count * 2 + last + side, cap + 6 + side, last + side, cap + 6 + side, cap + 4 + side]))
	_remember_local_topology(key, result)
	return result
