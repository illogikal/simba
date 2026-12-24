import { TAG_GROUP_SELECTION, TAG_GROUP_SIZES } from "simba/tag-group";
import { defineDocs, enumOptions } from "../../docs/spec";

export const tagGroupDocs = defineDocs({
	id: "tag-group",
	tag: "TagGroup",
	importFrom: "simba/tag-group",
	spectrum: {
		package: "@spectrum-css/taggroup",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-tag-group--docs",
	},
	props: {
		tags: { type: "string", default: "", example: "Oranges, Apples, Pears", group: "content" },
		label: { type: "string", default: "", example: "Fruit", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(TAG_GROUP_SIZES) },
		removable: { type: "boolean", default: false, group: "behaviour" },
		selection: {
			type: "enum",
			default: "none",
			group: "behaviour",
			options: enumOptions(TAG_GROUP_SELECTION),
		},
		selected: { type: "string", default: "", group: "state" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		invalid: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		active: { type: "number", default: 0, min: 0, max: 20, step: 1, group: "state", hidden: true },
	},
	presets: [
		{ id: "default", values: { label: "Fruit", tags: "Oranges, Apples, Pears" } },
		{ id: "invalid", values: { label: "Fruit", tags: "Oranges, Apples, Pears", invalid: true } },
		{ id: "removable", values: { label: "Fruit", tags: "Oranges, Apples, Pears", removable: true } },
		{
			id: "picking",
			values: { label: "Fruit", tags: "Oranges, Apples, Pears", selection: "multiple", selected: "Apples" },
		},
		{
			id: "oneAtATime",
			values: {
				label: "Fruit",
				tags: "Oranges, Apples, Pears",
				selection: "single",
				selected: "Oranges",
				emphasized: true,
			},
		},
		{
			id: "small",
			values: { label: "Fruit", tags: "Oranges, Apples, Pears, Plums, Figs", size: "S", removable: true },
		},
		{ id: "disabled", values: { label: "Fruit", tags: "Oranges, Apples, Pears", disabled: true, removable: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { Tag } from 'simba/tag'"],
		children: ["<Tag label='Oranges' removable>", "<Tag label='Apples' removable>"],
	},
	binding: {
		code: ["def apply picked", "\tfilters = picked"],
		attribute: "@change=(do apply($1.detail.selected))",
	},
	events: ["change", "remove"],
});
