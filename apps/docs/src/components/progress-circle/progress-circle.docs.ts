import { PROGRESS_CIRCLE_COLORS, PROGRESS_CIRCLE_SIZES } from "simba/progress-circle";
import { defineDocs, enumOptions } from "../../docs/spec";

export const progressCircleDocs = defineDocs({
	id: "progress-circle",
	tag: "ProgressCircle",
	importFrom: "simba/progress-circle",
	spectrum: {
		package: "@spectrum-css/progresscircle",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-progress-circle--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(PROGRESS_CIRCLE_SIZES),
		},
		color: {
			type: "enum",
			default: "default",
			group: "appearance",
			options: enumOptions(PROGRESS_CIRCLE_COLORS, "auto"),
		},
		staticWhite: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		indeterminate: {
			type: "boolean",
			default: false,
			group: "progress",
		},
		value: {
			type: "number",
			default: null,
			example: 60,
			group: "progress",
		},
		label: {
			type: "string",
			default: "Loading…",
			group: "accessibility",
		},
	},
	presets: [
		{ id: "ownColor", values: { value: 70, ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: {} },
		{ id: "loadingIndeterminate", values: { indeterminate: true } },
		{ id: "almostDone", values: { value: 90, size: "L" } },
		{ id: "overAnImage", values: { color: "current", indeterminate: true } },
	],
	// on the dark stage the text, and so a `current` circle, is white
	// and a static white one belongs on a dark background
	stage: (values) => (values.color === "current" || values.staticWhite ? "dark" : "default"),
});
