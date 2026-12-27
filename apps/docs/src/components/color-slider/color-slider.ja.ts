// <color-slider> in ja. Keys follow color-slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラースライダー",
	description: "色の一つの成分を一本の帯で選びます。カラーエリアを描く色相、あるいは色の濃さ、明るさ、不透明さ。",
	props: {
		channel: {
			description: "帯がどの成分を通るか。",
		},
		color: {
			description: "色。双方向です。設定すればコントロールがその色へ移動し、コントロールを動かせば書き換えられます。",
		},
		hue: {
			description: "ほかの成分を保つ色相。色相の帯では使いません。",
		},
		vertical: {
			description: "横一列ではなく縦一列。カラーエリアの横に置く形です。",
		},
		length: {
			description: "帯の長さ。CSS の書き方で。",
		},
		disabled: {
			description: "ドラッグできず、キーボードからも飛ばされます。",
		},
		x: {
			description: "色を固定しておく一つ目の軸。HSV では彩度、OKLCH ではクロマ。",
		},
		y: {
			description: "二つ目の軸。HSV では明度、OKLCH では明度（L）。",
		},
		alpha: {
			description: "色の不透明さ。アルファの帯はこの軸を透明から不透明まで動かします。",
		},
		colorSpace: {
			description: "帯が扱う色空間。知覚的な空間では一行が同じ明るさに見え、OKHSV は色域内に収まります。",
		},
		format: {
			description: "外に出すときの書き方。hex、rgb()、hsl()、oklch()。",
		},
		colors: {
			placeholder: "#fee8d2, #cfa87a, #658bb2",
			description: "色の軸ではなく、ページ自身の色でできた帯。CSS の色をカンマ区切りで並べた順に通ります。",
		},
		position: {
			description: "独自の帯の上でのつまみの位置。0 から 1。各チャンネルは色そのものに位置を持ちます。",
		},
		validation: {
			description: "入力内容を検査したかどうかと、その結果。",
		},
		fullWidth: {
			description: "自分の幅ではなく、置かれた列いっぱいに広がります。",
		},
		helpText: {
			description: "下に添える文言。ラベルだけでは足りないことを書く。",
		},
		errorText: {
			description: "不正なあいだ、その代わりに出す文言。",
		},
	},
	presets: {
		default: "色相",
		saturation: "色の濃さ",
		alpha: "不透明さ",
		oklch: "OKLCH の明度",
		okhsv: "OKHSV",
		vertical: "縦",
		disabled: "無効",
		range: "独自の帯",
		rangeOklch: "独自の帯（OKLCH 混色）",
	},
};
