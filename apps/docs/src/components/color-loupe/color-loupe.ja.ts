// <color-loupe> in ja. Keys follow color-loupe.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラールーペ",
	description: "ドラッグ中のハンドルの上に浮かぶ泡。指で隠れてしまう、まさに選んでいる色を見せます。",
	props: {
		color: {
			description: "泡を塗る色。",
		},
		open: {
			description: "泡が出ている状態。ドラッグ中、各カラーコンポーネントが上げます。",
		},
		disabled: {
			description: "持ち主のコントロールが使えません。",
		},
		flipped: {
			description:
				"上下を返して、ハンドルの下にぶら下がります。画面の上端近くでは、そのままだと枠の外に描かれてしまいます。",
		},
	},
	presets: {
		default: "出ている",
		closed: "引っ込んでいる",
		flipped: "上下反転",
	},
};
