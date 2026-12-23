/**
 * The color maths behind the area, the slider and the wheel.
 *
 * It is culori underneath — `culori/fn`, the tree-shakeable entry, with only the four color
 * spaces these components need registered: sRGB, HSV, OKLab and OKLCH. culori was picked over
 * colorjs.io (about five times the size, and more of a color-science toolkit than a picker's
 * arithmetic) and over chroma.js and tinycolor2 (neither speaks OKLCH at all): it parses every
 * CSS Color 4 syntax, converts between spaces, formats back out, and maps an out-of-gamut
 * color into sRGB by lowering its chroma, which is exactly what an OKLCH picker needs.
 *
 * Three spaces are offered to a picker, and `colorSpace` on each component chooses:
 *
 * - `hsv`, what Spectrum's own color controls use: a hue, how much color, how light. Simple,
 *   familiar, and what every design tool has shown for thirty years.
 * - `oklch`, perceptual: the same lightness number looks equally light at every hue, so a
 *   palette built along one row of the square really does read as one family. Its chroma runs
 *   past what a screen can show, so colors are mapped back into gamut on the way out.
 * - `okhsv`, the same perception with HSV's handling: Björn Ottosson's gamut-fitted wrapper
 *   around OKLab, where saturation and value run 0 to 1 and *every* pair inside the square is
 *   already a color sRGB can show. That is the one thing `oklch` cannot offer — past its
 *   gamut edge several pixels of the square all pick the same color, because what is out of
 *   gamut is clamped back in. Pick `okhsv` for a picker someone drags, `oklch` when the
 *   numbers themselves matter (a palette written as `oklch()`, a lightness held across hues).
 */
import {
	clampChroma,
	converter,
	formatHex,
	formatHex8,
	interpolate,
	modeHsl,
	modeHsv,
	modeOkhsv,
	modeOklab,
	modeOklch,
	modeRgb,
	parse,
	useMode,
} from "culori/fn";

useMode(modeRgb);
// hsl as well as hsv: a page can hand a picker `hsl(…)`, and `format: 'hsl'` writes it back
useMode(modeHsl);
useMode(modeHsv);
useMode(modeOklab);
useMode(modeOklch);
// okhsv rides on oklab, which is registered above
useMode(modeOkhsv);

const toRgb = converter("rgb");
const toHsv = converter("hsv");
const toOkhsv = converter("okhsv");
const toOklch = converter("oklch");

/** Which space a picker works in. */
export const COLOR_SPACES = ["hsv", "oklch", "okhsv"] as const;
export type ColorSpace = (typeof COLOR_SPACES)[number];

/** How a picked color is written when it leaves a component. */
export const COLOR_FORMATS = ["hex", "rgb", "hsl", "oklch"] as const;
export type ColorFormat = (typeof COLOR_FORMATS)[number];

/**
 * A color as a picker holds it: a hue in degrees, and the space's other two axes as
 * fractions of their own range, 0 to 1, so a square and a track can be read and written
 * without caring which space they are in. `alpha` is 0 to 1.
 */
export interface PickedColor {
	hue: number;
	/** across the square: how much color (HSV saturation, OKLCH chroma) */
	x: number;
	/** up the square: how light (HSV value, OKLCH lightness) */
	y: number;
	alpha: number;
}

/**
 * The most chroma OKLCH can hold at a lightness that still shows on a screen. 0.37 is a touch
 * past the sRGB maximum (about 0.32, in the magentas), so the right-hand edge of an OKLCH
 * square is the gamut's own edge rather than an arbitrary stop.
 */
export const MAX_CHROMA = 0.37;

export function clamp(value: number, low: number, high: number): number {
	return Math.min(high, Math.max(low, Number.isFinite(value) ? value : low));
}

/** Degrees go round rather than stopping: 370 is 10, −10 is 350. */
export function wrapDegrees(degrees: number): number {
	if (!Number.isFinite(degrees)) return 0;
	return ((degrees % 360) + 360) % 360;
}

