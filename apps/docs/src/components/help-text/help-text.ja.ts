// <help-text> in ja. Keys follow help-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ヘルプテキスト",
	description: "入力欄の下に置く一文。何を書けばよいか、あるいは書かれたものの何が違うかを伝える。",
	props: {
		label: {
			description: "表示する文言。",
		},
		variant: {
			description: "助言なら灰色、誤りなら赤。",
		},
		size: {
			description: "上の入力欄に合わせた文字の大きさ。",
		},
		icon: {
			description: "文言の前に警告の印を置く。赤のときだけ。",
		},
		disabled: {
			description: "灰色にする。入力欄が使えないとき。",
		},
	},
	presets: {
		default: "既定",
		error: "誤りの説明",
		large: "大",
		disabled: "無効",
	},
	slots: {
		default: "`label` で渡さないときの文言。",
	},
};
