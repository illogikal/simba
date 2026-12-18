import { DIALOG_SIZES } from "simba/dialog";
import { defineDocs, enumOptions } from "../../docs/spec";

export const dialogDocs = defineDocs({
	id: "dialog",
	tag: "Dialog",
	importFrom: "simba/dialog",
	spectrum: {
		package: "@spectrum-css/dialog",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-dialog--docs",
	},
	props: {
		open: { type: "boolean", default: false, group: "state" },
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(DIALOG_SIZES),
		},
		heading: { type: "string", default: "", example: "Delete this file?", group: "content" },
		header: { type: "string", default: "", example: "3 items", group: "content" },
		content: {
			type: "string",
			default: "",
			example: "This cannot be undone.",
			group: "content",
			// the dialog's own words; the slot takes richer content in their place
			content: true,
		},
		footer: { type: "string", default: "", example: "You can restore it for 30 days", group: "content" },
		dismissable: { type: "boolean", default: false, group: "appearance" },
		divider: { type: "boolean", default: true, group: "appearance" },
		modal: { type: "boolean", default: true, group: "state" },
		dismissOnEscape: { type: "boolean", default: true, group: "state" },
		label: { type: "string", default: "", group: "content" },
		closeLabel: { type: "string", default: "Close", group: "content", hidden: true },
	},
	presets: [
		{
			id: "default",
			values: { heading: "Delete this file?", content: "This cannot be undone." },
		},
		{
			id: "dismissable",
			values: { heading: "Release notes", content: "What changed in this version.", dismissable: true },
		},
		{ id: "small", values: { size: "S", heading: "Sign out?", content: "You will have to sign in again." } },
		{
			id: "takeover",
			values: { size: "fullscreenTakeover", heading: "Edit photo", content: "Everything the screen has." },
		},
	],
	events: ["close"],
	slots: ["default", "hero", "buttons"],
	mods: ["--mod-dialog-confirm-background-color", "--mod-dialog-confirm-border-radius", "--mod-dialog-backdrop-color"],
});
