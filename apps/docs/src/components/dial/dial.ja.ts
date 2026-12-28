// <dial> in ja. Keys follow dial.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ダイヤル",
	description: "4 分の 3 回転するつまみ。音量、ミックス、速度など、狭い場所で値を決めたいときに。",
	props: {
		value: {
			description: "ダイヤルの向き（値）。",
		},
		min: {
			description: "下端の値。",
		},
		max: {
			description: "上端の値。",
		},
		step: {
			description: "1 段で動く量。0 なら滑らかに回ります。",
		},
		label: {
			placeholder: "音量",
			description: "何のダイヤルか。",
		},
		showValue: {
			description: "ラベルの横に数値を出します。",
		},
		size: {
			description: "ダイヤルの大きさ。",
		},
		disabled: {
			description: "回せなくなり、キーボードも飛ばします。",
		},
		validation: {
			description: "入力内容を検査したかどうかと、その結果。",
		},
		helpText: {
			description: "下に添える文言。ラベルだけでは足りないことを書く。",
		},
		errorText: {
			description: "不正なあいだ、その代わりに出す文言。",
		},
		hideLabel: {
			description:
				"ラベルはスクリーンリーダー向けにダイヤルの名前になりますが、表示はされません（プレーヤーの音量など）。",
		},
		unit: {
			description: "数字の後に付けて表示し、読み上げます：% を付けると音量が 80 ではなく 80% になります。",
		},
	},
	presets: {
		default: "既定",
		withValue: "値つき",
		steps: "5 刻み",
		small: "小",
		disabled: "無効",
		invalid: "検査して誤り",
	},
	events: {
		input: "回している最中。detail に値、割合、両端が入ります。",
		change: "手を離しました。detail は input と同じです。",
	},
};
