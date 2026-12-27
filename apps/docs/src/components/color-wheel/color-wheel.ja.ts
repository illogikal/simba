// <color-wheel> in ja. Keys follow color-wheel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラーホイール",
	description: "色相を選ぶ輪。真ん中はカラーエリアのために空いていて、二つ合わせて色選びが一式になります。",
	props: {
		color: {
			description: "色。双方向です。設定すればコントロールがその色へ移動し、コントロールを動かせば書き換えられます。",
		},
		hue: {
			description: "輪の上のつまみの位置。0 から 360。",
		},
		size: {
			description: "ホイール全体の幅。CSS の書き方で。",
		},
		thickness: {
			description: "輪の太さ。真ん中に残る部分はカラーエリア用です。",
		},
		disabled: {
			description: "ドラッグできず、キーボードからも飛ばされます。",
		},
		withArea: {
			description:
				"真ん中の穴にカラーエリアを入れます。このデモ用の操作であって、ホイールのプロパティではありません。アプリでは自分で入れ子にします。",
		},
		colorSpace: {
			description: "輪を描く色空間。知覚的な二つの空間はどちらも色相を同じ明るさに揃えます。",
		},
		format: {
			description: "外に出すときの書き方。hex、rgb()、hsl()、oklch()。",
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
		withArea: "カラーエリアつき",
		oklch: "OKLCH",
		okhsv: "OKHSV",
		thick: "太い輪",
		disabled: "無効",
	},
	slots: {
		default: "真ん中の穴に入るもの。たいていはカラーエリア。",
	},
};
