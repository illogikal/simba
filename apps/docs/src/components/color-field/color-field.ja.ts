// <color-field> in ja. Keys follow color-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラーフィールド",
	description:
		"色を入れるテキストフィールドで、末尾のスウォッチからピッカーが開きます。ブラウザーが読めるもの（16 進数、色名、rgb）は何でも受け取り、返すときは常に同じ書き方にそろえます。",
	props: {
		clearable: {
			description: "フィールドを空にする×印を描きます。",
		},
		value: {
			description: "色。色として読めて、フィールドを離れたときに選んだ形式で書き直されます。",
		},
		label: {
			description: "フィールドの上の言葉。",
		},
		placeholder: {
			description: "何も打つ前にフィールドの中に見える文字。",
		},
		size: {
			description: "フィールドの大きさ。",
		},
		quiet: {
			description: "枠ではなく下線で描きます。",
		},
		sideLabel: {
			description: "ラベルを上ではなく横に置きます。",
		},
		fullWidth: {
			description: "与えられた幅いっぱいに広げます。",
		},
		disabled: {
			description: "何も受け取らず、キーボードからも飛ばされます。",
		},
		readOnly: {
			description: "色は読めてコピーもできますが、変えられません。",
		},
		required: {
			description: "フォームを送る前に入力が必要です。",
		},
		validation: {
			description: "ページが色について言うこと。色でないものはどちらにせよ誤りです。",
		},
		helpText: {
			description: "フィールドの下の行。",
		},
		errorText: {
			description: "色が誤っているときにヘルプの代わりに出る行。",
		},
		name: {
			description: "フォームで送るときのフィールドの名前。",
		},
		colorSpace: {
			description: "ピッカーが扱い、値を書くときの色空間。",
		},
		format: {
			description: "色の書き方：hex、rgb、hsl、oklch。",
		},
		alpha: {
			description: "色を透かせるようにし、ピッカーにアルファのスライダーを出します。",
		},
		spacePicker: {
			description: "ピッカーの中で色空間を変えられるようにします。",
		},
		mode: {
			description: "フィールドの用途。色全体か、色相だけか、不透明度だけか。",
		},
		variables: {
			description: "CSS 変数を色として使えるようにします。書かれたまま保たれ、解決された色が表示されます。",
		},
		placeholderColor: {
			description: "フィールドが空のあいだスウォッチに表示される色。書き戻されることはありません。",
		},
		resolved: {
			description: "このページでフィールドの変数が示す色。設定ではなく、算出されます。",
		},
		chain: {
			description: "フィールドの変数が解決されるまでにたどる変数を順に示します。設定ではなく、算出されます。",
		},
		palette: {
			description: "エリアの前に並べる色。1 行に 1 つ、またはカンマ区切り。",
		},
		open: {
			description: "ピッカーが開いているかどうか。",
		},
		variant: {
			description: "ピッカーで色相を選ぶ方法：正方形の下のスライダー（area）、または周りのリング（wheel）。",
		},
		eyedropper: {
			description:
				"画面上のどこからでも色を取るピッカー内のボタン。ブラウザが対応している場合のみ表示されます（Chrome と Edge）。",
		},
		recent: {
			description: "ここで選んだ色を覚えて、新しい順にもう一度表示します。メモリ内のみ。",
		},
		recentColors: {
			description: "覚えている色（新しい順）。ページが値を入れて引き継ぐこともできます。",
		},
	},
	events: {
		change: "色が決まった（入力し終えた、または選んだ）。",
		input: "スライダーを動かしている途中、または入力している途中の色。",
		open: "ピッカーが開いた、または閉じた。",
	},
	presets: {
		hue: "色相のみ",
		opacity: "不透明度のみ",
		default: "既定",
		named: "色名で",
		palette: "よく使う色つき",
		alpha: "透かし",
		oklch: "OKLCH で",
		invalid: "色ではないもの",
		sideLabel: "ラベルを横に",
		disabled: "無効",
		wheel: "色相をリングで",
		recent: "最近の色",
	},
};
