// <card-container> in ja. Keys follow card-container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カードコンテナー",
	description: "カードを並べる格子。入るだけ横に並べ、カードが細くなりすぎないようにします。",
	props: {
		gap: {
			description: "カードの間の余白。",
		},
		minCardWidth: {
			description: "列を減らす前に許すカードの最小の幅。",
		},
		scrolls: {
			description: "折り返す格子ではなく、横にスクロールする一列にします。",
		},
		padded: {
			description: "全体の周りに余白を取ります。大きさは間隔と同じです。",
		},
		label: {
			description: "この一式が何か。先に読み上げられます。",
		},
	},
	presets: {
		default: "既定",
		wide: "広いカード",
		scrolls: "スクロールする列",
		padded: "余白あり",
	},
	slots: {
		default: "カード。",
	},
	demo: {
		report: "四半期報告",
		photos: "写真",
		notes: "議事メモ",
		budget: "予算",
	},
};
