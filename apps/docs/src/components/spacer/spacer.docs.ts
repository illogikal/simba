import { defineDocs } from "../../docs/spec";
import { SPACING_SUGGESTIONS } from "../flex/flex.docs";

export const spacerDocs = defineDocs({
	id: "spacer",
	tag: "Spacer",
	importFrom: "simba/spacer",
	props: {
		size: { type: "string", default: "", group: "appearance", suggestions: SPACING_SUGGESTIONS },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "fixed", values: { size: "600" } },
	],
});
