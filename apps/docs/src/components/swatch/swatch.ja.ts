// <swatch> in ja. Keys follow swatch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スウォッチ",
	description:
		"一つの色、または一つの画像を小さな四角として示し、選べるようにします。色を選ぶのは操作なのでボタンとして作られており、名前のない四角を読み上げさせないよう、色の名前を伝えます。",
	props: {
		color: {
			description: "示す色。CSS が受け取るどの書き方でも構いません。",
		},
		image: {
			description: "色の代わりに置く画像。模様や写真のため。色と画像はどちらか一方です。",
		},
		label: {
			description: "色の名前。値の代わりに読み上げられます。",
		},
		size: {
			description: "スウォッチの大きさ。",
		},
		shape: {
			description: "正方形、または名前と並べて一覧の行にするときの長方形。",
		},
		rounding: {
			description: "角の丸さ。",
		},
		border: {
			description: "周囲の輪郭。薄い輪郭は暗い背景向け、輪郭なしは隣もスウォッチという格子向けです。",
		},
		selected: {
			description: "選ばれた状態として描きます。",
		},
		nothing: {
			description: "色なし。斜線で示します。",
		},
		mixed: {
			description: "複数が選ばれていて色がそろっていない状態。ダッシュで示します。",
		},
		disabled: {
			description: "灰色にして、押しても何も起きません。",
		},
		value: {
			description: "表示されている色がそのもの自体でないときに、何を表すか。",
		},
	},
	presets: {
		default: "既定",
		selected: "選択済み",
		rectangle: "長方形",
		round: "完全な丸",
		lightBorder: "薄い輪郭",
		nothing: "色なし",
		mixed: "複数の色",
		disabled: "無効",
	},
	events: {
		click: "押されたときに、それが表すものとともに。",
	},
};
