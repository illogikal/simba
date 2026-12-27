// <color-field-group> in ja. Keys follow color-field-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カラーフィールドグループ",
	description:
		"1 行に 1 つのフィールドで色を並べた一覧です。追加、削除、並べ替えができます。値はスウォッチグループと同じカンマ区切りの並びです。",
	props: {
		colors: {
			description: "色の一覧。1 行に 1 つ、またはカンマ区切りで指定します。",
		},
		label: {
			description: "グループ全体の上に出る文字。",
		},
		addLabel: {
			description: "末尾のボタンに出る文字。",
		},
		helpText: {
			description: "下に出る説明。",
		},
		size: {
			description: "各行の大きさ。",
		},
		compact: {
			description: "スウォッチと文字だけの行。長い一覧向けです。",
		},
		colorSpace: {
			description: "各行が扱う色空間。",
		},
		format: {
			description: "各色の書き戻し方。",
		},
		alpha: {
			description: "色を透過させられるようにします。",
		},
		spacePicker: {
			description: "各ピッカーで色空間を変えられるようにします。",
		},
		variables: {
			description: "行が独自の色ではなく CSS 変数を持てるようにします。",
		},
		maxColors: {
			description: "行数の上限。0 は無制限です。",
		},
		disabled: {
			description: "グループ全体を操作できなくします。",
		},
		readOnly: {
			description: "変更させずに色を見せます。",
		},
		dragging: {
			description: "ドラッグ中の行。設定ではなく算出されます。",
		},
		dropAt: {
			description: "その行が落ちる位置。設定ではなく算出されます。",
		},
	},
	events: {
		change: "色が変わった、行が増減した、または並び順が変わりました。",
	},
	presets: {
		default: "既定",
		compact: "コンパクト",
		empty: "空",
		max: "上限つき",
		variables: "テーマから",
		helpText: "説明つき",
		readOnly: "読み取り専用",
		disabled: "無効",
	},
};
