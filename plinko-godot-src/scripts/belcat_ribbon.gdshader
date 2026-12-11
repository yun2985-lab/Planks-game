shader_type canvas_item;

// Unmodified board, text, texture and mesh vertices use the normal shader path.
// Only this helper's reserved UV range carries procedural ribbon coordinates.
uniform vec4 ribbon_states[32]; // time, charge, actor scale, reserved

vec2 ribbon_cubic(float sample_id, vec2 a, vec2 b, vec2 c, vec2 d) {
	float u = sample_id * (1.0 / 16.0);
	float v = 1.0 - u;
	return a * (v * v * v) + b * (3.0 * v * v * u)
		+ c * (3.0 * v * u * u) + d * (u * u * u);
}

vec2 ribbon_normal(vec2 direction) {
	return vec2(direction.y, -direction.x);
}

vec2 ribbon_safe_direction(vec2 delta) {
	float length_squared = dot(delta, delta);
	return length_squared > 0.0000000001 ? delta * inversesqrt(length_squared) : vec2(1.0, 0.0);
}

vec2 ribbon_miter(vec2 previous, vec2 following) {
	vec2 normal = ribbon_normal(following);
	vec2 summed = ribbon_normal(previous) + normal;
	float length_squared = dot(summed, summed);
	if (length_squared < 0.0000000001) {
		return normal;
	}
	vec2 direction = summed * inversesqrt(length_squared);
	return direction * min(3.0, 1.0 / max(dot(direction, normal), 0.000001));
}

void vertex() {
	if (UV.x < -1000.0) {
		int code = int(round(-UV.x - 1024.0));
		int slot = clamp(code / 8, 0, 31);
		int limb = code % 8;
		vec4 state = ribbon_states[slot];
		float t = state.x;
		float charge = state.y;
		float scale = max(state.z, 0.000001);
		float i = float(limb);
		float side = (limb % 2 == 0) ? 1.0 : -1.0;
		vec2 a = vec2(side * 14.0, -9.0 + i * 6.0);
		vec2 b = vec2(side * (46.0 + charge * 8.0), -35.0 + sin(t * 3.0 + i) * 12.0);
		vec2 c = vec2(side * 13.0, 50.0 + cos(t * 2.0 + i) * 12.0);
		vec2 d = vec2(side * (40.0 + 9.0 * sin(t * 3.0 + i)), 22.0 + 20.0 * cos(t * 2.5 + i));
		int flag = int(round(UV.y));
		if (flag == 16) {
			// Retained gem fill/outline already contains scale-correct AA geometry.
			VERTEX += d;
		} else {
			float sample_id = VERTEX.x;
			float half_width = VERTEX.y;
			vec2 position = ribbon_cubic(sample_id, a, b, c, d);
			vec2 previous_position = ribbon_cubic(max(0.0, sample_id - 1.0), a, b, c, d);
			vec2 next_position = ribbon_cubic(min(16.0, sample_id + 1.0), a, b, c, d);
			vec2 previous = ribbon_safe_direction(position - previous_position);
			vec2 following = ribbon_safe_direction(next_position - position);
			vec2 offset;
			if (sample_id < 0.5) {
				previous = following;
				offset = ribbon_normal(following);
			} else if (sample_id > 15.5) {
				following = previous;
				offset = ribbon_normal(previous);
			} else {
				offset = ribbon_miter(previous, following);
			}
			// Match native AA at actor scale. Widths are specified in local units;
			// native feather is 1.25 world units, or width-scaled below one unit.
			float feather = 1.25 * min(abs(half_width) * 2.0 * scale, 1.0) / scale;
			float lateral = half_width;
			if (flag == 1 || flag == 3 || flag == 5) {
				lateral += sign(half_width) * feather;
			}
			position += offset * lateral;
			if (flag == 2 || flag == 3) {
				position -= following * feather;
			} else if (flag == 4 || flag == 5) {
				position += previous * feather;
			}
			VERTEX = position;
		}
		// Untextured mesh uses Godot's white texture and ordinary vertex COLOR.
		UV = vec2(0.0);
	}
}
