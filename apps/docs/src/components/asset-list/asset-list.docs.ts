import { defineDocs } from "../../docs/spec";

export const assetListDocs = defineDocs({
	id: "asset-list",
	tag: "AssetList",
	importFrom: "simba/asset-list",
	spectrum: {
		package: "@spectrum-css/assetlist",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-asset-list--docs",
	},
	props: {
		label: {
			type: "string",
			default: "",
			example: "Project files",
			group: "accessibility",
		},
		selectable: {
			type: "boolean",
			default: false,
			group: "behaviour",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "selectable", values: { selectable: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { AssetListItem } from 'simba/asset-list'"],
		children: [
			"<AssetListItem label='Report.pdf' kind='file'>",
			"<AssetListItem label='Photos' kind='folder' expanded>",
			"\t<AssetListItem label='boat.jpg' kind='image' src=photo>",
			"<AssetListItem label='Theme.wav' kind='sound'>",
		],
	},
	mods: [],
});
