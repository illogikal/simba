// <stepper> in ja. Keys follow stepper.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ステッパー",
	description:
		"小さなボタン 2 つで値を上げ下げする数値入力。コピー部数や席数、ズーム倍率のように、打ち込むより少しずつ調整したい数値に。",
	props: {
		value: {
			description: "数値そのもの。どこから設定されても、刻みと範囲に収められます。",
		},
		min: {
			description: "下限。",
		},
		max: {
			description: "上限。",
		},
		step: {
			description: "1 回の押下、または矢印キー 1 回で動く幅。小数も可：`0.25` なら 1/4 刻み。",
		},
		label: {
			description: "この数値が何を表すか。フィールドの上に書かれます。",
		},
		size: {
			description: "フィールドとボタンの大きさ。",
		},
		quiet: {
			description: "ホバーまたはフォーカスされるまで枠線を出しません。",
		},
		autoWidth: {
			description: "固定幅ではなく、数値の長さぶんだけの幅にします。",
		},
		typable: {
			description: "数値を直接入力できます。オフならボタンだけで動かします。",
		},
		disabled: {
			description: "数値の読み取りも変更もできません。",
		},
		readOnly: {
			description: "数値は読めますが変更できません。",
		},
		validation: {
			description: "入力内容が有効か、無効か、まだ判定していないか。",
		},
		helpText: {
			description: "フィールドの下の文字。何を入れるべきか。",
		},
		errorText: {
			description: "無効なあいだ、ヘルプテキストの代わりにフィールドの下に出す文字。",
		},
		name: {
			description: "フォームが送信するときの名前。",
		},
	},
	presets: {
		default: "デフォルト",
		quiet: "静かな表示",
		fractions: "1/4 刻み",
		buttonsOnly: "ボタンのみ",
		invalid: "無効",
		disabled: "使用不可",
	},
	events: {
		change: "押下・キー・入力のいずれかで数値が動いた。",
	},
	slots: {
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
