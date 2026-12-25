import { CONTEXTUAL_HELP_ICONS } from "simba/contextual-help";
import { POPOVER_ALIGNMENTS, POPOVER_PLACEMENTS } from "simba/popover";
import { defineDocs, enumOptions } from "../../docs/spec";

export const contextualHelpDocs = defineDocs({
	id: "contextual-help",
	tag: "ContextualHelp",
	importFrom: "simba/contextual-help",
	spectrum: {
		package: "@spectrum-css/contextualhelp",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-contextual-help--docs",
	},
	props: {
		icon: { type: "enum", default: "info", group: "appearance", options: enumOptions(CONTEXTUAL_HELP_ICONS) },
		heading: { type: "string", default: "", example: "Permissions", group: "content" },
		body: {
			type: "string",
			default: "",
			example: "Editors can change anything in the project except who else can edit it.",
			group: "content",
			content: true,
		},
		linkLabel: { type: "string", default: "", group: "content" },
		linkHref: { type: "string", default: "", group: "content" },
		placement: { type: "enum", default: "bottom", group: "appearance", options: enumOptions(POPOVER_PLACEMENTS) },
		alignment: { type: "enum", default: "start", group: "appearance", options: enumOptions(POPOVER_ALIGNMENTS) },
		label: { type: "string", default: "", group: "accessibility" },
		open: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{
			id: "default",
			values: {
				heading: "Permissions",
				body: "Editors can change anything in the project except who else can edit it.",
			},
		},
		{
			id: "open",
			values: {
				heading: "Permissions",
				body: "Editors can change anything in the project except who else can edit it.",
				open: true,
			},
		},
		{
			id: "withLink",
			values: {
				icon: "help",
				heading: "File formats",
				body: "PNG, JPEG and WebP, up to 20 MB each.",
				linkLabel: "All the formats",
				linkHref: "#formats",
				open: true,
			},
		},
		{
			id: "above",
			values: {
				heading: "Permissions",
				body: "Editors can change anything in the project.",
				open: true,
				placement: "top",
			},
		},
	],
	slots: ["default"],
	events: ["open"],
});
