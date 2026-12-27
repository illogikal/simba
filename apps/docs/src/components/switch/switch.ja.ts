// <switch> in ja. Keys follow switch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "スイッチ",
	description:
		"切り替えた瞬間に効く設定です。確認の要らない場面に使います。あとでフォームが送る選択にはチェックボックスを使ってください。",
	props: {
		label: {
			description: "スイッチの横の文字。何を切り替えるかを示します。",
		},
		size: {
			description: "スイッチと文字の大きさ。",
		},
		checked: {
			description: "オンかどうか。",
		},
		emphasized: {
			description: "強調表示のスイッチ。重要な設定に。",
		},
		readOnly: {
			description:
				"読み取りとフォーカスはできますが切り替えられません。ポインターで示し、スクリーンリーダーにも伝えます。",
		},
		disabled: {
			description: "読み取りも切り替えもできません。",
		},
		labelFirst: {
			description: "文字を先に置き、スイッチを末尾に。設定を縦に並べる場合に。",
		},
		name: {
			description: "フォームが送信するときの名前。",
		},
		value: {
			description: "オンのときにフォームが送る値。",
		},
		fullWidth: {
			description: "文字の幅ではなく、列いっぱいに広がります。",
		},
		helpText: {
			description: "下に添える文言。ラベルだけでは足りないことを書く。",
		},
	},
	presets: {
		default: "デフォルト",
		on: "オン",
		settingsRow: "設定の行",
		readOnly: "読み取り専用",
		disabled: "使用不可",
	},
	events: {
		change: "切り替えられた（オンかどうかと、持っている値つき）。",
	},
};
