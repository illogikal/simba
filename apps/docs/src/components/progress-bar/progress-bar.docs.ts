import { PROGRESS_BAR_SIZES } from "simba/progress-bar";
import { defineDocs, enumOptions } from "../../docs/spec";

export const progressBarDocs = defineDocs({
	id: "progress-bar",
	tag: "ProgressBar",
	importFrom: "simba/progress-bar",
	spectrum: {
		package: "@spectrum-css/progressbar",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-progress-bar--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		value: { type: "number", default: null, min: 0, max: 100, step: 1, group: "state" },
		min: { type: "number", default: 0, min: 0, max: 1000, step: 1, group: "state" },
		max: { type: "number", default: 100, min: 1, max: 1000, step: 1, group: "state" },
		label: { type: "string", default: "Loading…", example: "Uploading", content: true, group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(PROGRESS_BAR_SIZES) },
		indeterminate: { type: "boolean", default: false, group: "state" },
		showValue: { type: "boolean", default: true, group: "content" },
		valueLabel: { type: "string", default: "", example: "3 of 8 files", group: "content" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		staticWhite: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "ownColor", values: { label: "Uploading", value: 40, ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: { label: "Uploading", value: 40 } },
		{ id: "indeterminate", values: { label: "Preparing" } },
		{ id: "sideLabel", values: { label: "Uploading", value: 65, sideLabel: true } },
		{ id: "ownWords", values: { label: "Uploading", value: 3, max: 8, valueLabel: "3 of 8 files" } },
		{ id: "large", values: { label: "Uploading", value: 80, size: "L" } },
	],
	slots: ["default"],
	mods: ["--mod-progress-bar-fill-color", "--mod-progress-bar-track-color", "--mod-progress-bar-corner-radius"],
});
