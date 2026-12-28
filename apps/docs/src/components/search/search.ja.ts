// <search> in ja. Keys follow search.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "検索",
	description:
		"虫眼鏡と、中身を消すバツ印を備えた入力欄。入力に応じて候補を出したり、すでに検索した語をチップとして保持したりできます。",
	props: {
		ariaLabel: {
			description: "見えるラベルがないときのフィールド名。名前として読み上げられます（ツールバーの中など）。",
		},
		clearable: {
			description: "検索を空にする×印を描きます。",
		},
		value: {
			description: "入力欄の中身。",
		},
		placeholder: {
			description: "空のときに出る薄い文字。",
		},
		defaultValue: {
			description: "何も入力せずに検索したときの既定値。プレースホルダーがなければその位置に表示されます。",
		},
		label: {
			description: "この入力欄が何のためのものか。上に書かれます。",
		},
		size: {
			description: "入力欄と虫眼鏡、バツ印の大きさ。",
		},
		quiet: {
			description: "ホバーまたはフォーカスされるまで枠線を出しません。",
		},
		disabled: {
			description: "読み取りも入力もできません。",
		},
		readOnly: {
			description: "読み取れますが入力できません。",
		},
		loading: {
			description: "すでに検索中：結果が返るまでバツ印が回転表示になります。",
		},
		fullWidth: {
			description: "与えられた幅いっぱいに広がります。",
		},
		fullHeight: {
			description: "背の高い入力欄と大きな虫眼鏡。検索がページの主役である場合に。",
		},
		name: {
			description: "フォームが文字を送信するときの名前。",
		},
		inputType: {
			description: "受け取る種類。日付なら日付選択、数値なら数字キーパッドになります。",
		},
		validation: {
			description: "入力内容が有効か、無効か、まだ判定していないか。",
		},
		helpText: {
			description: "入力欄の下の文字。何を入れるべきか。",
		},
		errorText: {
			description: "無効なあいだ、ヘルプテキストの代わりに下に出す文字。",
		},
		tags: {
			description: "すでに検索した語を入力欄内のチップとして。1 行に 1 つ、またはカンマ区切り。",
		},
		tagsRemovable: {
			description: "各チップにバツ印が付き、押すと外せます。",
		},
		tagsReorderable: {
			description: "チップをドラッグして並べ替えられます。順序が問い合わせそのものになる検索向け。",
		},
		collects: {
			description: "一覧から選んだ行は、入力欄を埋めるのではなくチップになります。",
		},
		suggestions: {
			description:
				"検索できる候補。1 行に 1 つ、またはカンマ区切り。入力で絞り込まれ、語頭だけでなく語中でも一致します。",
		},
		external: {
			description: "候補はページ側で絞り込み済み。届いたものをそのまま表示します。",
		},
		suggestionsLoading: {
			description: "候補を取得中：「何もない」ではなく「待っている」と表示します。",
		},
		open: {
			description: "入力欄の下の一覧が開いている。",
		},
		highlighted: {
			description: "一覧のどの行にキーボードがあるか。",
		},
		limit: {
			description: "一度に出す行の上限。",
		},
	},
	presets: {
		default: "デフォルト",
		suggestions: "候補つき",
		collecting: "チップを集める",
		loading: "検索中",
		waiting: "候補を待つ",
		quiet: "静かな表示",
		fullHeight: "全高",
		invalid: "無効",
		disabled: "使用不可",
	},
	events: {
		input: "入力があった（現在の中身つき）。",
		search: "選べる行がない状態で Enter が押された。入力文字がそのまま検索語になる。",
		select: "一覧から行が選ばれた。",
		clear: "バツ印で中身が消された。",
		tags: "チップが追加・削除・移動された（並び全体つき）。",
		open: "一覧が開いた、または閉じた。",
	},
	slots: {
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
