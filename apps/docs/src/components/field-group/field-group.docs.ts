import { VALIDATION_STATES } from "simba/field";
import { FIELD_GROUP_SIZES } from "simba/field-group";
import { defineDocs, enumOptions } from "../../docs/spec";

export const fieldGroupDocs = defineDocs({
	id: "field-group",
	tag: "FieldGroup",
	importFrom: "simba/field-group",
	spectrum: {
		package: "@spectrum-css/fieldgroup",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-field-group--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Notify me", group: "content" },
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(FIELD_GROUP_SIZES),
		},
		horizontal: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		helpText: {
			type: "string",
			default: "",
			example: "We will only write about this order",
			group: "content",
		},
		errorText: { type: "string", default: "", example: "Pick at least one", group: "content" },
		validation: {
			type: "enum",
			default: "neutral",
			group: "form",
			options: enumOptions(VALIDATION_STATES),
		},
		required: { type: "boolean", default: false, group: "form" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Notify me", helpText: "We will only write about this order" } },
		{ id: "horizontal", values: { label: "Notify me", horizontal: true } },
		{ id: "sideLabel", values: { label: "Notify me", sideLabel: true } },
		{
			id: "invalid",
			values: { label: "Notify me", validation: "invalid", errorText: "Pick at least one" },
		},
		{ id: "required", values: { label: "Notify me", required: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { FieldGroup } from 'simba/field-group'", "import { Checkbox } from 'simba/checkbox'"],
		children: ["<Checkbox label='By email'>", "<Checkbox label='By text'>"],
	},
	mods: ["--mod-field-group-gap", "--mod-field-group-gap-horizontal"],
});
