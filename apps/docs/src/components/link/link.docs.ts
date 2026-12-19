import { LINK_TREATMENTS, LINK_VARIANTS } from "simba/link";
import { defineDocs, enumOptions } from "../../docs/spec";

export const linkDocs = defineDocs({
	id: "link",
	tag: "Link",
	importFrom: "simba/link",
	spectrum: {
		package: "@spectrum-css/link",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-link--docs",
	},
	props: {
		label: {
			type: "string",
			default: "",
			example: "Read the release notes",
			content: true,
			group: "content",
		},
		href: {
			type: "string",
			default: "",
			example: "/components/button",
			group: "content",
		},
		target: {
			type: "string",
			default: "",
			group: "content",
		},
		download: {
			type: "string",
			default: "",
			group: "content",
		},
		variant: {
			type: "enum",
			default: "primary",
			group: "appearance",
			options: enumOptions(LINK_VARIANTS),
		},
		treatment: {
			type: "enum",
			default: "standard",
			group: "appearance",
			options: enumOptions(LINK_TREATMENTS),
		},
		quiet: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		active: {
			type: "boolean",
			default: false,
			group: "state",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "inText", values: { variant: "secondary" } },
		{ id: "quiet", values: { quiet: true } },
		{ id: "external", values: { href: "https://spectrum.adobe.com", target: "_blank" } },
		{ id: "current", values: { active: true } },
		{ id: "disabled", values: { disabled: true } },
	],
	slots: ["default"],
	mods: [],
});
