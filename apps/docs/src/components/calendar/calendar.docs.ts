import { CALENDAR_SIZES } from "simba/calendar";
import { defineDocs, enumOptions } from "../../docs/spec";

export const calendarDocs = defineDocs({
	id: "calendar",
	tag: "Calendar",
	importFrom: "simba/calendar",
	spectrum: {
		package: "@spectrum-css/calendar",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-calendar--docs",
	},
	props: {
		value: { type: "string", default: "", group: "state" },
		end: { type: "string", default: "", group: "state" },
		range: { type: "boolean", default: false, group: "behaviour" },
		multiple: { type: "boolean", default: false, group: "behaviour" },
		month: { type: "string", default: "", group: "state" },
		// The playground can only set a boolean, a number, a string or one of a list, so the
		// two arrays and the three the calendar keeps for itself are hidden from the form.
		// They are part of the API all the same — `values` is what a `multiple` calendar hands
		// back, and `disabledDays` is how a page shuts individual days off.
		values: { type: "list", default: [], group: "state", hidden: true },
		disabledDays: { type: "list", default: [], group: "behaviour", hidden: true },
		cursor: { type: "string", default: "", group: "state", hidden: true },
		hovered: { type: "string", default: "", group: "state", hidden: true },
		pickingEnd: { type: "boolean", default: false, group: "state", hidden: true },
		today: { type: "string", default: "", group: "state" },
		min: { type: "string", default: "", group: "behaviour" },
		max: { type: "string", default: "", group: "behaviour" },
		locale: { type: "string", default: "", group: "content" },
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(CALENDAR_SIZES),
		},
		label: { type: "string", default: "", group: "content" },
		years: { type: "boolean", default: false, group: "appearance" },
		buttons: { type: "boolean", default: false, group: "appearance" },
		todayLabel: { type: "string", default: "Today", group: "content" },
		clearLabel: { type: "string", default: "Remove", group: "content" },
		selectionLabel: { type: "string", default: "Go to selection", group: "content" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Arrival", today: "2027-03-12", month: "2027-03-01" } },
		{
			id: "range",
			values: {
				label: "Your stay",
				range: true,
				value: "2027-03-10",
				end: "2027-03-17",
				today: "2027-03-12",
				month: "2027-03-01",
			},
		},
		{
			id: "multiple",
			values: { label: "Shifts", multiple: true, today: "2027-03-12", month: "2027-03-01" },
		},
		{
			id: "bounded",
			values: {
				label: "Arrival",
				min: "2027-03-08",
				max: "2027-03-24",
				today: "2027-03-12",
				month: "2027-03-01",
			},
		},
		{
			id: "withButtons",
			values: { label: "Arrival", buttons: true, years: true, today: "2027-03-12", month: "2027-03-01" },
		},
		{ id: "disabled", values: { label: "Arrival", disabled: true, today: "2027-03-12", month: "2027-03-01" } },
	],
	events: ["change", "month"],
	mods: ["--mod-calendar-day-background-selected", "--mod-calendar-focus-color", "--mod-calendar-disabled-opacity"],
});
