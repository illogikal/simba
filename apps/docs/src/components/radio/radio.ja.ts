// <radio> in ja. Keys follow radio.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ラジオグループ",
	description:
		"ラジオボタンのひとそろい。問いはひとつ、答えもひとつ。グループが値を保持し、すべてのボタンに同じ大きさと装いを渡します。",
	props: {
		label: {
			description: "ひとそろい全体が尋ねていること。グループの名前として読み上げられます。",
		},
		value: {
			description: "選ばれているボタンの値。",
		},
		horizontal: {
			description: "ボタンを縦ではなく横に並べます。",
		},
		size: {
			description: "ボタンと文字の大きさ。",
		},
		emphasized: {
			description: "重い選択に Spectrum が使う強調された点。",
		},
		validation: {
			description: "答えが正しいか誤りかをページが示すかどうか。リングを描き、スクリーンリーダーにも伝えます。",
		},
		readOnly: {
			description: "表示され、読み上げられ、変更できません。無効とは違い、タブ順には残ります。",
		},
		disabled: {
			description: "答えられません。",
		},
		required: {
			description: "答えが必須であることを示します。",
		},
		name: {
			description: "フォーム送信時に各ボタンが使う名前。空にするとグループが自動で作ります。",
		},
		sideLabel: {
			description: "ラベルをボタンの上ではなく横に置きます。",
		},
		helpText: {
			description: "ひとそろいの下に置く文字。何が求められているか。",
		},
		errorText: {
			description: "不正な間、ヘルプ文の代わりにひとそろいの下に置く文字。",
		},
	},
	presets: {
		default: "デフォルト",
		horizontal: "横並び",
		emphasized: "強調",
		invalid: "不正",
		readOnly: "読み取り専用",
	},
	slots: {
		default: "ボタン（Radio）。それぞれにラベルと値を持たせます。",
	},
	events: {
		change: "ボタンが選ばれた（値つき）。",
	},
	demo: {
		email: "メールで",
		text: "SMS で",
		none: "受け取らない",
	},
};
