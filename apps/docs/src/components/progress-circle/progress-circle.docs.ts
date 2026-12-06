import metadata from "@spectrum-css/progresscircle/metadata.json";
import type { DocSpec } from "../../docs/spec";

export const progressCircleDocs: DocSpec = {
	id: "progress-circle",
	name: "Progress circle",
	tag: "ProgressCircle",
	importFrom: "imba-spectrum-next/progress-circle",
	description:
		"Shows that something is loading or how far an operation has got. Indeterminate when the duration is unknown; with a value (0–100) when it is.",
	spectrum: {
		package: "@spectrum-css/progresscircle",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-progress-circle--docs",
	},
	props: {
		size: {
			type: "enum",
			default: "M",
			group: "Appearance",
			options: [
				{ value: "S", label: "Small" },
				{ value: "M", label: "Medium" },
				{ value: "L", label: "Large" },
			],
			description: "Size of the circle.",
		},
		static_white: {
			type: "boolean",
			default: false,
			group: "Appearance",
			description: "White, for use over images or colored backgrounds.",
		},
		indeterminate: {
			type: "boolean",
			default: false,
			group: "Progress",
			description: "Spins without showing a value. Also the case whenever `value` is not set.",
		},
		value: {
			type: "number",
			default: 60,
			group: "Progress",
			description: "Progress from 0 to 100. Leave it out (or set `indeterminate`) when the duration is unknown.",
		},
		label: {
			type: "string",
			default: "Loading…",
			group: "Accessibility",
			description: "Accessible name of the progress bar.",
		},
	},
	presets: [
		{ name: "Default", values: {} },
		{ name: "Loading (indeterminate)", values: { indeterminate: true } },
		{ name: "Almost done", values: { value: 90, size: "L" } },
		{ name: "Over an image", values: { static_white: true, indeterminate: true } },
	],
	mods: (metadata as { modifiers: string[] }).modifiers,
	stage: (values) => (values.static_white ? "dark" : "default"),
};
