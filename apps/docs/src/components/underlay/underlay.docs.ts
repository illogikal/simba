import { defineDocs } from "../../docs/spec";

export const underlayDocs = defineDocs({
	id: "underlay",
	tag: "Underlay",
	importFrom: "simba/underlay",
	spectrum: {
		package: "@spectrum-css/underlay",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-underlay--docs",
	},
	props: {
		open: { type: "boolean", default: false, group: "state" },
		// on the docs page it is always kept to the stage, so it can't cover the page
		contained: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { open: true, contained: true } },
		{ id: "shut", values: { open: false, contained: true } },
	],
	events: ["press"],
});
