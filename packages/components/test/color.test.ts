import { describe, expect, test } from "bun:test";
import {
	axisNames,
	axisStops,
	clamp,
	describeColor,
	formatColor,
	hueName,
	hueStops,
	MAX_CHROMA,
	type PickedColor,
	parseColor,
	toHex,
	wrapDegrees,
} from "../src/lib/color";

// The color maths behind the area, the slider and the wheel: culori underneath, with this
// file holding the shape a picker wants — a hue and two fractions — and the words a screen
// reader says. It is worth testing on its own because all three components read it, and a
// wrong round trip shows up as a color that drifts further from the handle on every drag.

const BLUE = { hue: 213, x: 0.91, y: 0.9, alpha: 1 };

describe("clamp and wrapDegrees", () => {
	test("clamp keeps a number inside its ends, and nonsense at the bottom", () => {
		expect(clamp(0.5, 0, 1)).toBe(0.5);
		expect(clamp(-2, 0, 1)).toBe(0);
		expect(clamp(9, 0, 1)).toBe(1);
		expect(clamp(Number.NaN, 0, 1)).toBe(0);
	});

	test("degrees go round rather than stopping", () => {
		expect(wrapDegrees(10)).toBe(10);
		expect(wrapDegrees(370)).toBe(10);
		expect(wrapDegrees(-10)).toBe(350);
		expect(wrapDegrees(720)).toBe(0);
	});
});

