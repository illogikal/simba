// <color-area> in ja. Keys follow color-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラーエリア",
	description: "色の濃さと明るさを選ぶ四角。色相は隣のスライダーかホイールから来ます。",
	props: {
		color: {
			description: "色。双方向です。設定すればコントロールがその色へ移動し、コントロールを動かせば書き換えられます。",
		},
		hue: {
			description: "四角を描く色相。0 から 360。スライダーかホイールが決めます。",
		},
		size: {
			description: "四角の幅と高さ。CSS の書き方で。",
		},
		disabled: {
			description: "ドラッグできず、キーボードからも飛ばされます。",
		},
		x: {
			description: "四角の横方向。色の濃さ。HSV では彩度、OKLCH ではクロマ。",
		},
		y: {
			description: "縦方向。明るさ。HSV では明度、OKLCH では明度（L）。",
		},
		alpha: {
			description: "選んだ色の不透明さ。ハンドルの市松模様の上に重なって見えます。",
		},
		colorSpace: {
			description: "四角が扱う色空間。OKLCH では一行が同じ明るさに見え、OKHSV は色域外の角がありません。",
		},
		format: {
			description: "外に出すときの書き方。hex、rgb()、hsl()、oklch()。",
		},
		mode: {
			description: "四角が何を二つ選ぶか。レインボーでは横方向に全色相が並ぶので、ホイールなしで色相も選べます。",
		},
		validation: {
			description: "入力内容を検査したかどうかと、その結果。",
		},
		helpText: {
			description: "下に添える文言。ラベルだけでは足りないことを書く。",
		},
		errorText: {
			description: "不正なあいだ、その代わりに出す文言。",
		},
	},
	presets: {
		default: "既定",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		muted: "くすんだ色",
		disabled: "無効",
		rainbow: "レインボー",
		rainbowSaturation: "レインボー（濃さ）",
		rainbowOklch: "レインボー（OKLCH）",
	},
};
