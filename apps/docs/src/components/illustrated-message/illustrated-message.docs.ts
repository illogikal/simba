import { ILLUSTRATIONS } from "simba/illustrated-message";
import { defineDocs, enumOptions } from "../../docs/spec";

export const illustratedMessageDocs = defineDocs({
	id: "illustrated-message",
	tag: "IllustratedMessage",
	importFrom: "simba/illustrated-message",
	spectrum: {
		package: "@spectrum-css/illustratedmessage",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-illustrated-message--docs",
	},
	props: {
		heading: {
			type: "string",
			default: "",
			example: "Nothing here yet",
			group: "content",
		},
		description: {
			type: "string",
			default: "",
			example: "Whatever you add will show up here.",
			content: true,
			group: "content",
		},
		illustration: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(ILLUSTRATIONS),
		},
		cta: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
	},
	presets: [
		{ id: "default", values: { illustration: "upload" } },
		{
			id: "noResults",
			values: {
				illustration: "notFound",
				heading: "No results",
				description: "Try a different word, or fewer of them.",
			},
		},
		{
			id: "error",
			values: {
				illustration: "error",
				heading: "That page has gone",
				description: "The link may be old, or the page may have moved.",
				cta: true,
			},
		},
		{ id: "wordsOnly", values: { illustration: "none" } },
	],
	slots: ["default", "illustration", "heading", "cta"],
	mods: [],
});
