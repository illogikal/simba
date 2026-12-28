import { COMBO_BOX_FILTERS, COMBO_BOX_SIZES } from "simba/combo-box";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

const COUNTRIES = "gb=United Kingdom,fr=France,de=Germany,es=Spain,it=Italy,jp=Japan,us=United States";

export const comboBoxDocs = defineDocs({
	id: "combo-box",
	tag: "ComboBox",
	importFrom: "simba/combo-box",
	props: {
		options: { type: "string", default: "", example: COUNTRIES, group: "content" },
		value: { type: "string", default: "", group: "form" },
		values: { type: "string", default: "", group: "form" },
		multiple: { type: "boolean", default: false, group: "form" },
		selectedWord: { type: "string", default: "selected", group: "content", hidden: true },
		text: { type: "string", default: "", group: "form" },
		label: { type: "string", default: "", example: "Country", group: "content" },
		placeholder: { type: "string", default: "", example: "Type to search", group: "content" },
		filter: { type: "enum", default: "contains", group: "form", options: enumOptions(COMBO_BOX_FILTERS) },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(COMBO_BOX_SIZES) },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		quiet: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		validation: { type: "enum", default: "neutral", group: "state", options: enumOptions(VALIDATION_STATES) },
		loading: { type: "boolean", default: false, group: "state" },
		optionIcon: { type: "string", default: "", group: "appearance" },
		icon: { type: "icon", default: "", group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		open: { type: "boolean", default: false, group: "state" },
		active: { type: "number", default: -1, min: -1, max: 50, step: 1, group: "state", hidden: true },
		helpText: { type: "string", default: "", group: "content" },
		name: { type: "string", default: "", group: "form" },
		autoComplete: { type: "string", default: "", group: "form" },
		errorText: { type: "string", default: "", group: "content" },
	},
	events: ["input", "change", "open"],
	presets: [
		{
			id: "multiple",
			values: { label: "Countries", options: COUNTRIES, multiple: true, values: "fr,jp" },
		},
		{ id: "valid", values: { label: "Country", options: COUNTRIES, value: "fr", validation: "valid" } },
		// the field shows the picked country's flag inside it
		{ id: "withIcon", values: { label: "Country", options: COUNTRIES, value: "fr", icon: "flags:fr" } },
		// every row draws its country's flag, and the field the chosen one's
		{ id: "rowIcons", values: { label: "Country", options: COUNTRIES, value: "fr", optionIcon: "flags:{value}" } },
		{ id: "default", values: { label: "Country", options: COUNTRIES, placeholder: "Type to search" } },
		{ id: "starts", values: { label: "Country", options: COUNTRIES, filter: "starts" } },
		{ id: "quiet", values: { label: "Country", options: COUNTRIES, quiet: true } },
		{ id: "sideLabel", values: { label: "Country", options: COUNTRIES, sideLabel: true } },
		{ id: "loading", values: { label: "Country", options: COUNTRIES, loading: true } },
		{ id: "invalid", values: { label: "Country", options: COUNTRIES, validation: "invalid" } },
	],
	spectrum: {
		package: "@spectrum-css/combobox",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-combobox--docs",
	},
	binding: {
		code: ["def pickCountry value", "\tform.country = value"],
		attribute: "@change=(do pickCountry($1.detail.value))",
	},
	slots: ["contextualHelp"],
});
