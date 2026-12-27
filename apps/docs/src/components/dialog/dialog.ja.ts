// <dialog> in ja. Keys follow dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ダイアログ",
	description: "答えを待つためにページの上へ重ねる窓。確認、入力、何よりも先に読んでほしい警告に使う。",
	props: {
		open: {
			description: "ダイアログが見えている。",
		},
		size: {
			description: "ダイアログの幅。窓いっぱいまで広げられる。",
		},
		heading: {
			description: "上端の行。何を尋ねているかを示す。",
		},
		header: {
			description: "見出しの横に並ぶ二行目。手順や日付を置く。",
		},
		content: {
			description: "ダイアログの本文。",
		},
		footer: {
			description: "下端の行。ボタンの横に置く。",
		},
		dismissable: {
			description:
				"閉じる十字を出し、ダイアログの外を押すと閉じられるようにする。buttons スロットのボタンも表示されたまま。",
		},
		divider: {
			description: "見出しの下に区切り線を引く。",
		},
		modal: {
			description: "ページを暗くし、答えが出るまでキーボードをダイアログの中に留める。",
		},
		dismissOnEscape: {
			description: "Escape キーでダイアログを閉じる。",
		},
		label: {
			description: "見出しが見えない読者に向けた、このダイアログの用途。",
		},
		closeLabel: {
			description: "閉じる十字の名前。",
		},
	},
	presets: {
		default: "既定",
		dismissable: "閉じる十字あり",
		small: "小",
		takeover: "窓いっぱい",
	},
	slots: {
		default: "ダイアログの本文。",
		hero: "見出しの上に横幅いっぱいで置く画像。",
		buttons: "右下のボタン。",
	},
	events: {
		close: "ダイアログが閉じた。詳細に、何によって閉じたかが入る。",
	},
	demo: {
		open: "ダイアログを出す",
		cancel: "取り消す",
		confirm: "決定",
	},
};