describe("toHex", () => {
	test("the corners of the HSV space", () => {
		expect(toHex({ hue: 0, x: 1, y: 1, alpha: 1 })).toBe("#ff0000");
		expect(toHex({ hue: 120, x: 1, y: 1, alpha: 1 })).toBe("#00ff00");
		expect(toHex({ hue: 240, x: 1, y: 1, alpha: 1 })).toBe("#0000ff");
		expect(toHex({ hue: 210, x: 0, y: 1, alpha: 1 })).toBe("#ffffff");
		expect(toHex({ hue: 210, x: 1, y: 0, alpha: 1 })).toBe("#000000");
	});

	test("OKLCH reads its axes as chroma and lightness", () => {
		// no chroma is a grey, whatever the hue says
		expect(toHex({ hue: 210, x: 0, y: 1, alpha: 1 }, "oklch")).toBe("#ffffff");
		expect(toHex({ hue: 210, x: 0, y: 0, alpha: 1 }, "oklch")).toBe("#000000");
		// a mid lightness with no chroma is a mid grey, not a tinted one
		const grey = toHex({ hue: 90, x: 0, y: 0.6, alpha: 1 }, "oklch");
		expect(grey.slice(1, 3)).toBe(grey.slice(3, 5));
		expect(grey.slice(3, 5)).toBe(grey.slice(5, 7));
	});

	test("OKHSV reads its axes as HSV's, and every pair of them is a color a screen can show", () => {
		// the corners behave as HSV's do: no saturation is a grey, no value is black
		expect(toHex({ hue: 210, x: 0, y: 1, alpha: 1 }, "okhsv")).toBe("#ffffff");
		expect(toHex({ hue: 210, x: 1, y: 0, alpha: 1 }, "okhsv")).toBe("#000000");
		const grey = toHex({ hue: 90, x: 0, y: 0.6, alpha: 1 }, "okhsv");
		expect(grey.slice(1, 3)).toBe(grey.slice(3, 5));
		expect(grey.slice(3, 5)).toBe(grey.slice(5, 7));
	});

	test("an OKHSV row is a different color at every step, where an OKLCH row is not", () => {
		// This is the whole reason okhsv is offered. A square's x axis is drawn across its
		// width, so a pixel that picks the same color as the one beside it is a pixel the
		// drag cannot reach: in OKLCH the chroma axis runs well past what sRGB holds at some
		// hues, and everything past the edge is clamped back to the edge's own color.
		const row = (space: "oklch" | "okhsv", hue: number, y: number) =>
			Array.from({ length: 40 }, (_, i) => toHex({ hue, x: i / 39, y, alpha: 1 }, space));
		const stuck = (space: "oklch" | "okhsv", hue: number, y: number) => {
			const colors = row(space, hue, y);
			return colors.length - new Set(colors).size;
		};
		// cyan is the worst of it: most of an OKLCH row there is one color over and over
		expect(stuck("oklch", 180, 0.5)).toBeGreaterThan(20);
		// the same row in okhsv moves the whole way across (a step or two can round together)
		for (const hue of [0, 60, 100, 180, 240, 300]) {
			for (const y of [0.2, 0.5, 0.8]) {
				expect(stuck("okhsv", hue, y), `okhsv hue ${hue} at ${y}`).toBeLessThanOrEqual(2);
			}
		}
	});

	test("chroma past what a screen can show is brought back in, not clipped to nonsense", () => {
		// the far corner of an OKLCH square: dark and as colorful as the axis goes
		const corner = toHex({ hue: 300, x: 1, y: 0.2, alpha: 1 }, "oklch");
		expect(corner).toMatch(/^#[0-9a-f]{6}$/);
		// it stays a dark magenta rather than turning into white or black
		expect(corner).not.toBe("#000000");
		expect(corner).not.toBe("#ffffff");
	});
});

describe("formatColor", () => {
	test("writes the color the way the format asks for", () => {
		const red = { hue: 0, x: 1, y: 1, alpha: 1 };
		expect(formatColor(red, "hsv", "hex")).toBe("#ff0000");
		expect(formatColor(red, "hsv", "rgb")).toBe("rgb(255 0 0)");
		expect(formatColor(red, "hsv", "hsl")).toBe("hsl(0 100% 50%)");
		expect(formatColor(red, "hsv", "oklch")).toMatch(/^oklch\(0\.6\d+ 0\.2\d+ 29\.\d+\)$/);
	});

	test("an alpha of its own is only written when there is one", () => {
		const half = { hue: 0, x: 1, y: 1, alpha: 0.5 };
		expect(formatColor(half, "hsv", "hex")).toBe("#ff000080");
		expect(formatColor(half, "hsv", "rgb")).toBe("rgb(255 0 0 / 0.5)");
		expect(formatColor(half, "hsv", "hsl")).toBe("hsl(0 100% 50% / 0.5)");
		expect(formatColor(half, "hsv", "oklch")).toContain("/ 0.5");
	});

	test("an OKLCH pick written as oklch keeps the lightness it was picked at", () => {
		const picked = { hue: 150, x: 0.4, y: 0.7, alpha: 1 };
		const text = formatColor(picked, "oklch", "oklch");
		expect(text).toMatch(/^oklch\(0\.7 0\.1\d+ 150\)$/);
	});
});

describe("parseColor", () => {
	test("reads every CSS syntax culori knows, and gives back a pickable color", () => {
		for (const text of ["#1473e6", "rgb(20 115 230)", "rgb(20, 115, 230)", "hsl(213 84% 49%)"]) {
			const parsed = parseColor(text);
			expect(parsed, text).not.toBeNull();
			expect(Math.round(parsed?.hue ?? 0), text).toBeCloseTo(213, -1);
		}
		expect(parseColor("rebeccapurple")).not.toBeNull();
		expect(parseColor("  #f00 ")).toEqual({ hue: 0, x: 1, y: 1, alpha: 1 });
	});

	test("reads an oklch() color, which is the point of the library", () => {
		const parsed = parseColor("oklch(70% 0.15 150)", "oklch");
		expect(parsed?.hue).toBeCloseTo(150, 5);
		expect(parsed?.y).toBeCloseTo(0.7, 5);
		expect(parsed?.x).toBeCloseTo(0.15 / MAX_CHROMA, 5);
	});

	test("a color read into another space comes back as that space's axes", () => {
		const hsv = parseColor("#ff0000", "hsv");
		expect(hsv).toEqual({ hue: 0, x: 1, y: 1, alpha: 1 });
		const oklch = parseColor("#ff0000", "oklch");
		expect(oklch?.y).toBeCloseTo(0.6279, 3);
		// okhsv puts pure red at the far corner the way HSV does, but by its own reckoning
		const okhsv = parseColor("#ff0000", "okhsv");
		expect(okhsv?.x).toBeCloseTo(1, 2);
		expect(okhsv?.y).toBeCloseTo(1, 2);
	});

	test("a color survives a round trip through okhsv", () => {
		for (const text of ["#ff0000", "#1473e6", "#7f7f7f", "#2f4b6b"]) {
			const picked = parseColor(text, "okhsv");
			expect(picked, text).not.toBeNull();
			expect(toHex(picked as PickedColor, "okhsv"), text).toBe(text);
		}
	});

	test("an alpha comes through whichever way it was written", () => {
		expect(parseColor("#ff000080")?.alpha).toBeCloseTo(0.5, 2);
		expect(parseColor("rgb(255 0 0 / 50%)")?.alpha).toBe(0.5);
	});

	test("anything it cannot read is nothing, not a guess", () => {
		for (const text of ["", "   ", "octarine", "#12345", "rgb(1, 2)"]) {
			expect(parseColor(text), text).toBeNull();
		}
	});

	test("round trip: a color written out and read back is the same color", () => {
		for (const space of ["hsv", "oklch"] as const) {
			const text = formatColor(BLUE, space, "hex");
			const back = parseColor(text, space);
			expect(toHex(back as typeof BLUE, space), space).toBe(text);
		}
	});
});

describe("hueName and describeColor", () => {
	test("names the twelve hues round the circle", () => {
		expect(hueName(0)).toBe("red");
		expect(hueName(120)).toBe("green");
		expect(hueName(240)).toBe("blue");
		// the circle joins up: 355 is as red as 5
		expect(hueName(355)).toBe(hueName(5));
	});

	test("says what the color is, not what its numbers are", () => {
		expect(describeColor({ hue: 240, x: 1, y: 1, alpha: 1 })).toBe("light vivid blue");
		expect(describeColor({ hue: 240, x: 1, y: 0.6, alpha: 1 })).toBe("vivid blue");
		expect(describeColor({ hue: 240, x: 1, y: 0.2, alpha: 1 })).toBe("dark vivid blue");
		expect(describeColor({ hue: 240, x: 0.02, y: 1, alpha: 1 })).toBe("white");
		expect(describeColor({ hue: 240, x: 0.02, y: 0, alpha: 1 })).toBe("black");
		expect(describeColor({ hue: 240, x: 0.02, y: 0.5, alpha: 1 })).toBe("grey");
	});

	test("an OKLCH pick is described by the color it lands on, not by its own axes", () => {
		expect(describeColor({ hue: 240, x: 0, y: 0.5, alpha: 1 }, "oklch")).toBe("grey");
		expect(describeColor({ hue: 29, x: 1, y: 0.63, alpha: 1 }, "oklch")).toContain("red");
	});
});

describe("stops", () => {
	test("a hue ring is a closed circle: the last stop is the first", () => {
		const stops = hueStops("hsv", 12);
		expect(stops).toHaveLength(13);
		expect(stops[0]).toBe(stops[12] as string);
		expect(stops[0]).toBe("#ff0000");
	});

	test("an OKLCH ring holds one lightness, so no hue shouts over the others", () => {
		for (const stop of hueStops("oklch", 8)) {
			expect(stop).toMatch(/^#[0-9a-f]{6}$/);
		}
	});

	test("an axis runs from one end of itself to the other", () => {
		const across = axisStops({ hue: 0, x: 1, y: 1, alpha: 1 }, "hsv", "x", 4);
		expect(across[0]).toBe("#ffffff");
		expect(across[4]).toBe("#ff0000");
		const up = axisStops({ hue: 0, x: 1, y: 1, alpha: 1 }, "hsv", "y", 4);
		expect(up[0]).toBe("#000000");
		expect(up[4]).toBe("#ff0000");
	});
});

describe("axisNames", () => {
	test("each space calls its two axes what it calls them", () => {
		expect(axisNames("hsv")).toEqual({ x: "Saturation", y: "Brightness" });
		expect(axisNames("oklch")).toEqual({ x: "Chroma", y: "Lightness" });
	});
});

test("text that is not a color comes back as nothing, however badly formed", () => {
	// the underlying parser throws on a function call it does not know, rather than returning
	// nothing, and every caller here passes text somebody typed
	expect(parseColor("var(--spectrum-blue-900)")).toBe(null);
	expect(parseColor("var(--a, red)")).toBe(null);
	expect(parseColor("rgb(")).toBe(null);
	expect(parseColor("nearly purple")).toBe(null);
	expect(parseColor("calc(100% - 2px)")).toBe(null);
});
