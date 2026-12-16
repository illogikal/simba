import { ASSET_KINDS } from "simba/asset";
import { ASSET_CARD_SELECTIONS } from "simba/asset-card";
import { defineDocs, enumOptions } from "../../docs/spec";

// a landscape drawn here rather than fetched: the docs must not depend on a picture somewhere
const CARD_EXAMPLE =
	"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20120%2090%22%3E%3Crect%20width%3D%22120%22%20height%3D%2290%22%20fill%3D%22%239ad1e8%22%2F%3E%3Crect%20y%3D%2258%22%20width%3D%22120%22%20height%3D%2232%22%20fill%3D%22%235b8f5a%22%2F%3E%3Ccircle%20cx%3D%2292%22%20cy%3D%2222%22%20r%3D%2212%22%20fill%3D%22%23ffe9a8%22%2F%3E%3Cpath%20d%3D%22M0%2058l26-24%2020%2014%2018-20%2056%2030z%22%20fill%3D%22%233f6f55%22%2F%3E%3C%2Fsvg%3E";

export const assetCardDocs = defineDocs({
	id: "asset-card",
	tag: "AssetCard",
	importFrom: "simba/asset-card",
	spectrum: {
		package: "@spectrum-css/assetcard",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-asset-card--docs",
	},
	props: {
		title: {
			type: "string",
			default: "",
			example: "Boat at dawn",
			group: "content",
		},
		detail: {
			type: "string",
			default: "",
			example: "JPG · 2.4 MB",
			group: "content",
		},
		content: {
			type: "string",
			default: "",
			example: "Harbour series, plate 4",
			content: true,
			group: "content",
		},
		kind: {
			type: "enum",
			default: "image",
			group: "content",
			options: enumOptions(ASSET_KINDS),
		},
		src: {
			type: "string",
			default: "",
			example: CARD_EXAMPLE,
			group: "content",
		},
		selection: {
			type: "enum",
			default: "none",
			group: "behaviour",
			options: enumOptions(ASSET_CARD_SELECTIONS),
		},
		selected: {
			type: "boolean",
			default: false,
			group: "state",
		},
		order: {
			type: "number",
			default: 1,
			group: "state",
		},
		dropTarget: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "checkbox", values: { selection: "checkbox", selected: true } },
		{ id: "ordered", values: { selection: "ordered", selected: true, order: 2 } },
		{ id: "highlight", values: { selection: "highlight", selected: true } },
		{ id: "folder", values: { kind: "folder", title: "Drafts", detail: "12 items", content: "" } },
	],
	slots: ["default"],
	events: ["select"],
	mods: [],
});
