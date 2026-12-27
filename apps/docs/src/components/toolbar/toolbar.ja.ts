// <toolbar> in ja. Keys follow toolbar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ツールバー",
	description:
		"キーボードでは 1 つの停止点として扱う操作の並び。Tab で最後に使った操作に入り、矢印キーで移動し、Tab で抜けます。テキスト入力欄では矢印キーは入力欄のものです。",
	props: {
		size: {
			description: "中の操作の共通サイズ。サイズを指定していない操作がこのサイズになります。Auto ならそのまま。",
		},
		overflow: {
			description:
				"収まらないボタンを、次の行ではなく末尾の「その他」メニューに入れます。移るのはボタンだけで、ピッカーや検索はそのままです。",
		},
		moreLabel: {
			description: "「その他」メニューのボタン名。",
		},
		label: {
			description: "操作の用途。ツールバーの名前として読み上げられます。ページに複数あるときは必須です。",
		},
		wrap: {
			description: "収まらない操作は切れずに次の行に回ります。",
		},
		gap: {
			description: "操作間の余白。Spectrum の余白番号か CSS の値。",
		},
		plainTabbing: {
			description: "矢印キー移動をやめ、すべての操作を個別の Tab 停止点にします。",
		},
		shortcuts: {
			description:
				"ツールバーがある間、ページのどこからでも操作を押すキー：mod+s=Save、1行に1つかカンマ区切り。右側は操作の data-action、id、またはラベル。mod は Mac では ⌘、それ以外では Ctrl。テキスト欄に入力中は動きません。",
		},
	},
	presets: {
		small: "小さい操作",
		overflow: "その他メニュー",
		default: "矢印キー",
		plainTabbing: "操作ごとに Tab",
		shortcuts: "キーボードショートカット",
	},
	slots: {
		default: "並び順どおりの操作。",
	},
	demo: {
		bold: "太字",
		italic: "斜体",
		underline: "下線",
		style: "スタイル",
		body: "本文",
		heading: "見出し",
		find: "検索",
		text: "サンプルテキスト",
		sample: "上の太字・斜体・下線を押すと、この文字が変わります。",
	},
};
