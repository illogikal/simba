// <combo-box> in ja. Keys follow combo-box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "コンボボックス",
	description: "下にリストのつく入力欄。数が多く、頭文字を打つほうが早いときの選び方です。",
	props: {
		name: {
			description: "フォームの項目名。通常のフォーム送信で値が一緒に送られます。",
		},
		autoComplete: {
			description: "自動入力のトークン。保存済みの値をブラウザーが入れられるようになります。",
		},
		sideLabel: {
			description: "ラベルをフィールドの上ではなく横に置きます。",
		},
		options: {
			placeholder: "gb=イギリス, fr=フランス, de=ドイツ!",
			description: "行をコンマ区切り、または 1 行に 1 つ。行ごとに値を持たせられ、選べない行は末尾に ! を付けます。",
		},
		value: {
			description: "選ばれた値。",
		},
		text: {
			description: "入力欄の中身。選ぶまでは選択結果ではありません。",
		},
		label: {
			placeholder: "国",
			description: "何の欄か。",
		},
		placeholder: {
			placeholder: "入力して検索",
			description: "空のときに出す文字。",
		},
		filter: {
			description: "入力に合わせてリストをどう絞るか。",
		},
		size: {
			description: "欄の大きさ。",
		},
		quiet: {
			description: "枠を消して下の 1 本線だけにします。",
		},
		loading: {
			description: "行を読み込み中だと示します。",
		},
		disabled: {
			description: "使えなくなり、キーボードも飛ばします。",
		},
		readOnly: {
			description: "読めてコピーもできますが、変えられません。",
		},
		open: {
			description: "リストが開いています。",
		},
		active: {
			description: "矢印キーがどの行にあるか。",
		},
		validation: {
			description: "入力内容を検査したかどうかと、その結果。",
		},
		fullWidth: {
			description: "自分の幅ではなく、置かれた列いっぱいに広がります。",
		},
		multiple: {
			description: "複数選べます。チェックしてもリストは開いたままで、欄には選んだ数が出ます。",
		},
		values: {
			placeholder: "fr,jp",
			description: "選ばれたものすべて。値をコンマ区切りで。",
		},
		selectedWord: {
			description: "複数選んだときに数の後ろに付く語（「3 件選択」）。",
		},
		helpText: {
			description: "下に添える文言。ラベルだけでは足りないことを書く。",
		},
		errorText: {
			description: "不正なあいだ、その代わりに出す文言。",
		},
		optionIcon: {
			description:
				"各行のラベルの前に描くアイコン。アイコン名の中の {value} が行の値に置き換わります。値がアイコン名なら {value} だけ、国コードの行なら flags:{value}。欄の中にも選んだ行のアイコンが表示されます。",
		},
		icon: {
			description:
				"アイコン名。検索欄の虫眼鏡のように、欄の中のテキストの前に描かれ、欄の内容がひと目でわかります。読み上げはされません。",
		},
	},
	presets: {
		sideLabel: "ラベルを横に",
		default: "既定",
		starts: "先頭一致",
		quiet: "静か",
		loading: "読み込み中",
		invalid: "誤り",
		valid: "検査して問題なし",
		multiple: "複数選択",
		withIcon: "中にアイコン",
		rowIcons: "各行に国旗",
	},
	events: {
		input: "入力されました。detail に文字が入ります。",
		change: "行が選ばれました。detail に値、表示名、文字が入ります。",
		open: "リストが開いた、または閉じました。",
	},
	slots: {
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
