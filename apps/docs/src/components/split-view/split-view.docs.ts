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
		gripper: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "List and detail", group: "content" },
		step: { type: "number", default: 5, min: 1, max: 25, step: 1, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: { label: "List and detail", split: 40 } },
		{ id: "gripper", values: { label: "List and detail", split: 40, gripper: true } },
		{ id: "vertical", values: { label: "Editor and output", split: 50, vertical: true, gripper: true } },
		{ id: "collapsible", values: { label: "Sidebar", split: 30, collapsible: true, gripper: true } },
		{ id: "fixed", values: { label: "List and detail", split: 40, resizable: false } },
	],
	slots: ["first", "second"],
	binding: {
		code: ["def changed e", "\tlayout.split = e.detail.split"],
		attribute: "@change=changed",
	},
	events: ["input", "change"],
	mods: ["--mod-splitview-handle-background-color", "--mod-splitview-handle-width"],
});