/** The picked color as culori holds it, ready to format or convert. */
function toCulori(picked: PickedColor, space: ColorSpace) {
	const alpha = clamp(picked.alpha, 0, 1);
	if (space === "oklch") {
		return clampChroma(
			{
				mode: "oklch",
				l: clamp(picked.y, 0, 1),
				c: clamp(picked.x, 0, 1) * MAX_CHROMA,
				h: wrapDegrees(picked.hue),
				alpha,
			},
			"oklch",
			"rgb",
		);
	}
	// okhsv is fitted to the gamut by construction: every s and v in 0 to 1 is already a
	// color a screen can show, so there is nothing to clamp on the way out.
	if (space === "okhsv") {
		return {
			mode: "okhsv",
			h: wrapDegrees(picked.hue),
			s: clamp(picked.x, 0, 1),
			v: clamp(picked.y, 0, 1),
			alpha,
		} as const;
	}
	return {
		mode: "hsv",
		h: wrapDegrees(picked.hue),
		s: clamp(picked.x, 0, 1),
		v: clamp(picked.y, 0, 1),
		alpha,
	} as const;
}

/** Writes a picked color the way `format` asks for. */
export function formatColor(picked: PickedColor, space: ColorSpace = "hsv", format: ColorFormat = "hex"): string {
	const color = toCulori(picked, space);
	const alpha = clamp(picked.alpha, 0, 1);
	if (format === "oklch") {
		const oklch = toOklch(color);
		if (!oklch) return "#000000";
		const l = round(oklch.l ?? 0, 4);
		const c = round(oklch.c ?? 0, 4);
		const h = round(oklch.h ?? 0, 2);
		return alpha >= 1 ? `oklch(${l} ${c} ${h})` : `oklch(${l} ${c} ${h} / ${round(alpha, 3)})`;
	}
	const rgb = toRgb(color);
	if (!rgb) return "#000000";
	if (format === "hex") return alpha >= 1 ? formatHex(rgb) : formatHex8({ ...rgb, alpha });
	if (format === "rgb") {
		const parts = [byte(rgb.r), byte(rgb.g), byte(rgb.b)].join(" ");
		return alpha >= 1 ? `rgb(${parts})` : `rgb(${parts} / ${round(alpha, 3)})`;
	}
	const hsv = toHsv(rgb);
	const { h, s, l } = hsvToHsl(hsv?.h ?? 0, hsv?.s ?? 0, hsv?.v ?? 0);
	const parts = `${round(h, 1)} ${round(s * 100, 1)}% ${round(l * 100, 1)}%`;
	return alpha >= 1 ? `hsl(${parts})` : `hsl(${parts} / ${round(alpha, 3)})`;
}

/** A plain `#rrggbb` for anything that has to paint: gradients, swatches, the handle. */
export function toHex(picked: PickedColor, space: ColorSpace = "hsv"): string {
	const rgb = toRgb(toCulori(picked, space));
	return rgb ? formatHex(rgb) : "#000000";
}

/**
 * Any CSS color, taken apart into the space a picker is working in: `#1473e6`, `rgb(…)`,
 * `hsl(…)`, `oklch(…)`, `rebeccapurple`. Anything culori cannot read gives back null, and a
 * component that gets null leaves itself as it was rather than jumping to black.
 */
