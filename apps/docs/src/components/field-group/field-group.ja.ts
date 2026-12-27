// <field-group> in ja. Keys follow field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "フィールドグループ",
	description:
		"一つの問いにまとめて答えるフィールドの束。上に名前、下に何を期待しているか、あるいは何が間違っていたかを置く。",
	props: {
		label: {
			description: "この束全体が何のためのものか。",
		},
		size: {
			description: "ラベルと下の文の大きさ。",
		},
		horizontal: {
			description: "フィールドを縦に積まず横に並べる。",
		},
		sideLabel: {
			description: "名前を上ではなくフィールドの横に置く。",
		},
		helpText: {
			description: "束の下の文。何を期待しているかを伝える。",
		},
		errorText: {
			description: "束が誤っているあいだ、助けの文に代えて出す文。",
		},
		validation: {
			description: "束の中身を検査したかどうかと、その結果。",
		},
		required: {
			description: "答えが必須であることを示す。",
		},
		disabled: {
			description: "束ごと使えなくする。",
		},
	},
	presets: {
		default: "既定",
		horizontal: "横並び",
		sideLabel: "名前をフィールドの横に",
		invalid: "検査して誤り",
		required: "必須",
	},
	slots: {
		default: "束に入れるフィールド。",
	},
	demo: {
		email: "メールで",
		text: "ショートメッセージで",
	},
};
