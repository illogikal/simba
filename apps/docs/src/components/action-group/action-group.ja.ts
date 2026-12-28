// <action-group> in ja. Keys follow action-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アクショングループ",
	description:
		"ひとまとまりのアクションボタンの行、または列です。ボタンは子要素で、状態はそれぞれが持ちます。グループは並べ方を決め、全体に名前を与え、矢印キーでの移動を受け持ちます。",
	props: {
		emphasized: {
			description:
				"グループ内のすべてのボタンが、それぞれに `emphasized` があるかのように、選択状態をアクセントカラーで表示します。",
		},
		static: {
			description:
				"グループ内のすべてのボタンを Spectrum の静的な白または黒にします。写真や色付きのバナーの上のツールバー向け。独自の `static` を持つボタンはそれを保ちます。",
		},
		iconOnly: {
			description: "すべてのボタンがアイコンだけを表示します。ラベルはアクセシブルな名前として残ります。",
		},
		disabled: {
			description: "グループ内のすべてのボタンを一度に無効にします。",
		},
		label: {
			description: "グループの読み上げ用の名前。アイコンだけのツールバーは、これがないと何も名乗れません。",
		},
		size: {
			description: "グループの間隔の大きさ。ボタンにも同じ大きさを与えてください。",
		},
		role: {
			description: "ツールバーは何かを操作する一組の部品で、矢印キーに応じます。グループは単なる入れ物です。",
		},
		vertical: {
			description: "ボタンを行ではなく列に積みます。",
		},
		compact: {
			description: "ボタンを隙間なくつなげ、ひとつの輪郭にまとめます。",
		},
		quiet: {
			description: "ポインターが乗るまでボタンの背景を省きます。",
		},
		justified: {
			description: "ボタンを伸ばして行いっぱいに広げます。",
		},
		showLabels: {
			description:
				"アイコンに加えてボタンの文字も見せます。グループのプロパティではなく、この実演のための切り替えです。実際は各ボタンが `hideLabel` で決めます。",
		},
		tooltips: {
			description:
				"アイコンだけのボタンは、ホバーやフォーカスでラベルをツールチップに表示します。ページが独自のツールチップを付ける場合はオフにします。",
		},
		overflow: {
			description:
				"ボタンが入りきらない行は、折り返さずに末尾のボタンから「その他」メニューにまとめます。オンの間、デモは幅 200px に制限されます。",
		},
		moreLabel: {
			description: "「その他」メニューの名前。空の場合は simba の既定の語（ページの言語）。",
		},
	},
	presets: {
		default: "既定",
		compact: "コンパクト",
		quiet: "控えめ",
		vertical: "縦",
		justified: "均等割り",
		withText: "文字あり",
		withTextCompact: "文字あり・コンパクト",
		overflow: "「その他」にまとめる",
	},
	demo: {
		bold: "太字",
		italic: "斜体",
		underline: "下線",
	},
	slots: {
		default: "グループのボタン。それぞれに `item` を付けます。",
	},
};
