extends RefCounted


const SMOOTH_TIME:= 0.22
const MAX_SPEED:= 1800.0
var velocity:= Vector2.ZERO

func reset() -> void:
	velocity = Vector2.ZERO

func advance(current: Vector2, target: Vector2, dt: float, bounds: Vector2) -> Vector2:
	if dt <= 0.0: return current
	var omega:= 2.0 / SMOOTH_TIME
	var decay:= exp(- omega * dt)


	var change:= (current - target).limit_length(MAX_SPEED * SMOOTH_TIME)
	var effective_target:= current - change
	var temporary:= (velocity + omega * change) * dt
	velocity = (velocity - omega * temporary) * decay
	var result:= effective_target + (change + temporary) * decay


	var limited:= result.clamp(Vector2.ZERO, bounds)
	if limited.x != result.x: velocity.x = 0.0
	if limited.y != result.y: velocity.y = 0.0
	return limited
