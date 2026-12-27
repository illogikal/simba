// <drawer> in ja. Keys follow drawer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ドロワー",
	description: "窓の端から滑り出てくる面。ページの上ではなく横に置きたい設定や詳細に使う。",
	props: {
		open: {
			description: "ドロワーが見えている。",
		},
		side: {
			description: "どの端から出てくるか。先頭側と末尾側は読む向きに従う。",
		},
		size: {
			description: "端からどこまで入り込むか。",
		},
		heading: {
			description: "上端の行。中身を示す。",
		},
		content: {
			description: "ドロワーの本文。",
		},
		dismissable: {
			description: "閉じる十字を出し、外を押すと閉じられるようにする。",
		},
		modal: {
			description: "ページを暗くし、閉じるまでキーボードをドロワーの中に留める。",
		},
		dismissOnEscape: {
			description: "Escape キーでドロワーを閉じる。",
		},
		label: {
			description: "見出しが見えない読者に向けた、このドロワーの用途。",
		},
		closeLabel: {
			description: "閉じる十字の名前。",
		},
	},
	presets: {
		default: "既定",
		start: "先頭側から",
		bottom: "下から",
		large: "大",
	},
	slots: {
		default: "ドロワーの中身。",
		footer: "下端の行。ボタンを置く。",
	},
	events: {
		close: "ドロワーが閉じた。詳細に、何によって閉じたかが入る。",
	},
	demo: {
		open: "ドロワーを出す",
		done: "完了",
	},
};
