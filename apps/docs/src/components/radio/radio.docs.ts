import { VALIDATION_STATES } from "simba/field";
import { RADIO_SIZES } from "simba/radio";
import { defineDocs, enumOptions } from "../../docs/spec";

export const radioDocs = defineDocs({
	id: "radio",
	// The page documents the group: one radio button is a choice of one. Its children are
	// <Radio>, which takes a label and a value and is handed the rest by the group.
	tag: "RadioGroup",
	importFrom: "simba/radio",
	spectrum: {
		package: "@spectrum-css/radio",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-radio--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Notify me", group: "content" },
		value: { type: "string", default: "", example: "email", group: "form" },
		horizontal: { type: "boolean", default: false, group: "appearance" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(RADIO_SIZES) },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		required: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "form" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		helpText: { type: "string", default: "", example: "We will only write about this order", group: "content" },
		errorText: { type: "string", default: "", example: "Pick one", group: "content" },
	},
	presets: [
		{ id: "default", values: { label: "Notify me", value: "email" } },
		{ id: "horizontal", values: { label: "Size", horizontal: true, value: "m" } },
		{ id: "emphasized", values: { label: "Notify me", value: "text", emphasized: true } },
		{
			id: "invalid",
			values: { label: "Notify me", validation: "invalid", errorText: "Pick one", required: true },
		},
		{ id: "readOnly", values: { label: "Notify me", value: "email", readOnly: true } },
	],
	sample: {
		imports: ["import { Radio } from 'simba/radio'"],
		children: ["<Radio label='By email' value='email'>", "<Radio label='By text' value='text'>"],
	},
	binding: {
		code: ["def chose e", "\tform.notify = e.detail.value"],
		attribute: "@change=chose",
	},
	events: ["change"],
	slots: ["default"],
	mods: ["--mod-radio-button-color", "--mod-radio-button-color-selected", "--mod-radio-label-color"],
});
