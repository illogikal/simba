// <breadcrumbs> in ja. Keys follow breadcrumbs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "パンくずリスト",
	description:
		"そのページがどこにあるかの道筋です。上の階層を順に並べ、最後に今のページが来ます。ナビゲーションのランドマークであり、各項目は子要素です。",
	props: {
		label: {
			description:
				"ナビゲーションランドマークの名前。ナビゲーションが複数あるページでは、これがないと読み上げで区別できません。",
		},
		compact: {
			description: "ページの上ではなくパネルの中に置く道筋のための、小さめの文字と詰めた間隔。",
		},
		multiline: {
			description: "道筋を折り返せるようにし、今のページを独立した行に置きます。",
		},
		size: {
			description: "道筋の文字の大きさ。simba の独自拡張で、Spectrum のパンくずは一種類です。",
		},
		separator: {
			description: "項目と項目の間に置くもの。simba の独自拡張で、Spectrum は山形を描きます。",
		},
		overflow: {
			description:
				"入りきらないパンくずは最初の項目の後のメニューにまとめられます。先頭と現在のページは残り、まとめた項目を選ぶとそのリンクへ移動します。",
		},
		moreLabel: {
			description: "まとめたパンくずのボタンの名前。",
		},
	},
	presets: {
		default: "既定",
		compact: "コンパクト",
		multiline: "複数行",
		large: "大",
		slash: "スラッシュ区切り",
		overflow: "メニューにまとめる",
	},
	demo: {
		home: "ホーム",
		reports: "レポート",
		year: "2026年",
		quarter: "第3四半期",
	},
	slots: {
		default: "`<BreadcrumbItem>` の子要素。最後のものに `current` を付けます。",
	},
};
