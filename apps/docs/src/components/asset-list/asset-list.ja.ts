// <asset-list> in ja. Keys follow asset-list.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アセットリスト",
	description:
		"ファイル、フォルダー、音、画像などを名前と種類とともに並べた一覧です。ツリーになっていて、フォルダーの行はその下の行を抱えます。行は子要素です。",
	props: {
		label: {
			description: "何の一覧か。名前のないツリーは読み上げる手がかりを持ちません。",
		},
		selectable: {
			description: "各行にチェックを置きます。選ぶための一覧に。",
		},
	},
	presets: {
		default: "既定",
		selectable: "選択できる",
	},
	demo: {
		report: "報告書.pdf",
		photos: "写真",
		picture: "boat.jpg",
		track: "テーマ.wav",
	},
	slots: {
		default: "`<AssetListItem>` の子要素。フォルダーの行はさらにその子要素を持ちます。",
	},
};
