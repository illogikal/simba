// <status-light> in ja. Keys follow status-light.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ステータスライト",
	description:
		"色付きの点と、その横の文字。ビルド、サービス、ドキュメントなどの状態を表します。状態を伝えるのは文字で、色はそれを繰り返すだけです。",
	props: {
		ownColor: {
			description: "バリアントの色に代えて、ドットにページ独自の色。状態を伝えるのは引き続き文字です。",
		},
		label: {
			description: "状態を表す文字。これがないと、緑と赤を見分けられない人には何も伝わりません。",
		},
		variant: {
			description: "色と意味。最初の 6 つは意味として読まれ、残りは種類を見分けるための色です。",
		},
		size: {
			description: "点と文字の大きさ。",
		},
		disabled: {
			description: "対象が動いていないことを示します。",
		},
		live: {
			description: "状態が変わったら読み上げます。ページの一部として置くだけの場合はオフにします。",
		},
	},
	presets: {
		ownColor: "独自の色",
		default: "デフォルト",
		positive: "ポジティブ",
		notice: "注意",
		negative: "ネガティブ",
		color: "用意された色",
		disabled: "無効",
	},
	slots: {
		default: "`label` プロパティの代わりに表示する文字。",
	},
};
