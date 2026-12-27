import { FLAG_SIZES } from "simba/flag";
import { defineDocs, enumOptions } from "../../docs/spec";

// a few to start from; any ISO 3166 code works (the picker suggests these)
const SOME_COUNTRIES = ["jp", "br", "gb", "fr", "in", "ng", "ca", "ua", "za", "kr", "mx", "eu", "un", "gb-sct"];

export const flagDocs = defineDocs({
	id: "flag",
	tag: "Flag",
	importFrom: "simba/flag",
	props: {
		country: {
			type: "string",
			default: "",
			example: "jp",
			group: "content",
			suggestions: enumOptions(SOME_COUNTRIES, "raw"),
		},
		square: { type: "boolean", default: false, group: "appearance" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(FLAG_SIZES) },
		label: { type: "string", default: "", group: "accessibility" },
		decorative: { type: "boolean", default: false, group: "accessibility" },
	},
	presets: [
		{ id: "default", values: { country: "jp" } },
		{ id: "large", values: { country: "br", size: "XL" } },
		{ id: "square", values: { country: "gb", square: true, size: "L" } },
		{ id: "region", values: { country: "gb-sct", size: "L" } },
		{ id: "named", values: { country: "ua", label: "Ukraine (Україна)", size: "L" } },
	],
});
