import { DATA_SELECT_KINDS } from "simba/data-picker";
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
			options: enumOptions(DATA_SELECT_KINDS, "raw"),
			group: "content",
		},
		only: { type: "string", default: "", group: "content" },
		except: { type: "string", default: "", group: "content" },
		first: { type: "string", default: "", group: "content" },
		sections: { type: "boolean", default: false, group: "appearance" },
		locale: { type: "string", default: "", group: "content" },
	},
	events: ["input", "change"],
	presets: [
		{ id: "default", values: { kind: "countries", label: "Country" } },
		{ id: "pinned", values: { kind: "countries", label: "Country", first: "US,GB" } },
		{ id: "narrowed", values: { kind: "countries", label: "Ship to", only: "US,CA,MX", first: "US" } },
		{ id: "states", values: { kind: "us-states", label: "State", sections: true } },
		{ id: "zones", values: { kind: "time-zones", label: "Time zone", sections: true } },
		{ id: "multiple", values: { kind: "countries", label: "Countries", multiple: true } },
	],
	spectrum: { package: "combobox", docs: "combobox" },
});
