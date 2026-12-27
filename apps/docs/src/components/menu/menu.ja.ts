// <menu> in ja. Keys follow menu.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "メニュー",
	description:
		"ボタンやピッカー、入力欄から開く行の一覧。することか、選ぶもの。一覧そのものだけで、開く場所や位置は、それを抱えている側のもの。",
	props: {
		label: {
			description: "メニュー全体の呼び名。読み上げのために。",
		},
		size: {
			description: "行と文字の大きさ。",
		},
		role: {
			description: "何のためのメニューか。すること、選ぶもの、あるいはその中の一区切り。",
		},
		selection: {
			description: "同時にいくつ選べるか。none は操作のメニューで、何も選ばれたままにならない。",
		},
		roving: {
			description: "矢印キーで行から行へ移る。焦点が別の場所にあるときは切る。",
		},
	},
	presets: {
		default: "既定",
		settings: "印を付ける設定",
		options: "選ぶ候補",
		large: "大",
	},
	slots: {
		default: "行。MenuItem、MenuSection、MenuDivider。",
	},
	events: {
		select: "行が選ばれた。値と文言付き。",
	},
	demo: {
		rename: "名前を変更",
		duplicate: "複製",
		export: "書き出し",
		exportKinds: "PNG、JPG、PDF",
		delete: "削除",
	},
};
