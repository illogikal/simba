// <field-label> in ja. Keys follow field-label.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "フィールドラベル",
	description:
		"フィールドの名前を示す小さな文字と、必須を表すアスタリスクです。ラベル付けする相手を渡せば <label> として、アクションバーの件数のような独立した文字列なら <span> として描画されます。",
	props: {
		label: {
			description: "文字列。文字列以上のものが必要なときは子要素が置き換えます。",
		},
		forId: {
			description: "ラベル付けするフォーム部品の id。あれば `<label for>`、なければ `<span>` になります。",
		},
		size: {
			description: "名前を示すフィールドに合わせた文字の大きさ。",
		},
		side: {
			description: "ラベルをフィールドの上ではなく横に、左寄せまたは右寄せで置きます。",
		},
		required: {
			description: "アスタリスクを表示します。フィールド自体にも必須の指定を。これは印にすぎません。",
		},
		disabled: {
			description: "使えないフィールドのために、ラベルを淡く表示します。",
		},
	},
	presets: {
		default: "既定",
		required: "必須",
		beside: "フィールドの横",
		standing: "独立した文字列",
		disabled: "無効",
	},
	slots: {
		default: "文字列に代わるラベルの内容。",
		contextualHelp:
			"ラベルの後ろ（ラベルの外）に表示される ContextualHelp（ⓘ）。そのボタンがフィールド名の一部として読み上げられないようにします。",
	},
};
