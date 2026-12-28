/**
 * The arithmetic every control with a handle on a track shares: Slider, Dial, ColorSlider,
 * ColorArea and ColorWheel. Each places its handle from a value and turns a pointer back into
 * one; the dragging itself is Imba's `@touch.fit`, which already hands over a point from 0 to
 * 100 across the control. What used to be written five times is here once:
 *
 *   clamp       keep a number between two ends
 *   fractionOf  how far along a value sits, 0 to 1
 *   valueAt     the value at a fraction of the way along, on the control's steps
 *   toStep      a value put on the nearest step, without float noise (0.3, not 0.30000000000000004)
 *   angleFrom   the angle of a point around a middle, for the round ones
 */

/** `value`, held between `low` and `high`; something that isn't a number is `low`. */
export function clamp(value: number, low: number, high: number): number {
	return Math.min(high, Math.max(low, Number.isFinite(value) ? value : low));
}

/** How far along from `min` to `max` the value sits, 0 to 1. A track of no length is 0. */
export function fractionOf(value: number, min: number, max: number): number {
	if (max === min) return 0;
	return clamp((value - min) / (max - min), 0, 1);
}

/**
 * The nearest step to `value`, counted from `min` as a range input counts them, and kept
 * between the ends. A step of 0 (or less) is a control that moves smoothly: only the ends hold.
 * The float noise is taken off at the step's own precision plus two places.
 */
export function toStep(value: number, min: number, max: number, step: number): number {
	const low = Math.min(min, max);
	const high = Math.max(min, max);
	if (!(step > 0)) return clamp(value, low, high);
	const steps = Math.round((value - low) / step);
	const text = String(step);
	const places = text.includes(".") ? (text.split(".")[1] ?? "").length : 0;
	const landed = Number((low + steps * step).toFixed(Math.min(places + 2, 12)));
	return clamp(landed, low, high);
}

/** The value `fraction` of the way from `min` to `max`, on the control's steps. */
export function valueAt(fraction: number, min: number, max: number, step: number): number {
	return toStep(min + (max - min) * clamp(fraction, 0, 1), min, max, step);
}

/**
 * The angle of (x, y) around (cx, cy) in degrees, 0 to 360, clockwise from three o'clock —
 * the way screen coordinates turn, and where a conic gradient turned a quarter starts.
 */
export function angleFrom(x: number, y: number, cx: number, cy: number): number {
	const degrees = (Math.atan2(y - cy, x - cx) * 180) / Math.PI;
	return degrees < 0 ? degrees + 360 : degrees;
}
