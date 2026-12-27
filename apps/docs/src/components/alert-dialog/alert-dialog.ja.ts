// <alert-dialog> in ja. Keys follow alert-dialog.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アラートダイアログ",
	description:
		"「3 件のファイルを削除しますか？」のように、ページが答えを待つ質問や警告で、短い説明と最大 3 つのボタンを持ちます。Escape キーでキャンセルし、暗くなったページのクリックでは閉じません。コードからは confirm() で質問して答えを待てます。",
	props: {
		variant: {
			description:
				"Spectrum の種類：確認（アクセントボタン）、情報・警告・エラー（アウトラインボタン。警告とエラーは記号付き）、破壊的（赤いボタン。フォーカスはキャンセルから始まります）。",
		},
		heading: {
			description: "質問。スクリーンリーダー向けのダイアログの名前になります。",
		},
		content: {
			description: "見出しの下の文言。スクリーンリーダー向けの説明になります。子要素で置き換えます。",
		},
		primaryLabel: {
			description: "ダイアログが求める答え。最後に置かれ、最も目立ちます。",
		},
		secondaryLabel: {
			description: "主な答えの前に置く 2 つ目の答え。空のときはなし。",
		},
		cancelLabel: {
			description: "答えずに抜ける方法。最初に置かれます。空のときはなし。",
		},
		dismissOnEscape: {
			description: "Escape キーでキャンセルします。ボタンで答える必要があるときはオフにします。",
		},
		open: {
			description: "表示されているかどうか。どのボタンでも閉じます。",
		},
	},
	presets: {
		default: "確認",
		information: "情報",
		warning: "警告",
		error: "エラー",
		destructive: "破壊的",
	},
	events: {
		primary: "主なボタンが押された。",
		secondary: "2 つ目のボタンが押された。",
		cancel: "キャンセルボタンか Escape キーが押された。",
		close: "閉じた。detail の answer は primary、secondary、cancel のいずれか。",
	},
	slots: {
		default: "content の代わりの、見出しの下の文言。",
	},
	demo: {
		open: "ダイアログを開く",
		ask: "confirm() で質問",
		answer: "答え：",
	},
};
