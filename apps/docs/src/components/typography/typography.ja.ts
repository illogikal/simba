// <typography> in ja. Keys follow typography.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "タイポグラフィ",
	description:
		"見出し、段落、詳細、コードを Spectrum の間隔で並べるブロックです。ここの設定は 4 つのタグすべてに同時にかかり、それぞれが持つものだけを使います。コードには各タグがそのまま書かれます。",
	props: {
		lang: {
			description:
				"中の文章の言語。Spectrum は中国語・日本語・韓国語を CJK 書体とサイズで、アラビア語とヘブライ語をそれぞれの書体で組みます。空ならページに従います。このフィールドはこのドキュメントの言語を候補に出します。どの言語コードも入力できます。",
		},
		parts: {
			description:
				"4 つのうちどれを表示するか：詳細・見出し・本文・コードをそれぞれオン・オフでき、最初は 4 つすべてオンです。",
		},
		text: {
			description: "各タグに表示する文言。空のときはそれぞれ独自の文言。",
		},
		size: {
			description: "4 つすべてのサイズ。そのサイズがないタグは最も近いものを使います。",
		},
		color: {
			description: "4 つすべての文言の色。各タグの font-color フックを使います。",
		},
		serif: {
			description: "Spectrum のセリフ体（Code 以外）。",
		},
		emphasized: {
			description: "強調：ラテン文字では斜体。",
		},
		strong: {
			description: "太字：より重いウェイト。",
		},
		light: {
			description: "見出しと詳細の細いウェイト。本文とコードにはありません。",
		},
		inline: {
			description: "それぞれを周りの文章の行の中に置きます。",
		},
		pre: {
			description: "改行を保つブロックとしてのコード。",
		},
		noMargin: {
			description: "ブロック内の間隔をなくします。",
		},
	},
	presets: {
		default: "デフォルト",
		large: "特大",
		serif: "セリフ体",
		colored: "アクセントカラー、太字",
		inline: "インライン、余白なし",
		japanese: "日本語",
	},
	slots: {
		default: "見出し、本文、詳細、コード。",
	},
	demo: {
		detail: "アカウント",
		heading: "請求と請求書",
		body: "プランは毎月 1 日に更新されます。いつでも変更または停止できます。",
		code: "plan.renew()  # 毎月1日",
	},
};
