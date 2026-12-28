// <icon> in ja. Keys follow icon.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アイコン",
	description:
		"名前で指定するSpectrumワークフローアイコンで、現在のテキストカラーで描画されます。それ自体が意味を持つ場合はラベルを付け、隣接するテキストがすでに同じことを示している場合はラベルを空にしてください。",
	props: {
		iconSet: {
			description:
				"名前がどの種類のアイコンか。アイコンパックのワークフローアイコンか、Spectrum の UI アイコン（Chevron100 など、大きさが名前に含まれるもの）かを選びます。",
		},
		fill: {
			description: "アイコンを描く色。任意の CSS カラーで指定します。空なら周りのテキストの色になります。",
		},
		name: {
			description:
				"アイコンの名前。ワークフローアイコンはそのまま（`Edit`、`Star`）、ほかのセットはパック名を前に付けます：Spectrum の UI アイコンは `ui:ChevronDown100`、`lucide:rocket`、`flags:jp`。欄のライブラリメニューでセットを選び、一覧に各アイコンが表示されます。",
		},
		size: {
			description: "Spectrumアイコンのサイズ。",
		},
		label: {
			description: "アクセシブルな名前。空にすると、アイコンは装飾用としてスクリーンリーダーから隠されます。",
			placeholder: "例: Favorite",
		},
		flipRtl: {
			description:
				"右から左のページでアイコンを反転します(矢印など、方向に依存するアイコン用)。左から右のページでは何も変わりません。確かめるにはページ上部の方向を RTL にしてください。",
		},
	},
	presets: {
		filled: "独自の色",
		uiIcon: "UI アイコン",
		default: "デフォルト",
		largeLabelled: "大、ラベル付き",
		directionAware: "方向対応",
		small: "小",
		lucide: "Lucide から",
		tabler: "Tabler から",
		phosphor: "Phosphor から、デュオトーン",
		spinner: "アニメーションのスピナー",
	},
};
