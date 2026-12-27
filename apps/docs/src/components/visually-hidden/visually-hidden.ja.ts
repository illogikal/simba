// <visually-hidden> in ja. Keys follow visually-hidden.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "視覚的に非表示",
	description:
		"スクリーンリーダーは読み上げるが画面には出ない言葉。チェックボックス列の名前やアイコンの役割など。focusable にすると、スキップリンクのように Tab で到達したときに表示されます。",
	props: {
		focusable: {
			description: "中の何かがキーボードフォーカスを持つ間は表示されます。「本文へスキップ」リンクなど。",
		},
	},
	slots: {
		default: "隠す言葉やリンク。",
	},
	presets: {
		default: "隠れた言葉",
		skipLink: "スキップリンク",
	},
	demo: {
		note: "ここには何も見えませんが、スクリーンリーダーは「新着メッセージ 3 件」と読み上げます。",
		hidden: "新着メッセージ 3 件",
		tab: "Tab を押してください。下のリンクはフォーカスがある間だけ表示されます。",
		skip: "本文へスキップ",
	},
};
