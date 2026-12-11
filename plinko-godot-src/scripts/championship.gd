extends RefCounted

const ROUND_COUNT:= 3
var enabled:= false
var round_index:= 0
var player_count:= 0
var totals: Dictionary = {}
var history: Array = []

func set_enabled(value: bool) -> void:
	enabled = value
	begin(player_count)

func begin(count: int) -> void:
	player_count = clampi(count, 0, 50)
	round_index = 0
	totals.clear()
	history.clear()
	for id in range(player_count):
		totals[id] = {"id": id, "name": "P%d" % (id + 1), "points": 0, "total_time": 0.0, "places": []}

func commit_round(order: Array) -> bool:
	if not enabled or player_count < 1 or order.size() != player_count or history.size() != round_index or round_index >= ROUND_COUNT:
		return false
	var seen:= {}
	for result in order:
		var id: int = int(result.get("id", -1))
		var elapsed: float = float(result.get("time", -1.0))
		if not totals.has(id) or seen.has(id) or not is_finite(elapsed) or elapsed < 0.0:
			return false
		seen[id] = true
	for place in range(order.size()):
		var result: Dictionary = order[place]
		var row: Dictionary = totals[int(result.id)]
		row.points += player_count - place
		row.total_time += float(result.time)
		row.places.append(place + 1)
	history.append(order.duplicate(true))
	return true

func next_round() -> bool:
	if not enabled or history.size() != round_index + 1 or round_index >= ROUND_COUNT - 1:
		return false
	round_index += 1
	return true

func is_complete() -> bool:
	return enabled and history.size() == ROUND_COUNT

func standings() -> Array:
	var result:= totals.values().duplicate(true)
	result.sort_custom(func (a: Dictionary, b: Dictionary) -> bool:
		if a.points != b.points: return a.points > b.points
		if a.total_time != b.total_time: return a.total_time < b.total_time
		return a.id < b.id)
	return result
