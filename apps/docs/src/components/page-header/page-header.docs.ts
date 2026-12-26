import { HEADING_SIZES } from "simba/heading";
import { defineDocs, enumOptions } from "../../docs/spec";

export const pageHeaderDocs = defineDocs({
	id: "page-header",
	tag: "PageHeader",
	importFrom: "simba/page-header",
	props: {
		heading: { type: "string", default: "", example: "Inbox", group: "content" },
		description: { type: "string", default: "", example: "Mail for you and your team.", group: "content" },
		level: { type: "number", default: 1, min: 1, max: 6, step: 1, group: "accessibility" },
		size: { type: "enum", default: "XL", group: "appearance", options: enumOptions(HEADING_SIZES, "raw") },
		divider: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { heading: "Inbox", description: "Mail for you and your team." } },
		{ id: "divider", values: { heading: "Settings", divider: true } },
		{ id: "small", values: { heading: "Recent files", size: "M", level: 2 } },
	],
	slots: ["actions", "default"],
	sample: {
		imports: ["import { Button } from 'simba/button'"],
		children: ["<Button slot='actions' variant='accent'> 'Compose'"],
	},
});
