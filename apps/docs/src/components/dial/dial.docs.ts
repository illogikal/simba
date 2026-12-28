import { DIAL_SIZES } from "simba/dial";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const dialDocs = defineDocs({
	id: "dial",
	tag: "Dial",
	importFrom: "simba/dial",
	props: {
		value: { type: "number", default: 0, example: 40, min: -1000, max: 1000, step: 1, group: "form" },
		min: { type: "number", default: 0, min: -1000, max: 1000, step: 1, group: "form" },
		max: { type: "number", default: 100, min: -1000, max: 1000, step: 1, group: "form" },
		step: { type: "number", default: 1, min: 0, max: 100, step: 0.1, group: "form" },
		label: { type: "string", default: "", example: "Volume", group: "content" },
		showValue: { type: "boolean", default: false, group: "appearance" },
		hideLabel: { type: "boolean", default: false, group: "appearance" },
		unit: { type: "string", default: "", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(DIAL_SIZES) },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		disabled: { type: "boolean", default: false, group: "state" },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
	},
	events: ["input", "change"],
	presets: [
		{ id: "default", values: { label: "Volume", value: 40 } },
		{ id: "withValue", values: { label: "Volume", value: 40, showValue: true } },
		{ id: "steps", values: { label: "Mix", min: -50, max: 50, step: 5, value: 0, showValue: true } },
		{ id: "small", values: { label: "Gain", size: "S", value: 70 } },
		{ id: "disabled", values: { label: "Volume", value: 40, disabled: true } },
		{ id: "invalid", values: { label: "Volume", value: 95, showValue: true, validation: "invalid" } },
	],
	spectrum: {
		package: "@spectrum-css/dial",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-dial--docs",
	},
	binding: {
		code: ["def setVolume value", "\tsettings.volume = value"],
		attribute: "@input=(do setVolume($1.detail.value))",
	},
});
