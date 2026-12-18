import { DRAWER_SIDES, DRAWER_SIZES } from "simba/drawer";
import { defineDocs, enumOptions } from "../../docs/spec";

export const drawerDocs = defineDocs({
	id: "drawer",
	tag: "Drawer",
	importFrom: "simba/drawer",
	props: {
		open: { type: "boolean", default: false, group: "state" },
		side: {
			type: "enum",
			default: "end",
			group: "appearance",
			options: enumOptions(DRAWER_SIDES),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(DRAWER_SIZES),
		},
		heading: { type: "string", default: "", example: "Filters", group: "content" },
		// the drawer's own words; the slot takes richer content in their place
		content: {
			type: "string",
			default: "",
			example: "What the drawer holds.",
			group: "content",
			content: true,
		},
		dismissable: { type: "boolean", default: true, group: "appearance" },
		modal: { type: "boolean", default: true, group: "state" },
		dismissOnEscape: { type: "boolean", default: true, group: "state" },
		label: { type: "string", default: "", group: "content" },
		closeLabel: { type: "string", default: "Close", group: "content", hidden: true },
	},
	presets: [
		{ id: "default", values: { heading: "Filters", content: "What the drawer holds." } },
		{ id: "start", values: { side: "start", heading: "Navigation", content: "What the drawer holds." } },
		{ id: "bottom", values: { side: "bottom", size: "S", heading: "Details", content: "What the drawer holds." } },
		{ id: "large", values: { size: "L", heading: "Filters", content: "What the drawer holds." } },
	],
	events: ["close"],
	slots: ["default", "footer"],
	mods: ["--mod-drawer-background-color", "--mod-drawer-backdrop-color", "--mod-drawer-padding"],
});
