// generated from camera_follow.gd by gd2js.py - edit the .gd file, not this one
import { $ } from './rt.js';
import * as D from "./dmath.js";
const SMOOTH_TIME = 0.22;
const MAX_SPEED = 1800.0;
export class camera_follow {
	constructor() {
		this.velocity = $.V.ZERO();
		if (this._init) this._init();
	}
	reset() {
		this.velocity = $.V.ZERO();
	}
	advance(current, target, dt, bounds) {
		if ((dt <= 0.0)) {
			return current;
		}
		let omega = (2.0 / SMOOTH_TIME);
		let decay = D.exp(((-omega) * dt));
		let change = (current.sub(target)).limit_length((MAX_SPEED * SMOOTH_TIME));
		let effective_target = current.sub(change);
		let temporary = (this.velocity.add(change.mul(omega))).mul(dt);
		this.velocity = (this.velocity.sub(temporary.mul(omega))).mul(decay);
		let result = effective_target.add((change.add(temporary)).mul(decay));
		let limited = result.clamp($.V.ZERO(), bounds);
		if ((limited.x !== result.x)) {
			this.velocity.x = 0.0;
		}
		if ((limited.y !== result.y)) {
			this.velocity.y = 0.0;
		}
		return limited;
	}
}
Object.assign(camera_follow.prototype, { SMOOTH_TIME, MAX_SPEED });
$.mods.camera_follow = camera_follow;
