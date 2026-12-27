// <modal> in ja. Keys follow modal.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "モーダル",
	description:
		"暗くしたページの上に出る箱。中身は自由。ダイアログは見出しとボタンのある箱で、これは自前の中身を入れる器。",
	props: {
		open: {
			description: "箱が出ているかどうか。",
		},
		size: {
			description: "窓のどれだけを占めるか。最後の二つは窓いっぱい。",
		},
		label: {
			description: "箱の呼び名。読み上げのために。",
		},
		dismissable: {
			description: "暗い部分を押すと閉じる。",
		},
		dismissOnEscape: {
			description: "Escape で閉じる。必ず答えさせたいときは切る。",
		},
		responsive: {
			description: "電話ほどの窓では、中央に浮かべず画面いっぱいにする。",
		},
	},
	presets: {
		cannotEscape: "Escape では閉じない",
		default: "既定",
		large: "大、閉じられる",
		fullscreen: "窓いっぱい",
	},
	slots: {
		default: "箱に入れるもの。",
	},
	events: {
		close: "箱が消えた。Escape、外側の押下、または指示によって。",
	},
	demo: {
		open: "開く",
		close: "閉じる",
		heading: "プランを選ぶ",
		text: "Standard のすべてに、ご要望のものを加えて。",
	},
};
