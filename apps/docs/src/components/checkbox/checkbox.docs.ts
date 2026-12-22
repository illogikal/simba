import { CHECKBOX_SIZES } from "simba/checkbox";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const checkboxDocs = defineDocs({
	id: "checkbox",
	tag: "Checkbox",
	importFrom: "simba/checkbox",
	spectrum: {
		package: "@spectrum-css/checkbox",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-checkbox--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Remember me", group: "content" },
		hideLabel: { type: "boolean", default: false, group: "appearance" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(CHECKBOX_SIZES) },
		checked: { type: "boolean", default: false, group: "state" },
		indeterminate: { type: "boolean", default: false, group: "state" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", example: "", group: "content" },
		value: { type: "string", default: "on", example: "on", group: "content" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "valid", values: { label: "Remember me", checked: true, validation: "valid" } },
		{ id: "invalid", values: { label: "Remember me", validation: "invalid" } },
		{ id: "default", values: {} },
		{ id: "checked", values: { checked: true, emphasized: true } },
		{ id: "indeterminate", values: { indeterminate: true } },
		{ id: "disabled", values: { disabled: true, checked: true } },
	],
	slots: [],
	// A checkbox hands its value back, so the sample shows the page keeping it: a function of
	// the page's own, called with what the component says changed.
	binding: {
		code: ["def remember checked", "\tsettings.remember = checked"],
		attribute: "@change=(do remember($1.detail.checked))",
	},
	mods: [],
});
