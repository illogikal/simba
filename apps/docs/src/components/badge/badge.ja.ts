// <badge> in ja. Keys follow badge.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "バッジ",
	description:
		"バッジは状態やカテゴリーを小さく示します。見出しの横の状態、カードの上の件数など。6 つのセマンティックなバリアントは意味を持ち、色そのものは意味を持ちません。色だけで内容を伝えないでください。",
	props: {
		ownColor: {
			description:
				"バリアントの色に代えて、ページ独自の色。ラベルはそのままなので、白い文字が読める色を選んでください。",
		},
		label: {
			description:
				'バッジのテキスト。タグの内容（`<Badge> "下書き"`）または `label=` で指定します。アイコンのみでテキストがない場合は、これがアクセシブルな名前になります。',
		},
		variant: {
			description:
				"意味または色。`accent`、`informative`、`neutral`、`positive`、`notice`、`negative` は意味として読まれ、それ以外はカテゴリーを区別するための色です。",
		},
		size: {
			description: "バッジの大きさ。",
		},
		icon: {
			description:
				"テキストの前に表示する Spectrum ワークフローアイコンの名前。テキストがなければアイコンのみのバッジになります。",
			placeholder: "例: Checkmark",
		},
		hideLabel: {
			description: "アイコンのみのバッジ。スクリーンリーダーが読み上げられるよう `label` は残します。",
		},
		fixed: {
			description: "カードや画像の上に置くバッジのために、親要素の端に固定します。",
		},
	},
	presets: {
		ownColor: "独自の色",
		default: "デフォルト",
		shipped: "発送済み",
		failed: "失敗",
		notice: "要確認",
		category: "カテゴリー",
		large: "大・アクセント",
		iconOnly: "アイコンのみ",
	},
};
