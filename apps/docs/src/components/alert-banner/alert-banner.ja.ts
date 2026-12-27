// <alert-banner> in ja. Keys follow alert-banner.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アラートバナー",
	description:
		"ページやパネルの上部に横に伸びるバーで、接続の切断やセッションの終了などアプリ全体に関わることを伝え、必要ならそれに対する操作を一つ添えます。ページの一部についてのメッセージはインラインアラート、現れて消えるものは Toast を使います。",
	props: {
		variant: {
			description:
				"ニュートラル、情報、成功、警告、エラー。成功と警告は simba 独自で、Spectrum の成功色と注意色を使います。警告はオレンジに暗い文字です。",
		},
		text: {
			description: "メッセージ。子要素で置き換えます。",
		},
		actionLabel: {
			description: "それに対する一つの操作。末尾のアウトラインボタンになります。空のときはなし。",
		},
		dismissable: {
			description: "区切り線の後の閉じるボタン。原因が解消するまで残す必要のあるバナーではオフにします。",
		},
		closeLabel: {
			description: "スクリーンリーダー向けの閉じるボタンの名前。",
		},
		open: {
			description: "表示されているかどうか。閉じるボタンで閉じます。",
		},
	},
	presets: {
		default: "デフォルト",
		info: "情報",
		positive: "成功",
		warning: "警告",
		negative: "エラー",
		fixed: "閉じられない",
	},
	events: {
		action: "ボタンが押された。",
		close: "閉じるボタンが押され、閉じた。",
	},
	slots: {
		default: "text の代わりのメッセージ。",
	},
};
