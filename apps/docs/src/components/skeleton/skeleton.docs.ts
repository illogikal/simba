import { SKELETON_VARIANTS } from "simba/skeleton";
import { defineDocs, enumOptions } from "../../docs/spec";

export const skeletonDocs = defineDocs({
	id: "skeleton",
	tag: "Skeleton",
	importFrom: "simba/skeleton",
	props: {
		variant: {
			type: "enum",
			default: "text",
			group: "appearance",
			options: enumOptions(SKELETON_VARIANTS),
		},
		count: { type: "number", default: 3, min: 1, max: 12, step: 1, group: "content" },
		label: { type: "string", default: "Loading…", group: "content" },
		animated: { type: "boolean", default: true, group: "appearance" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "table", values: { variant: "table", count: 6 } },
		{ id: "cards", values: { variant: "cards", count: 3 } },
		{ id: "still", values: { animated: false } },
	],
});
