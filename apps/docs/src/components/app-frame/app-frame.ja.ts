// <app-frame> in ja. Keys follow app-frame.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アプリフレーム",
	description:
		"アプリの骨組み。ヘッダー、横のナビゲーション、ページ本体、必要ならサイドとフッター。それぞれスクリーンリーダーが期待するランドマークになります。ウィンドウではなくフレーム自身が狭くなると、ナビゲーションはメニューボタンで開くパネルになります。",
	props: {
		stickyHeader: {
			description: "ページをスクロールしてもヘッダーは上に、ナビゲーションは横に留まります。",
		},
		navWidth: {
			description: "ページ横のナビゲーションの幅。CSS の長さかピクセル数。",
		},
		asideWidth: {
			description: "サイドがあるときのその幅。",
		},
		narrowAt: {
			description:
				"この幅（フレーム自身の幅）を下回ると、ナビゲーションはメニューボタンで開くパネルになります。空なら切り替えません。",
		},
		navOpen: {
			description: "パネルが開いている（狭いときのみ）。",
		},
		contained: {
			description:
				"ウィンドウではなく親要素を満たします。ページ内に表示するアプリ向けで、パネルもフレームの上だけに出ます。",
		},
		navLabel: {
			description: "ナビゲーションの名前。ランドマーク名として読み上げられます。",
		},
		menuLabel: {
			description: "それを開くメニューボタンの名前。",
		},
	},
	presets: {
		default: "広い",
		narrow: "狭い",
		narrowOpen: "狭い・メニューを開く",
	},
	slots: {
		header: "上部に並べるもの。ブランドやアプリ全体の操作。",
		nav: "横のナビゲーション。たいてい SideNav。",
		default: "ページ本体。",
		aside: "ページの横に置くもの。詳細、ヘルプ、アクティビティ。",
		footer: "下部に置くもの。",
	},
	demo: {
		aside: "開いているメッセージの詳細",
		brand: "Simba メール",
		sections: "フォルダー",
		inbox: "受信トレイ",
		sent: "送信済み",
		drafts: "下書き",
		page: "ここにページが入ります。",
		footer: "フッター",
	},
};
