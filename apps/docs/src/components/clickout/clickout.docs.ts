import { CLICKOUT_EVENTS } from "simba/clickout";
import { defineDocs, enumOptions } from "../../docs/spec";

export const clickoutDocs = defineDocs({
	id: "clickout",
	tag: "Clickout",
	importFrom: "simba/clickout",
	props: {
		enabled: { type: "boolean", default: true, group: "state" },
		on: { type: "enum", default: "pointerdown", group: "state", options: enumOptions(CLICKOUT_EVENTS) },
		includeBlur: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "onClick", values: { on: "click" } },
		{ id: "withBlur", values: { includeBlur: true } },
		{ id: "off", values: { enabled: false } },
	],
	slots: ["default"],
	sample: {
		imports: [],
		children: ["<div.panel> 'Press outside me'"],
	},
	mods: [],
});
