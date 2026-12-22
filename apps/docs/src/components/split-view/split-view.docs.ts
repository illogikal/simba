import { defineDocs } from "../../docs/spec";

export const splitViewDocs = defineDocs({
	id: "split-view",
	tag: "SplitView",
	importFrom: "simba/split-view",
	spectrum: {
		package: "@spectrum-css/splitview",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-split-view--docs",
	},
	props: {
		split: { type: "number", default: 50, min: 0, max: 100, step: 1, group: "appearance" },
		min: { type: "number", default: 10, min: 0, max: 100, step: 5, group: "appearance" },
		max: { type: "number", default: 90, min: 0, max: 100, step: 5, group: "appearance" },
		vertical: { type: "boolean", default: false, group: "appearance" },
		resizable: { type: "boolean", default: true, group: "state" },
		collapsible: { type: "boolean", default: false, group: "state" },
		collapsed: { type: "boolean", default: false, group: "state" },
		collapsedSide: {
			type: "enum",
			default: "start",
			options: [
				{ value: "start", label: "Start" },
				{ value: "end", label: "End" },
			],
			group: "state",
		},
		// One percentage per pane, for three or four of them; the playground cannot edit a list,
		// so the presets set it and a page passes its own.
		sizes: { type: "list", default: [], group: "appearance", hidden: true },
		gripper: { type: "boolean", default: true, group: "appearance" },
		// How many panes the demo puts inside the tag — a control for the demo, not a prop of the
		// component, which counts the children it was given.
		panes: { type: "number", default: 2, min: 2, max: 4, step: 1, preview: true, group: "appearance" },
		label: { type: "string", default: "", example: "List and detail", group: "content" },
		step: { type: "number", default: 5, min: 1, max: 25, step: 1, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "List and detail", split: 40 } },
		{ id: "plain", values: { label: "List and detail", split: 40, gripper: false } },
		{ id: "vertical", values: { label: "Editor and output", split: 50, vertical: true } },
		{ id: "collapsible", values: { label: "Sidebar", split: 30, collapsible: true } },
		{ id: "fixed", values: { label: "List and detail", split: 40, resizable: false } },
		{ id: "three", values: { label: "Files, editor and preview", panes: 3 } },
		{ id: "four", values: { label: "Four panes", panes: 4 } },
	],
	slots: ["default"],
	sample: {
		children: ["<div> Navigation", "<div> Content"],
	},
	binding: {
		code: ["def changed e", "\tlayout.split = e.detail.split"],
		attribute: "@change=changed",
	},
	events: ["input", "change"],
	mods: ["--mod-splitview-handle-background-color", "--mod-splitview-handle-width"],
});
