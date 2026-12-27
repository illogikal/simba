// <logic-button> in ja. Keys follow logic-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "論理ボタン",
	description:
		"クエリビルダーで二つの条件をつなぐ AND と OR。押すと、両方満たす必要があるか、どちらか一つでよいかが切り替わる。",
	props: {
		operator: {
			description: "周りの条件のつなぎ方。",
		},
		label: {
			description: "表示する文言。空なら、設定された言語での演算子の名前。",
		},
		readOnly: {
			description: "つなぎ方を示すだけで、変える手段にはしない。",
		},
		disabled: {
			description: "無効。ポインターもキーボードも押下も受け付けない。",
		},
	},
	presets: {
		default: "既定",
		or: "どれか一つ",
		readOnly: "読み取り専用",
		disabled: "無効",
	},
	events: {
		change: "演算子が切り替わった。",
	},
};
