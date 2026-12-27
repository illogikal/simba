// <side-nav> in ja. Keys follow side-nav.en.ts; tools/docs-registry.ts assembles them.
export default {
	demo: {
		overview: "概要",
		reports: "レポート",
		settings: "設定",
		recent: "最近",
		all: "すべて",
		daily: "日次",
		weekly: "週次",
	},
	name: "サイドナビゲーション",
	description:
		"アプリの横に並ぶページの一覧。各行は子要素として書き、ページへのリンク、またはひとまとまりの行に付ける見出しになります。",
	props: {
		multiLevel: {
			description: "行の中にさらに行を置け、その下に字下げして描かれます。",
		},
		hasIcon: {
			description: "どの行にもアイコンの場所を空け、アイコンの有無にかかわらず文字をそろえます。",
		},
		label: {
			description: "一覧全体が何のためのものか。名前として読み上げられます。",
		},
		value: {
			description: "今いるページがどの行か。各行の値またはリンクと照らし合わせます。",
		},
		disabled: {
			description: "どの行も押せません。",
		},
	},
	presets: {
		default: "デフォルト",
		icons: "アイコンつき",
		multiLevel: "グループと見出し",
		disabled: "使用不可",
	},
	slots: {
		default: "行。ラベルとリンクまたは値を持つ SideNavItem、あるいは中に行を含む見出し。",
	},
	events: {
		select: "行が押された（値・文字・リンクつき）。",
	},
};
