// <time-field> in ja. Keys follow time-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "時刻フィールド",
	description:
		"時刻を入力または選択します。14:30、2pm、9h30 など普段の書き方で受け付け、読み手の言語の書き方で表示し、24 時間制の HH:MM で送信します。",
	props: {
		value: {
			description: "フォームが送信する時刻。24 時間制の HH:MM、または空。",
		},
		text: {
			description: "入力中にフィールドに入っている内容。コンポーネントが書き込みます。",
		},
		label: {
			description: "フィールドの上の文字。",
		},
		placeholder: {
			description: "フィールドが空のあいだ表示されます。",
		},
		locale: {
			description: "時刻を書く言語。空なら読み手の言語です。",
		},
		min: {
			description: "最も早い時刻(HH:MM)。リストはここから始まり、これより前の時刻は無効です。",
		},
		max: {
			description: "最も遅い時刻(HH:MM)。min より前なら、範囲は真夜中をまたぎます。",
		},
		step: {
			description: "リストの時刻の間隔(分)。矢印キーで時刻が動く幅でもあります。",
		},
		size: {
			description: "フィールドとその操作部品の大きさ。",
		},
		quiet: {
			description: "使われるまでフィールドの枠線を消します。",
		},
		sideLabel: {
			description: "ラベルをフィールドの上ではなく横に置きます。",
		},
		fullWidth: {
			description: "フィールドが入れ物いっぱいに広がります。",
		},
		clearable: {
			description: "フィールドの末尾に、中身を消す × を付けます。",
		},
		validation: {
			description:
				"有効、無効、またはどちらでもない。時刻でない文字や、min と max の外の時刻は、この値にかかわらず無効です。",
		},
		helpText: {
			description: "フィールドの下の一行。",
		},
		errorText: {
			description: "フィールドが無効なあいだ、ヘルプテキストの代わりに表示されます。",
		},
		required: {
			description: "これがないとフォームは送信されません。",
		},
		readOnly: {
			description: "表示され読み上げられますが、変更はできません。",
		},
		disabled: {
			description: "フィールドを使えません。",
		},
		name: {
			description: "フォームが時刻(HH:MM)を送る名前。",
		},
		open: {
			description: "リストが開いているかどうか。",
		},
	},
	presets: {
		default: "既定",
		officeHours: "勤務時間、15 分ごと",
		german: "ドイツ語",
		open: "開いた状態",
		sideLabel: "ラベルを横に",
		invalid: "無効",
		disabled: "無効化",
	},
	events: {
		change: "時刻が決まりました(選択、矢印キー、または入力して離れたとき)。detail に値と文字が入ります。",
		input: "時刻を入力しています。",
		open: "リストが開いた、または閉じました。",
	},
};
