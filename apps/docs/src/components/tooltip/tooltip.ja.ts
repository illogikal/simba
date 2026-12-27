// <tooltip> in ja. Keys follow tooltip.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ツールチップ",
	description:
		"ポインターがコントロールの上で止まっている間、またはキーボードフォーカスがある間に、その横に表示される短いラベルです。コントロールの名前や説明を示します。じっくり読む内容や押すものは Popover に入れます。",
	props: {
		color: {
			description:
				"バリアントの代わりの独自の背景色（任意の CSS カラー）。記号はそのまま残ります。文言は読みやすいほうの黒か白になります。",
		},
		label: {
			description: "表示する文言。名前や一行程度に短くします。",
		},
		variant: {
			description:
				"Badge と同じすべての色：ニュートラルとアクセント、文言の前に記号が付く情報・成功・注意・エラー、グレーからマゼンタまでの 14 の名前付きの色、または背後の上に文言だけを置く透明。",
		},
		placement: {
			description: "コントロールのどちら側に表示するか。開始と終了は読む方向に従います。",
		},
		alignment: {
			description: "その辺に沿ってどこに揃えるか。",
		},
		tip: {
			description: "コントロールを指す小さな三角形。",
		},
		delay: {
			description: "表示されるまでポインターが止まっている時間（ミリ秒）。キーボードフォーカスではすぐに表示されます。",
		},
		disabled: {
			description: "表示しません。",
		},
		open: {
			description: "表示中かどうか。ツアーやスクリーンショットのために表示したままにするときに設定します。",
		},
		shortcut: {
			description:
				"トリガーを押すキー。ラベルの後に表示されます。ショートカットを持つツールバーは、割り当てた操作にこれを自動で入れます。",
		},
	},
	presets: {
		notice: "注意",
		purple: "紫",
		yellow: "黄",
		accent: "アクセント",
		clear: "透明",
		custom: "カスタムカラー",
		default: "デフォルト",
		open: "表示",
		below: "下",
		beside: "横",
		info: "情報",
		positive: "成功",
		negative: "エラー",
		shortcut: "ショートカット付き",
	},
	slots: {
		default: "対象のコントロール。最初の子要素で、aria-describedby で説明を関連付けます。",
	},
	demo: {
		button: "リンクをコピー",
	},
};
