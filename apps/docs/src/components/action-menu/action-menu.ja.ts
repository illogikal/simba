// <action-menu> in ja. Keys follow action-menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アクションメニュー",
	description: "押すと短い操作の一覧が開くボタンです。行は子要素で、選ぶとどれを選んだかが伝わり、メニューは閉じます。",
	props: {
		placement: {
			description: "メニューがボタンのどちら側に開くか。余白がないときは反対側に移ります。",
		},
		tip: {
			description: "ボタンを指す小さな三角形をメニューに付けます。",
		},
		size: {
			description: "ボタンと行の大きさ。",
		},
		label: {
			description: "ボタンの用途。アイコンだけで文字がないため、これがないと何も伝わりません。",
		},
		icon: {
			description: "ボタンのアイコン。アクションメニューはたいてい三点を使います。",
		},
		alignment: {
			description: "メニューをボタンのどちらの端に合わせるか。",
		},
		quiet: {
			description: "ポインターが乗るまでボタンの背景を消します。",
		},
		disabled: {
			description: "ボタンを押せず、メニューも開けません。",
		},
		open: {
			description: "メニューが出ているかどうか。ほかの方法で閉じてもここに戻ります。",
		},
	},
	presets: {
		default: "既定",
		open: "開いた状態",
		quiet: "控えめ",
		disabled: "無効",
		tip: "先端付き",
	},
	demo: {
		rename: "名前を変更",
		duplicate: "複製",
		sortName: "名前順で並べ替え",
		sortDate: "日付順で並べ替え",
		rulers: "ルーラーを表示",
		delete: "削除",
	},
	slots: {
		default: "行。`<ActionMenuItem>` の子要素として書きます。",
	},
};
