// <split-button> in ja. Keys follow split-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		acted: "保存しました",
		copy: "コピーを保存",
		template: "テンプレートとして保存",
		export: "PDF として書き出し",
	},
	name: "分割ボタン",
	description:
		"通常の操作を行うボタンと、その他の操作を開く小さなボタンをつないだもの。1 つに 2 つの役割を持たせず 2 つに分けます。主ボタンは操作を実行するもので、一覧を開くものではないからです。",
	props: {
		label: {
			description: "主ボタンの文字であり、その動作。",
		},
		icon: {
			description: "主ボタンの文字の前に描くワークフローアイコンの名前。",
		},
		variant: {
			description: "色と意味。ボタンと同じ一式です。",
		},
		treatment: {
			description: "塗りか枠線か。ボタンと同じです。",
		},
		size: {
			description: "両方のボタンの大きさ。",
		},
		side: {
			description: "シェブロンをどちら端に置くか。",
		},
		open: {
			description: "一覧が開いているか。",
		},
		disabled: {
			description: "どちらのボタンも押せません。",
		},
		actionDisabled: {
			description: "主ボタンだけを無効にし、一覧は使えるままにします。既定の操作はないが選択肢は多い画面向け。",
		},
		menuLabel: {
			description: "シェブロン側のボタンの名前（スクリーンリーダー用）。",
		},
	},
	presets: {
		default: "デフォルト",
		secondary: "セカンダリ（枠線）",
		left: "シェブロンを左に",
		actionOff: "主ボタンを無効",
		disabled: "無効",
	},
	slots: {
		default: "シェブロンが開く中身。Menu でも、それ以外でも。",
	},
	events: {
		action: "主ボタンが押された。",
		select: "一覧の行が選ばれた（選択後、一覧は閉じます）。",
		open: "一覧が開いた、または閉じた。",
	},
};
