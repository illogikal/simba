import { TAG_COLORS, TAG_SIZES } from "simba/tag";
import { defineDocs, enumOptions } from "../../docs/spec";

export const tagDocs = defineDocs({
	id: "tag",
	tag: "Tag",
	importFrom: "simba/tag",
	spectrum: {
		package: "@spectrum-css/tag",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-tag--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Oranges", group: "content", content: true },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TAG_SIZES) },
		icon: { type: "string", default: "", group: "content" },
		avatar: { type: "string", default: "", group: "content" },
		removable: { type: "boolean", default: false, group: "behaviour" },
		selected: { type: "boolean", default: false, group: "state" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		color: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(TAG_COLORS),
		},
		soft: { type: "boolean", default: false, group: "appearance" },
		ownColor: { type: "string", default: "", group: "appearance" },
		invalid: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		value: { type: "string", default: "", group: "content" },
		listRole: { type: "string", default: "", group: "behaviour", hidden: true },
	},
	presets: [
		{ id: "default", values: { label: "Oranges" } },
		{ id: "removable", values: { label: "Oranges", removable: true } },
		{ id: "icon", values: { label: "Starred", icon: "Star", removable: true } },
		{ id: "avatar", values: { label: "Ada Lovelace", avatar: "/avatar.png", removable: true } },
		{ id: "selected", values: { label: "Oranges", selected: true, emphasized: true } },
		{ id: "invalid", values: { label: "Not a fruit", invalid: true, removable: true } },
		{ id: "disabled", values: { label: "Oranges", disabled: true, removable: true } },
	],
	slots: ["default"],
	binding: {
		code: ["def drop value", "\tchosen = chosen.filter(do $1 != value)"],
		attribute: "@remove=(do drop($1.detail.value))",
	},
	events: ["remove"],
	mods: ["--mod-tag-background-color", "--mod-tag-border-color"],
});
