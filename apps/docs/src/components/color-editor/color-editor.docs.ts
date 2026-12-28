import { COLOR_EDITOR_VARIANTS, COLOR_FORMATS, COLOR_SPACES } from "simba/color-editor";
import { defineDocs, enumOptions } from "../../docs/spec";

export const colorEditorDocs = defineDocs({
	id: "color-editor",
	tag: "ColorEditor",
	importFrom: "simba/color-editor",
	// Spectrum has no color picker: this lays out the pieces it does have, so what it inherits
	// is the color area's CSS (and the slider's, the wheel's and the swatch group's).
	spectrum: {
		package: "@spectrum-css/colorarea",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-color-area--docs",
	},
	props: {
		value: { type: "color", default: "", example: "#2680eb", group: "content" },
		label: { type: "string", default: "", example: "Brand color", group: "content" },
		colorSpace: { type: "enum", default: "hsv", group: "behaviour", options: enumOptions(COLOR_SPACES) },
		format: { type: "enum", default: "hex", group: "behaviour", options: enumOptions(COLOR_FORMATS) },
		variant: { type: "enum", default: "area", group: "appearance", options: enumOptions(COLOR_EDITOR_VARIANTS, "raw") },
		alpha: { type: "boolean", default: true, group: "behaviour" },
		palette: { type: "colorList", default: "", group: "content" },
		spacePicker: { type: "boolean", default: false, group: "behaviour" },
		eyedropper: { type: "boolean", default: true, group: "behaviour" },
		recent: { type: "boolean", default: false, group: "behaviour" },
		recentColors: { type: "colorList", default: "", group: "content" },
		recentLimit: { type: "number", default: 8, min: 1, max: 24, step: 1, group: "behaviour" },
		size: { type: "string", default: "192px", group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Brand color", value: "#2680eb" } },
		{ id: "wheel", values: { label: "Brand color", value: "#2680eb", variant: "wheel" } },
		{
			id: "palette",
			values: { label: "Brand color", value: "#2680eb", palette: "#663399, #2680eb, #e8833a, #33ab84, #d7373f" },
		},
		{
			id: "recent",
			values: { label: "Brand color", value: "#e8833a", recent: true, recentColors: "#e8833a, #33ab84, #663399" },
		},
		{
			id: "oklch",
			values: { label: "Ink", value: "oklch(0.5 0.1 270)", colorSpace: "oklch", format: "oklch", spacePicker: true },
		},
		{ id: "opaque", values: { label: "Brand color", value: "#2680eb", alpha: false } },
		{ id: "disabled", values: { label: "Brand color", value: "#2680eb", disabled: true } },
	],
	events: ["change", "input"],
	binding: {
		code: ["def pick detail", "	# detail.color is written the way `format` asks for", "	theme.accent = detail.color"],
		attribute: "@change=(do pick($1.detail))",
	},
});
