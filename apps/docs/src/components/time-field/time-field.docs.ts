import { VALIDATION_STATES } from "simba/field";
import { TIME_FIELD_SIZES } from "simba/time-field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const timeFieldDocs = defineDocs({
	id: "time-field",
	tag: "TimeField",
	importFrom: "simba/time-field",
	props: {
		value: { type: "string", default: "", example: "09:30", group: "content", content: true },
		// what is in the field while it is being typed; written by the component
		text: { type: "string", default: "", group: "state", hidden: true },
		label: { type: "string", default: "", example: "Starts", group: "content" },
		placeholder: { type: "string", default: "", group: "content" },
		locale: { type: "string", default: "", group: "appearance" },
		min: { type: "string", default: "", group: "behaviour" },
		max: { type: "string", default: "", group: "behaviour" },
		step: { type: "number", default: 30, min: 1, max: 240, step: 1, group: "behaviour" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TIME_FIELD_SIZES) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		clearable: { type: "boolean", default: true, group: "behaviour" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		required: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "content" },
		open: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Starts", value: "09:30" } },
		{ id: "officeHours", values: { label: "Meeting", value: "14:15", min: "09:00", max: "17:30", step: 15 } },
		{ id: "german", values: { label: "Abfahrt", value: "18:45", locale: "de" } },
		{ id: "open", values: { label: "Starts", value: "09:30", open: true } },
		{ id: "sideLabel", values: { label: "Starts", value: "09:30", sideLabel: true } },
		// no `validation` here on purpose: the field works out for itself that 18:00 is past `max`
		{
			id: "invalid",
			values: { label: "Meeting", value: "18:00", max: "17:30", errorText: "Meetings end by 5:30 PM" },
		},
		{ id: "disabled", values: { label: "Starts", value: "09:30", disabled: true } },
	],
	events: ["change", "input", "open"],
	slots: [],
});
