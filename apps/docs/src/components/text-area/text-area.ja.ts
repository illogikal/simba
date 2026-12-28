// <text-area> in ja. Keys follow text-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "テキストエリア",
	description:
		"複数行の入力欄で、名前は上か横に、説明は下に置かれます。ドラッグして大きくすることも、打鍵のたびに自分の高さを測って文章に合わせて伸びることもできます。",
	props: {
		clearable: {
			description: "上の角に、入力内容を空にする×印を描きます。既定ではオフです。",
		},
		label: {
			description: "エリアの名前。読み上げにも使われます。",
		},
		placeholder: {
			description: "空のときに灰色で出る文字。入力を始めると消えます。",
		},
		value: {
			description: "エリアの中身。",
		},
		size: {
			description: "エリアの大きさ。",
		},
		rows: {
			description: "書き込む前に何行で描くか。0 は Spectrum の最小の高さに任せます。",
		},
		grows: {
			description: "決まった高さの中でスクロールせず、文章とともに伸びます。",
		},
		resize: {
			description: "どの向きにドラッグして大きくできるか。伸びるエリアと控えめなエリアはドラッグしません。",
		},
		quiet: {
			description: "枠ではなく 1 本の下線として描きます。",
		},
		sideLabel: {
			description: "名前を上ではなく横に置きます。",
		},
		fullWidth: {
			description: "与えられた幅いっぱいに広がります。",
		},
		validation: {
			description: "中身が確認済みかどうかと、その結果。",
		},
		helpText: {
			description: "何を期待しているかを示す、エリアの下の文字。",
		},
		errorText: {
			description: "中身が誤っている間、説明の代わりに出る文字。",
		},
		maxLength: {
			description: "受け取れる最大の文字数。0 は無制限。",
		},
		showCount: {
			description: "名前の行の端に、上限までの残りを表示します。",
		},
		required: {
			description: "必ず入力する欄として示します。",
		},
		readOnly: {
			description: "中身は見えますが入力はできません。",
		},
		disabled: {
			description: "灰色にして入力を受け付けません。",
		},
		name: {
			description: "フォームが送るときの名前。",
		},
	},
	presets: {
		default: "既定",
		counted: "残り文字数つき",
		grows: "文章とともに伸びる",
		invalid: "確認して誤り",
		quiet: "静かな表示",
		fixed: "高さ固定",
		readOnly: "読み取り専用",
		disabled: "無効",
	},
	events: {
		input: "打鍵ごとに、そのときの中身とともに。",
		change: "入力が終わったときに、中身とともに。",
	},
	slots: {
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