export function parseColor(text: string, space: ColorSpace = "hsv"): PickedColor | null {
	if (typeof text !== "string" || text.trim() === "") return null;
	// The parser reads a function call token by token and walks off the end of the list when the
	// call is not one it knows — `var(--brand)` throws rather than coming back empty-handed. This
	// is the one place that can know that, and every caller passes text somebody typed, so it
	// answers "not a color" instead of taking the page down with it.
	let parsed: ReturnType<typeof parse>;
	try {
		parsed = parse(text.trim());
	} catch {
		return null;
	}
	if (!parsed) return null;
	const alpha = parsed.alpha ?? 1;
	if (space === "oklch") {
		const oklch = toOklch(parsed);
		if (!oklch) return null;
		return {
			hue: wrapDegrees(oklch.h ?? 0),
			x: clamp((oklch.c ?? 0) / MAX_CHROMA, 0, 1),
			y: clamp(oklch.l ?? 0, 0, 1),
			alpha,
		};
	}
	if (space === "okhsv") {
		const okhsv = toOkhsv(parsed);
		if (!okhsv) return null;
		return { hue: wrapDegrees(okhsv.h ?? 0), x: clamp(okhsv.s ?? 0, 0, 1), y: clamp(okhsv.v ?? 0, 0, 1), alpha };
	}
	const hsv = toHsv(parsed);
	if (!hsv) return null;
	return { hue: wrapDegrees(hsv.h ?? 0), x: clamp(hsv.s ?? 0, 0, 1), y: clamp(hsv.v ?? 0, 0, 1), alpha };
}

/** The twelve hue names Spectrum uses, for what a screen reader says. */
const HUE_NAMES = [
	"red",
	"orange",
	"yellow",
	"chartreuse",
	"green",
	"spring green",
	"cyan",
	"azure",
	"blue",
	"violet",
	"magenta",
	"rose",
];

export function hueName(degrees: number): string {
	return HUE_NAMES[Math.round(wrapDegrees(degrees) / 30) % 12] as string;
}

/**
 * "dark vivid blue": what a screen reader says in place of two numbers nobody can picture. It
 * reads the color back out of whichever space it was picked in, so the words are about the
 * color itself rather than about the axes that made it.
 */
export function describeColor(picked: PickedColor, space: ColorSpace = "hsv"): string {
	const hsv = toHsv(toCulori(picked, space));
	const value = hsv?.v ?? 0;
	const saturation = hsv?.s ?? 0;
	if (value < 0.05) return "black";
	if (saturation < 0.05) return value > 0.95 ? "white" : "grey";
	const lightness = value < 0.4 ? "dark " : value > 0.85 ? "light " : "";
	const strength = saturation < 0.35 ? "muted " : saturation > 0.8 ? "vivid " : "";
	return `${lightness}${strength}${hueName(hsv?.h ?? 0)}`;
}

/** Stops round the hue circle, for a wheel's conic gradient or a hue track. */
export function hueStops(space: ColorSpace = "hsv", count = 24, picked?: Partial<PickedColor>): string[] {
	const stops: string[] = [];
	for (let i = 0; i <= count; i++) {
		const hue = (i / count) * 360;
		stops.push(toHex({ hue, x: picked?.x ?? 1, y: picked?.y ?? (space === "oklch" ? 0.7 : 1), alpha: 1 }, space));
	}
	return stops;
}

/**
 * Stops along one axis of a color, for a slider's track: the color it is given with that one
 * axis run from end to end. Computed rather than written as a two-stop gradient, because a
 * straight line through sRGB between the ends is not the path the axis actually takes.
 */
export function axisStops(picked: PickedColor, space: ColorSpace, axis: "x" | "y", count = 12): string[] {
	const stops: string[] = [];
	for (let i = 0; i <= count; i++) {
		stops.push(toHex({ ...picked, [axis]: i / count }, space));
	}
	return stops;
}

/**
 * What the two axes of a square are called in this space, for a screen reader. okhsv's axes
 * are a saturation and a value like HSV's — perceptual underneath, but the same two words.
 */
export function axisNames(space: ColorSpace): { x: string; y: string } {
	return space === "oklch" ? { x: "Chroma", y: "Lightness" } : { x: "Saturation", y: "Brightness" };
}

function byte(channel: number): number {
	return Math.round(clamp(channel, 0, 1) * 255);
}

function round(value: number, places: number): number {
	const factor = 10 ** places;
	return Math.round(value * factor) / factor;
}

