// <text-field> in ja. Keys follow text-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "テキストフィールド",
	description:
		"1 行の入力欄で、名前は上か横に、説明は下に置かれます。受け取る文字の種類を示すため、スマートフォンのキーボードやブラウザーの自動入力もそれに従います。",
	props: {
		clearable: {
			description: "フィールドの末尾に、内容を空にする×印を描きます。",
		},
		clearLabel: {
			description: 'その×印の名前です。目で見られない人のために使われます。空のときは "Clear the writing" になります。',
		},
		label: {
			description: "フィールドの名前。読み上げにも使われます。",
		},
		ariaLabel: {
			description:
				"ラベルを表示しないときのフィールドの名前。表示はされず、読み上げにだけ使われます。ないとスクリーンリーダーは「テキストフィールド」と読みます。",
		},
		placeholder: {
			description: "空のときに灰色で出る文字。入力を始めると消えるため、その後も必要なことは名前か説明に書きます。",
		},
		value: {
			description: "フィールドの中身。",
		},
		type: {
			description: "受け取る文字の種類。",
		},
		size: {
			description: "フィールドの大きさ。",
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
			description: "何を期待しているかを示す、フィールドの下の文字。",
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
		autoComplete: {
			description: "ブラウザーがここに自動入力してよいもの。",
		},
		pattern: {
			description: "フォームが入力を照らし合わせるパターン。",
		},
	},
	presets: {
		default: "既定",
		help: "残り文字数と説明つき",
		invalid: "確認して誤り",
		valid: "確認して正しい",
		quiet: "静かな表示",
		sideLabel: "名前を横に",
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
