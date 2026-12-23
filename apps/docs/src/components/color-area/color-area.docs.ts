import { COLOR_AREA_MODES, COLOR_FORMATS, COLOR_SPACES } from "simba/color-area";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const colorAreaDocs = defineDocs({
	id: "color-area",
	tag: "ColorArea",
	importFrom: "simba/color-area",
	spectrum: {
		package: "@spectrum-css/colorarea",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-color-area--docs",
	},
	props: {
		// no example: the playground would start there, and a color that works both ways would
		// then override the hue and the axes a page or a link had set
		color: { type: "color", default: "", group: "content" },
		hue: { type: "hue", default: 210, min: 0, max: 360, step: 1, group: "content" },
		x: { type: "number", default: 1, min: 0, max: 1, step: 0.01, group: "content" },
		y: { type: "number", default: 1, min: 0, max: 1, step: 0.01, group: "content" },
		alpha: { type: "opacity", default: 1, min: 0, max: 1, step: 0.01, group: "content" },
		mode: { type: "enum", default: "square", group: "content", options: enumOptions(COLOR_AREA_MODES) },
		colorSpace: { type: "enum", default: "hsv", group: "content", options: enumOptions(COLOR_SPACES) },
		format: { type: "enum", default: "hex", group: "content", options: enumOptions(COLOR_FORMATS) },
		size: { type: "string", default: "192px", example: "240px", group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		disabled: { type: "boolean", default: false, group: "state" },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "oklch", values: { colorSpace: "oklch", format: "oklch", y: 0.7, x: 0.5 } },
		{ id: "okhsv", values: { colorSpace: "okhsv", x: 0.8, y: 0.9 } },
		{ id: "rainbow", values: { mode: "hue-lightness" } },
		{ id: "rainbowSaturation", values: { mode: "hue-saturation", y: 0.9 } },
		{ id: "rainbowOklch", values: { mode: "hue-lightness", colorSpace: "oklch", x: 0.5 } },
		{ id: "muted", values: { hue: 28, x: 0.3, y: 0.85 } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: [],
	// Every move hands over the whole pick, so the sample shows a page taking what it wants
	// out of it rather than only the one string.
	binding: {
		code: [
			"def pick detail",
			"\t# detail.color is written the way `format` asks for;",
			"\t# detail.hex, .rgb, .hsl and .oklch are always all there,",
			"\t# with detail.hue, .x, .y and .alpha behind them",
			"\ttheme.accent = detail.hex",
			"\ttheme.hue = detail.hue",
		],
		attribute: "@change=(do pick($1.detail))",
	},
	mods: [],
});
