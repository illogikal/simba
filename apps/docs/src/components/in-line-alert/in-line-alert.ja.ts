// <in-line-alert> in ja. Keys follow in-line-alert.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "インラインアラート",
	description: "ページの中、関わりのある場所に置く囲み。ダイアログのように上に重ねず、トーストのように隅にも出さない。",
	props: {
		ownColor: {
			description: "バリアントの色に代えて、枠線とアイコンにページ独自の色。",
		},
		footerButtons: {
			description: "消すボタンの代わりに、自前のボタンを二つ文言の下に置く。",
		},
		header: {
			description: "上に置く太字の一行。",
		},
		content: {
			description: "伝えたい内容。",
		},
		variant: {
			description: "何についてか。知らせ、うまくいったこと、気をつけること、うまくいかなかったこと。",
		},
		live: {
			description: "読み上げへの伝え方。最初からページにあるものは none のままでよい。",
		},
		dismissible: {
			description: "文言の下に、このアラートを消すボタンを描く。",
		},
		dismissLabel: {
			description: "そのボタンの名前。",
		},
		dismissed: {
			description: "すでに消されていて、何も描いていない。",
		},
	},
	presets: {
		ownColor: "独自の色",
		buttonsOfYourOwn: "自前のボタン",
		default: "既定",
		positive: "うまくいった",
		negative: "うまくいかなかった",
		notice: "知っておくこと",
		dismissible: "消せる",
	},
	demo: {
		later: "あとで",
		plans: "プランを見る",
	},
	slots: {
		default: "`content` で渡さないときの内容。",
		header: "`header` で渡さないときの上の行。",
		footer: "消すボタンに代わる、自前のボタン。",
	},
	events: {
		dismiss: "ボタンでアラートが消された。",
	},
};
