// <accordion> in ja. Keys follow accordion.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アコーディオン",
	description:
		"押すと中身が開く見出しを積み重ねたものです。各区画は子要素で、開いているかどうかはそれぞれが覚えています。",
	props: {
		size: {
			description: "見出しの大きさと、それが取る余白。",
		},
		density: {
			description: "見出しが取る余白の量。regular が Spectrum 本来の値です。",
		},
		single: {
			description: "ひとつ開くと他が閉じます。順に読んでいく一覧に。",
		},
		disabled: {
			description: "すべての区画を使えなくします。区画ごとに無効にもできます。",
		},
	},
	presets: {
		default: "既定",
		single: "ひとつずつ",
		compact: "コンパクト",
		spacious: "ゆったり",
		disabled: "無効",
	},
	demo: {
		shippingLabel: "配送",
		shipping: "三日でお届け。レジでお申し出いただければ翌日にも。",
		returnsLabel: "返品",
		returns: "三十日以内、理由は問いません。箱に入れてお戻しください。",
		warrantyLabel: "保証",
		warranty: "発送日から二年間、部品と作業を含みます。",
	},
	slots: {
		default: "`<AccordionItem>` の子要素としての各区画。",
	},
};
