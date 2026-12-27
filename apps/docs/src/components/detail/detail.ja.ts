// <detail> in ja. Keys follow detail.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "詳細",
	description: "Spectrum の小さな大文字。グループの上のラベルや、いつ起きたかの表示に。",
	props: {
		color: {
			description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-detail-font-color フックを使います。",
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
			description: "Spectrum の詳細スケールでのサイズ(S〜XL)。",
		},
		light: {
			description: "詳細用の Spectrum の細めの太さ。",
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
		light: "細字",
		serif: "セリフ",
	},
	slots: {
		default: "詳細の文字。",
	},
};
