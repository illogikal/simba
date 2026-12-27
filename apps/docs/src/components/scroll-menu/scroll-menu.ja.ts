// <scroll-menu> in ja. Keys follow scroll-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スクロールメニュー",
	description: "長い本文の横に節の一覧を置き、いま読んでいる節に印をつける。",
	props: {
		sections: {
			description: "節の一覧。キーは指し示すページ部分の id、ラベルはメニューでの呼び名。",
		},
		current: {
			description: "どの節に印がついているか。キーで指す。空なら最初の節。",
		},
		side: {
			description: "本文のどちら側にメニューを置くか。狭い窓では、どちらにせよ上に回る。",
		},
		menuWidth: {
			description: "メニュー列の幅。",
		},
		label: {
			description: "このメニューが何のためのものか。単独で出会う読者に向けたもの。",
		},
		offset: {
			description:
				"本文の上端からどれだけ下で、その節を読んでいるとみなすか。独自のヘッダーがあるページでは、その高さくらいがよい。",
		},
	},
	presets: {
		default: "既定",
		end: "メニューを反対側に",
		wide: "広いメニュー",
	},
	slots: {
		default: "本文。キーと同じ id を持つ節に分けて置く。",
	},
	events: {
		change: "読んでいる節が変わった。詳細にそのキーが入る。",
		select: "メニューから節が選ばれた。",
	},
	demo: {
		section1: "はじめに",
		section2: "同意いただくこと",
		section3: "データの扱い",
		section4: "お問い合わせ",
	},
};
