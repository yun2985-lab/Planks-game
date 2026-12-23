// generated from plinko_sim.gd by gd2js.py - edit the .gd file, not this one
import { $ } from './rt.js';
const W = 460.0;
const VH = 640.0;
const PLAY_L = 70.0;
const PLAY_R = 390.0;
const CX = 230.0;
const NECK_W = 82.0;
const NECK_L = (CX - (NECK_W / 2.0));
const NECK_R = (CX + (NECK_W / 2.0));
const ELBOW_START_Y = 1420.0;
const ELBOW_R = 110.0;
const TUBE_HALF = 41.0;
const ELBOW_CX = (CX + ELBOW_R);
const ELBOW_CY = ELBOW_START_Y;
const HORIZ_CY = (ELBOW_START_Y + ELBOW_R);
const HORIZ_START_X = (CX + ELBOW_R);
const HORIZ_LEN = 1500.0;
const FINISH_X = (HORIZ_START_X + HORIZ_LEN);
const GOAL_X = (FINISH_X + 100.0);
const WORLD_W = (GOAL_X + 100.0);
const WORLD_H = (HORIZ_CY + 120.0);
const GRAV = 345.0;
const REST = 0.42;
const WALL_REST = 0.55;
const MAX_SPEED = 320.0;
const BASE_R = 8.5;
const CONTACT_FRICTION = 0.24;
const WALL_FRICTION = 0.16;
const REST_SPEED = 16.0;
const ANGULAR_DRAG = 0.18;
const MAX_ANGULAR_SPEED = 120.0;
const BALL_SHAPE_VERTICES = 32;
const BALL_SHAPE_POINTS = BALL_SHAPE_VERTICES;
const BALL_SHAPE_MIN = 0.56;
const BALL_SHAPE_MEAN_MIN = 0.74;
const SURFACE_CHIP_IMPACT = 150.0;
const SURFACE_CHIP_COOLDOWN = 0.18;
const BALL_CHIP_IMPACT = 65.0;
const BALL_CHIP_COOLDOWN = 0.22;
const WALL_DENT_IMPACT = 180.0;
const WALL_DENT_COOLDOWN = 0.24;
const DEFORMATION_PARTICLE_LIMIT = 96;
const WALL_PROFILE_REACH = 3.0;
const FOX_CYCLE = 12.0;
const FOX_CHARGE_AT = 8.5;
const FOX_FIRE_AT = 9.3;
const FOX_FIRE_END = 11.0;
const FOX_SIZE = 190.0;
const FOX_PULL_TIME = 1.3;
const FOX_WARP_TIME = 1.6;
const FOX_WARP_DROP = $.V(CX, 840.0);
const FOX_BEAM_HALF = 10.0;
const FOX_BEAM_TILT = 0.62;
const EXTEND_START = 30.0;
const EXTEND_EVERY = 7.0;
const EXTEND_STEP = 220.0;
const EXTEND_MAX = 2200.0;
const EXT_MIN_Y = 760.0;
const EXT_MAX_Y = 2500.0;
const EXT_FLOW = 240.0;
const EXT_FILLET = 85.0;
const GIANT_UFO_INTERVAL = 10.0;
const GIANT_UFO_DURATION = 2.0;
const GIANT_UFO_ACCELERATION = 900.0;
const GIANT_UFO_MAX_PULL_SPEED = 260.0;
const GIANT_UFO_POSITION = $.V(CX, 760.0);
const GIANT_UFO_CLOCK_EPSILON = 1e-08;
const WORKER_SHAKE_INTERVAL = 4.0;
const WORKER_SHAKE_DURATION = 1.6;
const WORKER_SHAKE_AMPLITUDE = 28.0;
const WORKER_SHAKE_OSCILLATIONS = 3.0;
const WORKER_SHAKE_TAPER = 180.0;
const WORKER_CLOCK_EPSILON = 1e-08;
const TRAIT_KEYS = ["heavy", "bouncy", "small"];
const TRAIT_NAMES = {"heavy": "무거움", "bouncy": "탄력", "small": "작음"};
const TRAIT_DATA = {"heavy": {"name": "무거움", "desc": "밀도 1.7배 · 같은 충격에 덜 밀림", "density": 1.7, "restitution": 0.0, "radius_scale": 1.0}, "bouncy": {"name": "탄력", "desc": "반발력 +0.16 · 벽과 공에서 더 튀어 오름", "density": 1.0, "restitution": 0.16, "radius_scale": 1.0}, "small": {"name": "작음", "desc": "반지름 0.8배 · 좁은 틈 통과", "density": 1.0, "restitution": 0.0, "radius_scale": 0.8}};
const COURSE_NAMES = ["기본 코스", "돌풍 코스", "촘촘 코스"];
const SHORTCUT_Y = 718.0;
const SHORTCUT_END_Y = 836.0;
const SHORTCUT_OPENING = 14.0;
const OVERTAKE_SAMPLE_INTERVAL = 0.1;
const OVERTAKE_HYSTERESIS = 3.0;
const OVERTAKE_PAIR_COOLDOWN = 1.2;
const OVERTAKE_DISPLAY_DURATION = 1.15;
const SKILL_KEYS = ["magnet", "ice", "grow"];
const PLAYER_SKILLS = {"magnet": {"name": "🧲 자석", "desc": "6초마다 가까운 상대 1명을 3초간 끌어당깁니다."}, "ice": {"name": "❄ 얼리기", "desc": "6초마다 상대 1명을 2초간 움직이지 못하게 합니다."}, "grow": {"name": "🟣 커져라", "desc": "6초마다 상대 1명의 반지름을 한 단계(+3) 키웁니다. 최대 34."}};
const PEG_BAND_HEIGHT = 64.0;
const FOX_SHRINK_FROM = 90.0;
export class plinko_sim {
	constructor() {
		this.finish_extra = 0.0;
		this.ext_path = [];
		this._ext_rng = new $.RNG();
		this._ext_line = [];
		this._ext_line_count = (-1);
		this._ext_line_len = 0.0;
		this.extend_count = 0;
		this.extend_at = (-100.0);
		this.state = {};
		this.balls = [];
		this.pegs = [];
		this.bombs = [];
		this.windmills = [];
		this.ufos = [];
		this.giant_ufo = {};
		this._giant_ufo_rng = new $.RNG();
		this.mushrooms = [];
		this.particles = [];
		this.wall_hits = [];
		this.skill_choices = [];
		this.player_count = 8;
		this.course_index = 0;
		this._trait_rng = new $.RNG();
		this.race_serial = 0;
		this.overtake_event = {"serial": 0, "winner_id": (-1), "passed_id": (-1), "remaining": 0.0};
		this._overtake_accumulator = 0.0;
		this._overtake_clock = 0.0;
		this._overtake_next_event = 0.0;
		this._overtake_previous_progress = {};
		this._overtake_previous_edges = [];
		this._overtake_pair_sides = {};
		this._overtake_pair_cooldowns = {};
		this._overtake_ignore_ids = {};
		this.windX = 0.0;
		this.windY = 0.0;
		this.windTimer = 0.6;
		this.shake = 0.0;
		this.globalFlash = 0.0;
		this.time_ms = 0.0;
		this._wall_time_ms = (-1.0);
		this._worker_shake_cache_elapsed = Infinity;
		this._worker_shake_cache_mode = "";
		this._worker_shake_cache = {};
		this.announcement = "";
		this.announcement_time = 0.0;
		this.announcement_serial = 0;
		this.initial_seed = 12345;
		this.rng = new $.RNG();
		this.events = new $.mods.events();
		this._collision_grid = {};
		this._collision_used_cells = [];
		this._collision_seen = {};
		this._pair_chip_times = {};
		this._confinement_ids = {};
		this._deformation_rng = new $.RNG();
		this._deformation_particle_pool = [];
		this._deformation_particle_count = 0;
		this.deformation_fx_enabled = true;
		this._shape_directions = [];
		this._magnet_sources = [];
		this._camera_follow = new $.mods.camera_follow();
		this._frame_collision_cache_active = false;
		this._wall_hit_groups = [[], [], [], [], [], []];
		this._wall_profile_fields = [[], [], [], [], [], []];
		this._peg_collision_bands = {};
		this._empty_peg_band = [];
		if (this._init) this._init();
	}
	_init() {
		for (let i = 0, i$e = BALL_SHAPE_VERTICES; i < i$e; i += 1) {
			this._shape_directions.push($.V.from_angle((($.TAU * i) / BALL_SHAPE_VERTICES)));
		}
		this.events.init(this);
		this.reset();
	}
	rand(a, b) {
		return this.rng.randf_range(a, b);
	}
	color_value(value) {
		if ((value instanceof $.Color)) {
			return value;
		}
		let parts = String(value).split(",");
		if (($.size(parts) >= 3)) {
			return $.C((Number(parts[0]) / 255.0), (Number(parts[1]) / 255.0), (Number(parts[2]) / 255.0));
		}
		return $.Color.from_string(String(value), $.C.WHITE);
	}
	player_color(index, count = (-1)) {
		let n = ((count < 1) ? this.player_count : count);
		let h = ($.round(((Number(index) * 360.0) / n)) / 360.0);
		let light = 0.61;
		let sat = 0.74;
		let value = (light + (sat * Math.min(light, (1.0 - light))));
		return $.Color.from_hsv($.fposmod(h, 1.0), (2.0 * (1.0 - (light / value))), value);
	}
	set_player_count(n) {
		if (($.get(this.state, "mode", "PLACEMENT") !== "PLACEMENT")) {
			return false;
		}
		this.player_count = $.clampi(n, 1, 50);
		while (($.size(this.skill_choices) < this.player_count)) {
			this.skill_choices.push("magnet");
		}
		return true;
	}
	set_skill(i, key) {
		if ((((($.get(this.state, "mode", "PLACEMENT") === "RACING") || (i < 0)) || (i >= this.player_count)) || !($.has(SKILL_KEYS, key)))) {
			return false;
		}
		while (($.size(this.skill_choices) < this.player_count)) {
			this.skill_choices.push("magnet");
		}
		this.skill_choices[i] = key;
		return true;
	}
	set_course(index) {
		if (((($.get(this.state, "mode", "PLACEMENT") !== "PLACEMENT") || (index < 0)) || (index >= $.size(COURSE_NAMES)))) {
			return false;
		}
		if ((this.course_index === index)) {
			return true;
		}
		this.course_index = index;
		let previous_rng_state = Math.trunc(this.rng.state);
		this.rng.seed = this.initial_seed;
		this.build_pegs();
		this.rng.state = previous_rng_state;
		this.windX = 0.0;
		this.windY = 0.0;
		this.windTimer = 0.0;
		return true;
	}
	reset(n = 8, seed_value = 12345) {
		this._camera_follow.reset();
		this.initial_seed = seed_value;
		this.rng.seed = seed_value;
		this._trait_rng.seed = $.xor(seed_value, 362157263188);
		this.race_serial = 0;
		this._reset_overtakes();
		this.state = {"mode": "PLACEMENT", "startTs": null, "elapsed": 0.0, "cameraX": 0.0, "cameraY": 0.0, "dropX": CX, "finishOrder": [], "selected": null, "placed": 0};
		this.player_count = $.clampi(n, 1, 50);
		while (($.size(this.skill_choices) < this.player_count)) {
			this.skill_choices.push("magnet");
		}
		$.clear(this.balls);
		$.clear(this.pegs);
		$.clear(this.bombs);
		$.clear(this.particles);
		$.clear(this.mushrooms);
		this._reset_deformation();
		$.clear(this._collision_grid);
		$.clear(this._collision_used_cells);
		$.clear(this._collision_seen);
		$.clear(this._magnet_sources);
		this._frame_collision_cache_active = false;
		$.clear(this._peg_collision_bands);
		for (let group of this._wall_hit_groups) {
			$.clear(group);
		}
		this.windmills = [];
		let positions = [[(CX - 45), 350], [(CX + 40), 460], [CX, 590], [(CX - 45), 710], [(CX + 40), 850], [CX, 970], [(CX - 45), 1080], [(CX + 40), 1200], [CX, 1320]];
		for (let i = 0, i$e = $.size(positions); i < i$e; i += 1) {
			this.windmills.push({"x": Number(positions[i][0]), "y": Number(positions[i][1]), "a": (i * 0.47), "s": ((0.85 + (i * 0.04)) * (((i % 2) === 0) ? 1.0 : (-1.0))), "hp": 100.0, "player": false});
		}
		for (let i = 0, i$e = 2; i < i$e; i += 1) {
			let a = [2.78, 2.05][i];
			this.windmills.push({"x": (ELBOW_CX + (Math.cos(a) * ELBOW_R)), "y": (ELBOW_CY + (Math.sin(a) * ELBOW_R)), "a": 0.0, "s": ((i === 0) ? 1.1 : (-1.15)), "hp": 100.0, "player": false});
		}
		this.ufos = [];
		this._reset_giant_ufo();
		this.windX = 0.0;
		this.windY = 0.0;
		this.windTimer = 0.6;
		this.shake = 0.0;
		this.globalFlash = 0.0;
		this.time_ms = 0.0;
		this._wall_time_ms = (-1.0);
		this._worker_shake_cache_elapsed = Infinity;
		this._worker_shake_cache_mode = "";
		$.clear(this._worker_shake_cache);
		this.announcement = "";
		this.announcement_time = 0.0;
		this.announcement_serial = 0;
		this.build_pegs();
		this.events.reset();
	}
	build_pegs() {
		$.clear(this.pegs);
		for (let row = 0, row$e = 22; row < row$e; row += 1) {
			let y = (128.0 + (row * 59.0));
			if (((y >= (SHORTCUT_Y - 12.0)) && (y <= (SHORTCUT_END_Y + 12.0)))) {
				continue;
			}
			let bounds = this.funnel_bounds(y);
			let width = (bounds.right - bounds.left);
			let holes = Math.max(2, Math.trunc($.round((([14.0, 11.0, 9.0][this.course_index] * width) / (PLAY_R - PLAY_L)))));
			let cuts = [];
			for (let _i = 0, _i$e = holes; _i < _i$e; _i += 1) {
				let cut = this.rand((bounds.left + 12.0), (bounds.right - 12.0));
				if ((this.course_index === 2)) {
					cut = $.lerpf(cut, (bounds.left + (width * (((row % 2) === 0) ? 0.32 : 0.68))), 0.25);
				}
				cuts.push(cut);
			}
			cuts.sort((a, b) => a - b);
			let cur = (bounds.left + 3.0);
			for (let hx of cuts) {
				let hs = (hx - this.rand(10.0, 15.0));
				let he = (hx + this.rand(10.0, 15.0));
				if (((hs - cur) > 10.0)) {
					this.pegs.push({"x": ((cur + hs) / 2.0), "y": y, "hw": ((hs - cur) / 2.0), "hh": 3.5});
				}
				cur = he;
			}
			if (((bounds.right - cur) > 10.0)) {
				this.pegs.push({"x": (((cur + bounds.right) - 3.0) / 2.0), "y": y, "hw": (((bounds.right - 3.0) - cur) / 2.0), "hh": 3.5});
			}
		}
		for (let peg of this.shortcut_geometry().rects) {
			this.pegs.push($.dup(peg));
		}
	}
	shortcut_geometry() {
		let left_edge = ((CX - 136.0) + 3.0);
		let right_edge = ((CX + 136.0) - 3.0);
		let opening_left = (CX - (SHORTCUT_OPENING * 0.5));
		let opening_right = (CX + (SHORTCUT_OPENING * 0.5));
		let gate_outer = 55.0;
		let shelf_inner = 44.0;
		let rects = [{"x": (((CX - gate_outer) + opening_left) * 0.5), "y": SHORTCUT_Y, "hw": (((opening_left - CX) + gate_outer) * 0.5), "hh": 3.5, "shortcut": "gate"}, {"x": (((CX + gate_outer) + opening_right) * 0.5), "y": SHORTCUT_Y, "hw": (((CX + gate_outer) - opening_right) * 0.5), "hh": 3.5, "shortcut": "gate"}, {"x": (((left_edge + CX) - shelf_inner) * 0.5), "y": SHORTCUT_END_Y, "hw": (((CX - shelf_inner) - left_edge) * 0.5), "hh": 3.5, "shortcut": "detour"}, {"x": (((right_edge + CX) + shelf_inner) * 0.5), "y": SHORTCUT_END_Y, "hw": (((right_edge - CX) - shelf_inner) * 0.5), "hh": 3.5, "shortcut": "detour"}];
		return {"center_x": CX, "gate_y": SHORTCUT_Y, "opening_width": SHORTCUT_OPENING, "opening_left": opening_left, "opening_right": opening_right, "gate_half_height": 3.5, "chute_end_y": SHORTCUT_END_Y, "chute_left": (CX - shelf_inner), "chute_right": (CX + shelf_inner), "detour_gaps": [$.V(left_edge, (CX - gate_outer)), $.V((CX + gate_outer), right_edge)], "rects": rects};
	}
	_rebuild_wall_hit_groups() {
		for (let group of this._wall_hit_groups) {
			$.clear(group);
		}
		for (let hit of this.wall_hits) {
			if (($.has(["v", "h", "e"], hit.kind) && ((hit.side === (-1)) || (hit.side === 1)))) {
				let index = (((hit.kind === "v") ? 0 : ((hit.kind === "h") ? 2 : 4)) + ((hit.side === (-1)) ? 0 : 1));
				this._wall_hit_groups[index].push(hit);
			}
		}
		for (let group_index = 0, group_index$e = 6; group_index < group_index$e; group_index += 1) {
			let fields = [];
			for (let hit of this._wall_hit_groups[group_index]) {
				fields.push(hit.pos);
				fields.push(Math.max(1.0, hit.w));
				fields.push(hit.power);
			}
			this._wall_profile_fields[group_index] = fields;
		}
	}
	_rebuild_peg_collision_bands() {
		$.clear(this._peg_collision_bands);
		let maximum_radius = 34.0;
		for (let ball of this.balls) {
			maximum_radius = Math.max(maximum_radius, ball.r);
		}
		for (let index = 0, index$e = $.size(this.pegs); index < index$e; index += 1) {
			let y = this.pegs[index].y;
			let reach = (this.pegs[index].hh + maximum_radius);
			for (let band = Math.floor(((y - reach) / PEG_BAND_HEIGHT)), band$e = (Math.floor(((y + reach) / PEG_BAND_HEIGHT)) + 1); band < band$e; band += 1) {
				if (!($.has(this._peg_collision_bands, band))) {
					this._peg_collision_bands[band] = [];
				}
				this._peg_collision_bands[band].push(index);
			}
		}
	}
	wall_profile_contribution(pos, hit) {
		let d = ((pos - hit.pos) / Math.max(1.0, hit.w));
		if ((Math.abs(d) >= WALL_PROFILE_REACH)) {
			return 0.0;
		}
		let t = (1.0 - ((d * d) / 9.0));
		return ((hit.power * t) * t);
	}
	wall_seam_weight(kind, pos) {
		let distance = 60.0;
		if ((kind === "v")) {
			distance = (ELBOW_START_Y - pos);
		} else if ((kind === "h")) {
			distance = (pos - HORIZ_START_X);
		} else if ((kind === "e")) {
			distance = Math.min((pos - ((ELBOW_R * Math.PI) / 2.0)), ((ELBOW_R * Math.PI) - pos));
		}
		let t = $.clampf((distance / ((kind === "e") ? 38.0 : 60.0)), 0.0, 1.0);
		return ((t * t) * (3.0 - (2.0 * t)));
	}
	wall_offset(kind, pos, side) {
		let off = 0.0;
		if (((this._frame_collision_cache_active && $.has(["v", "h", "e"], kind)) && ((side === (-1)) || (side === 1)))) {
			let group_index = (((kind === "v") ? 0 : ((kind === "h") ? 2 : 4)) + ((side === (-1)) ? 0 : 1));
			let fields = this._wall_profile_fields[group_index];
			for (let field = 0, field$e = $.size(fields); field < field$e; field += 3) {
				let d = ((pos - fields[field]) / fields[(field + 1)]);
				if ((Math.abs(d) >= WALL_PROFILE_REACH)) {
					continue;
				}
				let t = (1.0 - ((d * d) / 9.0));
				off += ((fields[(field + 2)] * t) * t);
			}
		} else {
			for (let hit of this.wall_hits) {
				if (((hit.kind === kind) && (hit.side === side))) {
					off += this.wall_profile_contribution(pos, hit);
				}
			}
		}
		let cap = ((kind === "v") ? 24.0 : ((kind === "e") ? 18.0 : 28.0));
		return ($.clampf(off, 0.0, cap) * this.wall_seam_weight(kind, pos));
	}
	deform_wall(kind, pos, side, energy = 1.0) {
		if ((!($.has(["v", "h", "e"], kind)) || !($.has([(-1), 1], side)))) {
			return;
		}
		let power = $.clampf(energy, 0.7, 7.0);
		let width = (((kind === "e") ? 22.0 : ((kind === "v") ? 32.0 : 44.0)) + (power * 3.0));
		let closest = null;
		let closest_distance = Infinity;
		let group_count = 0;
		for (let hit of this.wall_hits) {
			if (((hit.kind === kind) && (hit.side === side))) {
				group_count += 1;
				let distance = Math.abs((hit.pos - pos));
				if ((distance < closest_distance)) {
					closest = hit;
					closest_distance = distance;
				}
			}
		}
		if (((closest != null) && ((closest_distance < 20.0) || (group_count >= 13)))) {
			closest.power = Math.min(28.0, (closest.power + power));
			closest.w = Math.max(closest.w, Math.max(width, (closest_distance / 2.0)));
		} else {
			this.wall_hits.push({"kind": kind, "pos": pos, "side": side, "power": power, "w": width, "age": 0.0});
		}
		if (this._frame_collision_cache_active) {
			this._rebuild_wall_hit_groups();
		}
		let at = $.V.ZERO();
		if ((kind === "v")) {
			let bounds = this.funnel_bounds(pos);
			at = $.V(((side < 0) ? bounds.left : bounds.right), pos);
		} else if ((kind === "h")) {
			let bounds = this.horizontal_bounds(pos);
			at = $.V(pos, ((side < 0) ? bounds.top : bounds.bot));
		} else {
			let angle = (pos / ELBOW_R);
			let bounds = this.elbow_bounds(angle);
			at = $.V(ELBOW_CX, ELBOW_CY).add($.V.from_angle(angle).mul(((side < 0) ? bounds.inner : bounds.outer)));
		}
		this._deformation_burst(at, $.C(1.0, 0.73, 0.86), 5);
	}
	elbow_bounds(angle) {
		let pos = (angle * ELBOW_R);
		return {"inner": ((ELBOW_R - TUBE_HALF) - this.wall_offset("e", pos, (-1))), "outer": ((ELBOW_R + TUBE_HALF) + this.wall_offset("e", pos, 1))};
	}
	_wall_impact(ball, kind, pos, side, normal, wall_velocity = $.V.ZERO()) {
		let impact = (-($.V(ball.vx, ball.vy).sub(wall_velocity)).dot(normal));
		if ((impact <= WALL_DENT_IMPACT)) {
			return;
		}
		let key = (kind + String(side));
		let contacts = $.get(ball, "wall_contacts", {});
		if ((this.state.elapsed < ($.get(contacts, key, (-Infinity)) + WALL_DENT_COOLDOWN))) {
			return;
		}
		contacts[key] = this.state.elapsed;
		ball.wall_contacts = contacts;
		this.deform_wall(kind, pos, side, (0.7 + ((impact - WALL_DENT_IMPACT) / 95.0)));
	}
	_sync_body(ball) {
		let density = Math.max(0.05, $.get(ball, "trait_density", 1.0));
		if ((($.get(ball, "body_radius", (-1.0)) === ball.r) && ($.get(ball, "body_density", (-1.0)) === density))) {
			return;
		}
		let mass = Math.max(0.05, (((density * ball.r) * ball.r) / (BASE_R * BASE_R)));
		ball.mass = mass;
		ball.inertia = (((0.5 * mass) * ball.r) * ball.r);
		ball.inv_mass = (1.0 / mass);
		ball.inv_inertia = (1.0 / ball.inertia);
		ball.body_radius = ball.r;
		ball.body_density = density;
		if (!($.has(ball, "omega"))) {
			ball.omega = 0.0;
		}
	}
	ball_contact_offset(ball, direction) {
		if (($.get(ball, "shape_revision", 0) === 0)) {
			return direction.mul(ball.r);
		}
		let local = direction.rotated((-ball.rot));
		let nearest = $.round(((local.angle() * BALL_SHAPE_VERTICES) / $.TAU));
		let support = (-Infinity);
		let point = $.V.ZERO();
		let ties = 0;
		for (let offset = (-4), offset$e = 5; offset < offset$e; offset += 1) {
			let index = $.posmod((nearest + offset), BALL_SHAPE_VERTICES);
			let vertex = this._shape_directions[index].mul(ball.shape[index]).mul(ball.r);
			let projection = vertex.dot(local);
			if ((projection > (support + 1e-05))) {
				support = projection;
				point = vertex;
				ties = 1;
			} else if ((Math.abs((projection - support)) <= 1e-05)) {
				point = point.add(vertex);
				ties += 1;
			}
		}
		return (point.div(Math.max(1.0, ties))).rotated(ball.rot);
	}
	_contact_velocity(ball, arm) {
		return $.V(ball.vx, ball.vy).add($.V((-arm.y), arm.x).mul($.get(ball, "omega", 0.0)));
	}
	_apply_impulse(ball, impulse, arm) {
		ball.vx += (impulse.x * ball.inv_mass);
		ball.vy += (impulse.y * ball.inv_mass);
		ball.omega += (arm.cross(impulse) * ball.inv_inertia);
	}
	_surface_impulse(ball, normal, surface_velocity = $.V.ZERO(), restitution = REST, friction = CONTACT_FRICTION) {
		this._sync_body(ball);
		let arm = this.ball_contact_offset(ball, normal.neg());
		let relative = this._contact_velocity(ball, arm).sub(surface_velocity);
		let approaching = relative.dot(normal);
		if ((approaching >= 0.0)) {
			return 0.0;
		}
		let tilt = this._local_slope_tilt(ball, normal);
		if (((tilt !== 0.0) && (approaching < (-REST_SPEED)))) {
			normal = normal.rotated(tilt);
			approaching = Math.min(relative.dot(normal), (-0.001));
		}
		restitution *= (1.0 - $.clampf((Number($.get(ball, "shape_damage", 0.0)) * 1.0), 0.0, 0.25));
		let cross_n = arm.cross(normal);
		let effective_mass = (ball.inv_mass + ((cross_n * cross_n) * ball.inv_inertia));
		let bounce = (((approaching < (-REST_SPEED)) && (restitution > 0.0)) ? $.clampf((restitution + $.get(ball, "trait_restitution", 0.0)), 0.0, 0.95) : 0.0);
		let normal_impulse = (((-(1.0 + bounce)) * approaching) / effective_mass);
		this._apply_impulse(ball, normal.mul(normal_impulse), arm);
		let tangent = $.V((-normal.y), normal.x);
		let cross_t = arm.cross(tangent);
		let slip = (this._contact_velocity(ball, arm).sub(surface_velocity)).dot(tangent);
		let tangent_impulse = $.clampf(((-slip) / (ball.inv_mass + ((cross_t * cross_t) * ball.inv_inertia))), ((-friction) * normal_impulse), (friction * normal_impulse));
		this._apply_impulse(ball, tangent.mul(tangent_impulse), arm);
		return (-approaching);
	}
	_wall_response(ball, normal, penetration, wall_velocity = $.V.ZERO()) {
		this._confinement_ids[ball.id] = true;
		ball.x += (normal.x * penetration);
		ball.y += (normal.y * penetration);
		ball.last_touch = this.state.elapsed;
		let wall_hit = this._surface_impulse(ball, normal, wall_velocity, WALL_REST, WALL_FRICTION);
		this._surface_chip(ball, normal, wall_hit);
	}
	_peg_response(ball, collision) {
		this._confinement_ids[ball.id] = true;
		let normal = $.V(collision.nx, collision.ny);
		ball.x += (normal.x * collision.pen);
		ball.y += (normal.y * collision.pen);
		ball.last_touch = this.state.elapsed;
		let peg_hit = this._surface_impulse(ball, normal);
		this._surface_chip(ball, normal, peg_hit);
	}
	funnel_rest_half(y) {
		if ((y >= ELBOW_START_Y)) {
			return (NECK_W * 0.5);
		}
		let t = $.clampf((y / ELBOW_START_Y), 0.0, 1.0);
		let full = ((PLAY_R - PLAY_L) / 2.0);
		let neck = (NECK_W / 2.0);
		let wave = ((Math.cos(((t * Math.PI) * 6.0)) * 54.0) * (1.0 - (t * 0.82)));
		let half = $.clampf(((full + ((neck - full) * t)) + wave), neck, full);
		let chamber = ($.smoothstep(590.0, 675.0, y) * (1.0 - $.smoothstep(850.0, 960.0, y)));
		half += (Math.max(0.0, (136.0 - half)) * chamber);
		return half;
	}
	funnel_bounds(y) {
		if ((y >= ELBOW_START_Y)) {
			return {"left": NECK_L, "right": NECK_R};
		}
		let half = this.funnel_rest_half(y);
		return {"left": ((CX - half) - this.wall_offset("v", y, (-1))), "right": ((CX + half) + this.wall_offset("v", y, 1))};
	}
	tube_wave(x, t = (-1.0)) {
		if ((t < 0.0)) {
			t = this.time_ms;
		}
		let u = $.clampf(((x - HORIZ_START_X) / 180.0), 0.0, 1.0);
		return ((((Math.sin((((x - HORIZ_START_X) / 165.0) - (t / 520.0))) * 14.0) * u) * u) * (3.0 - (2.0 * u)));
	}
	worker_shake_state(t = (-1.0)) {
		let sample_ms = ((t < 0.0) ? ((this._wall_time_ms >= 0.0) ? this._wall_time_ms : this.time_ms) : t);
		let elapsed = Math.max(0.0, (this.state.elapsed + ((sample_ms - this.time_ms) / 1000.0)));
		if (((elapsed === this._worker_shake_cache_elapsed) && (this.state.mode === this._worker_shake_cache_mode))) {
			return this._worker_shake_cache;
		}
		let cycle = Math.floor(((elapsed + WORKER_CLOCK_EPSILON) / WORKER_SHAKE_INTERVAL));
		let phase = Math.max(0.0, (elapsed - (cycle * WORKER_SHAKE_INTERVAL)));
		let active = (((this.state.mode === "RACING") && (cycle > 0)) && (phase < (WORKER_SHAKE_DURATION - WORKER_CLOCK_EPSILON)));
		let result = {"active": active, "cycle": cycle, "phase": phase, "offset": 0.0, "velocity": 0.0, "envelope": 0.0, "next_trigger": ((cycle + 1) * WORKER_SHAKE_INTERVAL)};
		if (!(active)) {
			return result;
		}
		let u = (phase / WORKER_SHAKE_DURATION);
		let envelope = (Math.sin((Math.PI * u)) * Math.sin((Math.PI * u)));
		let wave = Math.sin((($.TAU * WORKER_SHAKE_OSCILLATIONS) * u));
		let envelope_velocity = ((Math.PI / WORKER_SHAKE_DURATION) * Math.sin(($.TAU * u)));
		let wave_velocity = ((($.TAU * WORKER_SHAKE_OSCILLATIONS) / WORKER_SHAKE_DURATION) * Math.cos((($.TAU * WORKER_SHAKE_OSCILLATIONS) * u)));
		result.envelope = envelope;
		result.offset = ((WORKER_SHAKE_AMPLITUDE * envelope) * wave);
		result.velocity = (WORKER_SHAKE_AMPLITUDE * ((envelope_velocity * wave) + (envelope * wave_velocity)));
		return result;
	}
	_cache_worker_shake(t) {
		this._worker_shake_cache = this.worker_shake_state(t);
		this._worker_shake_cache_elapsed = Math.max(0.0, (this.state.elapsed + ((t - this.time_ms) / 1000.0)));
		this._worker_shake_cache_mode = this.state.mode;
	}
	horizontal_shake_weight(x) {
		let u = $.clampf(((x - HORIZ_START_X) / WORKER_SHAKE_TAPER), 0.0, 1.0);
		return ((u * u) * (3.0 - (2.0 * u)));
	}
	horizontal_shake_offset(x, t = (-1.0)) {
		return (this.worker_shake_state(t).offset * this.horizontal_shake_weight(x));
	}
	horizontal_shake_velocity(x, t = (-1.0)) {
		return (this.worker_shake_state(t).velocity * this.horizontal_shake_weight(x));
	}
	horizontal_wall_velocity(x, t = (-1.0)) {
		let sample_ms = ((t < 0.0) ? ((this._wall_time_ms >= 0.0) ? this._wall_time_ms : this.time_ms) : t);
		let wave_velocity = ((this.tube_wave(x, (sample_ms + 1.0)) - this.tube_wave(x, (sample_ms - 1.0))) * 500.0);
		return $.V(0.0, (wave_velocity + this.horizontal_shake_velocity(x, sample_ms)));
	}
	horizontal_bounds(x, t = (-1.0)) {
		if ((t < 0.0)) {
			t = ((this._wall_time_ms >= 0.0) ? this._wall_time_ms : this.time_ms);
		}
		let wave = (this.tube_wave(x, t) + this.horizontal_shake_offset(x, t));
		return {"top": (((HORIZ_CY - TUBE_HALF) + wave) - this.wall_offset("h", x, (-1))), "bot": (((HORIZ_CY + TUBE_HALF) + wave) + this.wall_offset("h", x, 1))};
	}
	nearest_peg(x, y, max_d = 70.0) {
		let best = null;
		let best_distance = max_d;
		for (let peg of this.pegs) {
			let distance = $.V((peg.x - x), (peg.y - y)).length();
			if ((distance < best_distance)) {
				best = peg;
				best_distance = distance;
			}
		}
		return best;
	}
	carve(peg, x, width = 12.0) {
		if ((peg == null)) {
			return;
		}
		let idx = Math.trunc(this.pegs.indexOf(peg));
		if ((idx < 0)) {
			return;
		}
		let a = (peg.x - peg.hw);
		let b = (peg.x + peg.hw);
		let h1 = (x - (width / 2.0));
		let h2 = (x + (width / 2.0));
		this.pegs.splice(idx, 1);
		if (((h1 - a) > 7.0)) {
			this.pegs.push({"x": ((a + h1) / 2.0), "y": peg.y, "hw": ((h1 - a) / 2.0), "hh": peg.hh});
		}
		if (((b - h2) > 7.0)) {
			this.pegs.push({"x": ((h2 + b) / 2.0), "y": peg.y, "hw": ((b - h2) / 2.0), "hh": peg.hh});
		}
		if (this._frame_collision_cache_active) {
			this._rebuild_peg_collision_bands();
		}
	}
	announce(text) {
		this.announcement = text;
		this.announcement_time = 1.2;
		this.announcement_serial += 1;
	}
	burst(x, y, color = "220,190,255", n = 12) {
		let c = this.color_value(color);
		for (let _i = 0, _i$e = n; _i < _i$e; _i += 1) {
			let a = this.rand(0.0, $.TAU);
			let speed = this.rand(50.0, 180.0);
			this.particles.push({"x": x, "y": y, "vx": (Math.cos(a) * speed), "vy": (Math.sin(a) * speed), "age": 0.0, "life": this.rand(0.25, 0.55), "c": c});
		}
	}
	_reset_deformation() {
		$.clear(this.wall_hits);
		$.clear(this._pair_chip_times);
		$.clear(this._confinement_ids);
		this._deformation_rng.seed = $.xor(this.initial_seed, 1128810832);
		$.clear(this._deformation_particle_pool);
		this._deformation_particle_count = 0;
		for (let i = ($.size(this.particles) - 1), i$e = (-1); i > i$e; i += (-1)) {
			if ($.get(this.particles[i], "debris", false)) {
				this.particles.splice(i, 1);
			}
		}
		for (let group of this._wall_hit_groups) {
			$.clear(group);
		}
	}
	_new_ball_shape() {
		let shape = [];
		$.resize(shape, BALL_SHAPE_VERTICES);
		shape.fill(1.0);
		return shape;
	}
	ball_outline(ball, radius = (-1.0), rotation = Infinity) {
		let shape = ($.has(ball, "shape") ? ball.shape : this._new_ball_shape());
		let points = [];
		$.resize(points, BALL_SHAPE_VERTICES);
		let scale = ((radius < 0.0) ? ball.r : radius);
		let angle = ((rotation === Infinity) ? $.get(ball, "rot", 0.0) : rotation);
		let transform = $.XF(angle, $.V.ZERO());
		for (let i = 0, i$e = BALL_SHAPE_VERTICES; i < i$e; i += 1) {
			points[i] = transform.xform((this._shape_directions[i].mul(shape[i]).mul(scale)));
		}
		return points;
	}
	ball_collision_radius(ball, world_normal) {
		if (($.get(ball, "shape_revision", 0) === 0)) {
			return ball.r;
		}
		let local = world_normal.rotated((-$.get(ball, "rot", 0.0))).normalized();
		let shape = ball.shape;
		let support = 0.0;
		let nearest = $.round(((local.angle() * BALL_SHAPE_VERTICES) / $.TAU));
		for (let offset = (-4), offset$e = 5; offset < offset$e; offset += 1) {
			let index = $.posmod((nearest + offset), BALL_SHAPE_VERTICES);
			support = Math.max(support, (this._shape_directions[index].dot(local) * shape[index]));
		}
		return (support * ball.r);
	}
	ball_shape_radius(ball, world_angle) {
		return this.ball_collision_radius(ball, $.V.from_angle(world_angle));
	}
	chip_ball(ball, world_contact_normal, impact) {
		if ((impact <= BALL_CHIP_IMPACT)) {
			return false;
		}
		let shape = ($.has(ball, "shape") ? ball.shape : this._new_ball_shape());
		let sum = 0.0;
		for (let radius of shape) {
			sum += radius;
		}
		let budget = (sum - (BALL_SHAPE_VERTICES * BALL_SHAPE_MEAN_MIN));
		if ((budget <= 0.0001)) {
			return false;
		}
		let local = world_contact_normal.rotated((-$.get(ball, "rot", 0.0))).normalized();
		let center = (local.angle() + this._deformation_rng.randf_range((-0.18), 0.18));
		let strength = $.clampf(((impact - BALL_CHIP_IMPACT) / 260.0), 0.0, 1.0);
		let depth = ($.lerpf(0.018, 0.085, strength) * this._deformation_rng.randf_range(0.75, 1.25));
		let spread = ($.lerpf(0.22, 0.55, strength) * this._deformation_rng.randf_range(0.8, 1.2));
		let changed = false;
		for (let i = 0, i$e = BALL_SHAPE_VERTICES; i < i$e; i += 1) {
			let d = Math.abs($.angle_difference(center, (($.TAU * i) / BALL_SHAPE_VERTICES)));
			if ((d > (spread * 2.2))) {
				continue;
			}
			let falloff = Math.exp(((-(d * d)) / (((2.0 * spread) * spread) * 0.45)));
			let jag = this._deformation_rng.randf_range(0.55, 1.35);
			let loss = Math.min(((depth * falloff) * jag), budget);
			loss = Math.min(loss, (shape[i] - BALL_SHAPE_MIN));
			if ((loss > 1e-05)) {
				shape[i] -= loss;
				budget -= loss;
				changed = true;
			}
		}
		if ((changed && (strength > 0.45))) {
			let opposite = $.posmod($.round((((center + Math.PI) * BALL_SHAPE_VERTICES) / $.TAU)), BALL_SHAPE_VERTICES);
			shape[opposite] = Math.min(1.04, (shape[opposite] + (depth * 0.25)));
		}
		if (!(changed)) {
			return false;
		}
		ball.shape = shape;
		ball.shape_revision = ($.get(ball, "shape_revision", 0) + 1);
		ball.chip_count = ($.get(ball, "chip_count", 0) + 1);
		let remaining = 0.0;
		for (let radius of shape) {
			remaining += radius;
		}
		ball.shape_damage = $.clampf((1.0 - (remaining / BALL_SHAPE_VERTICES)), 0.0, 1.0);
		ball.irregularity = this.shape_irregularity(shape);
		this._deformation_burst($.V(ball.x, ball.y).add(world_contact_normal.mul(ball.r)), ball.color, (3 + Math.trunc((strength * 3.0))));
		return true;
	}
	shape_irregularity(shape) {
		let mean = 0.0;
		for (let radius of shape) {
			mean += radius;
		}
		mean /= Number($.size(shape));
		let spread = 0.0;
		let steps = 0.0;
		for (let i = 0, i$e = $.size(shape); i < i$e; i += 1) {
			spread += Math.abs((shape[i] - mean));
			steps += Math.abs((shape[i] - shape[((i + 1) % $.size(shape))]));
		}
		return $.clampf((((spread / $.size(shape)) * 6.0) + ((steps / $.size(shape)) * 4.0)), 0.0, 1.0);
	}
	_surface_chip(ball, normal, impact) {
		if ((impact <= SURFACE_CHIP_IMPACT)) {
			return;
		}
		if ((this.state.elapsed < ($.get(ball, "last_surface_chip", (-Infinity)) + SURFACE_CHIP_COOLDOWN))) {
			return;
		}
		ball.last_surface_chip = this.state.elapsed;
		this.chip_ball(ball, normal.neg(), (BALL_CHIP_IMPACT + ((impact - SURFACE_CHIP_IMPACT) * 0.8)));
	}
	_local_slope_tilt(ball, normal) {
		if (($.get(ball, "shape_revision", 0) === 0)) {
			return 0.0;
		}
		let shape = ball.shape;
		let local = (normal.neg()).rotated((-$.get(ball, "rot", 0.0)));
		let index = $.posmod($.round(((local.angle() * BALL_SHAPE_VERTICES) / $.TAU)), BALL_SHAPE_VERTICES);
		let slope = (shape[$.posmod((index + 1), BALL_SHAPE_VERTICES)] - shape[$.posmod((index - 1), BALL_SHAPE_VERTICES)]);
		return $.clampf((slope * 1.8), (-0.3), 0.3);
	}
	_deformation_burst(at, color, count) {
		if (!(this.deformation_fx_enabled)) {
			return;
		}
		for (let i = 0, i$e = Math.min(count, (DEFORMATION_PARTICLE_LIMIT - this._deformation_particle_count)); i < i$e; i += 1) {
			let particle = (!($.empty(this._deformation_particle_pool)) ? this._deformation_particle_pool.pop() : {});
			let angle = this._deformation_rng.randf_range(0.0, $.TAU);
			let speed = this._deformation_rng.randf_range(30.0, 100.0);
			Object.assign(particle, {"x": at.x, "y": at.y, "vx": (Math.cos(angle) * speed), "vy": (Math.sin(angle) * speed), "age": 0.0, "life": this._deformation_rng.randf_range(0.18, 0.42), "c": color, "debris": true, "chip": true, "angle": angle, "size": 1.5});
			this.particles.push(particle);
			this._deformation_particle_count += 1;
		}
	}
	damage(ball, amount = 1.0) {
		ball.hit = Math.min(30.0, ($.get(ball, "hit", 0.0) + amount));
	}
	place_obstacle(type, x, y) {
		if ((((this.state.mode !== "PLACEMENT") || (this.state.placed >= this.player_count)) || !($.has(["bomb", "windmill", "ufo", "mushroom"], type)))) {
			return false;
		}
		if ((y < ELBOW_START_Y)) {
			let bounds = this.funnel_bounds(y);
			x = $.clampf(x, (bounds.left + 24.0), (bounds.right - 24.0));
			y = $.clampf(y, 35.0, (ELBOW_START_Y - 20.0));
		} else {
			x = $.clampf(x, (HORIZ_START_X + 28.0), (FINISH_X - 30.0));
			y = (HORIZ_CY + this.tube_wave(x));
		}
		if (type === "bomb") {
			this.bombs.push({"x": x, "y": y, "w": this.rand(0.0, 6.28), "peg": this.nearest_peg(x, y, 85.0)});
		} else if (type === "windmill") {
			this.windmills.push({"x": x, "y": y, "a": this.rand(0.0, 6.28), "s": ((this.rand(0.0, 1.0) < 0.5) ? 0.8 : (-0.8)), "hp": 100.0, "player": true});
		} else if (type === "ufo") {
			this.ufos.push({"x": x, "y": y, "t": this.rand(3.0, 7.0), "pull": 0.0, "pullId": (-1), "player": true});
		} else if (type === "mushroom") {
			this.mushrooms.push({"x": x, "y": y, "r": 7.0, "seed": this.rand(0.0, 6.28), "used": false});
		}
		this.state.placed += 1;
		this.state.selected = null;
		this.burst(x, y, "205,220,255", 10);
		return true;
	}
	tap_world(pos) {
		if ((this.state.selected != null)) {
			this.place_obstacle(String(this.state.selected), pos.x, pos.y);
		} else if ((this.state.mode === "PLACEMENT")) {
			this.state.dropX = $.clampf(pos.x, (PLAY_L + 45.0), (PLAY_R - 45.0));
		}
	}
	start_race() {
		if ((this.state.mode === "RACING")) {
			return false;
		}
		$.clear(this.balls);
		this._reset_deformation();
		this.state.finishOrder = [];
		this.race_serial += 1;
		this._reset_overtakes();
		for (let i = 0, i$e = this.player_count; i < i$e; i += 1) {
			let trait_key = TRAIT_KEYS[this._trait_rng.randi_range(0, ($.size(TRAIT_KEYS) - 1))];
			let trait_data = TRAIT_DATA[trait_key];
			let row = Math.trunc(i / 15);
			let col = (i % 15);
			let row_n = Math.min(15, (this.player_count - (row * 15)));
			let sx = (this.state.dropX - (((row_n - 1) * 19.0) / 2.0));
			this.balls.push({"id": i, "name": $.fmt("P%d", (i + 1)), "color": this.player_color(i), "x": $.clampf((sx + (col * 19.0)), (PLAY_L + 20.0), (PLAY_R - 20.0)), "y": (30.0 + (row * 19.0)), "vx": this.rand((-25.0), 25.0), "vy": 0.0, "r": (BASE_R * trait_data.radius_scale), "skill": this.skill_choices[i], "trait": trait_key, "trait_density": trait_data.density, "trait_restitution": trait_data.restitution, "trait_radius_scale": trait_data.radius_scale, "skillTimer": 6.0, "magnetTime": 0.0, "magnetTarget": (-1), "zone": "vertical", "landed": false, "recorded": false, "hit": 0.0, "rot": 0.0, "omega": 0.0, "freeze": 0.0, "burn": 0.0, "grow": 0.0, "slow": 0.0, "stuckT": 0.0, "lastProg": 30.0, "knockTime": 0.0, "hitGuard": 0.0, "shape": this._new_ball_shape(), "shape_revision": 0, "chip_count": 0, "shape_damage": 0.0, "wall_contacts": {}});
		}
		for (let ball of this.balls) {
			this._sync_body(ball);
		}
		this.state.mode = "RACING";
		this.state.startTs = this.time_ms;
		this.state.elapsed = 0.0;
		this._reset_giant_ufo();
		this.events.laser = null;
		this.events.reset_bosses();
		this.announce("🏁 레이스 시작!");
		return true;
	}
	_reset_giant_ufo() {
		this.finish_extra = 0.0;
		this.ext_path = [];
		this._ext_line_count = (-1);
		this._ext_rng.seed = $.xor(this.initial_seed, 77123);
		this.extend_count = 0;
		this.extend_at = (-100.0);
		this._giant_ufo_rng.seed = $.xor(this.initial_seed, 306171694676);
		this.giant_ufo = {"x": GIANT_UFO_POSITION.x, "y": GIANT_UFO_POSITION.y, "target_id": (-1), "remaining": 0.0, "next_trigger": GIANT_UFO_INTERVAL, "trigger_count": 0, "last_trigger": 0.0, "last_target_id": (-1)};
	}
	update_giant_ufo() {
		if ((this.state.mode !== "RACING")) {
			return;
		}
		while (((this.state.elapsed + GIANT_UFO_CLOCK_EPSILON) >= this.giant_ufo.next_trigger)) {
			this.giant_ufo.last_trigger = this.giant_ufo.next_trigger;
			this.giant_ufo.next_trigger += GIANT_UFO_INTERVAL;
			this.giant_ufo.target_id = (-1);
			this.giant_ufo.last_target_id = (-1);
			let eligible_count = 0;
			for (let ball of this.balls) {
				if ((!$.t(ball.landed) && !$.t(ball.recorded))) {
					eligible_count += 1;
				}
			}
			if ((eligible_count === 0)) {
				continue;
			}
			let chosen = this._giant_ufo_rng.randi_range(0, (eligible_count - 1));
			for (let ball of this.balls) {
				if (($.t(ball.landed) || $.t(ball.recorded))) {
					continue;
				}
				if ((chosen === 0)) {
					this.giant_ufo.target_id = ball.id;
					this.giant_ufo.last_target_id = ball.id;
					this.giant_ufo.trigger_count += 1;
					break;
				}
				chosen -= 1;
			}
		}
		this.giant_ufo.remaining = ((this.giant_ufo.target_id >= 0) ? $.clampf(((this.giant_ufo.last_trigger + GIANT_UFO_DURATION) - this.state.elapsed), 0.0, GIANT_UFO_DURATION) : 0.0);
		if ((this.giant_ufo.remaining <= GIANT_UFO_CLOCK_EPSILON)) {
			this.giant_ufo.remaining = 0.0;
			this.giant_ufo.target_id = (-1);
		} else if ((this.giant_ufo.target_id >= 0)) {
			let target = this.ball_by_id(this.giant_ufo.target_id);
			if ((((target == null) || $.t(target.landed)) || $.t(target.recorded))) {
				this.giant_ufo.target_id = (-1);
				this.giant_ufo.remaining = 0.0;
			}
		}
	}
	giant_ufo_targets(ball) {
		return ((((this.giant_ufo.target_id === ball.id) && (this.giant_ufo.remaining > 0.0)) && !$.t(ball.landed)) && !$.t(ball.recorded));
	}
	apply_giant_ufo(ball, dt) {
		if (!(this.giant_ufo_targets(ball))) {
			return;
		}
		this._pull_toward_ufo(ball, dt);
	}
	_pull_toward_ufo(ball, dt) {
		let direction = $.V.ZERO();
		if (((ball.zone === "ext") && this.has_extension())) {
			direction = this.ext_project($.V(ball.x, ball.y)).tangent.neg();
		} else if ((ball.zone === "horizontal")) {
			direction = $.V.LEFT();
		} else if ((ball.zone === "elbow")) {
			let angle = $.clampf(Math.atan2((ball.y - ELBOW_CY), (ball.x - ELBOW_CX)), (Math.PI / 2.0), Math.PI);
			direction = $.V((-Math.sin(angle)), Math.cos(angle));
		} else {
			let delta = GIANT_UFO_POSITION.sub($.V(ball.x, ball.y));
			direction = delta.div(Math.max(40.0, delta.length()));
		}
		let impulse = direction.mul(GIANT_UFO_ACCELERATION).mul(dt);
		if ((impulse.x < 0.0)) {
			ball.vx = ((ball.vx > (-GIANT_UFO_MAX_PULL_SPEED)) ? Math.max((-GIANT_UFO_MAX_PULL_SPEED), (ball.vx + impulse.x)) : ball.vx);
		} else if ((impulse.x > 0.0)) {
			ball.vx = ((ball.vx < GIANT_UFO_MAX_PULL_SPEED) ? Math.min(GIANT_UFO_MAX_PULL_SPEED, (ball.vx + impulse.x)) : ball.vx);
		}
		if ((impulse.y < 0.0)) {
			ball.vy = ((ball.vy > (-GIANT_UFO_MAX_PULL_SPEED)) ? Math.max((-GIANT_UFO_MAX_PULL_SPEED), (ball.vy + impulse.y)) : ball.vy);
		} else if ((impulse.y > 0.0)) {
			ball.vy = ((ball.vy < GIANT_UFO_MAX_PULL_SPEED) ? Math.min(GIANT_UFO_MAX_PULL_SPEED, (ball.vy + impulse.y)) : ball.vy);
		}
	}
	has_extension() {
		return ($.size(this.ext_path) >= 2);
	}
	finish_x() {
		return (this.has_extension() ? this.ext_path[($.size(this.ext_path) - 1)].x : FINISH_X);
	}
	goal_x() {
		return GOAL_X;
	}
	ext_end() {
		return (this.has_extension() ? this.ext_path[($.size(this.ext_path) - 1)] : $.V(FINISH_X, HORIZ_CY));
	}
	ext_end_dir() {
		if (!(this.has_extension())) {
			return $.V.RIGHT();
		}
		return (this.ext_path[($.size(this.ext_path) - 1)].sub(this.ext_path[($.size(this.ext_path) - 2)])).normalized();
	}
	world_w() {
		let w = WORLD_W;
		for (let p of this.ext_path) {
			w = Math.max(w, (p.x + 220.0));
		}
		return w;
	}
	world_h() {
		let h = WORLD_H;
		for (let p of this.ext_path) {
			h = Math.max(h, (p.y + 260.0));
		}
		return h;
	}
	_segment_clear(a, b) {
		if (((b.y < EXT_MIN_Y) || (b.y > EXT_MAX_Y))) {
			return false;
		}
		let gap = ((TUBE_HALF * 2.0) + 46.0);
		if ((((b.y < (HORIZ_CY + gap)) && (b.y > (HORIZ_CY - gap))) && (b.x < (FINISH_X + 40.0)))) {
			return false;
		}
		for (let i = 0, i$e = ($.size(this.ext_path) - 2); i < i$e; i += 1) {
			let c = this.ext_path[i];
			let d = this.ext_path[(i + 1)];
			for (let k = 1, k$e = 5; k < k$e; k += 1) {
				let q = a.lerp(b, (k / 4.0));
				if ((q.distance_to($.Geometry2D.get_closest_point_to_segment(q, c, d)) < gap)) {
					return false;
				}
			}
		}
		return true;
	}
	update_extension() {
		if ((this.state.elapsed < EXTEND_START)) {
			return;
		}
		let steps = (Math.floor(((this.state.elapsed - EXTEND_START) / EXTEND_EVERY)) + 1);
		while (((this.extend_count < steps) && (this.finish_extra < (EXTEND_MAX - 0.5)))) {
			this._add_extension();
		}
	}
	_add_extension() {
		if ($.empty(this.ext_path)) {
			this.ext_path.push($.V(FINISH_X, HORIZ_CY));
		}
		let last = this.ext_path[($.size(this.ext_path) - 1)];
		let prev_dir = (($.size(this.ext_path) >= 2) ? this.ext_end_dir() : $.V.ZERO());
		let options = [];
		if (($.size(this.ext_path) >= 2)) {
			for (let d of [$.V.UP(), $.V.DOWN(), $.V.RIGHT()]) {
				if (($.veq(d, prev_dir.neg()))) {
					continue;
				}
				if ((($.veq(d, prev_dir)) && (this._ext_rng.randf() < 0.5))) {
					continue;
				}
				if (this._segment_clear(last, last.add((d * EXTEND_STEP)))) {
					options.push(d);
				}
			}
		}
		let dir = $.V.RIGHT();
		if (!($.empty(options))) {
			dir = options[this._ext_rng.randi_range(0, ($.size(options) - 1))];
		}
		this.ext_path.push(last.add(dir.mul(EXTEND_STEP)));
		this.finish_extra += EXTEND_STEP;
		this.extend_count += 1;
		this.extend_at = this.state.elapsed;
		this.shake = Math.max(this.shake, 6.0);
		let names = {[$.V.UP()]: "위쪽", [$.V.DOWN()]: "아래쪽", [$.V.RIGHT()]: "오른쪽"};
		this.announce($.fmt("🏁 골 지점이 %s으로 멀어졌어요! (+%dm)", [$.get(names, dir, "앞"), Math.trunc((EXTEND_STEP / 10.0))]));
	}
	ext_centerline() {
		if ((this._ext_line_count === $.size(this.ext_path))) {
			return this._ext_line;
		}
		this._ext_line_count = $.size(this.ext_path);
		let line = [];
		if (($.size(this.ext_path) >= 2)) {
			line.push(this.ext_path[0]);
			for (let i = 1, i$e = ($.size(this.ext_path) - 1); i < i$e; i += 1) {
				let a = this.ext_path[(i - 1)];
				let c = this.ext_path[i];
				let b = this.ext_path[(i + 1)];
				let din = (c.sub(a)).normalized();
				let dout = (b.sub(c)).normalized();
				if ((din.dot(dout) > 0.99)) {
					line.push(c);
					continue;
				}
				let r = Math.min(EXT_FILLET, (Math.min(a.distance_to(c), c.distance_to(b)) * 0.5));
				let p0 = c.sub(din.mul(r));
				let center = p0.add(dout.mul(r));
				let a0 = (p0.sub(center)).angle();
				let a1 = (c.add(dout.mul(r)).sub(center)).angle();
				let sweep = $.angle_difference(a0, a1);
				for (let k = 0, k$e = 9; k < k$e; k += 1) {
					line.push(center.add($.V.from_angle((a0 + ((sweep * k) / 8.0))).mul(r)));
				}
			}
			line.push(this.ext_path[($.size(this.ext_path) - 1)]);
		}
		this._ext_line = line;
		this._ext_line_len = 0.0;
		for (let i = 0, i$e = ($.size(line) - 1); i < i$e; i += 1) {
			this._ext_line_len += line[i].distance_to(line[(i + 1)]);
		}
		return this._ext_line;
	}
	ext_project(p) {
		let line = this.ext_centerline();
		let best = {"point": line[0], "tangent": $.V.RIGHT(), "along": 0.0, "dist": Infinity, "seg": 0};
		let acc = 0.0;
		for (let i = 0, i$e = ($.size(line) - 1); i < i$e; i += 1) {
			let a = line[i];
			let b = line[(i + 1)];
			let q = $.Geometry2D.get_closest_point_to_segment(p, a, b);
			let d = p.distance_to(q);
			if ((d < (Number(best.dist) - 0.001))) {
				best = {"point": q, "tangent": (b.sub(a)).normalized(), "along": (acc + a.distance_to(q)), "dist": d, "seg": i};
			}
			acc += a.distance_to(b);
		}
		return best;
	}
	ext_length() {
		this.ext_centerline();
		return this._ext_line_len;
	}
	_ext_physics(ball, dt, slow) {
		let latch = $.clampf(((this.state.elapsed - Number($.get(ball, "escort_at", this.state.elapsed))) / 0.4), 0.0, 1.0);
		ball.vy -= (((GRAV * dt) * slow) * latch);
		let info = this.ext_project($.V(ball.x, ball.y));
		let tangent = info.tangent;
		ball.vx += (((tangent.x * EXT_FLOW) * latch) * dt);
		ball.vy += (((tangent.y * EXT_FLOW) * latch) * dt);
		let side = $.V((-tangent.y), tangent.x);
		let lateral = $.V(ball.vx, ball.vy).dot(side);
		ball.vx -= (((side.x * lateral) * 1.5) * dt);
		ball.vy -= (((side.y * lateral) * 1.5) * dt);
		let p = $.V(ball.x, ball.y);
		let offset = p.sub(info.point);
		let dist = offset.length();
		let limit = ((TUBE_HALF - this.ball_collision_radius(ball, offset.div(Math.max(0.001, dist)))) - 0.5);
		if (((dist > limit) && (dist > 0.001))) {
			this._wall_response(ball, offset.neg().div(dist), (dist - limit));
		}
		if ((((Math.trunc(info.seg) === 0) && (Number(info.along) < 1.0)) && ($.V(ball.vx, ball.vy).dot(tangent) < 0.0))) {
			ball.vx = Math.max(ball.vx, 40.0);
		}
		let total = this.ext_length();
		let along = Number(info.along);
		if ((along > (total - ball.r))) {
			let end = this.ext_path[($.size(this.ext_path) - 1)];
			let dir = this.ext_end_dir();
			let back = end.sub(dir.mul(Number(ball.r)));
			ball.x = ((Math.abs(dir.x) > 0.5) ? back.x : ball.x);
			ball.y = ((Math.abs(dir.y) > 0.5) ? back.y : ball.y);
			let v = $.V(ball.vx, ball.vy);
			if ((v.dot(dir) > 0.0)) {
				v = v.sub(dir.mul(v.dot(dir)).mul(1.3));
				ball.vx = v.x;
				ball.vy = v.y;
			}
		}
		if ((!$.t(ball.recorded) && (along >= (total - 40.0)))) {
			ball.recorded = true;
			this.state.finishOrder.push({"id": ball.id, "name": ball.name, "color": ball.color, "time": this.state.elapsed, "trait": $.get(ball, "trait", "")});
			this.announce($.fmt("%d등 도착 · %s", [$.size(this.state.finishOrder), ball.name]));
		}
		if (($.t(ball.recorded) && (along >= ((total - ball.r) - 6.0)))) {
			ball.landed = true;
			ball.vx = 0.0;
			ball.vy = 0.0;
			ball.omega = 0.0;
		}
	}
	fox_position() {
		return $.V((HORIZ_START_X + (HORIZ_LEN * 0.47)), ((HORIZ_CY + TUBE_HALF) + (FOX_SIZE * 0.97)));
	}
	fox_shrink_mode() {
		return (this.state.elapsed >= FOX_SHRINK_FROM);
	}
	fox_timing() {
		if (!(this.fox_shrink_mode())) {
			return {"cycle": FOX_CYCLE, "charge": FOX_CHARGE_AT, "fire": FOX_FIRE_AT, "end": FOX_FIRE_END, "phase": $.fposmod(this.state.elapsed, FOX_CYCLE), "index": Math.floor((this.state.elapsed / FOX_CYCLE))};
		}
		let e = (this.state.elapsed - FOX_SHRINK_FROM);
		return {"cycle": 20.0, "charge": 16.5, "fire": 17.3, "end": 19.0, "phase": $.fposmod(e, 20.0), "index": (1000 + Math.floor((e / 20.0)))};
	}
	fox_phase() {
		return this.fox_timing().phase;
	}
	fox_firing() {
		let f = this.fox_timing();
		return (((this.state.mode === "RACING") && (f.phase >= f.fire)) && (f.phase < f.end));
	}
	fox_mouth() {
		let feet = this.fox_position();
		return feet.add($.V(((0.4375 - 0.5) * FOX_SIZE), ((-FOX_SIZE) + (0.25 * FOX_SIZE))));
	}
	fox_beam_end() {
		let m = this.fox_mouth();
		let dir = $.V(Math.sin(FOX_BEAM_TILT), (-Math.cos(FOX_BEAM_TILT)));
		let top = ((HORIZ_CY - TUBE_HALF) - 30.0);
		return m.add(dir.mul(((m.y - top) / Math.cos(FOX_BEAM_TILT))));
	}
	fox_step() {
		if (!(this.fox_firing())) {
			return;
		}
		let a = this.fox_mouth();
		let b = this.fox_beam_end();
		for (let ball of this.balls) {
			if ((($.t(ball.landed) || $.t(ball.recorded)) || (ball.zone !== "horizontal"))) {
				continue;
			}
			if ((Number($.get(ball, "warp_t", (-1.0))) >= 0.0)) {
				continue;
			}
			let p = $.V(ball.x, ball.y);
			let closest = $.Geometry2D.get_closest_point_to_segment(p, a, b);
			if ((p.distance_to(closest) <= (ball.r + FOX_BEAM_HALF))) {
				if (this.fox_shrink_mode()) {
					let cycle_index = Math.trunc(this.fox_timing().index);
					if ((Math.trunc($.get(ball, "fox_cycle_hit", (-1))) === cycle_index)) {
						continue;
					}
					ball.fox_cycle_hit = cycle_index;
					ball.r = Math.max(4.0, (ball.r * 0.72));
					ball.grow = 0.0;
					ball.shrink_hit_at = this.state.elapsed;
					this._sync_body(ball);
					let away = ((!$.veq(p, closest)) ? (p.sub(closest)).normalized() : $.V.RIGHT());
					this.apply_center_impulse(ball, away.mul(260.0).add($.V(0, (-120))), 820.0, true);
					this.shake = Math.max(this.shake, 5.0);
					this.globalFlash = Math.max(this.globalFlash, 0.35);
					this.burst(ball.x, ball.y, "180,240,255", 22);
					this.announce($.fmt("🔻 %s 고양이 광선 · 작아져라!", ball.name));
					continue;
				}
				ball.ufo_hit_at = this.state.elapsed;
				ball.warp_t = 0.0;
				ball.warp_from_x = ball.x;
				ball.warp_from_y = ball.y;
				ball.vx = 0.0;
				ball.vy = 0.0;
				ball.omega = 0.0;
				this.shake = Math.max(this.shake, 7.0);
				this.globalFlash = Math.max(this.globalFlash, 0.5);
				this.damage(ball);
				this.burst(ball.x, ball.y, "255,170,255", 26);
				this.burst(ball.x, ball.y, "255,255,255", 10);
				this.announce($.fmt("✨ %s 레이저 직격! 분해되어 UFO로 전송", ball.name));
			}
		}
	}
	warp_progress(ball) {
		let w = Number($.get(ball, "warp_t", (-1.0)));
		return ((w < 0.0) ? (-1.0) : $.clampf((w / FOX_WARP_TIME), 0.0, 1.0));
	}
	_warp_step(ball, dt) {
		ball.warp_t = (Number(ball.warp_t) + dt);
		let k = $.clampf((Number(ball.warp_t) / FOX_WARP_TIME), 0.0, 1.0);
		let from = $.V(ball.warp_from_x, ball.warp_from_y);
		let e = ((k * k) * (3.0 - (2.0 * k)));
		let pos = from.lerp(FOX_WARP_DROP, e).add($.V(0, ((-260.0) * Math.sin((Math.PI * e)))));
		ball.x = pos.x;
		ball.y = pos.y;
		ball.vx = 0.0;
		ball.vy = 0.0;
		if ((k >= 1.0)) {
			ball.warp_t = (-1.0);
			ball.warp_done_at = this.state.elapsed;
			ball.x = (FOX_WARP_DROP.x + this._deformation_rng.randf_range((-20.0), 20.0));
			ball.y = FOX_WARP_DROP.y;
			ball.zone = "vertical";
			ball.vx = this._deformation_rng.randf_range((-40.0), 40.0);
			ball.vy = 60.0;
			this.burst(ball.x, ball.y, "200,255,240", 18);
		}
	}
	ball_by_id(id) {
		for (let ball of this.balls) {
			if ((ball.id === id)) {
				return ball;
			}
		}
		return null;
	}
	pick_active() {
		let active = this.balls.filter(((b) => (!$.t(b.landed) && !$.t(b.recorded))));
		return (!($.empty(active)) ? active[this.rng.randi_range(0, ($.size(active) - 1))] : null);
	}
	pick_horizontal_target() {
		let active = this.balls.filter(((b) => (!$.t(b.landed) && $.has(["horizontal", "elbow"], b.zone))));
		if ($.empty(active)) {
			return null;
		}
		$.sortc(active, ((a, b) => (((a.zone === "horizontal") ? a.x : 0.0) > ((b.zone === "horizontal") ? b.x : 0.0))));
		let top = Math.min($.size(active), Math.max(1, Math.trunc(Math.ceil(($.size(active) * 0.55)))));
		return active[this.rng.randi_range(0, (top - 1))];
	}
	horizontal_balls_exist() {
		return this.balls.some(((b) => (!$.t(b.landed) && $.has(["horizontal", "elbow"], b.zone))));
	}
	respawn_ball(ball) {
		this._overtake_ignore_ids[ball.id] = true;
		let row = Math.trunc(ball.id / 15);
		let col = (ball.id % 15);
		let row_n = Math.min(15, ($.size(this.balls) - (row * 15)));
		let sx = (this.state.dropX - (((row_n - 1) * 19.0) / 2.0));
		ball.x = $.clampf((sx + (col * 19.0)), (PLAY_L + 20.0), (PLAY_R - 20.0));
		ball.y = (30.0 + (row * 19.0));
		ball.vx = this.rand((-24.0), 24.0);
		ball.vy = 0.0;
		ball.omega = 0.0;
		ball.zone = "vertical";
		for (let key of ["freeze", "burn", "slow", "knockTime"]) {
			ball[key] = 0.0;
		}
		ball.hitGuard = 0.35;
		ball.recorded = false;
		ball.landed = false;
		ball.lastProg = ball.y;
		this.burst(ball.x, ball.y, "255,150,245", 16);
	}
	_nearest_skill_target(ball) {
		let bx = ball.x;
		let by = ball.y;
		let id = ball.id;
		let best = null;
		let best_distance = Infinity;
		let tied = false;
		let nonfinite = false;
		for (let other of this.balls) {
			if ((((other.id === id) || $.t(other.landed)) || $.t(other.recorded))) {
				continue;
			}
			let distance = $.V((other.x - bx), (other.y - by)).length_squared();
			if (!($.is_finite(distance))) {
				nonfinite = true;
			}
			if ((distance < best_distance)) {
				best = other;
				best_distance = distance;
				tied = false;
			} else if ((distance === best_distance)) {
				tied = true;
			}
		}
		if ((tied || nonfinite)) {
			let targets = this.balls.filter(((other) => (((other.id !== ball.id) && !$.t(other.landed)) && !$.t(other.recorded))));
			$.sortc(targets, ((a, b) => ($.V((a.x - ball.x), (a.y - ball.y)).length_squared() < $.V((b.x - ball.x), (b.y - ball.y)).length_squared())));
			return (!($.empty(targets)) ? targets[0] : null);
		}
		return best;
	}
	update_player_skills(dt) {
		for (let ball of this.balls) {
			ball.magnetTime = Math.max(0.0, (ball.magnetTime - dt));
			if (($.t(ball.landed) || $.t(ball.recorded))) {
				continue;
			}
			ball.skillTimer -= dt;
			if ((ball.skillTimer > 0.0)) {
				continue;
			}
			ball.skillTimer += ((ball.skill === "magnet") ? 12.0 : 6.0);
			let target = this._nearest_skill_target(ball);
			if ((target == null)) {
				continue;
			}
			if (ball.skill === "magnet") {
				ball.magnetTime = 3.0;
				ball.magnetTarget = target.id;
			} else if (ball.skill === "ice") {
				target.freeze = 2.0;
				target.vx = 0.0;
				target.vy = 0.0;
			} else if (ball.skill === "grow") {
				target.r = Math.min(34.0, (target.r + 3.0));
				this.burst(target.x, target.y, "225,130,255", 10);
			}
			this.announce($.fmt("%s %s → %s", [ball.name, PLAYER_SKILLS[ball.skill].name, target.name]));
		}
	}
	apply_magnet(ball, dt, sources = null) {
		for (let source of ((sources == null) ? this.balls : sources)) {
			if (((($.t(source.landed) || $.t(source.recorded)) || (source.magnetTime <= 0.0)) || (source.magnetTarget !== ball.id))) {
				continue;
			}
			let delta = $.V((source.x - ball.x), (source.y - ball.y));
			let distance = delta.length();
			if ((distance > (ball.r + source.r))) {
				ball.vx += (((delta.x / distance) * 420.0) * dt);
				ball.vy += (((delta.y / distance) * 420.0) * dt);
			}
		}
	}
	apply_center_impulse(ball, impulse, speed_limit = 820.0, ignore_mass = false) {
		this._sync_body(ball);
		let scale = (ignore_mass ? 1.0 : ball.inv_mass);
		ball.vx = $.clampf((ball.vx + (impulse.x * scale)), (-speed_limit), speed_limit);
		ball.vy = $.clampf((ball.vy + (impulse.y * scale)), (-speed_limit), speed_limit);
	}
	skill_knockback(ball, dx, dy, power = 720.0, ignore_mass = false) {
		if (($.get(ball, "hitGuard", 0.0) > 0.0)) {
			return;
		}
		let distance = Math.max(0.001, $.V(dx, dy).length());
		this.apply_center_impulse(ball, $.V(dx, dy).div(distance).mul(power), 820.0, ignore_mass);
		ball.knockTime = 0.72;
		ball.hitGuard = 0.16;
		ball.slow = 0.0;
		this.burst(ball.x, ball.y, "245,140,255", 18);
		this.shake = Math.max(this.shake, 5.0);
	}
	rect_coll(ball, peg) {
		let cx = $.clampf(ball.x, (peg.x - peg.hw), (peg.x + peg.hw));
		let cy = $.clampf(ball.y, (peg.y - peg.hh), (peg.y + peg.hh));
		let delta = $.V((ball.x - cx), (ball.y - cy));
		let d2 = delta.length_squared();
		if ((d2 >= (ball.r * ball.r))) {
			return null;
		}
		if ((d2 <= 1e-06)) {
			let left = (ball.x - (peg.x - peg.hw));
			let right = ((peg.x + peg.hw) - ball.x);
			let top = (ball.y - (peg.y - peg.hh));
			let bottom = ((peg.y + peg.hh) - ball.y);
			let depth = Math.min(Math.min(left, right), Math.min(top, bottom));
			let normal = ((depth === left) ? $.V.LEFT() : ((depth === right) ? $.V.RIGHT() : ((depth === top) ? $.V.UP() : $.V.DOWN())));
			return {"nx": normal.x, "ny": normal.y, "pen": (depth + this.ball_collision_radius(ball, normal.neg()))};
		}
		let distance = Math.sqrt(d2);
		let normal = delta.div(distance);
		let radius = this.ball_collision_radius(ball, normal.neg());
		return ((distance < radius) ? {"nx": normal.x, "ny": normal.y, "pen": (radius - distance)} : null);
	}
	windmill_hit(ball, windmill) {
		let length = (23.0 * Math.max(0.0, (windmill.hp / 100.0)));
		let reach = ((length + ball.r) + 3.5);
		if (($.V((ball.x - windmill.x), (ball.y - windmill.y)).length_squared() > (reach * reach))) {
			return;
		}
		for (let i = 0, i$e = 4; i < i$e; i += 1) {
			let a = (windmill.a + ((i * Math.PI) / 2.0));
			let c = Math.cos(a);
			let s = Math.sin(a);
			let dx = (ball.x - windmill.x);
			let dy = (ball.y - windmill.y);
			let lx = ((dx * c) + (dy * s));
			let ly = (((-dx) * s) + (dy * c));
			let ddx = (lx - $.clampf(lx, 0.0, length));
			let ddy = (ly - $.clampf(ly, (-3.5), 3.5));
			let distance = $.V(ddx, ddy).length();
			if ((distance >= ball.r)) {
				continue;
			}
			let local_normal = $.V.ZERO();
			let face_depth = 0.0;
			if ((distance > 1e-06)) {
				local_normal = $.V(ddx, ddy).div(distance);
			} else {
				let left = lx;
				let right = (length - lx);
				let top = (ly + 3.5);
				let bottom = (3.5 - ly);
				face_depth = Math.min(Math.min(left, right), Math.min(top, bottom));
				local_normal = ((face_depth === left) ? $.V.LEFT() : ((face_depth === right) ? $.V.RIGHT() : ((face_depth === top) ? $.V.UP() : $.V.DOWN())));
			}
			let normal = $.V(((local_normal.x * c) - (local_normal.y * s)), ((local_normal.x * s) + (local_normal.y * c)));
			let radius = this.ball_collision_radius(ball, normal.neg());
			let penetration = ((radius + face_depth) - distance);
			if ((penetration <= 0.0)) {
				continue;
			}
			this._confinement_ids[ball.id] = true;
			ball.x += (normal.x * penetration);
			ball.y += (normal.y * penetration);
			let arm = this.ball_contact_offset(ball, normal.neg());
			let contact = $.V(ball.x, ball.y).add(arm).sub($.V(windmill.x, windmill.y));
			let motor_speed = (windmill.s * (0.25 + ((0.75 * windmill.hp) / 100.0)));
			this._surface_impulse(ball, normal, $.V((-contact.y), contact.x).mul(motor_speed), 0.45, WALL_FRICTION);
			if (((ball.r > 14.0) && (windmill.hp > 0.0))) {
				windmill.hp = Math.max(0.0, (windmill.hp - 10.0));
				this.burst(ball.x, ball.y, "255,180,100", 7);
			}
		}
	}
	elbow_physics(ball, dt) {
		let dx = (ball.x - ELBOW_CX);
		let dy = (ball.y - ELBOW_CY);
		if (((dy < 0.0) && (dx < 0.0))) {
			ball.zone = "vertical";
			return;
		}
		let raw_angle = $.fposmod(Math.atan2(dy, dx), $.TAU);
		let angle = $.clampf(raw_angle, (Math.PI / 2.0), Math.PI);
		let distance = Math.max(1.0, $.V(dx, dy).length());
		let radial_normal = $.V.from_angle(angle);
		let bounds = this.elbow_bounds(angle);
		let inner = ((bounds.inner + this.ball_collision_radius(ball, radial_normal.neg())) + 2.0);
		let outer = ((bounds.outer - this.ball_collision_radius(ball, radial_normal)) - 2.0);
		let target_distance = $.clampf(distance, inner, outer);
		if ((distance < inner)) {
			this._wall_impact(ball, "e", (angle * ELBOW_R), (-1), radial_normal);
		} else if ((distance > outer)) {
			this._wall_impact(ball, "e", (angle * ELBOW_R), 1, radial_normal.neg());
		}
		if (((Math.abs((distance - target_distance)) > 0.01) || (raw_angle !== angle))) {
			this._confinement_ids[ball.id] = true;
			ball.x = (ELBOW_CX + (radial_normal.x * target_distance));
			ball.y = (ELBOW_CY + (radial_normal.y * target_distance));
		}
		if ((distance <= (inner + 0.1))) {
			this._surface_impulse(ball, radial_normal, $.V.ZERO(), WALL_REST, WALL_FRICTION);
		} else if ((distance >= (outer - 0.1))) {
			this._surface_impulse(ball, radial_normal.neg(), $.V.ZERO(), WALL_REST, WALL_FRICTION);
		}
		let guide = (($.fposmod(this.state.elapsed, 6.0) < 2.0) ? (-220.0) : 95.0);
		ball.vx += ((Math.sin(angle) * guide) * dt);
		ball.vy += (((-Math.cos(angle)) * guide) * dt);
		if ((ball.x >= (HORIZ_START_X - 1e-05))) {
			ball.zone = "horizontal";
			let horizontal = this.horizontal_bounds(ball.x);
			ball.y = $.clampf(ball.y, ((horizontal.top + this.ball_collision_radius(ball, $.V.UP())) + 2.0), ((horizontal.bot - this.ball_collision_radius(ball, $.V.DOWN())) - 2.0));
			ball.vx = Math.max(55.0, (Math.abs(ball.vx) * 0.72));
		}
	}
	_vertical_wall_contacts(ball) {
		let bounds = this.funnel_bounds(ball.y);
		if ((((ball.x - (ball.r * 1.7)) >= bounds.left) && ((ball.x + (ball.r * 1.7)) <= bounds.right))) {
			return;
		}
		let ahead = ((ball.y < ELBOW_START_Y) ? this.funnel_bounds(Math.min((ball.y + 1.0), (ELBOW_START_Y - 0.001))) : bounds);
		let behind = ((ball.y < ELBOW_START_Y) ? this.funnel_bounds((ball.y - 1.0)) : bounds);
		for (let side of [(-1), 1]) {
			let boundary = ((side < 0) ? bounds.left : bounds.right);
			let slope = (((side < 0) ? (ahead.left - behind.left) : (ahead.right - behind.right)) * 0.5);
			let normal = $.V((-side), (side * slope)).normalized();
			let signed_distance = $.V((ball.x - boundary), 0.0).dot(normal);
			let penetration = (this.ball_collision_radius(ball, normal.neg()) - signed_distance);
			if ((penetration > 0.0)) {
				this._wall_impact(ball, "v", ball.y, side, normal);
				this._wall_response(ball, normal, penetration);
			}
		}
	}
	_horizontal_wall_contacts(ball) {
		let bounds = this.horizontal_bounds(ball.x);
		if ((((ball.y - (ball.r * 1.5)) >= bounds.top) && ((ball.y + (ball.r * 1.5)) <= bounds.bot))) {
			return;
		}
		let ahead = this.horizontal_bounds((ball.x + 1.0));
		let behind = this.horizontal_bounds((ball.x - 1.0));
		let wall_velocity = this.horizontal_wall_velocity(ball.x);
		for (let side of [(-1), 1]) {
			let boundary = ((side < 0) ? bounds.top : bounds.bot);
			let slope = (((side < 0) ? (ahead.top - behind.top) : (ahead.bot - behind.bot)) * 0.5);
			let normal = $.V((side * slope), (-side)).normalized();
			let signed_distance = $.V(0.0, (ball.y - boundary)).dot(normal);
			let penetration = (this.ball_collision_radius(ball, normal.neg()) - signed_distance);
			if ((penetration > 0.0)) {
				this._wall_impact(ball, "h", ball.x, side, normal, wall_velocity);
				this._wall_response(ball, normal, penetration, wall_velocity);
			}
		}
	}
	_collide_pegs_indexed(ball) {
		let band = Math.floor((ball.y / PEG_BAND_HEIGHT));
		let candidates = $.get(this._peg_collision_bands, band, this._empty_peg_band);
		let cursor = 0;
		let next_index = 0;
		while ((cursor < $.size(candidates))) {
			let index = Math.trunc(candidates[cursor]);
			cursor += 1;
			if ((index < next_index)) {
				continue;
			}
			next_index = (index + 1);
			let peg = this.pegs[index];
			if (((Math.abs((peg.y - ball.y)) > (peg.hh + ball.r)) || (Math.abs((peg.x - ball.x)) > ((peg.hw + ball.r) + 4.0)))) {
				continue;
			}
			let collision = this.rect_coll(ball, peg);
			if ((collision == null)) {
				continue;
			}
			this._peg_response(ball, collision);
			let new_band = Math.floor((ball.y / PEG_BAND_HEIGHT));
			if ((new_band !== band)) {
				band = new_band;
				candidates = $.get(this._peg_collision_bands, band, this._empty_peg_band);
				cursor = 0;
			}
		}
	}
	physics(ball, dt, magnet_sources = null) {
		ball.knockTime = Math.max(0.0, (ball.knockTime - dt));
		ball.hitGuard = Math.max(0.0, (ball.hitGuard - dt));
		if ($.t(ball.landed)) {
			return;
		}
		if ((Number($.get(ball, "warp_t", (-1.0))) >= 0.0)) {
			this._warp_step(ball, dt);
			return;
		}
		if ((ball.freeze > 0.0)) {
			ball.freeze = Math.max(0.0, (ball.freeze - dt));
			ball.vx = 0.0;
			ball.vy = 0.0;
			ball.omega = 0.0;
			return;
		}
		this._sync_body(ball);
		let lumpy = Number($.get(ball, "irregularity", 0.0));
		ball.omega = ($.clampf(ball.omega, (-MAX_ANGULAR_SPEED), MAX_ANGULAR_SPEED) * Math.exp(((-(ANGULAR_DRAG + (lumpy * 0.9))) * dt)));
		if (((lumpy > 0.0) && ((this.state.elapsed - Number($.get(ball, "last_touch", (-Infinity)))) < 0.06))) {
			let roll_loss = Math.exp((((-lumpy) * 0.35) * dt));
			ball.vx *= roll_loss;
			if ((Math.abs(ball.omega) > 1.0)) {
				let bump = (((Math.sin(((ball.rot * 3.0) + ball.id)) * lumpy) * Math.abs(ball.omega)) * 1.4);
				ball.vy -= ((Math.abs(bump) * dt) * 6.0);
				ball.vx += ((bump * dt) * 2.0);
			}
			if (((ball.zone === "horizontal") && (ball.vx < 90.0))) {
				ball.vx += ((lumpy * 120.0) * dt);
			}
		}
		ball.rot += (ball.omega * dt);
		if ((($.get(ball, "shape_revision", 0) > 0) && (Math.abs(ball.omega) > 0.001))) {
			this._confinement_ids[ball.id] = true;
		}
		let giant_pulling = this.giant_ufo_targets(ball);
		if (((Number($.get(ball, "ufo_pull", 0.0)) > 0.0) && !$.t(ball.recorded))) {
			ball.ufo_pull = Math.max(0.0, (Number(ball.ufo_pull) - dt));
			this._pull_toward_ufo(ball, dt);
		} else if (giant_pulling) {
			this.apply_giant_ufo(ball, dt);
		} else {
			this.apply_magnet(ball, dt, magnet_sources);
		}
		if ((ball.burn > 0.0)) {
			ball.burn -= dt;
			ball.r = Math.max(4.0, (ball.r - (0.8 * dt)));
		}
		if ((ball.grow > 0.0)) {
			ball.grow -= dt;
			ball.r = Math.min(34.0, (ball.r + (1.2 * dt)));
		}
		this._sync_body(ball);
		let slow = ((ball.slow > 0.0) ? 0.52 : 1.0);
		if ((ball.slow > 0.0)) {
			ball.slow -= dt;
		}
		ball.vy += ((GRAV * dt) * slow);
		ball.vx *= 0.997;
		ball.vy *= 0.999;
		ball.x += ((ball.vx * dt) * slow);
		ball.y += ((ball.vy * dt) * slow);
		if ((ball.zone === "vertical")) {
			this._vertical_wall_contacts(ball);
			let top_radius = this.ball_collision_radius(ball, $.V.UP());
			if (((ball.y - top_radius) < 2.0)) {
				ball.y = (2.0 + top_radius);
				this._surface_impulse(ball, $.V.DOWN(), $.V.ZERO(), WALL_REST, WALL_FRICTION);
			}
			if (this._frame_collision_cache_active) {
				this._collide_pegs_indexed(ball);
			} else {
				for (let peg of this.pegs) {
					if (((Math.abs((peg.y - ball.y)) > (peg.hh + ball.r)) || (Math.abs((peg.x - ball.x)) > ((peg.hw + ball.r) + 4.0)))) {
						continue;
					}
					let collision = this.rect_coll(ball, peg);
					if ((collision != null)) {
						this._peg_response(ball, collision);
					}
				}
			}
			if ((ball.y >= ELBOW_START_Y)) {
				ball.x = $.clampf(ball.x, ((NECK_L + this.ball_collision_radius(ball, $.V.LEFT())) + 3.0), ((NECK_R - this.ball_collision_radius(ball, $.V.RIGHT())) - 3.0));
				ball.zone = "elbow";
			}
		} else if ((ball.zone === "elbow")) {
			this.elbow_physics(ball, dt);
		} else if ((ball.zone === "ext")) {
			this._ext_physics(ball, dt, slow);
		} else {
			this._horizontal_wall_contacts(ball);
			ball.vx += (145.0 * dt);
			ball.vy += ((Math.sin(((this.time_ms / 520.0) + ball.id)) * 30.0) * dt);
			if ((ball.x < HORIZ_START_X)) {
				ball.x = HORIZ_START_X;
				ball.vx = Math.max(45.0, (Math.abs(ball.vx) * 0.65));
			}
			let nose_radius = this.ball_collision_radius(ball, $.V.RIGHT());
			if (((this.has_extension() && !$.t(ball.recorded)) && (ball.x >= (FINISH_X - 30.0)))) {
				ball.zone = "ext";
				ball.escort_at = this.state.elapsed;
			} else if (((ball.x + nose_radius) > GOAL_X)) {
				ball.x = (GOAL_X - nose_radius);
				ball.vx = ((-Math.abs(ball.vx)) * 0.3);
			}
			if ((((ball.zone === "horizontal") && !$.t(ball.recorded)) && ((ball.x + nose_radius) >= FINISH_X))) {
				ball.recorded = true;
				this.state.finishOrder.push({"id": ball.id, "name": ball.name, "color": ball.color, "time": this.state.elapsed, "trait": $.get(ball, "trait", "")});
				this.announce($.fmt("%d등 도착 · %s", [$.size(this.state.finishOrder), ball.name]));
			}
			if ((((ball.zone === "horizontal") && $.t(ball.recorded)) && (ball.x >= ((GOAL_X - nose_radius) - 8.0)))) {
				ball.landed = true;
				ball.vx = 0.0;
				ball.vy = 0.0;
				ball.omega = 0.0;
			}
		}
		ball.vx += ((this.windX * 1.65) * dt);
		ball.vy += ((this.windY * 1.65) * dt);
		for (let ufo of this.ufos) {
			if (((!(giant_pulling) && ($.get(ufo, "pullId", (-1)) === ball.id)) && ($.get(ufo, "pull", 0.0) > 0.0))) {
				let delta = $.V((ufo.x - ball.x), (ufo.y - ball.y));
				let distance = Math.max(0.001, delta.length());
				ball.vx += (((delta.x / distance) * 180.0) * dt);
				ball.vy += (((delta.y / distance) * 180.0) * dt);
			}
		}
		for (let i = ($.size(this.bombs) - 1), i$e = (-1); i > i$e; i += (-1)) {
			let bomb = this.bombs[i];
			let delta = $.V((ball.x - bomb.x), (ball.y - bomb.y));
			let distance = delta.length();
			if ((distance < (ball.r + 8.0))) {
				let divisor = ((distance !== 0.0) ? distance : 1.0);
				ball.vx = (((delta.x / divisor) * 430.0) + this.rand((-80.0), 80.0));
				ball.vy = (((delta.y / divisor) * 430.0) - 120.0);
				this.damage(ball);
				this.burst(bomb.x, bomb.y, "255,130,80", 18);
				this.carve($.get(bomb, "peg"), bomb.x, 10.0);
				this.bombs.splice(i, 1);
				this.shake = 8.0;
			}
		}
		for (let mushroom of this.mushrooms) {
			if ((!($.get(mushroom, "used", false)) && ($.V((ball.x - mushroom.x), (ball.y - mushroom.y)).length() < (ball.r + mushroom.r)))) {
				mushroom.used = true;
				ball.grow = 4.0;
				this.burst(mushroom.x, mushroom.y, "90,230,140", 11);
			}
		}
		for (let windmill of this.windmills) {
			this.windmill_hit(ball, windmill);
		}
		let speed_limit = ((ball.knockTime > 0.0) ? 820.0 : MAX_SPEED);
		ball.vx = $.clampf(ball.vx, (-speed_limit), speed_limit);
		ball.vy = $.clampf(ball.vy, (-speed_limit), speed_limit);
		ball.stuckT += dt;
		if ((ball.stuckT > 1.4)) {
			let progress = ((ball.zone === "ext") ? (Number(this.ext_project($.V(ball.x, ball.y)).along) + 5000.0) : ((ball.zone === "horizontal") ? ball.x : ball.y));
			if (((progress - ball.lastProg) < 15.0)) {
				ball.vx += this.rand((-110.0), 110.0);
				ball.vy += ((ball.zone === "horizontal") ? this.rand((-80.0), 80.0) : this.rand(60.0, 110.0));
			}
			ball.lastProg = progress;
			ball.stuckT = 0.0;
		}
	}
	resolve_balls() {
		for (let cell of this._collision_used_cells) {
			$.clear(this._collision_grid[cell]);
		}
		$.clear(this._collision_used_cells);
		for (let ball of this.balls) {
			if (($.t(ball.landed) || (Number($.get(ball, "warp_t", (-1.0))) >= 0.0))) {
				continue;
			}
			let cell = $.VI(Math.floor((ball.x / 70.0)), Math.floor((ball.y / 70.0)));
			if (!($.has(this._collision_grid, cell))) {
				this._collision_grid[cell] = [];
			}
			if ($.empty(this._collision_grid[cell])) {
				this._collision_used_cells.push(cell);
			}
			this._collision_grid[cell].push(ball);
		}
		$.clear(this._collision_seen);
		for (let ball of this.balls) {
			if (($.t(ball.landed) || (Number($.get(ball, "warp_t", (-1.0))) >= 0.0))) {
				continue;
			}
			let cell = $.VI(Math.floor((ball.x / 70.0)), Math.floor((ball.y / 70.0)));
			for (let ox = (-1), ox$e = 2; ox < ox$e; ox += 1) {
				for (let oy = (-1), oy$e = 2; oy < oy$e; oy += 1) {
					let neighbors = $.get(this._collision_grid, cell.add($.VI(ox, oy)));
					if ((neighbors == null)) {
						continue;
					}
					for (let other of neighbors) {
						if ((((other.id === ball.id) || $.t(other.landed)) || ((ball.freeze > 0.0) && (other.freeze > 0.0)))) {
							continue;
						}
						let key = $.VI(Math.min(ball.id, other.id), Math.max(ball.id, other.id));
						if ($.has(this._collision_seen, key)) {
							continue;
						}
						this._collision_seen[key] = true;
						let delta = $.V((other.x - ball.x), (other.y - ball.y));
						let distance_squared = delta.length_squared();
						let broad_radius = (ball.r + other.r);
						if ((distance_squared >= (broad_radius * broad_radius))) {
							continue;
						}
						let distance = Math.sqrt(distance_squared);
						let normal = ((distance > 0.001) ? delta.div(distance) : ((ball.id < other.id) ? $.V.RIGHT() : $.V.LEFT()));
						let minimum_distance = (this.ball_collision_radius(ball, normal) + this.ball_collision_radius(other, normal.neg()));
						if ((distance >= minimum_distance)) {
							continue;
						}
						let penetration = (minimum_distance - distance);
						this._confinement_ids[ball.id] = true;
						this._confinement_ids[other.id] = true;
						this._sync_body(ball);
						this._sync_body(other);
						let inv_a = ((ball.freeze <= 0.0) ? ball.inv_mass : 0.0);
						let inv_b = ((other.freeze <= 0.0) ? other.inv_mass : 0.0);
						let inv_ia = ((inv_a > 0.0) ? ball.inv_inertia : 0.0);
						let inv_ib = ((inv_b > 0.0) ? other.inv_inertia : 0.0);
						let inverse_sum = (inv_a + inv_b);
						ball.x -= (((normal.x * penetration) * inv_a) / inverse_sum);
						ball.y -= (((normal.y * penetration) * inv_a) / inverse_sum);
						other.x += (((normal.x * penetration) * inv_b) / inverse_sum);
						other.y += (((normal.y * penetration) * inv_b) / inverse_sum);
						let ca = $.V(ball.x, ball.y);
						let cb = $.V(other.x, other.y);
						let contact = (ca.add(this.ball_contact_offset(ball, normal)).add(cb).add(this.ball_contact_offset(other, normal.neg()))).mul(0.5);
						let ra = contact.sub(ca);
						let rb = contact.sub(cb);
						let relative_velocity = (this._contact_velocity(other, rb).sub(this._contact_velocity(ball, ra))).dot(normal);
						if ((relative_velocity < 0.0)) {
							let rn_a = ra.cross(normal);
							let rn_b = rb.cross(normal);
							let pair_restitution = (REST + Math.max($.get(ball, "trait_restitution", 0.0), $.get(other, "trait_restitution", 0.0)));
							let bounce = ((relative_velocity < (-REST_SPEED)) ? Math.min(pair_restitution, 0.95) : 0.0);
							let impulse = (((-(1.0 + bounce)) * relative_velocity) / ((inverse_sum + ((rn_a * rn_a) * inv_ia)) + ((rn_b * rn_b) * inv_ib)));
							if ((inv_a > 0.0)) {
								this._apply_impulse(ball, normal.neg().mul(impulse), ra);
							}
							if ((inv_b > 0.0)) {
								this._apply_impulse(other, normal.mul(impulse), rb);
							}
							let tangent = $.V((-normal.y), normal.x);
							let rt_a = ra.cross(tangent);
							let rt_b = rb.cross(tangent);
							let slip = (this._contact_velocity(other, rb).sub(this._contact_velocity(ball, ra))).dot(tangent);
							let friction_impulse = $.clampf(((-slip) / ((inverse_sum + ((rt_a * rt_a) * inv_ia)) + ((rt_b * rt_b) * inv_ib))), ((-CONTACT_FRICTION) * impulse), (CONTACT_FRICTION * impulse));
							if ((inv_a > 0.0)) {
								this._apply_impulse(ball, tangent.neg().mul(friction_impulse), ra);
							}
							if ((inv_b > 0.0)) {
								this._apply_impulse(other, tangent.mul(friction_impulse), rb);
							}
							if ((((-relative_velocity) > BALL_CHIP_IMPACT) && (this.state.elapsed >= ($.get(this._pair_chip_times, key, (-Infinity)) + BALL_CHIP_COOLDOWN)))) {
								this._pair_chip_times[key] = this.state.elapsed;
								this.damage(ball);
								this.damage(other);
								this.chip_ball(ball, normal, (-relative_velocity));
								this.chip_ball(other, normal.neg(), (-relative_velocity));
							}
						}
					}
				}
			}
		}
	}
	_confine_track_envelope(ball) {
		if ((($.t(ball.landed) || (Number($.get(ball, "warp_t", (-1.0))) >= 0.0)) || (ball.zone === "ext"))) {
			return;
		}
		let center = $.V(ball.x, ball.y);
		if ((ball.zone === "vertical")) {
			let bounds = this.funnel_bounds(ball.y);
			if ((((ball.x - (ball.r * 1.7)) > bounds.left) && ((ball.x + (ball.r * 1.7)) < bounds.right))) {
				return;
			}
			let left = (-Infinity);
			let right = Infinity;
			for (let vertex of this.ball_outline(ball)) {
				let edge = this.funnel_bounds((center.y + vertex.y));
				left = Math.max(left, ((edge.left - vertex.x) + 0.06));
				right = Math.min(right, ((edge.right - vertex.x) - 0.06));
			}
			ball.x = $.clampf(center.x, left, right);
		} else if ((ball.zone === "horizontal")) {
			let bounds = this.horizontal_bounds(ball.x);
			if ((((ball.y - (ball.r * 1.5)) > bounds.top) && ((ball.y + (ball.r * 1.5)) < bounds.bot))) {
				return;
			}
			let top = (-Infinity);
			let bottom = Infinity;
			for (let vertex of this.ball_outline(ball)) {
				let edge = this.horizontal_bounds((center.x + vertex.x));
				top = Math.max(top, ((edge.top - vertex.y) + 0.06));
				bottom = Math.min(bottom, ((edge.bot - vertex.y) - 0.06));
			}
			ball.y = $.clampf(center.y, top, bottom);
		} else {
			let origin = $.V(ELBOW_CX, ELBOW_CY);
			let relative = center.sub(origin);
			let distance = relative.length();
			if (((distance > (((ELBOW_R - TUBE_HALF) + ball.r) + 1.0)) && (distance < (((ELBOW_R + TUBE_HALF) - ball.r) - 1.0)))) {
				return;
			}
			let outline = this.ball_outline(ball);
			for (let iteration = 0, iteration$e = 3; iteration < iteration$e; iteration += 1) {
				let corrected = false;
				for (let vertex of outline) {
					let delta = center.add(vertex).sub(origin);
					if (((delta.y < 0.0) || (delta.x > 0.0))) {
						continue;
					}
					let radial = Math.max(0.001, delta.length());
					let current = this.elbow_bounds(delta.angle());
					let projection = $.clampf(radial, (current.inner + 0.06), (current.outer - 0.06));
					if ((Math.abs((projection - radial)) > 0.001)) {
						center = center.add(delta.div(radial).mul((projection - radial)));
						corrected = true;
					}
				}
				if (!(corrected)) {
					break;
				}
			}
			ball.x = center.x;
			ball.y = center.y;
		}
	}
	update_wind(dt) {
		this.windTimer -= dt;
		if ((this.windTimer <= 0.0)) {
			this.windTimer = this.rand(0.7, 1.3);
			let angle = this.rand(0.0, $.TAU);
			let magnitude = this.rand(0.0, 145.0);
			let wind_scale = [1.0, 1.35, 0.65][this.course_index];
			this.windX = (((Math.cos(angle) * magnitude) * wind_scale) + ((this.course_index === 1) ? 45.0 : 0.0));
			this.windY = ((Math.sin(angle) * magnitude) * wind_scale);
		}
	}
	wind_label() {
		let magnitude = $.V(this.windX, this.windY).length();
		if ((magnitude < 12.0)) {
			return "💨 고요";
		}
		return $.fmt("💨 %s %s", [((this.windX > 0.0) ? "→" : "←"), "▮".repeat(Math.max(1, Math.trunc($.round((magnitude / 35.0)))))]);
	}
	camera_progress(ball) {
		if ((ball.zone === "vertical")) {
			return ball.y;
		}
		if ((ball.zone === "horizontal")) {
			return (((ELBOW_START_Y + ((ELBOW_R * Math.PI) / 2.0)) + ball.x) - HORIZ_START_X);
		}
		if ((ball.zone === "ext")) {
			return ((((ELBOW_START_Y + ((ELBOW_R * Math.PI) / 2.0)) + FINISH_X) - HORIZ_START_X) + Number(this.ext_project($.V(ball.x, ball.y)).along));
		}
		let angle = $.clampf(Math.atan2(Math.max(0.0, (ball.y - ELBOW_CY)), (ball.x - ELBOW_CX)), (Math.PI / 2.0), Math.PI);
		return (ELBOW_START_Y + (ELBOW_R * (Math.PI - angle)));
	}
	_reset_overtakes() {
		this.overtake_event = {"serial": 0, "winner_id": (-1), "passed_id": (-1), "remaining": 0.0};
		this._overtake_accumulator = 0.0;
		this._overtake_clock = 0.0;
		this._overtake_next_event = 0.0;
		$.clear(this._overtake_previous_progress);
		$.clear(this._overtake_previous_edges);
		$.clear(this._overtake_pair_sides);
		$.clear(this._overtake_pair_cooldowns);
		$.clear(this._overtake_ignore_ids);
	}
	update_overtakes(dt) {
		let elapsed = Math.max(0.0, dt);
		this.overtake_event.remaining = Math.max(0.0, (this.overtake_event.remaining - elapsed));
		if ((this.state.mode !== "RACING")) {
			return;
		}
		this._overtake_clock += elapsed;
		this._overtake_accumulator += elapsed;
		if (((this._overtake_accumulator + 1e-08) < OVERTAKE_SAMPLE_INTERVAL)) {
			return;
		}
		this._overtake_accumulator = $.fmod(this._overtake_accumulator, OVERTAKE_SAMPLE_INTERVAL);
		let ranked = [];
		let progress = {};
		for (let ball of this.balls) {
			if (($.t(ball.recorded) || $.t(ball.landed))) {
				continue;
			}
			let value = this.camera_progress(ball);
			progress[ball.id] = value;
			ranked.push({"id": ball.id, "progress": value});
		}
		$.sortc(ranked, ((a, b) => ((a.progress !== b.progress) ? (a.progress > b.progress) : (a.id < b.id))));
		let ranks = {};
		let edges = [];
		for (let i = 0, i$e = $.size(ranked); i < i$e; i += 1) {
			ranks[ranked[i].id] = i;
			if ((i > 0)) {
				edges.push($.VI(Math.min(ranked[(i - 1)].id, ranked[i].id), Math.max(ranked[(i - 1)].id, ranked[i].id)));
			}
		}
		let candidates = $.dup(edges);
		candidates.push(...this._overtake_previous_edges);
		let checked = {};
		let next_sides = {};
		let winning_pair = $.VI((-1), (-1));
		let winner_rank = 51;
		for (let pair of candidates) {
			if ((($.has(checked, pair) || !($.has(progress, pair.x))) || !($.has(progress, pair.y)))) {
				continue;
			}
			checked[pair] = true;
			let delta = (progress[pair.x] - progress[pair.y]);
			let side = ((Math.abs(delta) < OVERTAKE_HYSTERESIS) ? 0 : ((delta > 0.0) ? 1 : (-1)));
			let old_side = $.get(this._overtake_pair_sides, pair, 0);
			if ((((old_side === 0) && $.has(this._overtake_previous_progress, pair.x)) && $.has(this._overtake_previous_progress, pair.y))) {
				let old_delta = (this._overtake_previous_progress[pair.x] - this._overtake_previous_progress[pair.y]);
				if ((Math.abs(old_delta) >= OVERTAKE_HYSTERESIS)) {
					old_side = ((old_delta > 0.0) ? 1 : (-1));
				}
			}
			let ignored = ($.has(this._overtake_ignore_ids, pair.x) || $.has(this._overtake_ignore_ids, pair.y));
			next_sides[pair] = ((side !== 0) ? side : (ignored ? 0 : old_side));
			if ((((ignored || (old_side === 0)) || (side === 0)) || (old_side === side))) {
				continue;
			}
			if (((this._overtake_clock < this._overtake_next_event) || (this._overtake_clock < $.get(this._overtake_pair_cooldowns, pair, (-Infinity))))) {
				continue;
			}
			let winner = ((side > 0) ? pair.x : pair.y);
			if ((ranks[winner] < winner_rank)) {
				winner_rank = ranks[winner];
				winning_pair = $.VI(winner, ((side > 0) ? pair.y : pair.x));
			}
		}
		if ((winning_pair.x >= 0)) {
			let key = $.VI(Math.min(winning_pair.x, winning_pair.y), Math.max(winning_pair.x, winning_pair.y));
			this._overtake_pair_cooldowns[key] = (this._overtake_clock + OVERTAKE_PAIR_COOLDOWN);
			this._overtake_next_event = (this._overtake_clock + 0.65);
			this.overtake_event = {"serial": (this.overtake_event.serial + 1), "winner_id": winning_pair.x, "passed_id": winning_pair.y, "remaining": OVERTAKE_DISPLAY_DURATION};
		}
		this._overtake_previous_progress = progress;
		this._overtake_previous_edges = edges;
		this._overtake_pair_sides = next_sides;
		$.clear(this._overtake_ignore_ids);
	}
	camera_target(ball) {
		if ((ball.zone === "horizontal")) {
			return $.V((ball.x - (W * 0.33)), (HORIZ_CY - (VH * 0.56)));
		}
		if ((ball.zone === "ext")) {
			return $.V((ball.x - (W * 0.45)), (ball.y - (VH * 0.5)));
		}
		if ((ball.zone === "elbow")) {
			let u = $.clampf(((this.camera_progress(ball) - ELBOW_START_Y) / ((ELBOW_R * Math.PI) / 2.0)), 0.0, 1.0);
			u = ((u * u) * (3.0 - (2.0 * u)));
			return $.V((Math.max(0.0, (ball.x - (W * 0.33))) * u), $.lerpf((ball.y - (VH * 0.38)), (HORIZ_CY - (VH * 0.56)), u));
		}
		return $.V(0.0, (ball.y - (VH * 0.38)));
	}
	update_camera(dt) {
		if (($.get(this.events.goalBelcatEvent, "active", false) && ($.get(this.events.goalBelcatEvent, "t", 0.0) < 4.2))) {
			let pos = this.events.goal_belcat_pos();
			let tx = $.clampf((pos.x - (W * 0.58)), 0.0, (this.world_w() - W));
			let ty = $.clampf((pos.y - (VH * 0.52)), 0.0, (WORLD_H - VH));
			this._follow_camera($.V(tx, ty), dt);
			return;
		}
		let leader = null;
		for (let ball of this.balls) {
			if ($.t(ball.landed)) {
				continue;
			}
			if (((leader == null) || (this.camera_progress(ball) > this.camera_progress(leader)))) {
				leader = ball;
			}
		}
		let tx = 0.0;
		let ty = 0.0;
		if ((leader != null)) {
			let target = this.camera_target(leader);
			tx = target.x;
			ty = target.y;
		}
		this._follow_camera($.V(tx, ty), dt);
	}
	_follow_camera(target, dt) {
		let bounds = $.V((this.world_w() - W), (this.world_h() - VH));
		let position = this._camera_follow.advance($.V(this.state.cameraX, this.state.cameraY), target.clamp($.V.ZERO(), bounds), dt, bounds);
		this.state.cameraX = position.x;
		this.state.cameraY = position.y;
	}
	step(dt) {
		let elapsed_dt = Math.max(0.0, dt);
		dt = Math.min(elapsed_dt, 0.032);
		if ((dt <= 0.0)) {
			return;
		}
		this.time_ms += (elapsed_dt * 1000.0);
		this.update_camera(dt);
		this.update_wind(dt);
		this.announcement_time = Math.max(0.0, (this.announcement_time - dt));
		let alive_count = 0;
		for (let particle of this.particles) {
			particle.age += dt;
			particle.x += (particle.vx * dt);
			particle.y += (particle.vy * dt);
			particle.vx *= 0.94;
			particle.vy *= 0.94;
			if ((particle.age < particle.life)) {
				this.particles[alive_count] = particle;
				alive_count += 1;
			} else if ($.get(particle, "debris", false)) {
				this._deformation_particle_count = Math.max(0, (this._deformation_particle_count - 1));
				if (($.size(this._deformation_particle_pool) < DEFORMATION_PARTICLE_LIMIT)) {
					this._deformation_particle_pool.push(particle);
				}
			}
		}
		$.resize(this.particles, alive_count);
		this.shake = Math.max(0.0, (this.shake - (dt * 16.0)));
		if ((this.globalFlash > 0.0)) {
			this.globalFlash = Math.max(0.001, (this.globalFlash - dt));
		}
		this.events.animate(dt);
		if ((this.state.mode !== "RACING")) {
			this.update_overtakes(dt);
			return;
		}
		this._rebuild_wall_hit_groups();
		this._rebuild_peg_collision_bands();
		this._frame_collision_cache_active = true;
		this.state.elapsed += elapsed_dt;
		this._cache_worker_shake(this.time_ms);
		this.update_giant_ufo();
		this.update_extension();
		this.events.step(dt);
		this.events.projectiles_step(dt);
		this.update_player_skills(dt);
		this.events.goal_step(dt);
		this.events.left_step(dt);
		this.fox_step();
		for (let ufo of this.ufos) {
			if (($.get(ufo, "pull", 0.0) > 0.0)) {
				ufo.pull -= dt;
			}
		}
		for (let windmill of this.windmills) {
			windmill.a += ((windmill.s * dt) * (0.25 + ((0.75 * windmill.hp) / 100.0)));
		}
		$.clear(this._magnet_sources);
		for (let source of this.balls) {
			if ((source.magnetTime > 0.0)) {
				this._magnet_sources.push(source);
			}
		}
		$.clear(this._confinement_ids);
		for (let _substep = 0, _substep$e = 3; _substep < _substep$e; _substep += 1) {
			this._wall_time_ms = ((_substep === 2) ? this.time_ms : ((this.time_ms - (dt * 1000.0)) + ((((_substep + 1) * dt) * 1000.0) / 3.0)));
			this._cache_worker_shake(this._wall_time_ms);
			for (let ball of this.balls) {
				this.physics(ball, (dt / 3.0), this._magnet_sources);
			}
			this.resolve_balls();
		}
		this._wall_time_ms = (-1.0);
		for (let ball of this.balls) {
			if ((($.has(this._confinement_ids, ball.id) || ((ball.zone === "vertical") && ((ball.y + ball.r) >= ELBOW_START_Y))) || (ball.freeze > 0.0))) {
				this._confine_track_envelope(ball);
			}
		}
		this.update_overtakes(dt);
		if (true) {
			this.events.update_boss_counter(dt);
		}
		if ((this.giant_ufo.target_id >= 0)) {
			let giant_target = this.ball_by_id(this.giant_ufo.target_id);
			if ((((giant_target == null) || $.t(giant_target.recorded)) || $.t(giant_target.landed))) {
				this.giant_ufo.target_id = (-1);
				this.giant_ufo.remaining = 0.0;
			}
		}
		if ((!($.empty(this.balls)) && this.balls.every(((b) => b.landed)))) {
			this.state.mode = "FINISHED";
			this.announce($.fmt("🏁 우승 %s", (!($.empty(this.state.finishOrder)) ? this.state.finishOrder[0].name : "")));
		}
		this._frame_collision_cache_active = false;
	}
}
Object.assign(plinko_sim.prototype, { W, VH, PLAY_L, PLAY_R, CX, NECK_W, NECK_L, NECK_R, ELBOW_START_Y, ELBOW_R, TUBE_HALF, ELBOW_CX, ELBOW_CY, HORIZ_CY, HORIZ_START_X, HORIZ_LEN, FINISH_X, GOAL_X, WORLD_W, WORLD_H, GRAV, REST, WALL_REST, MAX_SPEED, BASE_R, CONTACT_FRICTION, WALL_FRICTION, REST_SPEED, ANGULAR_DRAG, MAX_ANGULAR_SPEED, BALL_SHAPE_VERTICES, BALL_SHAPE_POINTS, BALL_SHAPE_MIN, BALL_SHAPE_MEAN_MIN, SURFACE_CHIP_IMPACT, SURFACE_CHIP_COOLDOWN, BALL_CHIP_IMPACT, BALL_CHIP_COOLDOWN, WALL_DENT_IMPACT, WALL_DENT_COOLDOWN, DEFORMATION_PARTICLE_LIMIT, WALL_PROFILE_REACH, FOX_CYCLE, FOX_CHARGE_AT, FOX_FIRE_AT, FOX_FIRE_END, FOX_SIZE, FOX_PULL_TIME, FOX_WARP_TIME, FOX_WARP_DROP, FOX_BEAM_HALF, FOX_BEAM_TILT, EXTEND_START, EXTEND_EVERY, EXTEND_STEP, EXTEND_MAX, EXT_MIN_Y, EXT_MAX_Y, EXT_FLOW, EXT_FILLET, GIANT_UFO_INTERVAL, GIANT_UFO_DURATION, GIANT_UFO_ACCELERATION, GIANT_UFO_MAX_PULL_SPEED, GIANT_UFO_POSITION, GIANT_UFO_CLOCK_EPSILON, WORKER_SHAKE_INTERVAL, WORKER_SHAKE_DURATION, WORKER_SHAKE_AMPLITUDE, WORKER_SHAKE_OSCILLATIONS, WORKER_SHAKE_TAPER, WORKER_CLOCK_EPSILON, TRAIT_KEYS, TRAIT_NAMES, TRAIT_DATA, COURSE_NAMES, SHORTCUT_Y, SHORTCUT_END_Y, SHORTCUT_OPENING, OVERTAKE_SAMPLE_INTERVAL, OVERTAKE_HYSTERESIS, OVERTAKE_PAIR_COOLDOWN, OVERTAKE_DISPLAY_DURATION, SKILL_KEYS, PLAYER_SKILLS, PEG_BAND_HEIGHT, FOX_SHRINK_FROM });
$.mods.plinko_sim = plinko_sim;
