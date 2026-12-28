// <coach-mark> in ja. Keys follow coach-mark.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "コーチマーク",
	description:
		"製品ツアーが立ち寄るカード。見出し、画像、ページ上の一つのことについての短い説明、そしてツアーを進めるボタンが入ります。",
	props: {
		title: {
			description: "見出し。この立ち寄り先が扱う一つのこと。",
		},
		step: {
			description: "何番目の立ち寄り先か。総数と一緒のときだけ表示されます。",
		},
		steps: {
			description: "立ち寄り先の総数。現在位置と一緒のときだけ表示されます。",
		},
		image: {
			description: "文章の上に置く画像か短い動画の URL。",
		},
		imageAlt: {
			description: "画像が何を写しているか。見られない人のための説明。",
		},
		mobile: {
			description: "狭い配置。ボタンが広がり、メニューが移ります。Spectrum が携帯で描く形です。",
		},
		open: {
			description: "カードが出ているかどうか。ツアーがその立ち寄り先に来ると現れ、離れると消えます。",
		},
		placement: {
			description:
				"アンカー（説明する要素）がある場合、カードをその要素のどちら側に置くか。余白がなければ反対側に移ります。",
		},
		anchored: {
			description:
				"ツアーのようにコーチインジケーターを指します。カードはその横の最上位レイヤーに表示されます。マーク自体のプロパティではありません。コードでは要素を anchor として渡します。",
		},
	},
	presets: {
		default: "既定",
		withImage: "画像つき",
		alone: "単独",
		mobile: "狭い配置",
		shut: "閉じた状態",
		pointing: "何かを指す",
	},
	slots: {
		menu: "見出しの横のメニュー。ツアーをやめる、または飛ばすため。",
		footer: "ツアーを進めるボタン。",
		default: "この立ち寄り先が伝える内容。",
	},
	demo: {
		body: "長い一覧を、探していたものだけに絞り込めます。",
		previous: "前へ",
		next: "次へ",
		show: "ヒントを表示",
		hide: "ヒントを隠す",
	},
};
