// <rating> in ja. Keys follow rating.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "レーティング",
	description:
		"いくつか塗られた星の列。ボタンの集まりではなくスライダーなので、スクリーンリーダーは「5 段階中 3」と読み、矢印キーも他と同じように使えます。",
	props: {
		value: {
			description: "塗られている星の数。",
		},
		max: {
			description: "星の総数。",
		},
		label: {
			description: "何を評価しているか。ラベルがないと、何の星列か分かりません。",
		},
		emphasized: {
			description: "評価が重い場面で Spectrum が使う強調された星。",
		},
		readOnly: {
			description: "表示され、読み上げられ、変更できません。無効とは違い、タブ順には残ります。",
		},
		disabled: {
			description: "評価できません。",
		},
		name: {
			description: "フォームが値を送るときの名前。",
		},
	},
	presets: {
		default: "デフォルト",
		emphasized: "強調",
		readOnly: "読み取り専用",
		outOfTen: "10 段階",
		disabled: "無効",
	},
	events: {
		change: "評価が変わった（新しい値つき）。",
	},
};
