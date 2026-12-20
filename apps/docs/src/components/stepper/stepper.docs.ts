import { VALIDATION_STATES } from "simba/field";
import { STEPPER_SIZES } from "simba/stepper";
import { defineDocs, enumOptions } from "../../docs/spec";

export const stepperDocs = defineDocs({
	id: "stepper",
	tag: "Stepper",
	importFrom: "simba/stepper",
	spectrum: {
		package: "@spectrum-css/stepper",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-stepper--docs",
	},
	props: {
		value: { type: "number", default: 0, min: -1000, max: 1000, step: 1, group: "form" },
		min: { type: "number", default: 0, min: -1000, max: 1000, step: 1, group: "form" },
		max: { type: "number", default: 100, min: -1000, max: 1000, step: 1, group: "form" },
		step: { type: "number", default: 1, min: 0, max: 100, step: 0.25, group: "form" },
		label: { type: "string", default: "", example: "Copies", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(STEPPER_SIZES) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		autoWidth: { type: "boolean", default: false, group: "appearance" },
		typable: { type: "boolean", default: true, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: { type: "string", default: "", example: "Up to 99", group: "content" },
		errorText: { type: "string", default: "", example: "Too many", group: "content" },
		name: { type: "string", default: "", group: "form" },
	},
	presets: [
		{ id: "default", values: { label: "Copies", value: 1, min: 1, max: 99 } },
		{ id: "quiet", values: { label: "Seats", value: 4, quiet: true } },
		{ id: "fractions", values: { label: "Zoom", value: 1, min: 0.5, max: 4, step: 0.25 } },
		{ id: "buttonsOnly", values: { label: "Copies", value: 2, typable: false } },
		{ id: "invalid", values: { label: "Copies", value: 100, max: 99, validation: "invalid", errorText: "Too many" } },
		{ id: "disabled", values: { label: "Copies", value: 1, disabled: true } },
	],
	binding: {
		code: ["def changed e", "\torder.copies = e.detail.value"],
		attribute: "@change=changed",
	},
	events: ["change"],
	mods: ["--mod-stepper-border-color-default", "--mod-stepper-button-background-color-hover"],
});
