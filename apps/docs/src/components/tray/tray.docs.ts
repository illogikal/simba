import { defineDocs } from "../../docs/spec";

export const trayDocs = defineDocs({
	id: "tray",
	tag: "Tray",
	importFrom: "simba/tray",
	spectrum: {
		package: "@spectrum-css/tray",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-tray--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Sort by", group: "accessibility" },
		dismissable: { type: "boolean", default: true, group: "behaviour" },
		dismissOnEscape: { type: "boolean", default: true, group: "behaviour" },
		open: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "mustAnswer", values: { dismissable: false, dismissOnEscape: false } },
	],
	slots: ["default"],
	events: ["close"],
	sample: {
		imports: ["import { Menu, MenuItem } from 'simba/menu'"],
		children: [
			"<Menu>",
			"\t<MenuItem label='Name'>",
			"\t<MenuItem label='Date modified'>",
			"\t<MenuItem label='Size'>",
		],
	},
});
