import { COLOR_FORMATS, COLOR_SPACES } from "simba/color-wheel";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const colorWheelDocs = defineDocs({
	id: "color-wheel",
	tag: "ColorWheel",
	importFrom: "simba/color-wheel",
	spectrum: {
		package: "@spectrum-css/colorwheel",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-color-wheel--docs",
	},
	props: {
		// no example: the playground would start there, and a color that works both ways would
		// then override the hue and the axes a page or a link had set
		color: { type: "color", default: "", group: "content" },
		hue: { type: "hue", default: 210, min: 0, max: 360, step: 1, group: "content" },
		colorSpace: { type: "enum", default: "hsv", group: "content", options: enumOptions(COLOR_SPACES) },
		format: { type: "enum", default: "hex", group: "content", options: enumOptions(COLOR_FORMATS) },
		size: { type: "string", default: "192px", example: "240px", group: "appearance" },
		thickness: { type: "string", default: "24px", example: "32px", group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		disabled: { type: "boolean", default: false, group: "state" },
		withArea: { type: "boolean", default: false, preview: true, group: "content" },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "withArea", values: { withArea: true } },
		{ id: "oklch", values: { colorSpace: "oklch" } },
		{ id: "okhsv", values: { colorSpace: "okhsv" } },
		{ id: "thick", values: { thickness: "36px", size: "220px" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { ColorArea } from 'simba/color-area'"],
		children: ["<ColorArea hue=210 size='100%'>"],
	},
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
