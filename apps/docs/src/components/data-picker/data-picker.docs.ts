import { DATA_PICKER_KINDS } from "simba/data-picker";
import { defineDocs, enumOptions } from "../../docs/spec";
import { comboBoxDocs } from "../combo-box/combo-box.docs";

export const dataPickerDocs = defineDocs({
	id: "data-picker",
	tag: "DataPicker",
	importFrom: "simba/data-picker",
	// A DataPicker's store composes ComboBoxStore, so it has every combo box prop as well. They
	// are documented once, by the combo box, and inherited here with the words that go with them
	// in each language — see `inheritsFrom` in docs/spec.ts.
	inheritsFrom: comboBoxDocs,
	props: {
		kind: {
			type: "enum",
			default: "countries",
			options: enumOptions(DATA_PICKER_KINDS, "raw"),
			group: "content",
		},
		only: { type: "string", default: "", group: "content" },
		except: { type: "string", default: "", group: "content" },
		first: { type: "string", default: "", group: "content" },
		sections: { type: "boolean", default: false, group: "appearance" },
		locale: { type: "string", default: "", group: "content" },
		icons: { type: "boolean", default: true, group: "appearance" },
		names: { type: "enum", options: enumOptions(["page", "own", "both"], "raw"), default: "both", group: "content" },
	},
	events: ["input", "change"],
	presets: [
		{ id: "default", values: { kind: "countries", label: "Country" } },
		{ id: "pinned", values: { kind: "countries", label: "Country", first: "US,GB" } },
		{ id: "narrowed", values: { kind: "countries", label: "Ship to", only: "US,CA,MX", first: "US" } },
		{ id: "states", values: { kind: "us-states", label: "State", sections: true } },
		{ id: "zones", values: { kind: "time-zones", label: "Time zone", sections: true } },
		{ id: "multiple", values: { kind: "countries", label: "Countries", multiple: true } },
		// a phone number's country code: each row and the field show the country's flag
		{ id: "dialing", values: { kind: "dialing-codes", label: "Country code", value: "GB" } },
		// each currency shows the flag of the country that issues it; shared ones show none
		{ id: "money", values: { kind: "currencies", label: "Currency", value: "EUR" } },
		// each language in itself, then in the page's language
		{ id: "languages", values: { kind: "languages", label: "Language", value: "es" } },
		{ id: "plain", values: { kind: "countries", label: "Country", icons: false } },
	],
	spectrum: { package: "combobox", docs: "combobox" },
});
