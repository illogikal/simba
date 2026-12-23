import { COLOR_FORMATS, COLOR_SLIDER_CHANNELS, COLOR_SPACES } from "simba/color-slider";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const colorSliderDocs = defineDocs({
	id: "color-slider",
	tag: "ColorSlider",
	importFrom: "simba/color-slider",
	spectrum: {
		package: "@spectrum-css/colorslider",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-color-slider--docs",
	},
	props: {
		channel: { type: "enum", default: "hue", group: "content", options: enumOptions(COLOR_SLIDER_CHANNELS) },
		// no `example`: the playground starts from the examples, and a slider that began with
		// a range of its own would never show its channels. The hint comes from the locales.
		colors: { type: "colorList", default: "", group: "content" },
		position: { type: "number", default: 0, min: 0, max: 1, step: 0.01, group: "content" },
		// no example: the playground would start there, and a color that works both ways would
		// then override the hue and the axes a page or a link had set
		color: { type: "color", default: "", group: "content" },
		hue: { type: "hue", default: 210, min: 0, max: 360, step: 1, group: "content" },
		x: { type: "number", default: 1, min: 0, max: 1, step: 0.01, group: "content" },
		y: { type: "number", default: 1, min: 0, max: 1, step: 0.01, group: "content" },
		alpha: { type: "opacity", default: 1, min: 0, max: 1, step: 0.01, group: "content" },
		colorSpace: { type: "enum", default: "hsv", group: "content", options: enumOptions(COLOR_SPACES) },
		format: { type: "enum", default: "hex", group: "content", options: enumOptions(COLOR_FORMATS) },
		vertical: { type: "boolean", default: false, group: "appearance" },
		length: { type: "string", default: "192px", example: "240px", group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "saturation", values: { channel: "x", x: 0.6 } },
		{ id: "alpha", values: { channel: "alpha", alpha: 0.5 } },
		{ id: "oklch", values: { colorSpace: "oklch", channel: "y", y: 0.7, format: "oklch" } },
		{ id: "okhsv", values: { colorSpace: "okhsv", channel: "x", x: 0.8 } },
		{ id: "range", values: { colors: "#fee8d2, #cfa87a, #658bb2, #2f4b6b", position: 0.35 } },
		{ id: "rangeOklch", values: { colors: "#fee8d2, #2f4b6b", colorSpace: "oklch", position: 0.5 } },
		{ id: "vertical", values: { vertical: true } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: [],
	// Every move hands over the whole pick, so the sample shows a page taking what it wants
	// out of it rather than only the one string.
	binding: {
		code: [
			"def pick detail",
			"	# detail.color is written the way `format` asks for;",
			"	# detail.hex, .rgb, .hsl and .oklch are always all there",
			"	theme.accent = detail.hex",
			"	theme.hue = detail.hue",
		],
		attribute: "@change=(do pick($1.detail))",
	},
	mods: [],
});
