// <flag> in ja. Keys follow flag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "国旗",
	description:
		"国や地域の旗を、その形と色のまま表示し、スクリーンリーダーには国名を伝えます。図柄は lipis の flag-icons（MIT）で、ほかのアイコンセットと同じく 1 つずつ読み込まれます。",
	props: {
		country: {
			description:
				"ISO 3166 のコード：jp、br、gb など。gb-sct、eu、un といった地域も使えます。大文字・小文字は問いません。",
		},
		square: {
			description: "正方形の版。丸や四角の場所向けで、それ以外は 4:3 の版です。",
		},
		size: {
			description: "旗の高さを文字の大きさで指定します。旗は文章の行の中に置かれます。",
		},
		label: {
			description: "スクリーンリーダーが読み上げる内容。空のときはページの言語での国名で、jp は「日本」と読まれます。",
		},
		decorative: {
			description: "スクリーンリーダーには何も伝えません。国名がすでに書かれている横の旗に使います。",
		},
	},
	presets: {
		default: "日本",
		large: "大",
		square: "正方形",
		region: "地域（スコットランド）",
		named: "独自の名前つき",
	},
};
