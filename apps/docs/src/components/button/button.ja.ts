// <button> in ja. Keys follow button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ボタン",
	description:
		"ボタンはユーザーがアクションを実行したりナビゲートしたりするためのものです。ビュー内で最も重要なアクションにはアクセントボタンを1つ使い、残りにはプライマリまたはセカンダリボタンを使います。",
	props: {
		uiIcon: {
			description:
				"ワークフローアイコンではなく、インラインで描かれる Spectrum の UI アイコン（シェブロンや×印など）。両者は別のセットで、`icon` ではこれを描けません。",
		},
		label: {
			description:
				'ボタンのテキスト。タグの内容(`<Button> "Save"`)として、または `label=` として書きます。`hideLabel` を指定すると、アクセシブルな名前になります。',
		},
		icon: {
			description: "ラベルの前に表示するSpectrumワークフローアイコンの名前(`Edit`、`Delete`、`Add` など)。",
			placeholder: "例: Edit",
		},
		iconAfter: {
			description: "アイコンをラベルの前ではなく後ろに表示します。",
		},
		hideLabel: {
			description: "アイコンのみのボタン。スクリーンリーダーが名前を認識できるよう `label` は残してください。",
		},
		variant: {
			description: "アクションの視覚的な重みと意味。",
		},
		treatment: {
			description: "塗りつぶしかアウトラインか。",
		},
		size: {
			description: "ボタンのサイズ。",
		},
		noWrap: {
			description: "ラベルを1行に収め、省略記号で切り詰めます。",
		},
		fullWidth: {
			description: "コンテナーの幅いっぱいに広がります。フォーム、ダイアログ、狭い画面向けです。",
		},
		disabled: {
			description: "操作不可。クリックがハンドラーに届くことはありません。",
		},
		pending: {
			description:
				"ラベルの横に進行状況の円を表示します。色はボタン自身の色のまま少し薄くなります。ボタンはフォーカス可能なままですが、クリックは無視されます。",
		},
		href: {
			description: "ボタンのスタイルを持つ `<a>` をレンダリングします。",
			placeholder: "https://…",
		},
		target: {
			description: 'リンクのターゲット。`_blank` は `rel="noopener noreferrer"` も設定します。',
			placeholder: "_blank",
		},
		type: {
			description:
				"ネイティブのボタンタイプ。フォーム内のボタン用です。`submit` と `action=` を一緒に使わないでください。1 回のクリックでフォーム送信とアクションの両方が行われ、処理が 2 回実行されます(開発中はボタンが警告します)。",
		},
		pendingLabel: {
			description: "保留中にラベルの後に読み上げられる語(「Save pending」)。翻訳する場合は設定してください。",
		},
		succeeded: {
			description:
				"成功を表示します:成功バリアント、チェックマーク、`successLabel`。`action=` の処理が終わると設定されます。自分で設定することもできます。",
		},
		successLabel: {
			description: "成功時に表示するラベル(「保存しました」)。空の場合はラベルのままです。",
		},
		successDuration: {
			description: "成功を表示する時間(ミリ秒)。0 の場合は次のクリックまで表示します。",
		},
		failed: {
			description:
				"エラーを表示します:danger バリアント、警告アイコン、`errorLabel`。`action=` が失敗またはタイムアウトすると設定されます。自分で設定することもできます。",
		},
		errorLabel: {
			description: "エラー時に表示するラベル(「失敗しました」)。空の場合はラベルのままです。",
		},
		errorDuration: {
			description: "エラーを表示する時間(ミリ秒)。0 の場合は次のクリックまで表示します。",
		},
		timeout: {
			description: "`action=` が TimeoutError であきらめるまで待つミリ秒数。0 の場合は終わるまで待ちます。",
		},
		warned: {
			description:
				"警告を表示します:warning バリアント、警告アイコン、`warningLabel`。アクションが `{ warning }` で完了すると `action=` が設定します。自分で設定することもできます。",
		},
		warningLabel: {
			description: "警告時に表示するラベル(「一部のみ送信」)。空の場合はラベルのままです。",
		},
		retries: {
			description: "再試行できるエラー(ネットワークまたは 5xx)の後に、`action=` が追加で試す回数。",
		},
		retryDelay: {
			description: "最初の再試行までのミリ秒数。以後の再試行は毎回 2 倍待ちます。",
		},
		slowAfter: {
			description: "保留がこのミリ秒数を超えると `slowLabel` を表示します。0 の場合は表示しません。",
		},
		slowLabel: {
			description: "時間がかかっているときのラベル(「まだ送信中…」)。空の場合はラベルのままです。",
		},
		slow: {
			description: "`slowAfter` より長く保留中:`slowLabel` を表示します。ボタン自身が設定します。",
		},
		waitSeconds: {
			description: "リクエスト制限(`retryAfter` を持つエラー)の後、ボタンがロックされる秒数。カウントダウンします。",
		},
		waitLabel: {
			description:
				"ロック中のラベル。`{seconds}` がカウントダウンです(「{seconds} 秒後に再試行」)。空の場合はラベルのままです。",
		},
	},
	slots: {
		default: "ラベル。指定すると label を置き換えます。",
	},
	events: {
		click: "ボタンへのネイティブクリック。`disabled` または `pending` のときは送信されません。",
	},
	presets: {
		default: "デフォルト",
		savePrimaryAction: "保存(プライマリアクション)",
		cancel: "キャンセル",
		delete: "削除",
		iconOnly: "アイコンのみ",
		publish: "公開(成功)",
		saving: "保存中…",
		saveWithFeedback: "フィードバック付き保存(クリック)",
		overAnImage: "画像の上",
		link: "リンク",
	},
};
