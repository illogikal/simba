// <close-button> in ja. Keys follow close-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "閉じるボタン",
	description:
		"ダイアログやトースト、アクションバーなどを閉じる十字のボタンです。文字を持たないため、代わりにラベルが読み上げられます。",
	props: {
		size: {
			description: "置かれる場所に合わせたボタンの大きさ。",
		},
		static: {
			description: "テーマの色では読めない、色地や写真の上のために色を固定します。",
		},
		disabled: {
			description: "ポインターでもキーボードでもボタンを使えなくします。",
		},
		label: {
			description: "読み上げ用の名前。ボタンは文字を表示しないので、スクリーンリーダーにはこれだけが伝わります。",
		},
	},
	presets: {
		default: "既定",
		small: "小",
		staticWhite: "暗い背景の上",
		staticBlack: "明るい背景の上",
		disabled: "無効",
	},
	events: {
		click: "ボタンが押されました。",
	},
};
