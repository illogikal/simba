// <well> in ja. Keys follow well.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ウェル",
	description: "周囲のページから何かを控えめに区切る枠。コード例、プレビュー、プレーヤーなどに。",
	props: {
		padding: {
			description: "枠が中身の周りに取る余白。なしは、中身が自前の余白を持つ場合に。",
		},
		label: {
			description: "枠の中身が何か。名前付きの領域として読み上げられます。空なら枠は装飾のままです。",
		},
	},
	presets: {
		default: "既定",
		noPadding: "余白なし",
		region: "名前付きの領域",
	},
	slots: {
		default: "ウェルが囲むもの。",
	},
	demo: {
		text: "ウェルには何でも入ります。コード例、プレビュー、プレーヤーなど。",
	},
};
