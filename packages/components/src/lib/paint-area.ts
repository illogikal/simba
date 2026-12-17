/**
 * Painting a colour square a pixel at a time.
 *
 * The plain HSV square is two gradients over a flat hue and the browser draws it. Everything
 * else here needs painting:
 *
 * - **OKLCH** cannot be drawn with gradients at all. At a given hue, how much chroma a screen
 *   can actually show depends on how light the colour is, so the right-hand edge of the square
 *   is a curve — wide in the middle lightnesses, pinched at both ends — and no pair of
 *   gradients follows it.
 * - **OKHSV** has no such edge to draw, since its axes are fitted to the gamut, but its ramps
 *   are OKLab's rather than sRGB's: a gradient between two of its colours takes a different
 *   path through the square than the space itself does, so it is painted too.
 * - **The rainbow modes**, where the hue runs across the square, are a dozen gradients' worth
 *   of hue stops crossed with a second axis; painting them is both exact and less code.
 *
 * The canvas is small (96 by 96) and stretched by CSS, which is plenty: the picture is a
 * smooth ramp with no detail to lose. Out-of-gamut corners are drawn with their chroma
 * lowered until they fit, which is what a pick in the same place does, so the colour under the
 * handle is always the colour the square shows.
 */
import { type ColorSpace, type PickedColor, toHex } from "./color";

/** How the two axes of a square are mapped onto a colour. */
export const COLOR_AREA_MODES = ["square", "hue-lightness", "hue-saturation"] as const;
export type ColorAreaMode = (typeof COLOR_AREA_MODES)[number];

/**
 * The colour at a point on the square, 0 to 1 across and up — the one place that knows what
 * each mode's axes mean. The tag paints with it, the store picks with it, so a drag and the
 * picture under it can never disagree.
 */
export function colorAt(across: number, up: number, mode: ColorAreaMode, held: PickedColor): PickedColor {
	if (mode === "hue-lightness") return { ...held, hue: across * 360, y: up };
	if (mode === "hue-saturation") return { ...held, hue: across * 360, x: up };
	return { ...held, x: across, y: up };
}

/** The last thing painted on each canvas, so a render that changes nothing repaints nothing. */
const painted = new WeakMap<HTMLCanvasElement, string>();

export function paintArea(canvas: HTMLCanvasElement, mode: ColorAreaMode, space: ColorSpace, held: PickedColor): void {
	// the axes the mode varies are painted, so only what it holds steady is part of the key
	const steady = mode === "hue-lightness" ? held.x : mode === "hue-saturation" ? held.y : held.hue;
	const key = `${mode}:${space}:${Math.round(steady * 1000)}:${canvas.width}x${canvas.height}`;
	if (painted.get(canvas) === key) return;
	const context = canvas.getContext("2d");
	if (!context) return;

	const { width, height } = canvas;
	const image = context.createImageData(width, height);
	const data = image.data;
	for (let row = 0; row < height; row++) {
		// the top of the square is the far end of its upward axis
		const up = 1 - row / (height - 1);
		for (let column = 0; column < width; column++) {
			const across = column / (width - 1);
			const hex = toHex({ ...colorAt(across, up, mode, held), alpha: 1 }, space);
			const at = (row * width + column) * 4;
			data[at] = Number.parseInt(hex.slice(1, 3), 16);
			data[at + 1] = Number.parseInt(hex.slice(3, 5), 16);
			data[at + 2] = Number.parseInt(hex.slice(5, 7), 16);
			data[at + 3] = 255;
		}
	}
	context.putImageData(image, 0, 0);
	painted.set(canvas, key);
}
