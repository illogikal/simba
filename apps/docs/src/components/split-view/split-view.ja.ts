// <split-view> in ja. Keys follow split-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		pane1: "ナビゲーション",
		pane2: "コンテンツ",
		pane3: "詳細",
		pane4: "メモ",
	},
	name: "分割ビュー",
	description:
		"2〜4 つのペインと、その各組の間のバーで場所を分け合います。作業している側に窓を広く割り当てるため、読み手はバーをドラッグします。",
	props: {
		split: {
			description: "1 つ目のペインが占める割合（パーセント）。",
		},
		min: {
			description: "1 つ目のペインに与えられる最小量。",
		},
		max: {
			description: "1 つ目のペインに与えられる最大量。",
		},
		vertical: {
			description: "横並びではなく上下に並べます。",
		},
		resizable: {
			description: "バーをドラッグできます。オフならペインの間の線にすぎません。",
		},
		collapsible: {
			description:
				"バーのどちら側のペインも完全にたためます。バーをそのペインの最小量より先へドラッグするか、Enter を押します。たためるのは 2 つのときで、3 つや 4 つでは大きさは変わってもたたまれません。",
		},
		collapsed: {
			description: "ペインがたたまれている。",
		},
		collapsedSide: {
			description: "どちらのペインがたたまれているか（バーの手前か、その先か）。",
		},
		sizes: {
			description:
				"ペインごとの割合（3 つまたは 4 つのとき）。空なら場所を等分し、2 つのときは代わりに分割位置を使います。",
		},
		gripper: {
			description: "バーにつまみを描き、つかめるものだと分かるようにします。",
		},
		panes: {
			description: "このデモが見せるペインの数。ビュー自体は渡された子要素を数えます。",
		},
		label: {
			description: "バーの名前（スクリーンリーダー用）。",
		},
		step: {
			description: "矢印キー 1 回でバーが動く量。",
		},
		disabled: {
			description: "バーを動かせません。",
		},
	},
	presets: {
		default: "デフォルト",
		plain: "つまみなし",
		vertical: "上下に並べる",
		collapsible: "たためる 1 つ目のペイン",
		fixed: "固定",
		three: "3 つのペイン",
		four: "4 つのペイン",
	},
	slots: {
		default: "ペイン（順番どおり）。各組の間にバーが現れ、最大 4 つまで。",
	},
	events: {
		input: "バーが動いている（現在位置つき）。",
		change: "バーを離した（確定位置と、ペインがたたまれているかどうかつき）。",
	},
};
