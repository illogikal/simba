/**
 * Color helpers for the Color studio: formats, harmonies and the nearest Spectrum tokens.
 * Built on tinycolor2; distances are measured in OKLab, where equal distances look
 * about equally different.
 */
import tinycolor from "tinycolor2";

export const FORMATS = ["HEX", "RGBA", "HSL", "HSV"] as const;
export type ColorFormat = (typeof FORMATS)[number];

export function isColor(value: string): boolean {
	return tinycolor(value.trim()).isValid();
}

/** "#rrggbbaa", or null for an invalid color */
export function toHex8(value: string): string | null {
	const c = tinycolor(value.trim());
	return c.isValid() ? c.toHex8String() : null;
}

export function formatColor(value: string, format: ColorFormat): string {
	const c = tinycolor(value);
	switch (format) {
		case "RGBA":
			return c.toRgbString();
		case "HSL":
			return c.toHslString();
		case "HSV":
			return c.toHsvString();
		default:
			return c.getAlpha() < 1 ? c.toHex8String() : c.toHexString();
	}
}

/** Black or white, whichever reads better on the color. */
export function readableOn(value: string): string {
	return tinycolor.mostReadable(value, ["#ffffff", "#000000"]).toHexString();
}

export interface Harmonies {
	analogous: string[];
	monochrome: string[];
	splitComplement: string[];
	triad: string[];
	tetrad: string[];
	complement: string[];
}

export function harmonies(value: string, options = { analogous: 6, slices: 30, monochrome: 6 }): Harmonies {
	const c = tinycolor(value);
	const hex = (list: tinycolor.Instance[]) => list.map((x) => x.toHexString());
	return {
		analogous: hex(c.analogous(options.analogous, options.slices)),
		monochrome: hex(c.monochromatic(options.monochrome)),
		splitComplement: hex(c.splitcomplement()),
		triad: hex(c.triad()),
		tetrad: hex(c.tetrad()),
		complement: hex([c.complement()]),
	};
}

function linear(channel: number): number {
	const c = channel / 255;
	return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function toOklab(r: number, g: number, b: number): [number, number, number] {
	const lr = linear(r);
	const lg = linear(g);
	const lb = linear(b);
	const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
	const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
	const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
	return [
		0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
		1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
		0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
	];
}

export function colorDistance(a: string, b: string): number {
	const x = tinycolor(a).toRgb();
	const y = tinycolor(b).toRgb();
	const [l1, a1, b1] = toOklab(x.r, x.g, x.b);
	const [l2, a2, b2] = toOklab(y.r, y.g, y.b);
	return Math.hypot(l1 - l2, a1 - a2, b1 - b2);
}

export interface NamedColor {
	name: string;
	color: string;
}

/** The `count` candidates closest to `value`; translucent candidates are skipped. */
export function nearestColors(
	value: string,
	candidates: NamedColor[],
	count = 3,
): (NamedColor & { distance: number })[] {
	return candidates
		.filter((c) => tinycolor(c.color).isValid() && tinycolor(c.color).getAlpha() === 1)
		.map((c) => ({ ...c, distance: colorDistance(value, c.color) }))
		.sort((a, b) => a.distance - b.distance)
		.slice(0, count);
}
