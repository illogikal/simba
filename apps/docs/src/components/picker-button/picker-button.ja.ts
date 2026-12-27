// <picker-button> in ja. Keys follow picker-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ピッカーボタン",
	description:
		"フィールドの端にある小さなボタン。コンボボックスのリスト、日付ピッカーのカレンダー、ピッカーのメニューなど、そのフィールドが選ぶ対象を開きます。",
	props: {
		size: {
			description: "ボタンの大きさ。つながるフィールドに合わせます。",
		},
		position: {
			description: "フィールドのどちらの端につなぐか。単独の場合はボタン単体で、四隅すべてが丸くなります。",
		},
		icon: {
			description:
				"中の記号。chevron と calendar はコンポーネントが描画し、それ以外は読み込むワークフローアイコンの名前です。",
		},
		label: {
			description: "記号の横に置く文字。フィールドの端ではなく、それ自体がピッカーであるボタン向け。",
		},
		quiet: {
			description: "ポインターが載るまで枠も背景も描きません。",
		},
		rounded: {
			description: "四隅すべてを丸くします。何にもつながないボタン向け。",
		},
		open: {
			description: "開く対象が表示されているか。押された状態で描画します。",
		},
		invalid: {
			description: "属するフィールドに問題があります。",
		},
		disabled: {
			description: "押せません。",
		},
		focusable: {
			description:
				"ボタンがキーボードを受け取ります。フィールド内ではオフにし、フィールドが受け取って矢印キーでリストを開きます。",
		},
	},
	presets: {
		default: "デフォルト",
		calendar: "カレンダー記号",
		withLabel: "文字つき",
		quietOpen: "静かで開いた状態",
	},
	events: {
		click: "ボタンが押された。",
	},
};
