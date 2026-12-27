// <font-field> in ja. Keys follow font-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "フォントフィールド",
	description:
		"書体を、まとめて、あるいは一つずつ設定します。フォントファミリー・ウェイト・サイズ・スタイル・行の高さは揃って初めて意味を持つため、既定では 5 つすべてを見本の 1 行とともに表示します。`facet` を渡すと、1 つしか持たない行のために 1 項目だけになります。",
	props: {
		clearable: {
			description: "各項目のリストの先頭に、その項目を空にする行を出します。",
		},
		family: {
			description:
				"フォントファミリー。入力または選択したまま — スタックか `var(--spectrum-serif-font-family-stack)`。",
		},
		weight: {
			description:
				"フォントウェイト。書かれたまま保たれます。テーマのあるページでは数値より名前が入ることがほとんどです。",
		},
		fontSize: {
			description: "フォントサイズ。`size` はフィールド自体の大きさなので、こちらは `fontSize` です。",
		},
		fontStyle: {
			description: "フォントスタイル。`style` は要素のインラインスタイルなので、こちらは `fontStyle` です。",
		},
		lineHeight: {
			description: "行の高さ。数値または長さ。",
		},
		facet: {
			description: "このフィールドがどの 1 項目か。空なら 5 つすべて。",
		},
		label: {
			description: "フィールドの上、または 5 行の上に出る文言。",
		},
		sample: {
			description: "いま入っている書体で描かれる文字。",
		},
		showSample: {
			description: "行の下に見本を描きます。",
		},
		variables: {
			description:
				"ページ自身が宣言した変数も候補に出します。設定中の項目に使えるものだけに絞られ、Spectrum の文字スタイル一式はここから辿れます。",
		},
		letterSpacing: {
			description: "文字と文字の間。入力したまま保たれます。長さか `normal`。",
		},
		wordSpacing: {
			description: "語と語の間。入力したまま保たれます。",
		},
		textTransform: {
			description: "大文字・小文字の扱い。`uppercase`、`lowercase`、`capitalize`、または指定なし。",
		},
		textDecoration: {
			description: "文字を貫く線、下線、上線。",
		},
		textAlign: {
			description: "与えられた幅の中で行をどう置くか。",
		},
		verticalAlign: {
			description: "行のベースラインに対する位置。ベースラインそのものを動かします。「上付き」は動かしません。",
		},
		variantPosition: {
			description:
				"フォントが持つ上付き・下付きのグリフを求めます。持たないフォントはそのままなので、効いていないように見えることがあります。",
		},
		variantCaps: {
			description: "スモールキャップスなど、フォントが備える字形の変種。",
		},
		variantNumeric: {
			description: "どの数字を使うか。桁の揃う列には `tabular-nums`、本文には `oldstyle-nums`。",
		},
		fontFeatures: {
			description: "OpenType の機能をタグで。CSS の書き方のまま：`'tnum' 1`。",
		},
		extras: {
			description: "グループの最後のボタンを描き、その他の組版を開けるようにします。",
		},
		keywords: {
			description:
				"各項目が取る素の CSS キーワード（`bold`、`oblique`、`sans-serif`）をトークンと並べて出します。Spectrum のスケールはこれらのプロパティを網羅していません。",
		},
		size: {
			description: "フィールドとその操作部の大きさ。",
		},
		quiet: {
			description: "使うまで枠線を消します。",
		},
		sideLabel: {
			description: "ラベルをフィールドの上ではなく横に。",
		},
		fullWidth: {
			description: "フィールドが収まる幅いっぱいに広がります。",
		},
		validation: {
			description: "有効、無効、またはどちらでもない。",
		},
		helpText: {
			description: "フィールドの下の 1 行。",
		},
		errorText: {
			description: "無効な間、ヘルプテキストに代わって出ます。",
		},
		required: {
			description: "入力がないとフォームは送信されません。",
		},
		readOnly: {
			description: "表示も読み上げもされますが、変更はできません。",
		},
		disabled: {
			description: "フィールドを使えません。",
		},
		name: {
			description: "フォームが各項目を送るときの名前。行ごとに自身の名が付きます。",
		},
		resolved: {
			description: "各項目がここで何になるか。`facet=値` の組。コンポーネントが書きます。",
		},
		query: {
			description: "開いているリストの入力欄に打ち込まれた文字。下の行を絞り込みます。コンポーネントが書きます。",
		},
		openFacet: {
			description: "どの項目のリストが開いているか。",
		},
	},
	presets: {
		default: "既定",
		aSerifBody: "セリフの本文",
		oneFacet: "1 項目だけ",
		plainValues: "素の値",
		pageVariables: "ページ自身の変数",
		disabled: "無効",
	},
	events: {
		change: "項目が変わりました。",
		input: "項目を入力しています。",
		open: "リストが開いた、または閉じました。",
	},
};