function hsvToHsl(h: number, s: number, v: number): { h: number; s: number; l: number } {
	const l = v * (1 - s / 2);
	const saturation = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
	return { h, s: saturation, l };
}

/**
 * Everything a page might want from a pick, handed over with every `input` and `change`:
 * the color in all four notations, and the numbers behind it. A page that wants the hex
 * takes `detail.hex`; one keeping its own model takes `detail.hue` and the rest, and one
 * that just wants whatever the control is set to writes `detail.color`.
 *
 * The axes come in their own units as well as as fractions, because 0.42 chroma-of-maximum
 * is not a number anybody can use: `chroma` is the OKLCH chroma itself, `saturation` and
 * `value` the HSV ones as percentages of their own range.
 */
export interface ColorDetail {
	/** the color written the way the control's `format` asks for */
	color: string;
	hex: string;
	rgb: string;
	hsl: string;
	oklch: string;
	/** 0 to 360 */
	hue: number;
	/** across the square, 0 to 1 — in okhsv this *is* its saturation, in its own units */
	x: number;
	/** up the square, 0 to 1 — in okhsv this *is* its value, in its own units */
	y: number;
	/** 0 to 1 */
	alpha: number;
	colorSpace: ColorSpace;
	/** HSV saturation, 0 to 100 */
	saturation: number;
	/** HSV value, 0 to 100 */
	value: number;
	/** OKLCH chroma, in its own units (0 to about 0.37) */
	chroma: number;
	/** OKLCH lightness, 0 to 1 */
	lightness: number;
}

export function colorDetail(picked: PickedColor, space: ColorSpace = "hsv", format: ColorFormat = "hex"): ColorDetail {
	const color = toCulori(picked, space);
	const hsv = toHsv(color);
	const oklch = toOklch(color);
	return {
		color: formatColor(picked, space, format),
		hex: formatColor(picked, space, "hex"),
		rgb: formatColor(picked, space, "rgb"),
		hsl: formatColor(picked, space, "hsl"),
		oklch: formatColor(picked, space, "oklch"),
		hue: round(wrapDegrees(picked.hue), 2),
		x: round(clamp(picked.x, 0, 1), 4),
		y: round(clamp(picked.y, 0, 1), 4),
		alpha: round(clamp(picked.alpha, 0, 1), 3),
		colorSpace: space,
		saturation: round((hsv?.s ?? 0) * 100, 1),
		value: round((hsv?.v ?? 0) * 100, 1),
		chroma: round(oklch?.c ?? 0, 4),
		lightness: round(oklch?.l ?? 0, 4),
	};
}

/**
 * A track of a page's own colors rather than one of a color's own axes: a slider given a
 * `colors` list runs through them in order, and this is the color at a point along it.
 *
 * The stops are spread evenly and mixed to suit the space the slider is working in, so a
 * perceptual slider crossfades perceptually — through the colors between, rather than through
 * the grey that sRGB passes on the way. Anything culori cannot read is dropped; fewer than two
 * readable colors means there is no range to run through, and the caller falls back to its
 * channel.
 */
export function rangeColor(colors: string[], fraction: number, space: ColorSpace = "hsv"): string | null {
	const stops = rangeStops(colors);
	if (stops.length === 0) return null;
	if (stops.length === 1) return stops[0] as string;
	// either perceptual space crossfades perceptually — through the colors between rather than
	// through the grey sRGB passes on the way — and oklch is the path for both of them
	const mix = interpolate(stops, space === "hsv" ? "rgb" : "oklch");
	const rgb = toRgb(mix(clamp(fraction, 0, 1)));
	return rgb ? formatHex(rgb) : null;
}

/** The colors a `colors` list actually holds, for drawing the track itself. */
export function rangeStops(colors: string[]): string[] {
	return colors
		.map((text) => {
			const parsed = parse(text.trim());
			if (!parsed) return null;
			const rgb = toRgb(parsed);
			return rgb ? formatHex(rgb) : null;
		})
		.filter((stop): stop is string => !!stop);
}
