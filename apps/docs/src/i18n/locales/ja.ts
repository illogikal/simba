/**
 * 日本語。locales/en.ts からの翻訳で、キーと `%{…}` プレースホルダーは同じです(詳細は
 * en.ts と ../index.ts を参照)。`one`/`other` は複数形(日本語では区別なし、両方同じ値)。
 * `code` と [link](/path) は docs/rich.imba が描画するため、そのまま残します。
 */
import type { Messages } from "../index";

const ja: Messages = {
	guides: {
		getStarted: "はじめに",
		preview: "コンポーネントのプレビュー",
		variables: "CSS変数",
		colors: "カラースタジオ",
	},
	app: {
		pageTitle: "%{name} · imba-spectrum-next",
		components: "コンポーネント",
		guides: "ガイド",
		siteNav: "サイト",
		home: {
			description:
				"Adobe Spectrumのスタイルを適用したImbaコンポーネント。各コンポーネントは3つのImbaファイルで構成されます。タグ、ImbaにコピーされたSpectrumのCSS(.styles.imba)、そしてすべてのデータを持つmobx-state-treeストア(.store.imba)です。このページにはライブプレビュー、オプション、双方向のコードエディタ、API、Spectrumの--mod-*オーバーライドがあります。",
			useComponent: "コンポーネントを使う",
		},
		notFound: {
			title: "見つかりません",
			body: "%{path} にページはありません。",
			back: "概要に戻る",
		},
	},
	vision: {
		none: "通常",
		protanopia: "1型2色覚",
		protanomaly: "1型3色覚",
		deuteranopia: "2型2色覚",
		deuteranomaly: "2型3色覚",
		tritanopia: "3型2色覚",
		tritanomaly: "3型3色覚",
		achromatopsia: "全色盲",
	},
	docPage: {
		tabs: {
			options: "オプション",
			code: "コード",
			api: "API",
			mods: "Mods",
		},
		backgrounds: {
			auto: "自動",
			default: "ページ",
			light: "ライト",
			dark: "ダーク",
			checker: "市松模様",
		},
		previewRegion: "%{name} のプレビュー",
		preset: "プリセット",
		custom: "カスタム",
		background: "背景",
		vision: "視覚",
		linkCopied: "リンクをコピーしました",
		copyLink: "リンクをコピー",
		reset: "リセット",
		noPreview: "%{id} のプレビューはありません。",
		sections: "ドキュメントのセクション",
		code: {
			problems: {
				one: "%{count} 件の問題 — プレビューは最後の有効なコードを保持します",
				other: "%{count} 件の問題 — プレビューは最後の有効なコードを保持します",
			},
			hint: "コードを編集すると、プレビューとオプションが追従します",
			copied: "コピーしました",
			copy: "コードをコピー",
			issue: "%{line} 行目: %{message}",
		},
	},
	theme: {
		color: {
			label: "テーマ",
			light: "ライト",
			dark: "ダーク",
			system: "システム",
		},
		scale: {
			label: "スケール",
			medium: "中",
			large: "大",
		},
		dir: {
			label: "方向",
			ltr: "LTR",
			rtl: "RTL",
		},
		express: "Express",
		language: "言語",
	},
	api: {
		props: "Props",
		slots: "スロット",
		events: "イベント",
		name: "名前",
		description: "説明",
		type: "型",
		default: "デフォルト",
		styles: "スタイル: ",
		spectrumDocs: "Spectrum CSSのドキュメント",
		iconType: "ワークフローアイコン名",
	},
	docs: {
		coerce: {
			boolean: "yesかnoを指定してください",
			number: "数値を指定してください",
			enum: "%{values} のいずれかを指定してください",
			text: "テキストを指定してください",
		},
		groups: {
			props: "Props",
			content: "コンテンツ",
			appearance: "外観",
			state: "状態",
			link: "リンク",
			form: "フォーム",
			icon: "アイコン",
			accessibility: "アクセシビリティ",
			progress: "進行状況",
		},
		values: {
			XXS: "極小",
			XS: "超小",
			S: "小",
			M: "中",
			L: "大",
			XL: "超大",
			XXL: "極大",
			accent: "アクセント",
			primary: "プライマリ",
			secondary: "セカンダリ",
			negative: "ネガティブ",
			fill: "塗りつぶし",
			outline: "アウトライン",
			none: "なし",
			white: "白",
			black: "黒",
		},
	},
	components: {
		button: {
			name: "ボタン",
			description:
				"ボタンはユーザーがアクションを実行したりナビゲートしたりするためのものです。ビュー内で最も重要なアクションにはアクセントボタンを1つ使い、残りにはプライマリまたはセカンダリボタンを使います。",
			props: {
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
				staticColor: {
					description:
						"画像やカラー背景の上で使う、どのテーマでも固定の白または黒の色。プライマリまたはセカンダリのバリアントと併用します(アクセントは塗りつぶしのみ対応)。",
				},
				noWrap: {
					description: "ラベルを1行に収め、省略記号で切り詰めます。",
				},
				disabled: {
					description: "操作不可。クリックがハンドラーに届くことはありません。",
				},
				pending: {
					description:
						"コンテンツの代わりに進行状況の円を表示します。ボタンはフォーカス可能なままですが、クリックは無視されます。",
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
					description: "フォーム内のボタン用の、ネイティブのボタンタイプ。",
				},
				pendingLabel: {
					description: "保留中にラベルの後に読み上げられる語(「Save pending」)。翻訳する場合は設定してください。",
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
				saving: "保存中…",
				overAnImage: "画像の上",
				link: "リンク",
			},
		},
		icon: {
			name: "アイコン",
			description:
				"名前で指定するSpectrumワークフローアイコンで、現在のテキストカラーで描画されます。それ自体が意味を持つ場合はラベルを付け、隣接するテキストがすでに同じことを示している場合はラベルを空にしてください。",
			props: {
				name: {
					description:
						"ワークフローアイコン名(`Edit`、`Delete`、`Star` など)。アイコンフィールドは利用可能なすべての名前を提案します。",
					placeholder: "例: Edit",
				},
				size: {
					description: "Spectrumアイコンのサイズ。",
				},
				label: {
					description: "アクセシブルな名前。空にすると、アイコンは装飾用としてスクリーンリーダーから隠されます。",
					placeholder: "例: Favorite",
				},
				flipRtl: {
					description: "右から左のページでアイコンを反転します(矢印など、方向に依存するアイコン用)。",
				},
			},
			presets: {
				default: "デフォルト",
				largeLabelled: "大、ラベル付き",
				directionAware: "方向対応",
				small: "小",
			},
		},
		"progress-circle": {
			name: "プログレスサークル",
			description:
				"何かが読み込み中であること、または操作がどこまで進んだかを示します。期間が不明な場合は不確定、値(0〜100)がある場合はそれを表示します。",
			props: {
				size: {
					description: "円のサイズ。",
				},
				staticWhite: {
					description: "画像やカラー背景の上で使う白。",
				},
				indeterminate: {
					description: "値を表示せずに回転します。`value` が設定されていない場合も同様です。",
				},
				value: {
					description: "0から100までの進行状況。期間が不明な場合は省略する(または `indeterminate` を設定する)。",
				},
				label: {
					description: "プログレスバーのアクセシブルな名前。",
				},
			},
			presets: {
				default: "デフォルト",
				loadingIndeterminate: "読み込み中(不確定)",
				almostDone: "ほぼ完了",
				overAnImage: "画像の上",
			},
		},
	},
	preview: {
		hideCode: "コードを隠す",
		code: "コード",
		presets: "%{name} のプリセット",
		description:
			"imba-spectrum-next のすべてのコンポーネント。プリセットを切り替えてバリアントを確認したり、コードを開いてコピーしたり、コンポーネントのページですべてのオプションを確認したりできます。上部のテーマ切り替えもここに適用されます。",
	},
	codeBlock: {
		copied: "コピーしました",
		copy: "コピー",
	},
	mods: {
		help: "Spectrumは独自のトークンよりも先にこれらのカスタムプロパティを読み取ります。タグ(以下のように)または任意の祖先要素に設定して、Spectrumのセレクタを上書きせずにスタイルを変更できます。",
		filter: "フィルター、例: radius",
		property: "カスタムプロパティ",
		current: "現在の値",
		override: "オーバーライド",
		value: "値",
		overrideName: "%{name} をオーバーライド",
		none: "一致するカスタムプロパティはありません。",
	},
	iconPicker: {
		none: "一致するアイコンがありません",
		loading: "アイコンを読み込み中…",
	},
	editor: {
		notBuilt: "コードエディタはまだビルドされていません: `bun run build` を実行してください",
		failed: "エディタを読み込めませんでした: %{error}",
		loading: "エディタを読み込み中…",
	},
	getStarted: {
		description:
			"Adobe Spectrumのスタイルを適用したImbaコンポーネント。各コンポーネントは3つのImbaファイルで構成されます。タグ、ImbaにコピーされたSpectrumのCSS(.styles.imba)、そしてすべてのデータを持つmobx-state-treeストア(.store.imba)です。既存のImba + Bunプロジェクトで、これらの手順はおよそ10分で完了します。",
		toc: "このページの内容",
		terminal: "ターミナル",
		sections: {
			install: "1. インストール",
			compile: "2. node_modulesからImbaをコンパイル",
			theme: "3. テーマを適用",
			icons: "4. アイコンを配信",
			button: "5. ボタンを追加",
			store: "6. ストアから操作",
			restyle: "7. スタイルの変更",
		},
		install: {
			registry:
				"このパッケージはGitHub Packagesに `@illogikal/imba-spectrum-next` として公開されています。パッケージを読み取れるGitHubトークン(`read:packages`)を `GITHUB_TOKEN` に設定し、`@illogikal` スコープをGitHubのレジストリに向けてください:",
			manager: "パッケージマネージャー",
			alias: "次に、プレーンな名前でインストールし、すべてのインポートが `imba-spectrum-next/…` になるようにします:",
		},
		compile: {
			browser:
				"このパッケージはコンパイル済みのJavaScriptではなくImbaのソースを配布しているため、ビルドは `node_modules/imba-spectrum-next` 内の.imbaファイルもコンパイルする必要があります。パッケージにはそれを行うBunプラグイン(`imba-spectrum-next/bun-plugin`)が含まれています。ブラウザ向けビルドで使用してください:",
			preload:
				"Bunが直接実行するコード(サーバー、テスト)にも、`bunfig.toml` に記載されたプリロードファイル(`preload = ['./preload.ts']`)からプラグインが必要です:",
		},
		theme: {
			apply:
				"パッケージをインポートすると、Spectrumのトークンが読み込まれます。`theme.apply!` は色、スケール、方向のクラスを<html>に設定し、(localStorageに保存される)テーマストアと同期させます。",
			manual: "`theme.apply!` を使わない場合は、自分でクラスを<html>に設定してください:",
		},
		icons: {
			serve:
				"アイコンはSpectrumのワークフローアイコンで、`/icons/<Name>.svg` から名前で読み込まれます。パッケージから配信するか(ドキュメントサーバーも同様にしています)、`setIconBaseUrl(url)` でコンポーネントに別の場所を指定してください。",
		},
		button: {
			attributes:
				"属性はどのImbaタグでも同じように機能します。各コンポーネントのページにはエディタがあり、そこでオプションを変更してコードをコピーできます。",
			next: "[Buttonのページを開く](/components/button) · [すべてのコンポーネントをプレビュー](/preview)",
		},
		store: {
			intro:
				"コンポーネントのすべてのデータはmobx-state-treeストアに存在します。独自のストアを渡して、どこからでも変更できます。ボタンは再レンダリングされます。無効な値は無視されるため、ストアには常にSpectrumが描画できる何かが保持されます。",
		},
		restyle: {
			mods: "Spectrumの --mod-* カスタムプロパティを、コンポーネントまたは任意の祖先要素に設定します。各コンポーネントのページには、その現在の値とともにModsの下に一覧表示されています。アプリ全体の変更には、トークンをオーバーライドしてください。[CSS変数](/variables)のページにすべて一覧表示されています。",
		},
	},
	variables: {
		description:
			"このページのすべてのSpectrumトークンと、現在のテーマでの値。名前をクリックすると var(--name) をコピーします。アプリ全体のスタイルを変更するにはグローバルCSSでオーバーライドしてください。コンポーネントのページには、各コンポーネント固有の --mod-* プロパティが一覧表示されています。",
		search: "名前と値を検索、例: 「gray 800」または「button」",
		searchLabel: "変数を検索",
		definedIn: "定義場所",
		all: "すべて",
		groups: {
			global: "グローバル",
			light: "ライト",
			dark: "ダーク",
			medium: "中スケール",
			large: "大スケール",
		},
		kindsLabel: "種類",
		kinds: {
			color: "色",
			size: "サイズ",
			duration: "持続時間",
			opacity: "不透明度",
			font: "フォント",
			other: "その他",
		},
		onlyReferences: "参照のみ",
		showChain: "var()チェーンを表示",
		count: {
			one: "%{total} 件中 %{count} 件の変数",
			other: "%{total} 件中 %{count} 件の変数",
		},
		clear: "フィルターをクリア",
		section: "%{name} (%{count})",
		copyTitle: "var(…)をコピー",
		copied: "var()をコピーしました",
		more: "さらに表示(残り %{count} 件)",
		none: "これらのフィルターに一致する変数はありません。",
	},
	colorStudio: {
		description:
			"色を選び、ハーモニーを探索し、画像から色を抽出し、パレットを作成します。任意のスウォッチをクリックするとパレットに追加されます。パレット内の色をクリックすると編集できます。パレットはこのブラウザに保存されます。",
		addColor: "%{color} をパレットに追加",
		area: "彩度と明度",
		areaValue: "彩度 %{saturation}%、明度 %{brightness}%",
		picker: "ピッカー",
		pick: "選択",
		hue: "色相 %{value}°",
		opacity: "不透明度 %{value}%",
		value: "カラー値",
		invalid: "色ではありません",
		format: "形式",
		add: "パレットに追加",
		copied: "コピーしました",
		copy: "コピー",
		harmoniesTitle: "ハーモニー",
		harmonies: {
			analogous: "類似色",
			monochrome: "モノクロマティック",
			splitComplement: "スプリット補色",
			triad: "トライアド",
			tetrad: "テトラード",
			complement: "補色",
		},
		counts: {
			analogousResults: "色",
			analogousSlices: "広がり",
			monochromeResults: "色",
		},
		tokensAndImage: "Spectrumトークンと画像",
		nearest: "最も近いSpectrumカラー",
		nearestHelp:
			"このテーマで現在の色に最も近いSpectrumのカラースケールトークン。クリックすると var(…) をコピーします。",
		copiedVar: "var()をコピーしました",
		fromImage: "画像からの色",
		imageAlt: "色を抽出する画像",
		drop: "ここに画像をドロップするか、クリックして選択してください",
		removeImage: "画像を削除",
		paletteTitle: "パレット",
		palette: "パレット (%{count})",
		copyList: "リストをコピー",
		copyCss: "CSS変数としてコピー",
		clear: "クリア",
		editTitle: "この色を編集",
		edit: "%{color} を編集",
		remove: "%{color} を削除",
		empty: "空です。スウォッチをクリックするか、パレットに追加してください。",
	},
	parse: {
		unclosedString: "文字列が閉じられていません",
		literalOnly: "ここではリテラル値のみ編集できます",
		unknown: '不明な値 "%{name}" は無視されます',
		twice: '"%{name}" が2回設定されています。最後の値が優先されます',
		unclosedCall: "create%{tag}Store の後の ( が閉じられていません",
		unclosedValues: "ストアの値の { が閉じられていません",
		unexpectedInValues: 'ストアの値に予期しない "%{char}" があります',
		expectedPair: '%{name}: "name: value" が必要です',
		noTag: "<%{tag}> タグが見つかりません",
		unclosedStyle: "スタイルブロックの [ が閉じられていません",
		unexpected: '予期しない "%{char}"',
		unclosedTag: "<%{tag}> の閉じる > がありません",
		noContent: "<%{tag}> はテキストコンテンツを受け付けません",
		unclosedContent: "> の後の文字列が閉じられていません",
		contentString: "> の後のコンテンツは引用符で囲まれた文字列である必要があります",
	},
};

export default ja;
