// <toast> in ja. Keys follow toast.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "トースト",
	description:
		"何かが起きた後にページの上に現れ、ひとりでに消える短いメッセージです（「保存しました」「アップロードに失敗しました」など）。ページに ToastRegion を一つ置き、toast() を呼びます。ポインターやフォーカスがある間は時間が止まります。操作の内容は関数で渡せます（タグの onAction、または toast() で）。Popover と同じようにフェードとスライドで出入りします。",
	props: {
		variant: {
			description: "ニュートラル、情報、成功、エラー。",
		},
		message: {
			description: "メッセージ。子要素で置き換えます。",
		},
		actionLabel: {
			description: "それに対する操作。アウトラインボタンになります。操作のあるトーストは時間切れになりません。",
		},
		dismissable: {
			description: "閉じるボタン。",
		},
		timeout: {
			description:
				"表示しておく時間（ミリ秒、5000 以上）。0 のときは閉じるまで表示します。プレイグラウンドは表示したままにするため 0 から始まります。",
		},
		closeLabel: {
			description: "スクリーンリーダー向けの閉じるボタンの名前。",
		},
		open: {
			description: "表示されているかどうか。時間切れか閉じると閉じます。",
		},
		id: {
			description: "キューの中のどのトーストか。同じ id を二度使うと最初のものを置き換えます。",
		},
	},
	presets: {
		default: "デフォルト",
		info: "情報",
		positive: "成功",
		negative: "エラー",
		long: "長いメッセージ",
		notDismissable: "閉じられない",
	},
	events: {
		action: "ボタンが押された。その後トーストは閉じます。",
		close: "閉じた。detail の reason は timeout、button、action のいずれか。",
	},
	slots: {
		default: "message の代わりのメッセージ。",
	},
	demo: {
		show: "トーストとして表示",
		region: "通知",
		calls: "関数が呼ばれたときの引数",
		none: "元に戻すを押す、トーストを閉じる、または時間切れを待ってください。",
	},
};
