// <color-handle> in ja. Keys follow color-handle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラーハンドル",
	description:
		"エリア、スライダー、ホイールの上で選んだ色を示す輪。各カラーコンポーネントが自前で置くので、直接書くことはほとんどありません。",
	props: {
		color: {
			description: "輪の中の色。ハンドルが今いる場所の色。",
		},
		focused: {
			description: "持ち主のコントロールがキーボードの焦点を持っています。",
		},
		disabled: {
			description: "持ち主のコントロールが使えません。",
		},
	},
	presets: {
		default: "既定",
		focused: "フォーカス",
		translucent: "半透明",
		disabled: "無効",
	},
};
