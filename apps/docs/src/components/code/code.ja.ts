// <code> in ja. Keys follow code.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "コード",
	description: "名前、値、コードの一行を Spectrum のコード書体で。",
	props: {
		color: {
			description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-code-font-color フックを使います。",
		},
		inline: {
			description: "独立したブロックではなく、周りの文章の行の中に置きます。",
		},
		noMargin: {
			description: "Typography ブロックの中で Spectrum が上下に付ける余白をなくします。",
		},
		pre: {
			description: "改行と空白を保つコードブロック（<pre> の中）。",
		},
		text: {
			description: "タグに子要素がないときの文字。",
		},
		size: {
			description: "Spectrum のコードスケールでのサイズ(XS〜XL)。",
		},
		strong: {
			description: "Spectrum の strong 変種として強調します。",
		},
		emphasized: {
			description: "強調:ラテン文字では斜体、中国語・日本語・韓国語では太めになります。",
		},
	},
	presets: {
		block: "コードブロック",
		default: "既定",
		large: "大",
		strong: "強調(strong)",
	},
	slots: {
		default: "コード。",
	},
};
