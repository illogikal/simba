import { TREE_VIEW_SELECTIONS, TREE_VIEW_SIZES, TREE_VIEW_VARIANTS } from "simba/tree-view";
import { defineDocs, enumOptions } from "../../docs/spec";

export const treeViewDocs = defineDocs({
	id: "tree-view",
	tag: "TreeView",
	importFrom: "simba/tree-view",
	spectrum: {
		package: "@spectrum-css/treeview",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-tree-view--docs",
	},
	props: {
		// The tree is a list of objects, which the playground cannot edit: the preview supplies
		// one (see tree-view.preview.imba)
		items: { type: "list", default: [], group: "content", hidden: true },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TREE_VIEW_SIZES, "raw") },
		variant: { type: "enum", default: "default", group: "appearance", options: enumOptions(TREE_VIEW_VARIANTS) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		selection: { type: "enum", default: "single", group: "behaviour", options: enumOptions(TREE_VIEW_SELECTIONS) },
		selected: { type: "list", default: [], group: "state", hidden: true },
		expanded: { type: "list", default: [], group: "state", hidden: true },
		label: { type: "string", default: "", example: "Files", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "quiet", values: { quiet: true } },
		{ id: "detached", values: { variant: "detached" } },
		{ id: "thumbnail", values: { variant: "thumbnail" } },
		{ id: "multiple", values: { selection: "multiple" } },
		{ id: "small", values: { size: "S" } },
		{ id: "large", values: { size: "L" } },
	],
	events: ["select", "toggle"],
});
