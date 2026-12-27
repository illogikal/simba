// <cycle-button> in ja. Keys follow cycle-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "切り替えボタン",
	description: "押すたびに短い状態の並びを一つずつ進むボタン。再生と一時停止、グリッドとリスト、オンとオフ。",
	props: {
		states: {
			placeholder: "play,pause",
			description: "進んでいく状態。コンマ区切り。",
		},
		icons: {
			placeholder: "Play,Pause",
			description: "各状態のアイコン。同じ順番で。",
		},
		labels: {
			placeholder: "Play,Pause",
			description: "各状態の呼び名。なければ状態名を使います。",
		},
		index: {
			description: "いまどの状態か。",
		},
		size: {
			description: "ボタンの大きさ。",
		},
		quiet: {
			description: "ホバーするまで背景を出しません。既定で有効です。",
		},
		emphasized: {
			description: "灰色ではなくアクセント色で描きます。",
		},
		hideLabel: {
			description: "アイコンだけを見せ、名前はスクリーンリーダーに残します。",
		},
		disabled: {
			description: "押せなくなり、キーボードも飛ばします。",
		},
		indeterminate: {
			description: "どちらでもない状態。切り替える対象が半分だけのときに出す横線で、次に押すと確定します。",
		},
		variant: {
			description:
				"色つきは状態を意味として読みます。最初は緑、最後は赤、半分のあいだは黄色。控えめなボタンではアイコンと文字に色がつきます。",
		},
	},
	presets: {
		default: "既定",
		play: "再生と一時停止",
		views: "3 つの表示",
		emphasized: "強調",
		colored: "状態に応じた色",
		coloredQuiet: "色つき・控えめ・ラベルあり",
		mixed: "半分だけ",
	},
	events: {
		change: "ボタンが次に進みました。detail に状態、その番号、呼び名が入ります。",
	},
};
