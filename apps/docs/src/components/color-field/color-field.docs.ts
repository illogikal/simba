import { COLOR_FORMATS, COLOR_SPACES } from "simba/color-area";
import { COLOR_EDITOR_VARIANTS } from "simba/color-editor";
import { COLOR_FIELD_MODES, COLOR_FIELD_SIZES } from "simba/color-field";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const colorFieldDocs = defineDocs({
	id: "color-field",
	tag: "ColorField",
	importFrom: "simba/color-field",
	// Spectrum has no color field: this one is a text field with a swatch at the end of it, so
	// what it inherits is the text field's CSS rather than a package of its own.
	spectrum: {
		package: "@spectrum-css/textfield",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-text-field--docs",
	},
	props: {
		value: { type: "string", default: "", group: "content" },
		clearable: { type: "boolean", default: true, group: "behaviour" },
		label: { type: "string", default: "", example: "Brand color", group: "content" },
		placeholder: { type: "string", default: "", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(COLOR_FIELD_SIZES) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		required: { type: "boolean", default: false, group: "state" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		name: { type: "string", default: "", group: "content" },
		colorSpace: { type: "enum", default: "hsv", group: "behaviour", options: enumOptions(COLOR_SPACES) },
		format: { type: "enum", default: "hex", group: "behaviour", options: enumOptions(COLOR_FORMATS) },
		alpha: { type: "boolean", default: true, group: "behaviour" },
		spacePicker: { type: "boolean", default: true, group: "behaviour" },
		variant: { type: "enum", default: "area", group: "appearance", options: enumOptions(COLOR_EDITOR_VARIANTS, "raw") },
		eyedropper: { type: "boolean", default: true, group: "behaviour" },
		recent: { type: "boolean", default: false, group: "behaviour" },
		recentColors: { type: "colorList", default: "", group: "content" },
		mode: {
			type: "enum",
			default: "color",
			group: "behaviour",
			options: enumOptions(COLOR_FIELD_MODES),
		},
		variables: { type: "boolean", default: false, group: "behaviour" },
		placeholderColor: { type: "color", default: "", group: "content" },
		// worked out by the tag from the page, not set by anyone: shown in the API table, not as a control
		resolved: { type: "string", default: "", group: "state", hidden: true },
		chain: { type: "string", default: "", group: "state", hidden: true },
		// the colors the picker offers before the area, one per line or comma-separated, as the
		// SwatchGroup takes them
		palette: { type: "colorList", default: "", group: "content" },
		open: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Brand color", value: "#663399" } },
		{
			id: "named",
			values: { label: "Brand color", value: "rebeccapurple", helpText: "Any color the browser reads" },
		},
		{
			id: "palette",
			values: {
				label: "Brand color",
				value: "#2680eb",
				palette: "#663399, #2680eb, #e8833a, #33ab84, #d7373f",
			},
		},
		{ id: "alpha", values: { label: "Tint", value: "#66339980", alpha: true } },
		{
			id: "oklch",
			values: { label: "Ink", value: "oklch(0.5 0.1 270)", colorSpace: "oklch", format: "oklch", spacePicker: true },
		},
		// the picker with a ring for the hue, open so the ring shows
		{ id: "wheel", values: { label: "Brand color", value: "#2680eb", variant: "wheel", open: true } },
		// colors picked before, offered again first
		{
			id: "recent",
			values: {
				label: "Brand color",
				value: "#e8833a",
				recent: true,
				recentColors: "#e8833a, #33ab84, #663399",
				open: true,
			},
		},
		{ id: "hue", values: { label: "Hue", value: "210", mode: "hue" } },
		{ id: "opacity", values: { label: "Opacity", value: "0.5", mode: "opacity", placeholderColor: "#663399" } },
		{ id: "invalid", values: { label: "Brand color", value: "nearly purple", errorText: "That is not a color" } },
		{ id: "sideLabel", values: { label: "Brand", value: "#663399", sideLabel: true } },
		{ id: "disabled", values: { label: "Brand color", value: "#663399", disabled: true } },
	],
	events: ["change", "input", "open"],
});
