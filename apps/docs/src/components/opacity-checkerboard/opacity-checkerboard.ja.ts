// <opacity-checkerboard> in ja. Keys follow opacity-checkerboard.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "透明度チェッカーボード",
	description: "透明な部分の後ろに敷く Spectrum の灰色の市松模様。透明と白を見分けられます。",
	props: {
		position: {
			description: "マス目の開始位置(CSS の background-position)。並べた 2 つは同じ値なら揃います。空なら左上。",
		},
		size: {
			description: "マス 1 つの一辺(CSS の長さ)。空なら Spectrum の既定値。",
		},
	},
	presets: {
		default: "既定",
		small: "小さなマス",
		shifted: "ずらした位置",
	},
	slots: {
		default: "模様の上に重ねるもの。",
	},
	demo: {
		leaf: "切り抜かれた葉",
	},
};
