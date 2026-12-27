// <action-button> in ja. Keys follow action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アクションボタン",
	description:
		"アクションボタンはツールバーやアクショングループに並ぶ小さなボタンです。ボタンと違って選択状態を持つため、「太字」「リスト表示」「グリッド表示」などに向いています。",
	props: {
		controls: {
			description:
				"ボタンが表示・非表示を切り替える要素の id。指定すると selected は「押された」ではなく「展開／折りたたみ」として読み上げられます。",
		},
		hasPopup: {
			description:
				"ボタンが開くもの（スクリーンリーダー向けの `aria-haspopup`）：`menu`、`listbox`、`tree`、`grid`、`dialog`、またはメニューを表す `true`。画面上は何も変わりません。角のマークは `hold` が描きます。",
		},
		label: {
			description: "ボタンのテキスト。`hideLabel` のときはアクセシブルな名前として残ります。",
		},
		icon: {
			description: "テキストの前に表示する Spectrum ワークフローアイコンの名前。",
			placeholder: "例: Edit",
		},
		hideLabel: {
			description: "アイコンのみ。スクリーンリーダーが読み上げられるよう `label` は残します。",
		},
		size: {
			description: "ボタンの大きさ。",
		},
		quiet: {
			description: "ホバーするまで背景を出しません。",
		},
		emphasized: {
			description: "選択状態をグレーではなくアクセントカラーで表します。",
		},
		static: {
			description: "色を白または黒に固定します。写真や色付きバナーの上など、テーマの色が埋もれる場所向けです。",
		},
		variant: {
			description:
				"色と意味。ボタンと同じ一式です。`neutral` は Spectrum 本来のアクションボタンで、ツールバーでの見え方です。",
		},
		look: {
			description: "塗りつぶしまたはアウトライン。ボタンと同じです。クワイエットにする `treatment` とは別です。",
		},
		pending: {
			description:
				"ラベルの横に進行状況の円を表示します。色はボタン自身の色のまま少し薄くなります。ボタンはフォーカス可能なままですが、クリックは無視されます。",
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
		selected: {
			description: "押された状態かどうか。`aria-pressed` として伝えられます。",
		},
		disabled: {
			description: "ボタンを無効にし、淡く表示します。",
		},
		hold: {
			description: "長押しで続きがあることを示す角のしるしを表示します。メニューを開くボタン向けです。",
		},
		item: {
			description:
				"このボタンを `<ActionGroup>` の項目として印を付けます。グループが形と間隔を与えられるようになります。",
		},
		toggles: {
			description:
				"ボタンがトグルかどうか。押されたままにならず何かを実行するだけのボタンではオフにします。`aria-pressed` も外れます。",
		},
	},
	presets: {
		default: "デフォルト",
		iconOnly: "アイコンのみ",
		selected: "選択中",
		emphasized: "強調",
		quiet: "クワイエット",
		hold: "長押し",
		disabled: "無効",
		variants: "危険",
		outline: "アウトラインの成功",
		saving: "保存中",
		failing: "保存エラー",
	},
};
