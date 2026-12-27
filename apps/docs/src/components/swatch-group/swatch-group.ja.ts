// <swatch-group> in ja. Keys follow swatch-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スウォッチ グループ",
	description:
		"複数のスウォッチを格子状に並べ、場所がなくなると次の行へ折り返します。グループ全体で 1 つのタブ位置になり、矢印キーで中のスウォッチを移動します。",
	props: {
		colors: {
			description: "色。1 行に 1 つ、またはコンマ区切り。CSS が受け取るどの書き方でも構いません。",
		},
		label: {
			description: "このグループが何のものか。読み上げにも使われます。",
		},
		size: {
			description: "グループ内のすべてのスウォッチの大きさ。",
		},
		density: {
			description: "互いの間隔。詰めると一枚の色面に見え、空けると選ぶものが並んでいるように見えます。",
		},
		selection: {
			description: "色を選べるかどうかと、一度にいくつ選べるか。",
		},
		selected: {
			description: "選ばれている色。colors と同じ名前で指定します。",
		},
		border: {
			description: "グループ内のすべてのスウォッチの輪郭。",
		},
		rounding: {
			description: "すべてのスウォッチの角の丸さ。",
		},
		disabled: {
			description: "グループ全体を灰色にします。",
		},
		active: {
			description: "矢印キーがどのスウォッチにあるか。",
		},
	},
	presets: {
		default: "既定",
		picked: "1 つ選択",
		compact: "詰めて配置",
		multiple: "複数",
		round: "完全な丸",
		disabled: "無効",
	},
	slots: {
		default: "colors の色の代わりに置く `<Swatch>` の子要素。",
	},
	events: {
		change: "色が選ばれた、または外されたときに、そのとき選ばれているすべてとともに。",
	},
};
