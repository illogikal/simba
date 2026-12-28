import { VALIDATION_STATES } from "simba/field";
import { TEXT_FIELD_SIZES, TEXT_FIELD_TYPES } from "simba/text-field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const textFieldDocs = defineDocs({
	id: "text-field",
	tag: "TextField",
	importFrom: "simba/text-field",
	spectrum: {
		package: "@spectrum-css/textfield",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-text-field--docs",
	},
	props: {
		clearable: { type: "boolean", default: true, group: "behaviour" },
		clearLabel: { type: "string", default: "", group: "accessibility" },
		label: { type: "string", default: "", example: "Email", group: "content" },
		ariaLabel: { type: "string", default: "", group: "content" },
		placeholder: { type: "string", default: "", example: "name@example.com", group: "content" },
		value: { type: "string", default: "", group: "content" },
		type: { type: "enum", default: "text", group: "content", options: enumOptions(TEXT_FIELD_TYPES) },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TEXT_FIELD_SIZES) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		maxLength: { type: "number", default: 0, min: 0, max: 200, step: 1, group: "content" },
		showCount: { type: "boolean", default: false, group: "appearance" },
		required: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "content" },
		autoComplete: { type: "string", default: "", group: "content" },
		pattern: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: { label: "Email", type: "email", placeholder: "name@example.com" } },
		{
			id: "help",
			values: { label: "Nickname", maxLength: 20, showCount: true, helpText: "Up to 20 letters" },
		},
		{
			id: "invalid",
			values: {
				label: "Email",
				type: "email",
				value: "not-an-address",
				validation: "invalid",
				errorText: "Enter an email address",
			},
		},
		{ id: "valid", values: { label: "Email", type: "email", value: "ada@example.com", validation: "valid" } },
		{ id: "quiet", values: { label: "Search term", quiet: true } },
		{ id: "sideLabel", values: { label: "Street", sideLabel: true, fullWidth: true } },
		{ id: "readOnly", values: { label: "Account id", value: "AC-4821", readOnly: true } },
		{ id: "disabled", values: { label: "Email", value: "ada@example.com", disabled: true } },
	],
	slots: ["contextualHelp"],
	binding: {
		code: ["def save text", "\tform.email = text"],
		attribute: "@input=(do save($1.detail.value))",
	},
	events: ["input", "change"],
});
