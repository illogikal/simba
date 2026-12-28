import { VALIDATION_STATES } from "simba/field";
import { TEXT_AREA_RESIZE, TEXT_AREA_SIZES } from "simba/text-area";
import { defineDocs, enumOptions } from "../../docs/spec";

export const textAreaDocs = defineDocs({
	id: "text-area",
	tag: "TextArea",
	importFrom: "simba/text-area",
	spectrum: {
		package: "@spectrum-css/textfield",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-text-area--docs",
	},
	props: {
		clearable: { type: "boolean", default: false, group: "behaviour" },
		label: { type: "string", default: "", example: "Notes", group: "content" },
		placeholder: { type: "string", default: "", example: "Anything worth knowing", group: "content" },
		value: { type: "string", default: "", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TEXT_AREA_SIZES) },
		rows: { type: "number", default: 0, min: 0, max: 20, step: 1, group: "appearance" },
		grows: { type: "boolean", default: false, group: "appearance" },
		resize: { type: "enum", default: "vertical", group: "appearance", options: enumOptions(TEXT_AREA_RESIZE) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		maxLength: { type: "number", default: 0, min: 0, max: 500, step: 10, group: "content" },
		showCount: { type: "boolean", default: false, group: "appearance" },
		required: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: { label: "Notes", rows: 4, placeholder: "Anything worth knowing" } },
		{ id: "counted", values: { label: "Message", maxLength: 280, showCount: true, rows: 4 } },
		{
			id: "grows",
			values: { label: "Message", grows: true, value: "It starts at one line\nand takes the height it needs." },
		},
		{
			id: "invalid",
			values: { label: "Message", value: "Too short", validation: "invalid", errorText: "Say a little more" },
		},
		{ id: "quiet", values: { label: "Notes", quiet: true, rows: 3 } },
		{ id: "fixed", values: { label: "Notes", rows: 3, resize: "none" } },
		{ id: "readOnly", values: { label: "Terms", value: "This copy cannot be edited.", rows: 3, readOnly: true } },
		{ id: "disabled", values: { label: "Notes", rows: 3, disabled: true } },
	],
	slots: ["contextualHelp"],
	binding: {
		code: ["def save text", "\tdraft.notes = text"],
		attribute: "@input=(do save($1.detail.value))",
	},
	events: ["input", "change"],
});
