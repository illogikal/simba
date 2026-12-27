// <container> in ja. Keys follow container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "コンテナ",
	description:
		"コンテンツを読みやすい幅に保ち、左右に余白を取ります。S は読み物の段、M はフォームのページ、L は表のあるページ。独自の幅も指定できます。",
	props: {
		size: {
			description: "コンテンツの最大幅。",
		},
		maxWidth: {
			description: "サイズの代わりに使う独自の幅。CSS の長さかピクセル数。",
		},
		padding: {
			description: "左右の余白。狭いウィンドウではこれだけになります。",
		},
		centered: {
			description: "先頭ではなく中央に置きます。",
		},
	},
	presets: {
		default: "広いページ",
		reading: "読み物の段",
		own: "独自の幅",
	},
	slots: {
		default: "ページの内容。",
	},
	demo: {
		content: "内容",
	},
};
