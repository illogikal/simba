import { ASSET_KINDS } from "simba/asset";
import { defineDocs, enumOptions } from "../../docs/spec";

// a landscape drawn here rather than fetched: the docs must not depend on a picture somewhere
const ASSET_EXAMPLE =
	"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20120%2090%22%3E%3Crect%20width%3D%22120%22%20height%3D%2290%22%20fill%3D%22%239ad1e8%22%2F%3E%3Crect%20y%3D%2258%22%20width%3D%22120%22%20height%3D%2232%22%20fill%3D%22%235b8f5a%22%2F%3E%3Ccircle%20cx%3D%2292%22%20cy%3D%2222%22%20r%3D%2212%22%20fill%3D%22%23ffe9a8%22%2F%3E%3Cpath%20d%3D%22M0%2058l26-24%2020%2014%2018-20%2056%2030z%22%20fill%3D%22%233f6f55%22%2F%3E%3C%2Fsvg%3E";

export const assetDocs = defineDocs({
	id: "asset",
	tag: "Asset",
	importFrom: "simba/asset",
	spectrum: {
		package: "@spectrum-css/asset",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-asset--docs",
	},
	props: {
		kind: {
			type: "enum",
			default: "image",
			group: "content",
			options: enumOptions(ASSET_KINDS),
		},
		src: {
			type: "string",
			default: "",
			example: ASSET_EXAMPLE,
			group: "content",
		},
		label: {
			type: "string",
			default: "",
			group: "accessibility",
		},
	},
	presets: [
		{ id: "image", values: {} },
		{ id: "file", values: { kind: "file" } },
		{ id: "folder", values: { kind: "folder" } },
		// an image with nothing to show falls back to the file drawing
		{ id: "empty", values: { src: "" } },
	],
	mods: [],
});
