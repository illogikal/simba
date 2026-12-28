import { DATE_PICKER_SIZES } from "simba/date-picker";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const datePickerDocs = defineDocs({
	id: "date-picker",
	tag: "DatePicker",
	importFrom: "simba/date-picker",
	props: {
		value: { type: "string", default: "", example: "2027-03-10", group: "form" },
		end: { type: "string", default: "", group: "form" },
		range: { type: "boolean", default: false, group: "form" },
		// Days a page can shut off one at a time — the ones already booked — on top of min
		// and max. The playground cannot edit a list, so it is hidden from the form.
		disabledDays: { type: "list", default: [], group: "form", hidden: true },
		// Both of these come with the shared calendar model the picker is built from
		// (lib/calendar-model.imba). A field shows one day or a range, so picking multiple
		// separate days is the Calendar component's job, not this one's.
		multiple: { type: "boolean", default: false, group: "form", hidden: true },
		values: { type: "list", default: [], group: "state", hidden: true },
		month: { type: "string", default: "", group: "state" },
		cursor: { type: "string", default: "", group: "state", hidden: true },
		today: { type: "string", default: "", group: "state", hidden: true },
		min: { type: "string", default: "", group: "form" },
		max: { type: "string", default: "", group: "form" },
		locale: { type: "string", default: "", group: "appearance" },
		label: { type: "string", default: "", example: "Starts", group: "content" },
		placeholder: { type: "string", default: "", example: "Pick a day", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(DATE_PICKER_SIZES) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		withTime: { type: "boolean", default: false, group: "form" },
		time: { type: "string", default: "", example: "09:30", group: "form" },
		endTime: { type: "string", default: "", group: "form" },
		required: { type: "boolean", default: false, group: "form" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		open: { type: "boolean", default: false, group: "state" },
		pickingEnd: { type: "boolean", default: false, group: "state", hidden: true },
		hovered: { type: "string", default: "", group: "state", hidden: true },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
	},
	events: ["change", "open"],
	presets: [
		{ id: "default", values: { label: "Starts", value: "2027-03-10" } },
		{ id: "range", values: { label: "Stay", range: true, value: "2027-03-10", end: "2027-03-17" } },
		{ id: "bounded", values: { label: "Starts", value: "2027-03-10", min: "2027-03-01", max: "2027-03-31" } },
		{ id: "german", values: { label: "Beginnt", value: "2027-03-10", locale: "de" } },
		{ id: "quiet", values: { label: "Starts", value: "2027-03-10", quiet: true } },
		{ id: "invalid", values: { label: "Starts", value: "2027-03-10", validation: "invalid" } },
		{
			id: "dateTime",
			values: {
				label: "Stay",
				range: true,
				value: "2027-03-10",
				end: "2027-03-17",
				withTime: true,
				time: "14:00",
				endTime: "11:00",
			},
		},
		{ id: "required", values: { label: "Starts", value: "2027-03-10", required: true } },
	],
	spectrum: {
		package: "@spectrum-css/datepicker",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-datepicker--docs",
	},
	binding: {
		code: ["def setStart day", "\tbooking.start = day"],
		attribute: "@change=(do setStart($1.detail.value))",
	},
	slots: ["contextualHelp"],
});
