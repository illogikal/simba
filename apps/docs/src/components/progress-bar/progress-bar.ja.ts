// <progress-bar> in ja. Keys follow progress-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "プログレスバー",
	description: "処理がどこまで進んだか。値がない場合は、長さがまだ分からない処理向けに、スライドするバーになります。",
	props: {
		ownColor: {
			description: "既定の青に代えて、バーにページ独自の色。",
		},
		value: {
			description: "min と max の間での進み具合。省略するとバーは満ちずにスライドします。",
		},
		min: {
			description: "トラックの始まりの数値。",
		},
		max: {
			description: "トラックの終わりの数値。",
		},
		label: {
			description: "何の処理か。ラベルのないバーは読み取れません。",
		},
		size: {
			description: "トラックの高さと文字の大きさ。",
		},
		indeterminate: {
			description: "値があってもスライドするバーにします。",
		},
		showValue: {
			description: "ラベル行の末尾に進み具合を表示します。",
		},
		valueLabel: {
			description: "パーセントでは意味が伝わらないときの、値を表す文字。",
		},
		sideLabel: {
			description: "ラベルをバーの上ではなく横に置きます。",
		},
		staticWhite: {
			description: "テーマに関わらず白。画像や色付きの面の上のバー向け。",
		},
	},
	presets: {
		ownColor: "独自の色",
		default: "デフォルト",
		indeterminate: "値なし",
		sideLabel: "ラベルを横に",
		ownWords: "独自の文字",
		large: "大",
	},
	slots: {
		default: "`label` プロパティの代わりに表示するラベルの文字。",
	},
};
