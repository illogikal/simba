// <progress-circle> in ja. Keys follow progress-circle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "プログレスサークル",
	description:
		"何かが読み込み中であること、または操作がどこまで進んだかを示します。期間が不明な場合は不確定、値(0〜100)がある場合はそれを表示します。",
	props: {
		staticWhite: {
			description: "テーマに関わらず白。画像や色付きの面の上の円向け。",
		},
		ownColor: {
			description: "リングの満ちた部分にページ独自の色。",
		},
		size: {
			description: "円のサイズ。",
		},
		color: {
			description:
				"色:Spectrum の灰色の上の青、または周囲の文字色を使う `current`(画像の上、色付きの背景、ボタンの中)。",
		},
		indeterminate: {
			description: "値を表示せずに回転します。`value` が設定されていない場合も同様です。",
		},
		value: {
			description: "0から100までの進行状況。期間が不明な場合は省略する(または `indeterminate` を設定する)。",
		},
		label: {
			description: "プログレスバーのアクセシブルな名前。",
		},
	},
	presets: {
		ownColor: "独自の色",
		default: "デフォルト",
		loadingIndeterminate: "読み込み中(不確定)",
		almostDone: "ほぼ完了",
		overAnImage: "画像の上",
	},
};
