import { FORM_LABEL_ALIGNMENTS, FORM_LABEL_POSITIONS, FORM_METHODS } from "simba/form";
import { defineDocs, enumOptions } from "../../docs/spec";

export const formDocs = defineDocs({
	id: "form",
	tag: "Form",
	importFrom: "simba/form",
	spectrum: {
		package: "@spectrum-css/form",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-form--docs",
	},
	props: {
		labelPosition: { type: "enum", default: "top", group: "appearance", options: enumOptions(FORM_LABEL_POSITIONS) },
		labelAlignment: {
			type: "enum",
			default: "start",
			group: "appearance",
			options: enumOptions(FORM_LABEL_ALIGNMENTS),
		},
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "behaviour" },
		action: { type: "string", default: "", group: "behaviour" },
		method: { type: "enum", default: "get", group: "behaviour", options: enumOptions(FORM_METHODS, "raw") },
		noValidate: { type: "boolean", default: false, group: "behaviour" },
		label: { type: "string", default: "", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "side", values: { labelPosition: "side" } },
		{ id: "sideEnd", values: { labelPosition: "side", labelAlignment: "end" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	events: ["submit", "reset"],
	sample: {
		imports: [
			"import { FormItem } from 'simba/form'",
			"import { TextField } from 'simba/text-field'",
			"import { Button } from 'simba/button'",
		],
		children: [
			"<FormItem label='Name' required=yes>",
			"\t<TextField name='name' required=yes>",
			"<FormItem>",
			"\t<Button type='submit' label='Send'>",
		],
	},
});
