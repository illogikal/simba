import { defineDocs } from "../../docs/spec";

export const millerColumnsDocs = defineDocs({
	id: "miller-columns",
	tag: "MillerColumns",
	importFrom: "simba/miller-columns",
	props: {
		// The tree is a list of objects, which the playground cannot edit: the preview supplies
		// one, and a page passes its own.
		items: { type: "list", default: [], group: "content", hidden: true },
		// Which row is picked in each column, from the left. Written by the component as the
		// reader walks it, so there is nothing to type here either.
		path: { type: "list", default: [], group: "state", hidden: true },
		// the rows ticked, when it is selectable
		selected: { type: "list", default: [], group: "state", hidden: true },
		label: { type: "string", default: "", example: "Project files", group: "content" },
		selectable: { type: "boolean", default: false, group: "state" },
		columnWidth: { type: "number", default: 220, min: 140, max: 360, step: 10, group: "appearance" },
		height: { type: "number", default: 260, min: 160, max: 480, step: 20, group: "appearance" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "selectable", values: { selectable: true } },
		{ id: "narrowColumns", values: { columnWidth: 160 } },
		{ id: "tall", values: { height: 400 } },
	],
	events: ["choose", "select"],
	mods: [],
});
