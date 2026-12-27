// <spacer> in ja. Keys follow spacer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Spacer",
	description:
		"Flex の中の余白。残りすべてを取って後続を反対端へ押し出すか、決まった量を取ります。スクリーンリーダーは読み飛ばします。",
	props: {
		size: {
			description: "空なら残りすべて。指定すればその量だけ。Spectrum の余白番号か CSS の値。",
		},
	},
	presets: {
		default: "残りすべて",
		fixed: "決まった量",
	},
};
