import { VALIDATION_STATES } from "simba/field";
import { SEARCH_INPUT_TYPES, SEARCH_SIZES } from "simba/search";
import { defineDocs, enumOptions } from "../../docs/spec";

const FRUIT =
	"Apple, Apricot, Avocado, Banana, Blackberry, Blueberry, Cherry, Grape, Mango, Nectarine, Orange, Peach, Pear, Pineapple, Plum, Raspberry";

export const searchDocs = defineDocs({
	id: "search",
	tag: "Search",
	importFrom: "simba/search",
	spectrum: {
		package: "@spectrum-css/search",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-search--docs",
	},
	props: {
		value: { type: "string", default: "", group: "form" },
		clearable: { type: "boolean", default: true, group: "behaviour" },
		placeholder: { type: "string", default: "", example: "Search fruit", group: "content" },
		defaultValue: { type: "string", default: "", group: "content" },
		label: { type: "string", default: "", example: "Find", group: "content" },
		ariaLabel: { type: "string", default: "", group: "accessibility" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(SEARCH_SIZES) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		loading: { type: "boolean", default: false, group: "state" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		fullHeight: { type: "boolean", default: false, group: "appearance" },
		name: { type: "string", default: "", group: "form" },
		inputType: { type: "enum", default: "search", group: "form", options: enumOptions(SEARCH_INPUT_TYPES) },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		helpText: { type: "string", default: "", example: "Type at least two letters", group: "content" },
		errorText: { type: "string", default: "", example: "Nothing matches that", group: "content" },
		tags: { type: "string", default: "", group: "content" },
		tagsRemovable: { type: "boolean", default: true, group: "state" },
		tagsReorderable: { type: "boolean", default: false, group: "state" },
		collects: { type: "boolean", default: false, group: "state" },
		suggestions: { type: "string", default: "", group: "content" },
		external: { type: "boolean", default: false, group: "state" },
		suggestionsLoading: { type: "boolean", default: false, group: "state" },
		open: { type: "boolean", default: false, group: "state" },
		highlighted: { type: "number", default: 0, min: 0, max: 20, step: 1, group: "state" },
		limit: { type: "number", default: 8, min: 1, max: 20, step: 1, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "Find", placeholder: "Search fruit" } },
		{ id: "suggestions", values: { label: "Find", placeholder: "Search fruit", suggestions: FRUIT } },
		{
			id: "collecting",
			values: {
				label: "Find",
				placeholder: "Add a fruit",
				suggestions: FRUIT,
				collects: true,
				tags: "Apple, Pear",
				tagsReorderable: true,
			},
		},
		{ id: "loading", values: { label: "Find", value: "Apr", loading: true } },
		{ id: "waiting", values: { label: "Find", value: "Apr", external: true, suggestionsLoading: true, open: true } },
		{ id: "quiet", values: { placeholder: "Search", quiet: true } },
		{ id: "fullHeight", values: { placeholder: "Search everything", fullHeight: true, fullWidth: true } },
		{
			id: "invalid",
			values: { label: "Find", value: "zzz", validation: "invalid", errorText: "Nothing matches that" },
		},
		{ id: "disabled", values: { label: "Find", placeholder: "Search fruit", disabled: true } },
	],
	binding: {
		code: ["def changed e", "\tresults = find(e.detail.value)"],
		attribute: "@search=changed",
	},
	events: ["input", "search", "select", "clear", "tags", "open"],
	slots: ["contextualHelp"],
});
