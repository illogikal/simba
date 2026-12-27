// <floating-action-button> in ja. Keys follow floating-action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "フローティングアクションボタン",
	description: "ページの上に浮かぶ丸いボタン。そこで主にしたい一つのこと――書く、追加する、通話を始める――のために置く。",
	props: {
		variant: {
			description: "ボタンの強さ。",
		},
		icon: {
			description: "載せるアイコン。",
		},
		label: {
			description: "アイコンが見えない読者に向けた、このボタンの働き。",
		},
		disabled: {
			description: "押せず、キーボードからも飛ばされる。",
		},
		size: {
			description: "ボタンと中のアイコンの大きさ。",
		},
	},
	presets: {
		default: "既定",
		secondary: "二次",
		disabled: "無効",
		danger: "危険",
		light: "画像の上",
		large: "大",
		small: "小",
	},
	events: {
		click: "ボタンが押された。",
	},
};
