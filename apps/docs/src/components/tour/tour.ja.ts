// <tour> in ja. Keys follow tour.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ツアー",
	description: "ページを案内して回る仕組み。一つずつ立ち止まり、それが何のためのものかを札で伝える。",
	props: {
		steps: {
			description:
				"立ち寄り先。どこを指すかを CSS セレクタで、そこで何を言うかを文で書く。行き先のない立ち寄り先は窓の中央に出る。",
		},
		index: {
			description: "どの立ち寄り先を見せているか。0 から数える。",
		},
		open: {
			description: "ツアーが進行中。",
		},
		overlay: {
			description: "ページの残りを暗くし、指しているものの周りだけ切り抜く。",
		},
		spotlightPadding: {
			description: "切り抜きが対象からどれだけ外へ広がるか。ピクセル。",
		},
		dismissOnEscape: {
			description: "Escape でツアーを終える。",
		},
		backLabel: {
			description: "一つ戻るボタンの名前。",
		},
		nextLabel: {
			description: "一つ進むボタンの名前。",
		},
		doneLabel: {
			description: "最後の立ち寄り先で、そのボタンが何と出るか。",
		},
		skipLabel: {
			description: "途中で抜けるボタンの名前。",
		},
		skippable: {
			description: "途中で抜けるボタンを出すかどうか。",
		},
	},
	presets: {
		default: "既定",
		noOverlay: "暗くしない",
		wideSpotlight: "切り抜きを広く",
		noSkip: "抜けられない",
	},
	slots: {
		default: "立ち寄り先自身が文を持たないときに出す言葉。",
	},
	events: {
		start: "ツアーが始まった。",
		step: "別の立ち寄り先へ移った。詳細にどれか、何を指すかが入る。",
		end: "ツアーが終わった、または途中で抜けた。",
	},
	demo: {
		start: "案内してもらう",
		filtersTitle: "絞り込み",
		filters: "長い一覧を、探していたものだけに絞る。",
		saveTitle: "保存",
		save: "また使うとわかっている検索を取っておく。",
		shareTitle: "共有",
		share: "いま見ているものを誰かに送る。",
	},
};
