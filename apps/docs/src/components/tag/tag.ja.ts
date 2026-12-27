// <tag> in ja. Keys follow tag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "タグ",
	description:
		"選ばれた、または適用された一つのものをチップとして示します。前に印を置くことも、末尾の × で取り除けるようにすることもできます。× のあるタグは取り消せる選択、ないタグは単なる名札です。",
	props: {
		label: {
			description: "タグの文字。",
		},
		size: {
			description: "タグの大きさ。",
		},
		icon: {
			description: "文字の前に置くワークフローアイコン。",
		},
		avatar: {
			description: "タグが人を表すときに文字の前に置く顔。顔と記号は同時に出しません。",
		},
		removable: {
			description: "末尾に × を付けます。× は「外してよい」と知らせるだけで、それ自体は何も消しません。",
		},
		selected: {
			description: "選ばれた状態として描きます。",
		},
		emphasized: {
			description: "選ばれたタグを灰色ではなくアクセント色で描きます。",
		},
		invalid: {
			description: "このタグに問題があります — 多すぎる、許されない、見つからない。",
		},
		disabled: {
			description: "灰色にして、押しても何も起きません。",
		},
		value: {
			description: "表示されている文字がそのもの自体でないときに、何を表すか。remove イベントで渡されます。",
		},
		listRole: {
			description:
				"周りのリストの中でこのタグが何であるか。単独のタグには役割がありません。リストの外の 'listitem' は検査で見破られる嘘です。",
		},
		color: {
			description: "Badge と同じ色のどれを着せるか。`none` はいつもの灰色。",
		},
		soft: {
			description: "同じ色を控えめに。文字の下ではなく後ろに薄く敷く。",
		},
		ownColor: {
			description: "ページ側の色。CSS の色ならなんでも。`color` にも、スタイルシートの `--mod-tag-color` にも勝つ。",
		},
	},
	presets: {
		default: "既定",
		removable: "× つき",
		icon: "アイコンつき",
		avatar: "顔つき",
		selected: "選択済み",
		invalid: "問題あり",
		disabled: "無効",
	},
	slots: {
		default: "タグの文字。ただの文字列でないとき。",
	},
	events: {
		remove: "× が押されたときに、そのタグが表すものとともに。",
	},
};
