// <page-header> in ja. Keys follow page-header.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ページヘッダー",
	description:
		"ページのタイトル、その説明、同じ行に並ぶ操作。ウィンドウではなくヘッダー自身の幅が足りなくなると、操作はタイトルの下に回ります。",
	props: {
		heading: {
			description: "ページのタイトル。",
		},
		description: {
			description: "タイトルの下の 1〜2 文。",
		},
		level: {
			description: "ページ構造での見出しレベル。ページ自体のタイトルなら h1。",
		},
		size: {
			description: "Spectrum の見出しスケールでのタイトルの大きさ。",
		},
		divider: {
			description: "ヘッダー全体の下、ページとの間に引く線。",
		},
	},
	presets: {
		default: "操作あり",
		divider: "区切り線あり",
		small: "セクションの大きさ",
	},
	slots: {
		actions: "ページでできる操作のボタン。タイトル行の末尾に置かれます。",
		default: "ヘッダー全体の下に置くもの。パンくずやタブ。",
	},
	demo: {
		action: "作成",
	},
};
