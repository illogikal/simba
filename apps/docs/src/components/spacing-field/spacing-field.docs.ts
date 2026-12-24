import { VALIDATION_STATES } from "simba/field";
import { SPACING_FIELD_SIZES } from "simba/spacing-field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const spacingFieldDocs = defineDocs({
	id: "spacing-field",
	tag: "SpacingField",
	importFrom: "simba/spacing-field",
	props: {
		value: {
			type: "string",
			default: "",
			example: "var(--spectrum-spacing-200)",
			group: "content",
			content: true,
		},
		clearable: { type: "boolean", default: true, group: "behaviour" },
		label: {
			type: "string",
			default: "",
			example: "Gap",
			group: "content",
		},
		placeholder: { type: "string", default: " ", group: "content" },
		scale: { type: "string", default: "", group: "content" },
		variables: { type: "boolean", default: false, group: "behaviour" },
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(SPACING_FIELD_SIZES),
		},
		quiet: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		validation: {
			type: "enum",
			default: "neutral",
			group: "state",
			options: enumOptions(VALIDATION_STATES),
		},
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		required: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "content" },
		// written by the tag, which is the only part with an element to resolve a variable against
		resolved: { type: "string", default: "", group: "state", hidden: true },
		chain: { type: "string", default: "", group: "state", hidden: true },
		open: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Gap", value: "var(--spectrum-spacing-200)" } },
		{ id: "aPlainLength", values: { label: "Inset", value: "12px" } },
		{ id: "pageVariables", values: { label: "Gap", value: "", variables: true } },
		{ id: "sideLabel", values: { label: "Gap", value: "16px", sideLabel: true } },
		// no `validation` here on purpose: the field works out for itself that `nope` is not a length
		{ id: "invalid", values: { label: "Gap", value: "nope", errorText: "Not a length" } },
		{ id: "disabled", values: { label: "Gap", value: "8px", disabled: true } },
	],
	events: ["change", "input", "open"],
	slots: [],
});
