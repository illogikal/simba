import { defineDocs } from "../../docs/spec";

export const visuallyHiddenDocs = defineDocs({
	id: "visually-hidden",
	tag: "VisuallyHidden",
	importFrom: "simba/visually-hidden",
	props: {
		focusable: { type: "boolean", default: false, group: "behaviour" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "skipLink", values: { focusable: true } },
	],
	slots: ["default"],
	sample: { children: ["<a href='#main'> 'Skip to content'"] },
});
