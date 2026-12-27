// <tree-view> in ja. Keys follow tree-view.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ツリービュー",
	description:
		"フォルダーとその中身を一行ずつ並べ、その場で開閉します。ファイルブラウザーのサイドバー、レイヤーパネル、目次などに使います。タブ移動先は一つで、矢印キーで行を移動し、右と左で開閉します。",
	props: {
		items: {
			description:
				"行の一覧。各行は label と、必要に応じて value、icon、thumbnail、disabled、children を持ちます。heading を付けた最上位の行はセクションの見出しになります。",
		},
		size: {
			description: "行のサイズ。",
		},
		variant: {
			description: "端から端までの行、個別のタイル、またはラベルの前にサムネイル付き。",
		},
		quiet: {
			description: "ホバーまたは選択されるまで行に背景を付けません。",
		},
		selection: {
			description: "なし、一度に一行、または複数。",
		},
		selected: {
			description: "選択中の行のキー。",
		},
		expanded: {
			description: "開いているフォルダーのキー。",
		},
		label: {
			description: "スクリーンリーダー向けのツリーの名前。",
		},
	},
	presets: {
		default: "デフォルト",
		quiet: "控えめ",
		detached: "分離",
		thumbnail: "サムネイル",
		multiple: "複数選択",
		small: "小",
		large: "大",
	},
	events: {
		select: "行が選択された。detail にはそのキーと現在選択中のキーが入ります。",
		toggle: "フォルダーが開いた、または閉じた。detail にはそのキーと open が入ります。",
	},
	demo: {
		projects: "プロジェクト",
		archive: "アーカイブ",
		music: "音楽",
	},
};
