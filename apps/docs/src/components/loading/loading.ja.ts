// <loading> in ja. Keys follow loading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "読み込み中",
	description:
		"待ち時間を描く。進捗の輪、あるいは自前のアイコンを回して、待っている場所に置く。行の中、面の中央、面の上、ページの上。",
	props: {
		active: {
			description: "何かを待っている。束ねておけば、それに合わせて出入りする。",
		},
		placement: {
			description: "どこに置くか。後ろを暗くするかどうかも決まる。",
		},
		size: {
			description: "輪の大きさ。",
		},
		label: {
			description: "何を待っているか。文言を描かないときも読み上げられる。",
		},
		showLabel: {
			description: "読み上げるだけでなく、輪の下に文言も描く。",
		},
		icon: {
			description: "進捗の輪の代わりに回すワークフローアイコン。",
		},
		delay: {
			description: "何も描かずに待つ時間（ミリ秒）。これより早く終われば何も出ない。",
		},
		value: {
			description: "どこまで進んだか（0〜100）。長さが分からないときは空のまま。",
		},
		current: {
			description: "周りの文字と同じ色で描く。画像や色のついた面のために。",
		},
		spinner: {
			description:
				"進行状況の円の代わりに使うアニメーションのスピナー（ring-resize、3-dots-bounce など）。svg-spinners と SVG Loaders の 58 種類。自分で動き、動きを減らす設定では止まります。",
		},
	},
	presets: {
		partWayThrough: "途中まで",
		unknownLength: "長さの分からない待ち",
		default: "既定",
		inAPanel: "面の中",
		overAPanel: "面の上",
		anIcon: "自前のアイコン",
		delayed: "少し待ってから",
		aSpinner: "アニメーションのスピナー",
	},
	demo: {
		panel: "この面の中身",
	},
};
