import { ILLUSTRATIONS } from "simba/illustrated-message";
import { defineDocs, enumOptions } from "../../docs/spec";

export const dropZoneDocs = defineDocs({
	id: "drop-zone",
	tag: "DropZone",
	importFrom: "simba/drop-zone",
	spectrum: {
		package: "@spectrum-css/dropzone",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-drop-zone--docs",
	},
	props: {
		illustration: {
			type: "enum",
			default: "upload",
			group: "appearance",
			options: enumOptions(ILLUSTRATIONS),
		},
		heading: {
			type: "string",
			default: "",
			example: "Drag and drop your file",
			group: "content",
		},
		description: {
			type: "string",
			default: "",
			example: "Select a file from your computer",
			group: "content",
			content: true,
		},
		accept: { type: "string", default: "", example: "image/*", group: "form" },
		multiple: { type: "boolean", default: false, group: "form" },
		disabled: { type: "boolean", default: false, group: "state" },
		dragged: { type: "boolean", default: false, group: "state" },
		// the real File objects the zone is holding; the playground cannot edit a list of them,
		// so the presets ask the preview for a set and it makes them
		files: { type: "list", default: [], group: "state", hidden: true },
		maxFiles: { type: "number", default: 0, min: 0, max: 12, step: 1, group: "behaviour" },
		// a control for the demo rather than a prop of the component: which files to put in it
		demo: {
			type: "enum",
			default: "none",
			preview: true,
			options: [
				{ value: "none", label: "Empty" },
				{ value: "photo", label: "One picture" },
				{ value: "photos", label: "Several pictures" },
				{ value: "papers", label: "Documents" },
				{ value: "mixed", label: "Pictures and documents" },
			],
			group: "behaviour",
		},
		// no `example`: a prop's example is where the playground starts, and a picture on every
		// preset would hide the message each one is there to show. The "picture" preset below
		// is what turns it on.
		preview: { type: "string", default: "", group: "content" },
		previewLabel: { type: "string", default: "", group: "content" },
		clearable: { type: "boolean", default: true, group: "appearance" },
		clearLabel: { type: "string", default: "Remove", group: "content" },
		moreLabel: { type: "string", default: "Add more", group: "content" },
		refusedCount: { type: "number", default: 0, group: "state" },
		refusedText: {
			type: "string",
			default: "That kind of file can't go here",
			group: "content",
		},
		refusedFull: { type: "boolean", default: false, group: "state", hidden: true },
		fullText: {
			type: "string",
			default: "That's as many files as this takes",
			group: "content",
		},
	},
	presets: [
		{
			id: "default",
			values: {
				heading: "Drag and drop your file",
				description: "Select a file from your computer",
			},
		},
		{
			id: "dragged",
			values: {
				heading: "Drag and drop your file",
				description: "Select a file from your computer",
				dragged: true,
			},
		},
		{
			id: "images",
			values: {
				heading: "Drag and drop your photos",
				description: "Select photos from your computer",
				accept: "image/*",
				multiple: true,
			},
		},
		{
			id: "picture",
			values: {
				heading: "Drag and drop your photos",
				description: "Select photos from your computer",
				accept: "image/*",
				demo: "photo",
				preview: "/images/photo.svg",
				previewLabel: "A headland at sunset",
			},
		},
		{
			id: "filled",
			values: {
				heading: "Drag and drop your file",
				description: "Select a file from your computer",
				demo: "papers",
				multiple: true,
			},
		},
		{
			id: "gallery",
			values: {
				heading: "Drag and drop your photos",
				description: "Select photos from your computer",
				accept: "image/*",
				multiple: true,
				demo: "photos",
			},
		},
		{
			id: "mixed",
			values: {
				heading: "Drag and drop your files",
				description: "Select files from your computer",
				multiple: true,
				demo: "mixed",
				maxFiles: 6,
			},
		},
		{
			id: "refused",
			values: {
				heading: "Drag and drop your photos",
				description: "Select photos from your computer",
				accept: "image/*",
				refusedCount: 1,
			},
		},
		{
			id: "disabled",
			values: {
				heading: "Drag and drop your file",
				description: "Select a file from your computer",
				disabled: true,
			},
		},
	],
	events: ["change", "refuse", "clear"],
	slots: ["default", "illustration"],
	mods: [
		"--mod-drop-zone-background-color",
		"--mod-drop-zone-border-color",
		"--mod-drop-zone-min-height",
		"--mod-drop-zone-thumbnail-size",
	],
});
