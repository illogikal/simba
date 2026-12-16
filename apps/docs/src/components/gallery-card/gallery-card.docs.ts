import { GALLERY_CARD_SELECTIONS } from "simba/gallery-card";
import { defineDocs, enumOptions } from "../../docs/spec";

export const galleryCardDocs = defineDocs({
	id: "gallery-card",
	tag: "GalleryCard",
	importFrom: "simba/gallery-card",
	spectrum: {
		package: "@spectrum-css/card",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-card--docs",
	},
	props: {
		title: { type: "string", default: "", example: "Sunset over the bridge", group: "content" },
		subtitle: { type: "string", default: "", example: "Lisbon, May", group: "content" },
		description: { type: "string", default: "", example: "", group: "content" },
		coverPhoto: { type: "string", default: "", example: "", group: "content" },
		ratio: { type: "string", default: "3 / 2", example: "3 / 2", group: "appearance" },
		selection: { type: "enum", default: "none", group: "state", options: enumOptions(GALLERY_CARD_SELECTIONS) },
		selected: { type: "boolean", default: false, group: "state" },
		order: { type: "number", default: 1, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "wide", values: { ratio: "16 / 9" } },
		{ id: "ordered", values: { selection: "ordered", selected: true, order: 2 } },
		{ id: "checkbox", values: { selection: "checkbox", selected: true } },
	],
	slots: ["preview", "actions", "default"],
	sample: {
		imports: ["import { Button } from 'simba/button'"],
		children: ["<Button treatment='outline' label='Open'>"],
	},
	mods: [],
});
