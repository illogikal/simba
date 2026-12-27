// <drop-zone> in ja. Keys follow drop-zone.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ドロップゾーン",
	description: "ファイルをドラッグして落とす破線の枠。選んで渡したい人のために、裏にリンクも置いてある。",
	props: {
		illustration: {
			description: "文言の上に置く絵。none を選べば、イラスト用スロットに自前の絵を置ける。",
		},
		heading: {
			description: "中央の行。何を落とせるかを示す。",
		},
		description: {
			description: "その下の行。ファイルを選ぶリンクが入る。",
		},
		accept: {
			description: "選択時に出すファイルの種類。ファイル入力がそのまま受け取る書き方。",
		},
		multiple: {
			description: "二つ以上のファイルを落とす、または選べる。",
		},
		disabled: {
			description: "何も受け取らず、キーボードからも飛ばされる。",
		},
		dragged: {
			description: "枠の上に何かがある。ドラッグの出入りに合わせてタグが設定する。",
		},
		files: {
			description: "ゾーンが持っているファイル。ページから入れておけば、最初からファイル入りで始まります。",
		},
		maxFiles: {
			description: "複数を受け取るとき、同時に持てる数。0 は無制限。",
		},
		demo: {
			description: "このデモがゾーンに入れるファイル。ゾーン自体は落とされたものを持ちます。",
		},
		preview: {
			description: "文言の代わりに見せる画像。落とされたばかりの写真でも、ページが既に持っている画像でもよい。",
		},
		previewLabel: {
			description: "画像が見えない読者に伝える内容。空にすると画像は飾り扱いになり、ファイル名がその役を担う。",
		},
		clearable: {
			description: "落としたファイルを取り出すためのボタンを出す。",
		},
		clearLabel: {
			description: "そのボタンの名前。見えない読者に向けたもの。",
		},
		moreLabel: {
			description: "複数を受け取るゾーンで、ファイルを追加するリンクの名前。",
		},
		refusedCount: {
			description: "直前の受け取りのうち、許す種類に合わず断った数。",
		},
		refusedText: {
			description: "受け取らない種類のものが落とされたときに出す文。",
		},
		refusedFull: {
			description: "受け取らなかったのは、いっぱいだったからだけ。",
		},
		fullText: {
			description: "いっぱいのときに言うこと。種類が違うという言い方の代わりに使います。",
		},
	},
	presets: {
		default: "既定",
		dragged: "ファイルが上にある間",
		images: "画像のみ",
		disabled: "無効",
		picture: "写真を落としたところ",
		filled: "ファイルを受け取った状態",
		gallery: "写真を何枚か",
		mixed: "写真と書類",
		refused: "受け取らない種類のもの",
	},
	slots: {
		default: "ファイルを選ぶリンクの文言。",
		illustration: "文言の上に置く絵。",
	},
	events: {
		change: "ドロップまたは選択でファイルが届いた。詳細にファイル自体、個数、一つ目の名前が入る。",
		refuse: "許す種類に入らないファイルが落とされた。詳細にそのファイルと数が入る。",
		clear: "落としたファイルを取り出した。",
	},
};
