import metadata from "@spectrum-css/progresscircle/metadata.json";
import { PROGRESS_CIRCLE_SIZES } from "imba-spectrum-next/progress-circle";
import { defineDocs, enumOptions } from "../../docs/spec";

export const progressCircleDocs = defineDocs({
	id: "progress-circle",
	tag: "ProgressCircle",
	importFrom: "imba-spectrum-next/progress-circle",
	spectrum: {
		package: "@spectrum-css/progresscircle",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-progress-circle--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(PROGRESS_CIRCLE_SIZES),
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
		{ id: "default", values: {} },
		{ id: "loadingIndeterminate", values: { indeterminate: true } },
		{ id: "almostDone", values: { value: 90, size: "L" } },
		{ id: "overAnImage", values: { staticWhite: true, indeterminate: true } },
	],
	mods: (metadata as { modifiers: string[] }).modifiers,
	stage: (values) => (values.staticWhite ? "dark" : "default"),
});
