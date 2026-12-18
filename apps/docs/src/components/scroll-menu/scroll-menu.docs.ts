import { defineDocs, enumOptions } from "../../docs/spec";

export const scrollMenuDocs = defineDocs({
	id: "scroll-menu",
	tag: "ScrollMenu",
	importFrom: "simba/scroll-menu",
	props: {
		// The sections are a list of objects, which the playground cannot edit; the preview
		// supplies them, and a page passes its own.
		sections: { type: "list", default: [], group: "content", hidden: true },
		// no `example`: the sections belong to the page, so a key written here would name a
		// section that is not there — the first one is marked until the reader moves
		current: { type: "string", default: "", group: "state" },
		side: {
			type: "enum",
			default: "start",
			group: "appearance",
			options: enumOptions(["start", "end"]),
		},
		menuWidth: { type: "string", default: "220px", group: "appearance" },
		label: { type: "string", default: "", example: "Sections", group: "content" },
		offset: { type: "number", default: 0, group: "behaviour" },
	},
	presets: [
		{ id: "default", values: { label: "Sections" } },
		{ id: "end", values: { label: "Sections", side: "end" } },
		{ id: "wide", values: { label: "Sections", menuWidth: "300px" } },
	],
	events: ["change", "select"],
	slots: ["default"],
	sample: {
		imports: ["import { ScrollMenu } from 'simba/scroll-menu'"],
		children: ["<section id='intro'> \"…\"", "<section id='terms'> \"…\""],
	},
	mods: ["--mod-scroll-menu-gap", "--mod-scroll-menu-height"],
});
