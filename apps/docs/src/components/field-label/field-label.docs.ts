import { FIELD_LABEL_SIDES, FIELD_LABEL_SIZES } from "simba/field-label";
import { defineDocs, enumOptions } from "../../docs/spec";

export const fieldLabelDocs = defineDocs({
	id: "field-label",
	tag: "FieldLabel",
	importFrom: "simba/field-label",
	spectrum: {
		package: "@spectrum-css/fieldlabel",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-field-label--docs",
	},
	props: {
		label: {
			type: "string",
			default: "",
			example: "Email address",
			content: true,
			group: "content",
		},
		forId: {
			type: "string",
			default: "",
			example: "email",
			group: "content",
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(FIELD_LABEL_SIZES),
		},
		side: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(FIELD_LABEL_SIDES),
		},
		required: {
			type: "boolean",
			default: false,
			group: "state",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "required", values: { required: true } },
		{ id: "beside", values: { side: "left" } },
		{ id: "standing", values: { forId: "" } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default", "contextualHelp"],
});
