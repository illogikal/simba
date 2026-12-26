import { CONTAINER_SIZES } from "simba/container";
import { defineDocs, enumOptions } from "../../docs/spec";
import { SPACING_SUGGESTIONS } from "../flex/flex.docs";

export const containerDocs = defineDocs({
	id: "container",
	tag: "Container",
	importFrom: "simba/container",
	props: {
		size: { type: "enum", default: "L", group: "appearance", options: enumOptions(CONTAINER_SIZES) },
		maxWidth: { type: "string", default: "", group: "appearance" },
		padding: { type: "string", default: "400", group: "appearance", suggestions: SPACING_SUGGESTIONS },
		centered: { type: "boolean", default: true, group: "appearance" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "reading", values: { size: "S" } },
		{ id: "own", values: { maxWidth: "240", centered: false, padding: "0" } },
	],
	slots: ["default"],
	sample: { children: ["<p> 'The page, kept to a readable width.'"] },
});
