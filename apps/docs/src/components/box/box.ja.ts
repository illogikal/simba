// <box> in ja. Keys follow box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Box",
	description:
		"ものを載せる面です。Spectrum の背景レイヤーのひとつで、内側に余白があり、たいてい枠線があります。見出しと操作が必要なら Card、くぼんだ枠なら Well を使います。",
	props: {
		layer: {
			description:
				"どの Spectrum の背景で塗るか。ページ（ベース）、その上のパネル（1）、さらにその上（2）、またはなし。",
		},
		padding: {
			description: "内側の余白。Spectrum の余白番号か CSS の余白値。",
		},
		bordered: {
			description: "Spectrum のカードと同じグレーの枠線。",
		},
		radius: {
			description: "角の丸み。",
		},
		label: {
			description: "中身の名前。スクリーンリーダーが移動できる領域の名前として読み上げられます。",
		},
	},
	slots: {
		default: "Box に入れる内容。",
	},
	presets: {
		default: "パネル",
		layer2: "パネルの上",
		elevated: "浮き上がり",
		region: "名前付き領域",
	},
	demo: {
		text: "Box の上には何でも置けます。",
	},
};
