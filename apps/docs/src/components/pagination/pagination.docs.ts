import { PAGINATION_SIZES, PAGINATION_VARIANTS } from "simba/pagination";
import { defineDocs, enumOptions } from "../../docs/spec";

export const paginationDocs = defineDocs({
	id: "pagination",
	tag: "Pagination",
	importFrom: "simba/pagination",
	spectrum: {
		package: "@spectrum-css/pagination",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-pagination--docs",
	},
	props: {
		variant: { type: "enum", default: "button", group: "appearance", options: enumOptions(PAGINATION_VARIANTS) },
		page: { type: "number", default: 1, example: 4, min: 1, max: 99, step: 1, group: "state" },
		total: { type: "number", default: 1, example: 12, min: 1, max: 99, step: 1, group: "state" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(PAGINATION_SIZES) },
		label: { type: "string", default: "", example: "Search results", group: "content" },
		siblings: { type: "number", default: 2, min: 0, max: 4, step: 1, group: "appearance" },
		previousLabel: { type: "string", default: "Previous", group: "content" },
		nextLabel: { type: "string", default: "Next", group: "content" },
		pageLabel: { type: "string", default: "Page", group: "content" },
		ofLabel: { type: "string", default: "of", group: "content" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "explicit", values: { variant: "explicit", total: 20, page: 4 } },
		{ id: "numbered", values: { variant: "page", total: 40, page: 12 } },
		{ id: "fewPages", values: { variant: "page", total: 5, page: 2 } },
		{ id: "disabled", values: { disabled: true } },
	],
	events: ["change"],
	mods: [],
});
