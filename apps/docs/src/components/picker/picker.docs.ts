import { VALIDATION_STATES } from "simba/field";
import { PICKER_DIRECTIONS, PICKER_SIZES } from "simba/picker";
import { defineDocs, enumOptions } from "../../docs/spec";

const FOOD = [
	"burger=Burger",
	"fries=Fries!",
	"nuggets=Chicken nuggets",
	"taco=Taco",
	"pizza=Pizza slice",
	"hotdog=Hot dog!",
	"sub=Sub sandwich",
	"icecream=Ice cream cone!",
	"milkshake=Milkshake",
	"soda=Soda",
	"coffee=Coffee!",
	"donut=Donut",
	"salad=Salad",
	"onionrings=Onion rings",
].join(",");

export const pickerDocs = defineDocs({
	id: "picker",
	tag: "Picker",
	importFrom: "simba/picker",
	spectrum: {
		package: "@spectrum-css/picker",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-picker--docs",
	},
	props: {
		options: { type: "string", default: "", example: FOOD, group: "content" },
		value: { type: "string", default: "", group: "form" },
		values: { type: "string", default: "", group: "form" },
		multiple: { type: "boolean", default: false, group: "state" },
		selectedWord: { type: "string", default: "selected", group: "content" },
		allSelector: { type: "boolean", default: false, group: "state" },
		allSelectorText: { type: "string", default: "All items", group: "content" },
		label: { type: "string", default: "", example: "Food", group: "content" },
		placeholder: { type: "string", default: "Select an option", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(PICKER_SIZES) },
		asButton: { type: "boolean", default: false, group: "appearance" },
		buttonRounded: { type: "boolean", default: false, group: "appearance" },
		direction: {
			type: "enum",
			default: "right",
			group: "appearance",
			options: enumOptions(PICKER_DIRECTIONS),
		},
		iconOnly: { type: "boolean", default: false, group: "appearance" },
		// Empty is the chevron; any other value is a workflow icon's name, so this is a string
		// rather than a list.
		icon: { type: "string", default: "", group: "content" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		quiet: { type: "boolean", default: false, group: "appearance" },
		loading: { type: "boolean", default: false, group: "state" },
		open: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: {
			type: "string",
			default: "",
			example: "This is what the dashboard will be set to.",
			group: "content",
		},
		errorText: { type: "string", default: "", example: "Pick something", group: "content" },
	},
	// No preset opens its list: a popover is in the top layer, so one left open would sit over
	// the presets beside it and take their presses.
	presets: [
		{ id: "default", values: { label: "Food", options: FOOD } },
		{ id: "picked", values: { label: "Food", options: FOOD, value: "taco" } },
		{
			id: "multiple",
			values: { label: "Food", options: FOOD, multiple: true, values: "taco,donut,salad" },
		},
		{
			id: "allSelector",
			values: { label: "Food", options: FOOD, allSelector: true, allSelectorText: "Everything" },
		},
		{ id: "asButton", values: { options: FOOD, asButton: true, value: "taco" } },
		{ id: "iconOnly", values: { options: FOOD, asButton: true, iconOnly: true, buttonRounded: true } },
		{ id: "loading", values: { label: "Food", options: FOOD, loading: true } },
		{ id: "quiet", values: { label: "Food", options: FOOD, quiet: true, value: "soda" } },
		{
			id: "invalid",
			values: { label: "Food", options: FOOD, validation: "invalid", errorText: "Pick something" },
		},
	],
	binding: {
		code: ["def chose e", "\t# one value, or `e.detail.values` for the multiple form", "\tform.food = e.detail.value"],
		attribute: "@change=chose",
	},
	events: ["change", "open"],
	mods: ["--mod-picker-background-color", "--mod-picker-border-color", "--mod-picker-font-color"],
});
