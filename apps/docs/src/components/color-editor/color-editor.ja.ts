// The words the docs site shows for <color-editor>. Assembled by tools/docs-registry.ts.
export default {
	name: "カラーエディター",
	description:
		"カラーピッカーの部品をページ上に並べたもの：ページ独自の色、最近の色、色相スライダーまたはリング付きの正方形、アルファスライダー、スポイト、色空間の選択。カラーフィールドはこれをポップオーバーで開きます。",
	props: {
		value: {
			description: "色。どの CSS の書き方でも受け付け、選ぶと指定の形式で書き直されます。",
		},
		label: {
			description: "何の色か。グループと一緒に読み上げられます。",
		},
		colorSpace: {
			description: "正方形とスライダーが使う色空間。",
		},
		format: {
			description: "選んだ色の書き方。",
		},
		variant: {
			description: "色相を正方形の下のスライダーで選ぶ（area）か、周りのリングで選ぶ（wheel）か。",
		},
		alpha: {
			description: "色を半透明にできるか。オフのときはアルファスライダーがありません。",
		},
		palette: {
			description: "最初に表示するページ独自の色。1 行に 1 つ、またはカンマ区切り。",
		},
		spacePicker: {
			description: "閲覧者が色空間を変えられるようにします。",
		},
		eyedropper: {
			description: "画面上のどこからでも色を取るボタン。ブラウザが対応している場合のみ表示されます（Chrome と Edge）。",
		},
		recent: {
			description: "ここで選んだ色を覚えて、新しい順にもう一度表示します。メモリ内のみ。",
		},
		recentColors: {
			description: "覚えている色（新しい順）。ページが値を入れて引き継ぐこともできます。",
		},
		recentLimit: {
			description: "覚えておく最近の色の数。",
		},
		size: {
			description: "正方形の幅。",
		},
		disabled: {
			description: "表示はされますが、何も選べません。",
		},
	},
	events: {
		change: "色が選ばれました：正方形やスライダーを離した、スウォッチを押した、またはスポイトを使ったとき。",
		input: "正方形やスライダーを動かしている間の色。",
	},
	presets: {
		default: "デフォルト",
		wheel: "色相をリングで",
		palette: "手元の色と一緒に",
		recent: "最近の色",
		oklch: "OKLCH で",
		opaque: "透明なし",
		disabled: "無効",
	},
};
