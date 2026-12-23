// generated from events.gd by gd2js.py - edit the .gd file, not this one
import { $ } from './rt.js';
const WALKER_SPEED = 82.0;
const MAX_WALKERS = 2;
const LEFT_BOSS_SPAWN_SECONDS = 60.0;
const LASER_CHIP_INTERVAL = 0.12;
const LASER_CHIP_IMPACT = 140.0;
const LASER_CHIP_EPSILON = 1e-08;
const BOSS_COUNTER_DURATION = 2.2;
const BOSS_STUN_DURATION = 2.0;
const BOSS_COUNTER_RADIUS = 18.0;
const BOSS_COUNTER_EPSILON = 1e-05;
export class events {
	constructor() {
		this.sim = null;
		this.projectiles = [];
		this.laser = null;
		this.fireTimer = (4.5 / 1.5);
		this.qTimer = 6.0;
		this.rTimer = 12.0;
		this.lightningTimer = 7.0;
		this.lightTimer = 7.0;
		this.tornadoTimer = 11.0;
		this.event45Fired = false;
		this.event60Fired = false;
		this.walkers = [];
		this.walkerTimer = 2.2;
		this.healer = null;
		this.healerTimer = 9.0;
		this.mole = null;
		this.moleTimer = 5.5;
		this.missiles = [];
		this.sentries = [];
		this.verticalSentries = [];
		this.belcatAnimA = 0.0;
		this.belcatAnimB = 0.0;
		this.belcatActionA = "idle";
		this.belcatActionB = "idle";
		this.goalBelcatEvent = {};
		this.leftBelcatEvent = {};
		if (this._init) this._init();
	}
	init(simulation) {
		this.sim = simulation;
		this._build_sentries();
		this.reset();
	}
	_build_sentries() {
		$.clear(this.sentries);
		$.clear(this.verticalSentries);
		for (let i = 0, i$e = 6; i < i$e; i += 1) {
			this.sentries.push({"x": ((this.sim.HORIZ_START_X + 340.0) + (Math.floor((i / 2.0)) * 430.0)), "y": (this.sim.HORIZ_CY + ((i % 2) ? 74.0 : (-74.0))), "timer": (2.0 + (i * 0.9)), "anim": 0.0, "phase": (i * 1.7)});
		}
		let ys = [280.0, 500.0, 790.0, 1170.0];
		for (let j = 0, j$e = $.size(ys); j < j$e; j += 1) {
			let y = ys[j];
			let bounds = this.sim.funnel_bounds(y);
			for (let i = 0, i$e = 2; i < i$e; i += 1) {
				this.verticalSentries.push({"x": ((i === 0) ? (bounds.left - 20.0) : (bounds.right + 20.0)), "y": y, "timer": ((3.0 + j) + (i * 1.7)), "anim": 0.0, "phase": ((j * 1.4) + i), "vertical": true});
			}
		}
	}
	reset() {
		$.clear(this.projectiles);
		this.laser = null;
		this.fireTimer = (4.5 / 1.5);
		this.qTimer = 6.0;
		this.rTimer = 12.0;
		this.lightningTimer = 7.0;
		this.lightTimer = 7.0;
		this.tornadoTimer = 11.0;
		this.event45Fired = false;
		this.event60Fired = false;
		$.clear(this.walkers);
		this.walkerTimer = 2.2;
		this.healer = null;
		this.healerTimer = 9.0;
		this.mole = null;
		this.moleTimer = 5.5;
		$.clear(this.missiles);
		this.reset_bosses();
		let all_sentries = this.sentries.concat(this.verticalSentries);
		for (let i = 0, i$e = $.size(all_sentries); i < i$e; i += 1) {
			let c = all_sentries[i];
			c.timer = ((2.0 + (i * 0.9)) / ($.get(c, "vertical", false) ? 1.5 : 1.0));
			c.anim = 0.0;
		}
		this.belcatAnimA = 0.0;
		this.belcatAnimB = 0.0;
		this.belcatActionA = "idle";
		this.belcatActionB = "idle";
	}
	reset_bosses() {
		this.goalBelcatEvent = this._new_boss(false, 6.0);
		this.leftBelcatEvent = this._new_boss(false, 2.2);
	}
	_new_boss(active, shot_delay) {
		return {"active": active, "announced": active, "t": 0.0, "shotTimer": shot_delay, "shotT": 0.0, "targetId": null, "hit": {}, "counter_remaining": 0.0, "stun_remaining": 0.0, "counter_hit": false};
	}
	animate(dt) {
		if ((this.belcatAnimA > 0.0)) {
			this.belcatAnimA = Math.max(0.0, (this.belcatAnimA - dt));
			if ((this.belcatAnimA === 0.0)) {
				this.belcatActionA = "idle";
			}
		}
		if ((this.belcatAnimB > 0.0)) {
			this.belcatAnimB = Math.max(0.0, (this.belcatAnimB - dt));
			if ((this.belcatAnimB === 0.0)) {
				this.belcatActionB = "idle";
			}
		}
	}
	_random_item(items) {
		if ($.empty(items)) {
			return null;
		}
		return items[Math.min(($.size(items) - 1), Math.floor(this.sim.rand(0.0, Number($.size(items)))))];
	}
	_target_by_id(id, exclude_recorded = false) {
		for (let b of this.sim.balls) {
			if ((((b.id === id) && !$.t(b.landed)) && (!(exclude_recorded) || !$.t(b.recorded)))) {
				return b;
			}
		}
		return null;
	}
	update_sentries(dt) {
		for (let c of this.sentries.concat(this.verticalSentries)) {
			c.anim = Math.max(0.0, (c.anim - dt));
			c.timer -= dt;
			if ((c.timer > 0.0)) {
				continue;
			}
			let candidates = [];
			for (let b of this.sim.balls) {
				if (($.t(b.landed) || $.t(b.recorded))) {
					continue;
				}
				if ($.get(c, "vertical", false)) {
					if (((b.zone === "vertical") && (Math.abs((b.y - c.y)) < 280.0))) {
						candidates.push(b);
					}
				} else if (((b.zone === "horizontal") && (Math.abs((b.x - c.x)) < 350.0))) {
					candidates.push(b);
				}
			}
			if ($.empty(candidates)) {
				c.timer = 0.4;
				continue;
			}
			let target = this._random_item(candidates);
			c.anim = 0.85;
			c.timer = ((5.5 + (c.phase * 0.15)) / ($.get(c, "vertical", false) ? 1.5 : 1.0));
			this.projectiles.push({"type": "q", "x": c.x, "y": c.y, "tx": target.id, "life": 3.0, "angleOff": 0.0});
		}
	}
	trigger_fire() {
		let candidates = [];
		for (let b of this.sim.balls) {
			if (((!$.t(b.landed) && !$.t(b.recorded)) && (b.zone === "vertical"))) {
				candidates.push(b);
			}
		}
		let target = this._random_item(candidates);
		if (!$.t(target)) {
			return;
		}
		this.belcatAnimA = 0.85;
		this.belcatActionA = "Q";
		for (let offset of [(-0.22), 0.0, 0.22]) {
			this.projectiles.push({"type": "q", "x": 356.0, "y": 650.0, "tx": target.id, "angleOff": offset, "life": 4.0});
		}
		this.sim.announce($.fmt("💜 벨켓 Q · 플라즈마 분열 → %s", target.name));
	}
	apply_laser_hit(b, dx, dy) {
		this.sim.skill_knockback(b, dx, dy, 800.0, true);
		if ((this.sim.rand(0.0, 1.0) < 0.3)) {
			b.r = Math.min(34.0, (b.r * 1.35));
			b.grow = Math.max($.get(b, "grow", 0.0), 2.0);
			this.sim.burst(b.x, b.y, "255,205,115", 16);
			this.sim.announce($.fmt("🔮 R 변이 · %s 커져라!", b.name));
		}
	}
	laser_shape_intersects(b, start, end, half_width) {
		let axis = end.sub(start);
		let center = $.V(b.x, b.y);
		let u = $.clampf(((center.sub(start)).dot(axis) / Math.max(1e-06, axis.length_squared())), 0.0, 1.0);
		let toward_beam = start.add(axis.mul(u)).sub(center);
		let distance = toward_beam.length();
		if ((distance < 1e-06)) {
			return true;
		}
		let support = ($.has(b, "shape") ? this.sim.ball_collision_radius(b, toward_beam.div(distance)) : b.r);
		return (distance < (support + half_width));
	}
	apply_laser_exposure(beam, b, direction, dt) {
		if (((((this.sim.state.mode !== "RACING") || $.t(b.landed)) || $.t(b.recorded)) || direction.is_zero_approx())) {
			return;
		}
		if (!($.has(b, "shape"))) {
			return;
		}
		if (!($.has(beam, "chip_exposure"))) {
			beam.chip_exposure = {};
		}
		let exposures = beam.chip_exposure;
		let exposure = $.get(exposures, b.id, {"elapsed": 0.0, "ticks": 0});
		exposure.elapsed += Math.max(0.0, dt);
		let due_ticks = (1 + Math.floor(((exposure.elapsed + LASER_CHIP_EPSILON) / LASER_CHIP_INTERVAL)));
		while ((exposure.ticks < due_ticks)) {
			this.sim.chip_ball(b, direction.normalized().neg(), LASER_CHIP_IMPACT);
			exposure.ticks += 1;
		}
		exposures[b.id] = exposure;
	}
	trigger_q() {
		let target = this.sim.pick_horizontal_target();
		if (!$.t(target)) {
			return;
		}
		this.belcatAnimB = 0.85;
		this.belcatActionB = "Q";
		let sx = (this.sim.HORIZ_START_X + 95.0);
		let sy = (this.sim.HORIZ_CY - 84.0);
		for (let offset of [(-0.22), 0.0, 0.22]) {
			this.projectiles.push({"type": "q", "x": sx, "y": sy, "tx": target.id, "angleOff": offset, "life": 3.0});
		}
		this.sim.announce("💜 벨켓 Q · 플라즈마 분열");
	}
	trigger_r() {
		let target = this.sim.pick_horizontal_target();
		if (!$.t(target)) {
			return;
		}
		this.belcatAnimB = 0.85;
		this.belcatActionB = "R";
		let sx = (this.sim.HORIZ_START_X + 120.0);
		let sy = (this.sim.HORIZ_CY - 84.0);
		this.laser = {"age": 0.0, "life": 2.2, "x": sx, "y": sy, "targetId": target.id, "angle": Math.atan2((target.y - sy), (target.x - sx)), "locked": false};
		this.sim.announce($.fmt("🔮 벨켓 R 조준 → %s", target.name));
	}
	projectiles_step(dt) {
		for (let i = ($.size(this.projectiles) - 1), i$e = (-1); i > i$e; i += (-1)) {
			let p = this.projectiles[i];
			p.life -= dt;
			let target = this._target_by_id(p.tx);
			if ((!$.t(target) || (p.life <= 0.0))) {
				this.projectiles.splice(i, 1);
				continue;
			}
			let angle = (Math.atan2((target.y - p.y), (target.x - p.x)) + $.get(p, "angleOff", 0.0));
			let speed = ((p.type === "fire") ? 285.0 : 340.0);
			let mx = ((Math.cos(angle) * speed) * dt);
			let my = ((Math.sin(angle) * speed) * dt);
			let length_squared = ((mx * mx) + (my * my));
			let denominator = ((length_squared !== 0.0) ? length_squared : 1.0);
			let u = $.clampf(((((target.x - p.x) * mx) + ((target.y - p.y) * my)) / denominator), 0.0, 1.0);
			let hit = ($.V(((target.x - p.x) - (mx * u)), ((target.y - p.y) - (my * u))).length() < (target.r + 9.0));
			p.x += mx;
			p.y += my;
			if (hit) {
				this.sim.skill_knockback(target, mx, my, ((p.type === "fire") ? 780.0 : 720.0));
				if ((p.type === "fire")) {
					target.burn = 5.0;
				}
				this.sim.damage(target, 1);
				this.projectiles.splice(i, 1);
			}
		}
		if (!$.t(this.laser)) {
			return;
		}
		let previous_age = this.laser.age;
		this.laser.age += dt;
		let exposure_dt = Math.max(0.0, (Math.min(this.laser.age, this.laser.life) - Math.max(previous_age, 0.55)));
		let target = this._target_by_id(this.laser.targetId);
		if ((($.t(target) && ((target.zone === "horizontal") || (target.zone === "elbow"))) && (this.laser.age < 0.55))) {
			let desired = Math.atan2((target.y - this.laser.y), (target.x - this.laser.x));
			let diff = ($.fmod(((desired - this.laser.angle) + (Math.PI * 3.0)), $.TAU) - Math.PI);
			this.laser.angle += (diff * Math.min(1.0, (dt * 8.5)));
		}
		let dx = Math.cos(this.laser.angle);
		let dy = Math.sin(this.laser.angle);
		for (let b of this.sim.balls) {
			if (($.t(b.landed) || !((b.zone === "horizontal") || (b.zone === "elbow")))) {
				continue;
			}
			let px = (b.x - this.laser.x);
			let py = (b.y - this.laser.y);
			let projection = ((px * dx) + (py * dy));
			if (((projection < 0.0) || (projection > 650.0))) {
				continue;
			}
			let perpendicular = Math.abs(((px * dy) - (py * dx)));
			if (((((this.laser.age + LASER_CHIP_EPSILON) >= 0.55) && (previous_age < this.laser.life)) && (perpendicular < (b.r + 8.0)))) {
				if (!($.has(this.laser, "hits"))) {
					this.laser.hits = {};
				}
				if (!($.has(this.laser.hits, b.id))) {
					this.apply_laser_hit(b, dx, dy);
					this.laser.hits[b.id] = true;
				}
				let beam_start = $.V(this.laser.x, this.laser.y);
				if (this.laser_shape_intersects(b, beam_start, beam_start.add($.V(dx, dy).mul(650.0)), 8.0)) {
					this.apply_laser_exposure(this.laser, b, $.V(dx, dy), exposure_dt);
				}
			}
		}
		if ((this.laser.age >= this.laser.life)) {
			this.laser = null;
		}
	}
	start_walker() {
		if (($.size(this.walkers) >= MAX_WALKERS)) {
			return;
		}
		let target = this.sim.pick_active();
		if (!$.t(target)) {
			return;
		}
		let peg = this.sim.nearest_peg(target.x, (target.y + this.sim.rand(90.0, 230.0)), 180.0);
		if (!$.t(peg)) {
			peg = this._random_item(this.sim.pegs);
		}
		if (!$.t(peg)) {
			return;
		}
		let from_left = (this.sim.rand(0.0, 1.0) < 0.5);
		this.walkers.push({"x": (from_left ? (this.sim.PLAY_L - 28.0) : (this.sim.PLAY_R + 28.0)), "y": (peg.y - 11.0), "targetX": $.clampf(peg.x, (this.sim.PLAY_L + 20.0), (this.sim.PLAY_R - 20.0)), "dir": (from_left ? 1 : (-1)), "state": "enter", "t": 0.0, "peg": peg});
	}
	update_walkers(dt) {
		for (let i = ($.size(this.walkers) - 1), i$e = (-1); i > i$e; i += (-1)) {
			let walker = this.walkers[i];
			walker.t += dt;
			if ((walker.state === "enter")) {
				walker.x += ((walker.dir * WALKER_SPEED) * dt);
				if ((((walker.dir > 0) && (walker.x >= walker.targetX)) || ((walker.dir < 0) && (walker.x <= walker.targetX)))) {
					walker.x = walker.targetX;
					walker.state = "plant";
					walker.t = 0.0;
				}
			} else if (((walker.state === "plant") && (walker.t > 0.45))) {
				if (($.size(this.sim.bombs) < 45)) {
					this.sim.bombs.push({"x": walker.x, "y": (walker.y - 2.0), "w": this.sim.rand(0.0, 6.28), "peg": walker.peg});
					this.sim.burst(walker.x, walker.y, "195,180,150", 7);
				}
				walker.state = "leave";
				walker.t = 0.0;
			} else if ((walker.state === "leave")) {
				walker.x += ((walker.dir * WALKER_SPEED) * dt);
				if (((walker.x < (this.sim.PLAY_L - 45.0)) || (walker.x > (this.sim.PLAY_R + 45.0)))) {
					this.walkers.splice(i, 1);
				}
			}
		}
	}
	start_healer() {
		let target = null;
		for (let b of this.sim.balls) {
			if (((!$.t(b.landed) && (b.hit > 0)) && (!$.t(target) || (b.hit > target.hit)))) {
				target = b;
			}
		}
		if (!$.t(target)) {
			return;
		}
		this.healer = {"x": (this.sim.PLAY_L - 26.0), "y": $.clampf(target.y, 80.0, (this.sim.ELBOW_START_Y - 40.0)), "targetId": target.id, "state": "enter", "t": 0.0};
	}
	update_healer(dt) {
		if (!$.t(this.healer)) {
			return;
		}
		this.healer.t += dt;
		let target = this._target_by_id(this.healer.targetId);
		if (!$.t(target)) {
			this.healer = null;
			return;
		}
		let tx = $.clampf((target.x - 30.0), (this.sim.PLAY_L + 20.0), (this.sim.PLAY_R - 20.0));
		if ((this.healer.state === "enter")) {
			this.healer.x += (WALKER_SPEED * dt);
			if ((this.healer.x >= tx)) {
				this.healer.state = "heal";
				this.healer.t = 0.0;
			}
		} else if (((this.healer.state === "heal") && (this.healer.t > 0.5))) {
			target.hit = Math.max(0.0, (target.hit - 2.0));
			this.sim.burst(target.x, target.y, "140,255,180", 12);
			this.healer.state = "leave";
		} else if ((this.healer.state === "leave")) {
			this.healer.x -= (WALKER_SPEED * dt);
			if ((this.healer.x < (this.sim.PLAY_L - 40.0))) {
				this.healer = null;
			}
		}
	}
	start_mole() {
		let target = this.sim.pick_active();
		if (!$.t(target)) {
			return;
		}
		let peg = this.sim.nearest_peg(target.x, (target.y + this.sim.rand(70.0, 160.0)), 170.0);
		if (!$.t(peg)) {
			return;
		}
		this.mole = {"x": peg.x, "y": peg.y, "peg": peg, "state": "rise", "t": 0.0};
	}
	update_mole(dt) {
		if (!$.t(this.mole)) {
			return;
		}
		this.mole.t += dt;
		if (((this.mole.state === "rise") && (this.mole.t > 0.3))) {
			this.mole.state = "dig";
			this.mole.t = 0.0;
		} else if (((this.mole.state === "dig") && (this.mole.t > 0.45))) {
			this.sim.carve(this.mole.peg, this.mole.x, 22.0);
			this.sim.burst(this.mole.x, this.mole.y, "180,150,120", 9);
			this.mole.state = "sink";
			this.mole.t = 0.0;
		} else if (((this.mole.state === "sink") && (this.mole.t > 0.3))) {
			this.mole = null;
		}
	}
	trigger_sky_light() {
		let target = this.sim.pick_active();
		if (!$.t(target)) {
			return;
		}
		let blessed = (this.sim.rand(0.0, 1.0) < 0.35);
		target.r = $.clampf((target.r * (blessed ? 0.72 : 1.38)), 4.0, 34.0);
		this.sim.burst(target.x, target.y, (blessed ? "255,240,150" : "205,120,255"), 15);
		this.sim.announce($.fmt((blessed ? "✨ 작아져라! %s" : "🔺 커져라! %s"), target.name));
	}
	trigger_tornado() {
		let target = this.sim.pick_active();
		if (!$.t(target)) {
			return;
		}
		let angle = this.sim.rand(0.0, $.TAU);
		target.vx = (Math.cos(angle) * 260.0);
		target.vy = (Math.sin(angle) * 260.0);
		this.sim.burst(target.x, target.y, "180,220,255", 15);
		this.sim.announce($.fmt("🌪️ 회오리 → %s", target.name));
	}
	trigger_missiles() {
		$.clear(this.missiles);
		for (let i = 0, i$e = 10; i < i$e; i += 1) {
			this.missiles.push({"x": this.sim.rand((this.sim.NECK_L + 8.0), (this.sim.NECK_R - 8.0)), "y": (this.sim.ELBOW_START_Y - 15.0), "vy": (-240.0)});
		}
		this.sim.announce("🚀 45초 기믹 · 미사일 10발!");
	}
	update_missiles(dt) {
		for (let i = ($.size(this.missiles) - 1), i$e = (-1); i > i$e; i += (-1)) {
			let missile = this.missiles[i];
			missile.y += (missile.vy * dt);
			if ((missile.y < 0.0)) {
				this.missiles.splice(i, 1);
				continue;
			}
			for (let b of this.sim.balls) {
				if ($.t(b.landed)) {
					continue;
				}
				if (($.V((b.x - missile.x), (b.y - missile.y)).length() < (b.r + 5.0))) {
					b.vy -= 300.0;
					b.vx += this.sim.rand((-90.0), 90.0);
					this.sim.burst(missile.x, missile.y, "255,190,90", 10);
					this.missiles.splice(i, 1);
					break;
				}
			}
		}
	}
	step(dt) {
		if ((this.sim.state.mode !== "RACING")) {
			return;
		}
		this.update_sentries(dt);
		this.fireTimer -= dt;
		this.qTimer -= dt;
		this.rTimer -= dt;
		this.lightningTimer -= dt;
		this.lightTimer -= dt;
		this.tornadoTimer -= dt;
		this.walkerTimer -= dt;
		this.healerTimer -= dt;
		this.moleTimer -= dt;
		if ((this.fireTimer <= 0.0)) {
			this.fireTimer = (14.0 / 1.5);
			this.trigger_fire();
		}
		if ((this.qTimer <= 0.0)) {
			this.qTimer = (this.sim.horizontal_balls_exist() ? 7.0 : 1.0);
			if (this.sim.horizontal_balls_exist()) {
				this.trigger_q();
			}
		}
		if ((this.rTimer <= 0.0)) {
			this.rTimer = (this.sim.horizontal_balls_exist() ? 18.0 : 1.0);
			if (this.sim.horizontal_balls_exist()) {
				this.trigger_r();
			}
		}
		if ((this.lightningTimer <= 0.0)) {
			this.lightningTimer = 8.0;
			let target = this.sim.pick_active();
			if ($.t(target)) {
				target.vy -= 220.0;
				target.vx += this.sim.rand((-150.0), 150.0);
				this.sim.damage(target, 1);
				this.sim.burst(target.x, target.y, "220,240,255", 15);
				this.sim.shake = 6.0;
				this.sim.announce($.fmt("⚡ 낙뢰 → %s", target.name));
			}
		}
		if ((this.lightTimer <= 0.0)) {
			this.lightTimer = 10.0;
			this.trigger_sky_light();
		}
		if ((this.tornadoTimer <= 0.0)) {
			this.tornadoTimer = 13.0;
			this.trigger_tornado();
		}
		if ((this.walkerTimer <= 0.0)) {
			this.walkerTimer = 2.4;
			this.start_walker();
		}
		if ((this.healerTimer <= 0.0)) {
			this.healerTimer = 10.0;
			this.start_healer();
		}
		if ((this.moleTimer <= 0.0)) {
			this.moleTimer = 7.0;
			this.start_mole();
		}
		this.update_walkers(dt);
		this.update_healer(dt);
		this.update_mole(dt);
		for (let ufo of this.sim.ufos) {
			ufo.t -= dt;
			if (($.get(ufo, "pull", 0.0) > 0.0)) {
				ufo.pull -= dt;
			}
			if ((ufo.t <= 0.0)) {
				ufo.t = 10.0;
				let target = this.sim.pick_active();
				if ($.t(target)) {
					ufo.pullId = target.id;
					ufo.pull = 1.2;
				}
			}
		}
		if ((!(this.event45Fired) && (this.sim.state.elapsed >= 45.0))) {
			this.event45Fired = true;
			this.trigger_missiles();
		}
		if ((!(this.event60Fired) && (this.sim.state.elapsed >= 60.0))) {
			this.event60Fired = true;
			this.sim.globalFlash = 1.0;
			for (let b of this.sim.balls) {
				if (!$.t(b.landed)) {
					b.r = Math.max(4.0, (b.r * 0.5));
				}
			}
			this.sim.announce("🟣 60초 기믹 · 모든 공 절반 크기");
		}
		this.update_missiles(dt);
	}
	is_lower_horizontal_ball(b) {
		if (((($.t(b.landed) || $.t(b.recorded)) || (b.zone !== "horizontal")) || (b.x < (this.sim.HORIZ_START_X + 90.0)))) {
			return false;
		}
		let bounds = this.sim.horizontal_bounds(b.x, this.sim.time_ms);
		return ((b.y >= ((bounds.top - b.r) - 6.0)) && (b.y <= ((bounds.bot + b.r) + 6.0)));
	}
	line_distance(px, py, ax, ay, bx, by) {
		let dx = (bx - ax);
		let dy = (by - ay);
		let length_squared = ((dx * dx) + (dy * dy));
		let denominator = ((length_squared !== 0.0) ? length_squared : 1.0);
		let u = $.clampf(((((px - ax) * dx) + ((py - ay) * dy)) / denominator), 0.0, 1.0);
		return $.V((px - (ax + (dx * u))), (py - (ay + (dy * u)))).length();
	}
	goal_belcat_pos() {
		let t = $.get(this.goalBelcatEvent, "t", 0.0);
		let enter = $.clampf((t / 4.2), 0.0, 1.0);
		return {"x": ((this.sim.GOAL_X + 160.0) - (enter * 108.0)), "y": (((this.sim.HORIZ_CY - 8.0) + (Math.sin((t * 4.2)) * 4.0)) + ((Math.sin((t * 10.0)) * 3.0) * (1.0 - enter)))};
	}
	pick_goal_belcat_target() {
		let candidates = [];
		for (let b of this.sim.balls) {
			if (this.is_lower_horizontal_ball(b)) {
				candidates.push(b);
			}
		}
		return this._random_item(candidates);
	}
	goal_belcat_beam() {
		let position = this.goal_belcat_pos();
		let target = this._target_by_id($.get(this.goalBelcatEvent, "targetId"), true);
		let sx = (position.x - 66.0);
		let sy = (position.y - 2.0);
		if ($.t(target)) {
			return {"sx": sx, "sy": sy, "ex": target.x, "ey": target.y, "target": target};
		}
		return {"sx": sx, "sy": sy, "ex": (this.sim.HORIZ_START_X - 28.0), "ey": this.sim.HORIZ_CY, "target": null};
	}
	laser_impact(x, y) {
		this.sim.burst(x, y, "255,90,255", 58);
		this.sim.burst(x, y, "255,235,135", 32);
		this.sim.particles.push({"x": x, "y": y, "vx": 0.0, "vy": 0.0, "age": 0.0, "life": 0.55, "c": $.C8(255, 245, 255), "ring": true, "r": 6.0, "top": true});
		this.sim.particles.push({"x": x, "y": y, "vx": 0.0, "vy": 0.0, "age": 0.0, "life": 0.85, "c": $.C8(205, 70, 255), "ring": true, "r": 14.0, "top": true});
		this.sim.particles.push({"x": x, "y": y, "vx": 0.0, "vy": 0.0, "age": 0.0, "life": 0.35, "c": $.C8(255, 120, 255), "flash": true, "r": 34.0, "top": true});
	}
	goal_step(dt) {
		if (((this.sim.state.mode !== "RACING") || (dt < 0.0))) {
			return;
		}
		if (((!$.t(this.goalBelcatEvent.active) && (this.sim.state.elapsed >= 10.0)) && ($.size(this.sim.state.finishOrder) >= 1))) {
			let has_candidate = false;
			for (let b of this.sim.balls) {
				if (this.is_lower_horizontal_ball(b)) {
					has_candidate = true;
					break;
				}
			}
			if (has_candidate) {
				this.goalBelcatEvent = this._new_boss(true, 2.2);
				this.sim.announce("보스 몬스터가 등장합니다");
			}
		}
		if (!$.t(this.goalBelcatEvent.active)) {
			return;
		}
		this.goalBelcatEvent.t += dt;
		this._prepare_boss_counter_step(this.goalBelcatEvent, "right", dt);
		if (($.get(this.goalBelcatEvent, "stun_remaining", 0.0) > 0.0)) {
			return;
		}
		if ((this.goalBelcatEvent.t < 4.2)) {
			return;
		}
		this.goalBelcatEvent.shotTimer -= dt;
		if ((this.goalBelcatEvent.shotTimer <= 0.0)) {
			this.goalBelcatEvent.shotTimer += 6.0;
			let target = this.pick_goal_belcat_target();
			if ($.t(target)) {
				this.goalBelcatEvent.counter_remaining = 0.0;
				this.goalBelcatEvent.shotT = 0.95;
				this.goalBelcatEvent.targetId = target.id;
				this.goalBelcatEvent.hit = {};
				this.goalBelcatEvent.chip_exposure = {};
				this.sim.announce($.fmt("💜 보스 벨켓 레이저 → %s", target.name));
			}
		}
		if ((this.goalBelcatEvent.shotT > 0.0)) {
			let exposure_dt = Math.min(Math.max(0.0, dt), this.goalBelcatEvent.shotT);
			this.goalBelcatEvent.shotT = Math.max(0.0, (this.goalBelcatEvent.shotT - dt));
			let beam = this.goal_belcat_beam();
			this._apply_boss_beam(this.goalBelcatEvent, beam, exposure_dt);
			if (((this.goalBelcatEvent.shotT === 0.0) && (exposure_dt > 0.0))) {
				this._open_boss_counter(this.goalBelcatEvent, exposure_dt);
			}
		}
	}
	_apply_boss_beam(boss, beam, exposure_dt) {
		for (let b of this.sim.balls) {
			if ((($.t(b.landed) || $.t(b.recorded)) || !(this.is_lower_horizontal_ball(b)))) {
				continue;
			}
			if ((this.line_distance(b.x, b.y, beam.sx, beam.sy, beam.ex, beam.ey) < (b.r + 15.0))) {
				if (this.laser_shape_intersects(b, $.V(beam.sx, beam.sy), $.V(beam.ex, beam.ey), 15.0)) {
					this.apply_laser_exposure(boss, b, $.V((beam.ex - beam.sx), (beam.ey - beam.sy)), exposure_dt);
				}
				if ($.has(boss.hit, b.id)) {
					continue;
				}
				boss.hit[b.id] = true;
				this.laser_impact(b.x, b.y);
				let dx = (b.x - beam.sx);
				let dy = (b.y - beam.sy);
				let distance = $.V(dx, dy).length();
				if ((distance === 0.0)) {
					distance = 1.0;
				}
				this.sim.apply_center_impulse(b, $.V(dx, dy).div(distance).mul(2400.0), 820.0, true);
				b.knockTime = 1.35;
				b.hitGuard = 0.35;
				this.sim.deform_wall("h", b.x, ((dy < 0.0) ? (-1) : 1), 10.0);
				this.sim.shake = Math.max(this.sim.shake, 22.0);
				this.sim.announce($.fmt("💜 보스 레이저 · %s 초강력 넉백!", b.name));
			}
		}
	}
	left_belcat_pos() {
		let t = $.get(this.leftBelcatEvent, "t", 0.0);
		let enter = $.clampf((t / 4.2), 0.0, 1.0);
		return {"x": ((this.sim.HORIZ_START_X - 214.0) + (enter * 108.0)), "y": (((this.sim.HORIZ_CY - 8.0) + (Math.sin((t * 4.2)) * 4.0)) + ((Math.sin((t * 10.0)) * 3.0) * (1.0 - enter)))};
	}
	left_belcat_beam() {
		let position = this.left_belcat_pos();
		let target = this._target_by_id($.get(this.leftBelcatEvent, "targetId"), true);
		if (($.t(target) && !(this.is_lower_horizontal_ball(target)))) {
			target = null;
		}
		let sx = (position.x + 66.0);
		let sy = (position.y - 2.0);
		return {"sx": sx, "sy": sy, "ex": ($.t(target) ? target.x : (this.sim.GOAL_X - 28.0)), "ey": ($.t(target) ? target.y : this.sim.HORIZ_CY), "target": target};
	}
	left_step(dt) {
		if (((this.sim.state.mode !== "RACING") || (dt <= 0.0))) {
			return;
		}
		let unfinished = false;
		for (let b of this.sim.balls) {
			if ((!$.t(b.landed) && !$.t(b.recorded))) {
				unfinished = true;
				break;
			}
		}
		if (!(unfinished)) {
			this.leftBelcatEvent.shotT = 0.0;
			this.leftBelcatEvent.targetId = null;
			this.leftBelcatEvent.counter_remaining = 0.0;
			return;
		}
		if ((!$.t(this.leftBelcatEvent.active) && (this.sim.state.elapsed >= LEFT_BOSS_SPAWN_SECONDS))) {
			this.leftBelcatEvent = this._new_boss(true, 2.2);
			this.sim.announce("💜 60초 · 수평 구간 왼쪽에 보스 벨켓 등장!");
		}
		if (!$.t(this.leftBelcatEvent.active)) {
			return;
		}
		this.leftBelcatEvent.t += dt;
		this._prepare_boss_counter_step(this.leftBelcatEvent, "left", dt);
		if (($.get(this.leftBelcatEvent, "stun_remaining", 0.0) > 0.0)) {
			return;
		}
		if ((this.leftBelcatEvent.t < 4.2)) {
			return;
		}
		this.leftBelcatEvent.shotTimer -= dt;
		if ((this.leftBelcatEvent.shotTimer <= 0.0)) {
			this.leftBelcatEvent.shotTimer += 6.0;
			let target = this.pick_goal_belcat_target();
			if ($.t(target)) {
				this.leftBelcatEvent.counter_remaining = 0.0;
				this.leftBelcatEvent.shotT = 0.95;
				this.leftBelcatEvent.targetId = target.id;
				this.leftBelcatEvent.hit = {};
				this.leftBelcatEvent.chip_exposure = {};
				this.sim.announce($.fmt("💜 왼쪽 보스 벨켓 레이저 → %s", target.name));
			}
		}
		if ((this.leftBelcatEvent.shotT > 0.0)) {
			let exposure_dt = Math.min(Math.max(0.0, dt), this.leftBelcatEvent.shotT);
			this.leftBelcatEvent.shotT = Math.max(0.0, (this.leftBelcatEvent.shotT - dt));
			this._apply_boss_beam(this.leftBelcatEvent, this.left_belcat_beam(), exposure_dt);
			if (((this.leftBelcatEvent.shotT === 0.0) && (exposure_dt > 0.0))) {
				this._open_boss_counter(this.leftBelcatEvent, exposure_dt);
			}
		}
	}
	boss_counter_state(boss, side) {
		let x = ((side === "left") ? (this.sim.HORIZ_START_X + 105.0) : (this.sim.GOAL_X - 165.0));
		let bounds = this.sim.horizontal_bounds(x, this.sim.time_ms);
		let remaining = Math.max(0.0, $.get(boss, "counter_remaining", 0.0));
		let stun = Math.max(0.0, $.get(boss, "stun_remaining", 0.0));
		let enabled = ((this.sim.state.mode === "RACING") && $.get(boss, "active", false));
		return {"active": ((((enabled && (remaining > 0.0)) && (stun <= 0.0)) && ($.get(boss, "shotT", 0.0) <= 0.0)) && !($.get(boss, "counter_hit", false))), "position": $.V(x, ((bounds.top + bounds.bot) * 0.5)), "remaining": remaining, "stunned": (enabled && (stun > 0.0)), "stun_remaining": stun, "radius": BOSS_COUNTER_RADIUS};
	}
	_prepare_boss_counter_step(boss, side, dt) {
		delete boss["_counter_open_delay"];
		delete boss["_counter_positions"];
		delete boss["_counter_position"];
		if (($.get(boss, "stun_remaining", 0.0) > 0.0)) {
			boss.shotT = 0.0;
			boss.targetId = null;
			return;
		}
		if (((($.get(boss, "counter_remaining", 0.0) <= 0.0) && ($.get(boss, "shotT", 0.0) <= 0.0)) && ($.get(boss, "shotTimer", 1.0) > dt))) {
			return;
		}
		let positions = {};
		for (let ball of this.sim.balls) {
			if (((!$.t(ball.landed) && !$.t(ball.recorded)) && (ball.zone === "horizontal"))) {
				positions[ball.id] = $.V(ball.x, ball.y);
			}
		}
		boss["_counter_positions"] = positions;
		boss["_counter_position"] = this.boss_counter_state(boss, side).position;
	}
	_open_boss_counter(boss, beam_seconds) {
		boss.counter_remaining = BOSS_COUNTER_DURATION;
		boss.counter_hit = false;
		boss["_counter_open_delay"] = beam_seconds;
	}
	update_boss_counter(dt) {
		if (((this.sim.state.mode !== "RACING") || (dt <= 0.0))) {
			return;
		}
		this._update_one_boss_counter(this.goalBelcatEvent, "right", dt);
		this._update_one_boss_counter(this.leftBelcatEvent, "left", dt);
	}
	_update_one_boss_counter(boss, side, dt) {
		if (!($.get(boss, "active", false))) {
			return;
		}
		let state = this.boss_counter_state(boss, side);
		if ($.t(state.stunned)) {
			boss.stun_remaining = Math.max(0.0, (state.stun_remaining - dt));
		} else if ($.t(state.active)) {
			let delay = $.clampf($.get(boss, "_counter_open_delay", 0.0), 0.0, dt);
			let start_fraction = (delay / dt);
			let end_fraction = Math.min(1.0, ((delay + state.remaining) / dt));
			let positions = $.get(boss, "_counter_positions", {});
			let target_before = $.get(boss, "_counter_position", state.position);
			for (let ball of this.sim.balls) {
				if ((($.t(ball.landed) || $.t(ball.recorded)) || !(this.is_lower_horizontal_ball(ball)))) {
					continue;
				}
				let after = $.V(ball.x, ball.y);
				let before = $.get(positions, ball.id, after);
				let relative_before = target_before.sub(before);
				let relative_after = state.position.sub(after);
				if (this._counter_silhouette_contact(ball, relative_before.lerp(relative_after, start_fraction), relative_before.lerp(relative_after, end_fraction))) {
					this._hit_boss_counter(boss, side, state.position, ball);
					break;
				}
			}
			if (!($.get(boss, "counter_hit", false))) {
				boss.counter_remaining = Math.max(0.0, (state.remaining - Math.max(0.0, (dt - delay))));
			}
		}
		delete boss["_counter_open_delay"];
		delete boss["_counter_positions"];
		delete boss["_counter_position"];
	}
	_counter_silhouette_contact(ball, start, end) {
		if ((this.line_distance(0.0, 0.0, start.x, start.y, end.x, end.y) > ((ball.r + BOSS_COUNTER_RADIUS) + BOSS_COUNTER_EPSILON))) {
			return false;
		}
		if (((!($.has(ball, "shape")) || ($.get(ball, "shape_revision", 0) === 0)) || !(true))) {
			return true;
		}
		let outline = this.sim.ball_outline(ball);
		if (($.Geometry2D.is_point_in_polygon(start, outline) || $.Geometry2D.is_point_in_polygon(end, outline))) {
			return true;
		}
		for (let index = 0, index$e = $.size(outline); index < index$e; index += 1) {
			let a = outline[index];
			let b = outline[((index + 1) % $.size(outline))];
			if (($.Geometry2D.segment_intersects_segment(start, end, a, b) != null)) {
				return true;
			}
			let distance = Math.min(Math.min(this.line_distance(start.x, start.y, a.x, a.y, b.x, b.y), this.line_distance(end.x, end.y, a.x, a.y, b.x, b.y)), Math.min(this.line_distance(a.x, a.y, start.x, start.y, end.x, end.y), this.line_distance(b.x, b.y, start.x, start.y, end.x, end.y)));
			if ((distance <= (BOSS_COUNTER_RADIUS + BOSS_COUNTER_EPSILON))) {
				return true;
			}
		}
		return false;
	}
	_hit_boss_counter(boss, side, position, ball) {
		boss.counter_hit = true;
		boss.counter_remaining = 0.0;
		boss.stun_remaining = BOSS_STUN_DURATION;
		boss.shotT = 0.0;
		boss.shotTimer = 6.0;
		boss.targetId = null;
		boss.hit = {};
		boss.chip_exposure = {};
		this.sim.burst(position.x, position.y, "110,245,255", 12);
		this.sim.announce($.fmt("⚡ %s · %s 보스 약점 반격! 2초 기절", [ball.name, ((side === "left") ? "왼쪽" : "골인")]));
	}
}
Object.assign(events.prototype, { WALKER_SPEED, MAX_WALKERS, LEFT_BOSS_SPAWN_SECONDS, LASER_CHIP_INTERVAL, LASER_CHIP_IMPACT, LASER_CHIP_EPSILON, BOSS_COUNTER_DURATION, BOSS_STUN_DURATION, BOSS_COUNTER_RADIUS, BOSS_COUNTER_EPSILON });
$.mods.events = events;
