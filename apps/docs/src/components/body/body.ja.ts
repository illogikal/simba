// <body> in ja. Keys follow body.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "本文",
	description: "Spectrum の文字スケールでの本文。段落、説明、メッセージなどに。",
	props: {
		color: {
			description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-body-font-color フックを使います。",
		},
		inline: {
			description: "独立したブロックではなく、周りの文章の行の中に置きます。",
		},
		noMargin: {
			description: "Typography ブロックの中で Spectrum が上下に付ける余白をなくします。",
		},
		text: {
			description: "タグに子要素がないときの文字。",
		},
		size: {
			description: "Spectrum の本文スケールでのサイズ(XS〜XXXL)。",
		},
		serif: {
			description: "Spectrum のサンセリフではなくセリフ体で組みます。",
		},
		strong: {
			description: "Spectrum の strong 変種として強調します。",
		},
		emphasized: {
			description: "強調:ラテン文字では斜体、中国語・日本語・韓国語では太めになります。",
		},
	},
	presets: {
		default: "既定",
		large: "大",
		serif: "セリフ",
		strong: "強調(strong)",
		emphasized: "強調",
	},
	slots: {
		default: "段落の文字。",
	},
};
