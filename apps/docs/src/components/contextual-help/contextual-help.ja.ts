// <contextual-help> in ja. Keys follow contextual-help.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "コンテキストヘルプ",
	description:
		"フィールドや見出しの横に置く小さな控えめのボタンで、それについての短い説明と、必要なら詳細へのリンクを開きます。一、二文向けです。フォームや入力するものには専用の Popover を使います。",
	props: {
		icon: {
			description: "隣の要素について知っておくとよいことには情報、使い方にはヘルプ。",
		},
		heading: {
			description: "カードの上部のタイトル。スクリーンリーダー向けのカードの名前にもなります。",
		},
		body: {
			description: "見出しの下の文言。一、二文を超えるときは子要素で置き換えます。",
		},
		linkLabel: {
			description: "末尾のリンクの文言。詳しい説明のある場所へのリンクです。",
		},
		linkHref: {
			description: "そのリンクの行き先。両方あるときだけリンクが表示されます。",
		},
		placement: {
			description: "ボタンのどちら側にカードを開くか。",
		},
		alignment: {
			description: "その辺に沿ってカードをどこに揃えるか。",
		},
		label: {
			description: "スクリーンリーダー向けのボタンの名前。空のときはアイコンに応じて「情報」または「ヘルプ」。",
		},
		open: {
			description: "カードが表示されているかどうか。Escape キーか外側のクリックで閉じます。",
		},
	},
	presets: {
		default: "デフォルト",
		open: "表示",
		withLink: "リンク付き",
		above: "上",
	},
	events: {
		open: "カードが開いた、または閉じた。開いたときは detail が true です。",
	},
	slots: {
		default: "見出しの下の文言。body の代わりになります。",
	},
	demo: {
		label: "権限",
	},
};
