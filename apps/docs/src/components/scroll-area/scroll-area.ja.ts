// <scroll-area> in ja. Keys follow scroll-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スクロール領域",
	description:
		"単独でスクロールし、ページ全体には波及しない領域です。名前を付けると Tab で止まる領域になり、キーボードでもスクロールできます。",
	props: {
		direction: {
			description: "スクロールする向き。",
		},
		maxHeight: {
			description: "スクロールが始まるまでの最大の高さ。CSS の長さかピクセル数。",
		},
		label: {
			description: "中身の名前。領域の名前として読み上げられ、名前があると Tab で止まります。",
		},
		contain: {
			description: "端まで達したスクロールが背後のページに伝わりません。",
		},
	},
	presets: {
		default: "縦",
		horizontal: "横",
	},
	slots: {
		default: "スクロールする内容。",
	},
	demo: {
		row: "%{n} 行目",
	},
};
