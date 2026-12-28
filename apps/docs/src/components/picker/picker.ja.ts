// <picker> in ja. Keys follow picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ピッカー",
	description:
		"選ばれているものを示し、ほかの選択肢の一覧を開くボタン。Spectrum の行と記号による select です。フィールドとしてもピッカーボタンとしても描け、単一選択にも複数選択にも対応します。",
	props: {
		options: {
			description:
				"選択肢の行。1 行に 1 つ、またはカンマ区切り。値と文字が違う場合は `value=Label`、選べない行は末尾に `!` を付けます。",
		},
		value: {
			description: "単一選択のときに選ばれている行の値。",
		},
		values: {
			description:
				"複数選択のときに選ばれている行の値（カンマ区切り）。`value` はそのまま残るので、ページは両形式を行き来しても値を失いません。",
		},
		multiple: {
			description: "複数の行を選べます。その間、一覧は開いたままです。",
		},
		selectedWord: {
			description:
				"2 つ以上選ばれたときに件数のあとに付く語。「3 件選択」「3 品」など。1 つだけならその行の文字を表示します。",
		},
		allSelector: {
			description:
				"ほかの行の上に置く「すべて」の行。フィルターでいう「絞り込みなし」です。選ぶとほかの選択が解除されます。",
		},
		allSelectorText: {
			description: "その行に表示する文字。ほかに何も選ばれていない間、ボタンにも表示されます。",
		},
		label: {
			description: "ピッカーの名前。ボタンの上または横に表示します。",
		},
		placeholder: {
			description: "何も選ばれておらず「すべて」の行もないときにボタンが表示する文字。",
		},
		size: {
			description: "ボタンと行の大きさ。",
		},
		asButton: {
			description:
				"独立したフィールドではなく、Spectrum のピッカーボタンとして描画し、その下に一覧を出します。ツールバーや他のフィールドの端に向く形です。",
		},
		buttonRounded: {
			description: "ボタン形式で四隅すべてを丸くし、何にもつなぎません。",
		},
		direction: {
			description: "ボタン形式をフィールドのどちらの端につなぐか。",
		},
		iconOnly: {
			description: "ボタン形式で文字をいっさい出さず、記号だけにします。",
		},
		icon: {
			description: "ボタン内の記号。空ならどのピッカーも持つシェブロン、それ以外はワークフローアイコンの名前です。",
		},
		fullWidth: {
			description: "外側の要素いっぱいの幅にします。",
		},
		sideLabel: {
			description: "ラベルをボタンの上ではなく横に置きます。",
		},
		quiet: {
			description: "ポインターが載るまで枠も背景も描きません。",
		},
		loading: {
			description: "行が読み込み中。シェブロンの代わりにスピナーを出し、届くまで一覧は開きません。",
		},
		open: {
			description: "一覧が開いているか。",
		},
		disabled: {
			description: "開くことも選ぶこともできません。",
		},
		readOnly: {
			description: "選ばれているものを表示し、開きません。",
		},
		validation: {
			description:
				"答えが正しいか誤りかをページが示すかどうか。Spectrum の記号を描き、スクリーンリーダーにも伝えます。",
		},
		helpText: {
			description: "フィールドの下に置く文字。何が求められているか。",
		},
		errorText: {
			description: "不正な間、ヘルプ文の代わりにフィールドの下に置く文字。",
		},
	},
	presets: {
		default: "デフォルト",
		picked: "選択済み",
		multiple: "複数選択",
		allSelector: "「すべて」の行つき",
		asButton: "ピッカーボタンとして",
		iconOnly: "記号のみ",
		loading: "行を読み込み中",
		quiet: "静かな表示",
		invalid: "不正",
	},
	events: {
		change: "行が選ばれた。値、選ばれているすべての値、ボタンに表示される文字つき。",
		open: "一覧が開いた、または閉じた。",
	},
	slots: {
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
