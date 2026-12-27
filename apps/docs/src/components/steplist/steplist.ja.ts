// <steplist> in ja. Keys follow steplist.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ステップリスト",
	description:
		"購入手続きやウィザード、分割されたフォームなどで、どこまで進んだかを示します。現在のステップより前は完了、後ろはこれからとして描かれます。",
	props: {
		steps: {
			description: "ステップ。1 行に 1 つ、またはカンマ区切り。末尾に `!` を付けると、そのステップには飛べません。",
		},
		at: {
			description: "現在のステップ（0 から数えます）。",
		},
		showLabels: {
			description: "各マーカーの下の文字。オフにしてもスクリーンリーダーとツールチップには残ります。",
		},
		interactive: {
			description: "ステップに飛べるようにし、各マーカーをボタンにします。",
		},
		small: {
			description: "マーカーを小さく、間隔を詰めます。別のものの一部として置く場合に。",
		},
		tooltip: {
			description: "ラベルなしで描くとき、ホバーでそのステップの文字を表示します。",
		},
		label: {
			description: "リスト全体が何のためのものか。名前として読み上げられます。",
		},
	},
	presets: {
		default: "デフォルト",
		interactive: "飛べるステップ",
		markersOnly: "マーカーのみ",
		small: "小",
	},
	events: {
		change: "別のステップに移動した（番号と文字つき）。",
	},
};
