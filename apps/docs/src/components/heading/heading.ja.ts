// <heading> in ja. Keys follow heading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "見出し",
	description:
		"ページやセクションの見出し。Spectrum の文字スケールに沿います。アウトラインのレベルは、指定がなければサイズから決まります。",
	props: {
		color: {
			description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-heading-font-color フックを使います。",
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
			description: "Spectrum の見出しスケールでのサイズ(XXS〜XXXL)。",
		},
		weight: {
			description: "Spectrum の太字または細字。既定はそのままの太さ。",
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
		level: {
			description:
				"ページのアウトラインでの見出しレベル(1〜6)。0 ならサイズから決まります(XL 以上は 1、L は 2、M は 3 など)。",
		},
	},
	presets: {
		default: "既定",
		large: "大",
		heavy: "太字",
		light: "細字",
		serif: "セリフ",
		emphasized: "強調",
	},
	slots: {
		default: "見出しの文字。",
	},
};
