// <slider> in ja. Keys follow slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スライダー",
	description:
		"つまみをトラック上で滑らせて数値を選びます。音量や価格の上限、ブラシの柔らかさのように、数字そのものより感覚が大事な値に。",
	props: {
		fillColor: {
			description:
				"トラックの塗られた部分、または範囲の 2 つのハンドルの間の色。任意の CSS カラーで指定します。空なら Spectrum 既定の色です。",
		},
		value: {
			description: "つまみの数値。範囲指定では 1 つ目のつまみの値。",
		},
		secondValue: {
			description: "範囲指定での 2 つ目のつまみの数値。順序は固定せず、どちらのつまみも相手を追い越せます。",
		},
		min: {
			description: "下限。",
		},
		max: {
			description: "上限。",
		},
		step: {
			description: "矢印キー 1 回、またはドラッグ 1 目盛りで動く幅。",
		},
		range: {
			description: "つまみ 2 つで、その間を塗りつぶします。開始と終了の指定に。",
		},
		ramp: {
			description: "トラックをくさび形に描き、何もない状態から最大の太さまで広げます。自然な単位のない値に。",
		},
		filled: {
			description: "トラックの端からつまみまでを色で塗ります。",
		},
		fillFrom: {
			description: "塗りの起点。バランス調整のように中央の左右へ振れるスライダー向け。",
		},
		label: {
			description: "この数値が何を表すか。トラックの上に書かれます。",
		},
		showValue: {
			description: "数値そのもの。ラベル行の末尾に表示します。",
		},
		sideLabel: {
			description: "ラベルをトラックの上ではなく横に置きます。",
		},
		ticks: {
			description: "トラック上に等間隔で置く目盛りの数。",
		},
		tickLabels: {
			description: "目盛りの下の文字。1 行に 1 つ、またはカンマ区切り。空にすれば一部だけに文字を付けられます。",
		},
		size: {
			description: "つまみとトラックの大きさ。",
		},
		disabled: {
			description: "つまみを動かせません。",
		},
		name: {
			description: "フォームが数値（範囲なら 2 つ）を送信するときの名前。",
		},
		hideLabel: {
			description:
				"ラベルはスクリーンリーダー向けにハンドルの名前になりますが、表示はされません（プレーヤーのシークバーなど）。",
		},
		valueText: {
			description: "値を数字の代わりに言葉で表示し、読み上げます（33 ではなく 1:12 / 3:40）。範囲には使えません。",
		},
	},
	presets: {
		fillColor: "独自の塗りの色",
		default: "デフォルト",
		filled: "塗りつぶし",
		fromMiddle: "中央から塗る",
		range: "範囲",
		ramp: "くさび形",
		ticks: "目盛りと文字",
		sideLabel: "ラベルを横に",
		disabled: "使用不可",
	},
	events: {
		input: "つまみが動いている（通過中の数値つき）。",
		change: "つまみを離した（確定した数値つき）。",
	},
};
