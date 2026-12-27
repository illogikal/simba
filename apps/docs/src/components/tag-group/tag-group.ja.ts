// <tag-group> in ja. Keys follow tag-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "タグ グループ",
	description:
		"複数のタグを横に並べ、場所がなくなると次の行へ折り返します。グループ全体で 1 つのタブ位置になり、矢印キーで中のタグを移動し、グループが許していれば Backspace で 1 つ外せます。",
	props: {
		invalid: {
			description:
				"すべてのタグを Spectrum の無効スタイルで描きます。フォームがリスト全体を受け付けなかったときに。子として書いたタグは各自で指定します。",
		},
		tags: {
			description: "タグ。1 行に 1 つ、またはコンマ区切り。",
		},
		label: {
			description: "このグループが何のものか。読み上げにも使われます。",
		},
		size: {
			description: "グループ内のすべてのタグの大きさ。",
		},
		removable: {
			description: "すべてのタグに × を付けます。",
		},
		selection: {
			description: "タグを選べるかどうかと、一度にいくつ選べるか。",
		},
		selected: {
			description: "選ばれているタグ。tags と同じ名前で指定します。",
		},
		emphasized: {
			description: "選ばれたタグを灰色ではなくアクセント色で描きます。",
		},
		disabled: {
			description: "グループ全体を灰色にします。",
		},
		active: {
			description: "矢印キーがどのタグにあるか。",
		},
	},
	presets: {
		invalid: "無効",
		default: "既定",
		removable: "× つき",
		picking: "複数",
		oneAtATime: "単一選択",
		small: "小",
		disabled: "無効",
	},
	slots: {
		default: "tags の文字の代わりに置く `<Tag>` の子要素。",
	},
	events: {
		change: "タグが選ばれた、または外されたときに、そのとき選ばれているすべてとともに。",
		remove: "タグの × が押されたときに、残ったものとともに。",
	},
};
