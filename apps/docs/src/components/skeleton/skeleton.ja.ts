// <skeleton> in ja. Keys follow skeleton.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スケルトン",
	description: "読み込み中にコンテンツが入る場所を示す灰色の形。ページの形が保たれ、内容が届いても何も跳ねません。",
	props: {
		variant: {
			description: "形が表すもの：テキストの行、表の行、または横に並んだカード。",
		},
		count: {
			description: "行またはカードの数。",
		},
		label: {
			description: "読み込んでいるもの。スクリーンリーダーで一度読み上げられます。形そのものは読み上げられません。",
		},
		animated: {
			description: "形が脈打ちます。システムで動きを減らす設定をしている人には静止して表示されます。",
		},
	},
	presets: {
		default: "デフォルト",
		table: "表の行",
		cards: "カード",
		still: "静止",
	},
};
