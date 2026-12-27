// <tabs> in ja. Keys follow tabs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "タブ",
	description: "一つのものの各面の名前を並べた帯。そのうち一つが開いていて、下に線が引かれる。",
	props: {
		selected: {
			description: "どのタブが開いているか。キーで指す。空なら開ける最初のタブを開く。",
		},
		orientation: {
			description: "帯の向きと、線が付く側。オーバーフローではタブがピッカーにまとまり、狭い場所に向きます。",
		},
		size: {
			description: "帯に並ぶ名前の大きさ。",
		},
		quiet: {
			description: "背景も区切り線もなし。すでに縁のあるものの中に置くタブ向け。",
		},
		compact: {
			description: "詰めた形。パネルやツールバーの中の帯向け。",
		},
		emphasized: {
			description: "線と開いているタブにアクセント色を使う。ページの主な案内向け。",
		},
		label: {
			description: "この帯が何のためのものか。単独で出会う読者に向けたもの。",
		},
		followFocus: {
			description:
				"矢印キーで移った先のタブをそのまま開く。切っておくと移動は移動だけで済み、開くのに手間のかかる面があるときはそのほうがよい。",
		},
	},
	presets: {
		overflow: "オーバーフロー",
		default: "既定",
		emphasized: "強調",
		quiet: "控えめ",
		vertical: "横に並べる",
		compact: "詰めた形",
	},
	slots: {
		default: "タブ。",
	},
	events: {
		change: "別のタブが開いた。詳細にそのキーが入る。",
	},
	demo: {
		overview: "概要",
		usage: "利用状況",
		billing: "請求",
	},
};
