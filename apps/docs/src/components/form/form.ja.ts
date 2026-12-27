// <form> in ja. Keys follow form.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "フォーム",
	description:
		"ラベル付きのフィールド（ラベルは上、または横の専用の列）と、送信するボタンを並べます。各フィールドはラベルと一緒に FormItem に入れます。本物のフォームなので、Enter キーで送信し、ブラウザーが必須フィールドを確認し、submit に値が入ります。",
	props: {
		labelPosition: {
			description: "ラベルをフィールドの上に置くか、横の専用の列に置くか。",
		},
		labelAlignment: {
			description: "横に置いたラベルを列の中でどう揃えるか。",
		},
		disabled: {
			description: "中のすべてのフィールドを一度に無効にします。",
		},
		name: {
			description: "ページのスクリプト向けのフォーム名。",
		},
		action: {
			description: "ブラウザーの送信先。空のときはページに留まり、submit に入った値をページが送信します。",
		},
		method: {
			description: "action があるときのブラウザーの送信方法。",
		},
		noValidate: {
			description: "ブラウザーの確認を省略します。独自に確認するページ向けです。",
		},
		label: {
			description: "スクリーンリーダー向けのフォームの名前。これによりランドマークになります。",
		},
	},
	presets: {
		default: "ラベルを上に",
		side: "ラベルを横に",
		sideEnd: "ラベルを横に（末尾揃え）",
		disabled: "無効",
	},
	events: {
		submit: "送信された。detail にはフィールド名ごとの values とフォーム要素が入ります。",
		reset: "すべてのフィールドが初期状態に戻った。",
	},
	slots: {
		default: "FormItem。それぞれラベルとフィールドです。",
	},
	demo: {
		name: "名前",
		email: "メール",
		updates: "お知らせを受け取る",
		reset: "クリア",
		send: "送信",
	},
};
