// <counter> in ja. Keys follow counter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カウンター",
	description:
		"数字をいきなり表示するのではなく、その値まで数え上げます。ダッシュボードの指標や、ページの主役になる一つの数字のために。",
	props: {
		value: {
			description: "数え上げる先の数。もう一度設定すると、いまの数から続けて数えます。",
		},
		from: {
			description: "数え始める数。数え直すときもここに戻ります。",
		},
		shown: {
			description: "いま数えている途中の数。タグが毎フレーム書き込みます。",
		},
		duration: {
			description: "数え上げにかける時間（ミリ秒）。0 なら一気に値になります。",
		},
		decimals: {
			description: "小数点以下を何桁数えて見せるか。",
		},
		format: {
			description: "数字の書き方。そのまま、通貨、パーセント、短縮形。",
		},
		currency: {
			description: "数字が金額のときの通貨コード（3 文字）。",
		},
		locale: {
			placeholder: "ja-JP",
			description: "数字を書く言語。空なら読み手の言語。",
		},
		prefix: {
			description: "数字の前に置く文字。",
		},
		suffix: {
			description: "数字の後ろに置く文字。",
		},
		counting: {
			description: "数えている間、カウンター自身が立てます。",
		},
	},
	presets: {
		default: "既定",
		money: "金額",
		compact: "短縮形",
		slow: "ゆっくり、語つき",
	},
	events: {
		complete: "数え上げが値に届きました。detail に値が入ります。",
	},
};
