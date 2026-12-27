// <gallery-card> in ja. Keys follow gallery-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ギャラリーカード",
	description: "ほとんどが絵でできたカード。写真やテンプレート、表紙を並べる壁のために。",
	props: {
		title: {
			description: "絵の下に置くカードの名前。",
		},
		subtitle: {
			description: "名前の下の二行目。",
		},
		description: {
			description: "絵が何を写しているかの一言二言。",
		},
		coverPhoto: {
			description: "カードの大部分を占める絵。",
		},
		ratio: {
			description: "絵の幅に対する高さ。CSS の比で書きます。",
		},
		selection: {
			description: "選択の見せ方。角のチェック、順番の数字、全体の色づけ、または何もなし。",
		},
		selected: {
			description: "カードが選ばれている。",
		},
		order: {
			description: "順番付きの選択での、このカードの順番。0 だと輪のままです。",
		},
	},
	presets: {
		default: "既定",
		wide: "横長",
		ordered: "番号付き",
		checkbox: "チェックで選択",
	},
	slots: {
		preview: "カバー写真の代わりの絵。",
		actions: "タイトル脇のボタン。",
		default: "本文の下に置くその他。",
	},
};
