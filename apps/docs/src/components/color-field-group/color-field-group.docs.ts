import { COLOR_FORMATS, COLOR_SPACES } from "simba/color-area";
import { COLOR_FIELD_GROUP_SIZES } from "simba/color-field-group";
import { defineDocs, enumOptions } from "../../docs/spec";

export const colorFieldGroupDocs = defineDocs({
	id: "color-field-group",
	tag: "ColorFieldGroup",
	importFrom: "simba/color-field-group",
	props: {
		colors: {
			type: "colorList",
			default: "",
			example: "#663399, #2680eb, #e8833a",
			group: "content",
		},
		label: { type: "string", default: "", example: "Brand palette", group: "content" },
		addLabel: { type: "string", default: "Add a color", group: "content" },
		helpText: { type: "string", default: "", group: "content" },
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(COLOR_FIELD_GROUP_SIZES),
		},
		compact: { type: "boolean", default: false, group: "appearance" },
		colorSpace: { type: "enum", default: "hsv", group: "behaviour", options: enumOptions(COLOR_SPACES) },
		format: { type: "enum", default: "hex", group: "behaviour", options: enumOptions(COLOR_FORMATS) },
		alpha: { type: "boolean", default: true, group: "behaviour" },
		spacePicker: { type: "boolean", default: false, group: "behaviour" },
		variables: { type: "boolean", default: false, group: "behaviour" },
		maxColors: { type: "number", default: 0, min: 0, max: 24, step: 1, group: "behaviour" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		// the drag lives in the store because every row's drawing depends on it, not as a control
		dragging: { type: "number", default: -1, group: "state", hidden: true },
		dropAt: { type: "number", default: -1, group: "state", hidden: true },
	},
	events: ["change"],
	presets: [
		{ id: "default", values: { label: "Brand palette", colors: "#663399, #2680eb, #e8833a" } },
		{
			id: "compact",
			values: { label: "Chart series", colors: "#663399, #2680eb, #e8833a, #1b1b1b", compact: true },
		},
		{ id: "empty", values: { label: "Brand palette", colors: "" } },
		{
			id: "max",
			values: { label: "Up to three", colors: "#663399, #2680eb, #e8833a", maxColors: 3 },
		},
		{
			id: "variables",
			values: {
				label: "From the theme",
				colors: "var(--spectrum-blue-900), var(--spectrum-red-900)",
				variables: true,
				compact: true,
			},
		},
		{
			id: "helpText",
			values: {
				label: "Brand palette",
				colors: "#663399, #2680eb",
				helpText: "Used in this order wherever the brand appears",
			},
		},
		{
			id: "readOnly",
			values: { label: "Brand palette", colors: "#663399, #2680eb", readOnly: true },
		},
		{
			id: "disabled",
			values: { label: "Brand palette", colors: "#663399, #2680eb", disabled: true },
		},
	],
	mods: [],
});
