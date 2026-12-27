// <spacing-field> in ja. Keys follow spacing-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スペーシングフィールド",
	description:
		"変数を保持できる長さの入力欄。ステッパーは数値しか扱えませんが、テーマ付きのページにある長さの多くは数値ではなく名前です。そこでスペーシングスケールを備えたテキストフィールドとし、入力されたものをそのまま保ちます。",
	props: {
		clearable: {
			description: "フィールドを空にする×印を描きます。",
		},
		value: {
			description:
				"入力または選択されたままの長さ（`12px`、`0`、`auto`、`var(--spectrum-spacing-200)`）。解決後の値に書き換えられることはありません。",
		},
		label: {
			description: "フィールドの上に置く文言。",
		},
		placeholder: {
			description: "フィールドが空のあいだ表示されます。",
		},
		scale: {
			description: "一覧に出すトークン。1行に1つ、またはカンマ区切り。空の場合は Spectrum のスペーシングスケール。",
		},
		variables: {
			description: "ページ自身が宣言した変数も、長さになるものに絞って提示します。",
		},
		size: {
			description: "フィールドと操作部のサイズ。",
		},
		quiet: {
			description: "使うまで枠線を省きます。",
		},
		sideLabel: {
			description: "ラベルをフィールドの上ではなく横に置きます。",
		},
		fullWidth: {
			description: "フィールドが親要素いっぱいに広がります。",
		},
		validation: {
			description: "有効、無効、またはどちらでもない。",
		},
		helpText: {
			description: "フィールドの下に出す一行。",
		},
		errorText: {
			description: "フィールドが無効なあいだ、ヘルプテキストに代えて表示されます。",
		},
		required: {
			description: "これがないとフォームは送信されません。",
		},
		readOnly: {
			description: "表示も読み上げもされますが、変更はできません。",
		},
		disabled: {
			description: "フィールドを使えません。",
		},
		name: {
			description: "フォームが値を送るときの名前。",
		},
		resolved: {
			description: "フィールドの変数がここで何になるか。コンポーネントが書き込みます。",
		},
		chain: {
			description: "変数が値に至るまでに通る名前。コンポーネントが書き込みます。",
		},
		open: {
			description: "一覧が開いているかどうか。",
		},
	},
	presets: {
		default: "デフォルト",
		aPlainLength: "素の長さ",
		pageVariables: "ページの変数",
		sideLabel: "ラベルを横に",
		invalid: "無効",
		disabled: "使用不可",
	},
	events: {
		change: "長さが変わりました。",
		input: "長さを入力中です。",
		open: "一覧が開閉しました。",
	},
};
