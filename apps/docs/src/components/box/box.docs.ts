import { BOX_LAYERS, BOX_RADII } from "simba/box";
import { defineDocs, enumOptions } from "../../docs/spec";
import { SPACING_SUGGESTIONS } from "../flex/flex.docs";

export const boxDocs = defineDocs({
	id: "box",
	tag: "Box",
	importFrom: "simba/box",
	props: {
		layer: {
			type: "enum",
			default: "1",
			group: "appearance",
			options: enumOptions(BOX_LAYERS),
		},
		padding: { type: "string", default: "300", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		bordered: { type: "boolean", default: true, group: "appearance" },
		radius: { type: "enum", default: "M", group: "appearance", options: enumOptions(BOX_RADII) },
		label: { type: "string", default: "", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "layer2", values: { layer: "2", bordered: false, radius: "S" } },
		{ id: "elevated", values: { layer: "elevated", bordered: false, radius: "L", padding: "400" } },
		{ id: "region", values: { label: "Revenue" } },
	],
	slots: ["default"],
	sample: { children: ["<p> 'Anything at all can sit on a box.'"] },
});
