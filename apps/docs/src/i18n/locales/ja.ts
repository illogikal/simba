/**
 * 日本語。locales/en.ts からの翻訳で、キーと `%{…}` プレースホルダーは同じです(詳細は
 * en.ts と ../index.ts を参照)。`one`/`other` は複数形(日本語では区別なし、両方同じ値)。
 * `code` と [link](/path) は docs/rich.imba が描画するため、そのまま残します。
 */
import type { Messages } from "../index";

const ja: Messages = {
	guides: {
		data: "静的データ",
		getStarted: "はじめに",
		preview: "コンポーネントのプレビュー",
		variables: "CSS変数",
		theme: "テーマ",
		colors: "カラースタジオ",
		formSubmit: "フォーム送信",
		why: "simba を選ぶ理由",
		showcase: "ショーケース",
		layouts: "レイアウト",
	},
	layouts: {
		title: "レイアウト",
		description:
			"ほかのコンポーネントを配置するためのコンポーネント。行と列、グリッド、面、ページのヘッダーとツールバー、そしてアプリ全体の枠。Spectrum の余白を使い、ウィンドウではなく自分の幅に応じて形を変え、div とほぼ同じコストで動きます。",
		onThisPage: "このページの内容",
		sections: {
			rows: "行と列",
			grids: "グリッド",
			surfaces: "面と幅",
			pages: "ページのヘッダー、ツールバー、スクロール",
			frame: "アプリの枠",
			values: "余白の値",
		},
		rows: {
			body: "[Flex](/components/flex) は子要素を行か列に並べて間に余白を取り、[Spacer](/components/spacer) は残りの幅を取って後続を端へ押し出します。`list` を付けると、スクリーンリーダーが数えるリストになります。`reverse` や `order` はありません。どちらもキーボードの順序と違う順に表示してしまうからです。",
		},
		grids: {
			body: "[Grid](/components/grid) は子要素を列に並べます。列数を指定するか、最小幅で入るだけ並べるか、列幅を指定します。`stackBelow` を付けると、グリッド自身の幅が足りなくなったところで 1 列になります。狭いカードの中のグリッドは、ウィンドウが広くても積み重なります。列は常に縮められるので、長い行はページを広げずにセルの中でスクロールします。",
		},
		surfaces: {
			body: "[Box](/components/box) は面です。Spectrum の背景レイヤーのひとつで、内側に余白があり、たいてい枠線があります。そこに見出しと操作を加えたのが Card、くぼんだ枠が Well です。[Container](/components/container) はコンテンツを読みやすい幅に保ち、左右に余白を取ります。",
		},
		pages: {
			body: "[PageHeader](/components/page-header) はページのタイトル、その説明、操作をまとめたもので、ヘッダーの幅が足りなくなると操作はタイトルの下に回ります。[Toolbar](/components/toolbar) は操作の並びを 1 つの Tab 停止点にし、その中を矢印キーで移動させます。[ScrollArea](/components/scroll-area) は単独でスクロールする領域で、名前を付けるとキーボードでもスクロールできます。",
		},
		frame: {
			body: "[AppFrame](/components/app-frame) はアプリの骨組みです。ヘッダー、ページ横のナビゲーション、ページ本体、必要ならサイドとフッター。それぞれスクリーンリーダーが期待するランドマークになります。フレームが狭いと、ナビゲーションはメニューボタンの奥のパネルになります。このサイトもそのひとつです。下の例は contained なので、ウィンドウではなく自分の枠を埋めます。",
		},
		values: {
			body: "gap と padding には Spectrum の余白スケールの番号（`'300'` は `--spectrum-spacing-300`。テーマでトークンを変えると、それを使うレイアウトがすべて追従します）か、CSS の余白値を指定でき、ひとつの値の中で混ぜることもできます。色や単位のない数など、それ以外の値は受け付けず、開発時には警告が出ます。",
		},
		demo: {
			inbox: "受信トレイ",
			markRead: "すべて既読",
			compose: "作成",
			card: "カード %{n}",
			wide: "幅の 2 つ分",
			narrow: "1 つ分",
			layer1: "レイヤー 1・枠線あり",
			layer2: "レイヤー 2",
			elevated: "浮き上がり",
			files: "ファイル",
			filesDescription: "チームが共有したすべて。",
			upload: "アップロード",
			tiles: "タイル",
			list: "リスト",
			find: "ファイルを検索",
			file: "ファイル %{n}",
			folders: "フォルダー",
			menu: "メニュー",
			brand: "Simba メール",
			sent: "送信済み",
		},
	},
	data: {
		title: "静的データ",
		description:
			"どのアプリにも必要で、誰も手入力したくない一覧です。国、州、タイムゾーン、単位。読み込めるデータとしても、そのひとつを読み込む選択コンポーネントとしても使えます。",
		onThisPage: "このページの内容",
		sections: {
			try: "試す",
			pickers: "パックごとに 1 つ",
			packs: "収録しているもの",
			filtering: "一覧を絞る",
			staleness: "古びさせない",
		},
		try: {
			body: "`DataPicker` は一覧をあらかじめ持ったコンボボックスです。入力すると絞り込まれ、名前はページの言語で表示されます。このリポジトリのファイルではなくブラウザーから取り出しているからです。",
			label: "国",
		},
		pickers: {
			body: "13 個のタグ、パックごとに 1 つです。どれも `kind` を埋めただけの `DataPicker` で、ほかは何も変えていません。フォームでは `<DataPicker kind='blood-types'>` より `<BloodTypePicker>` のほうが読みやすいからです。コンボボックスのプロパティはそのまま使え、`kind=` も引き続き優先されます。",
		},
		packs: {
			body: "%{count} 個のパック。パックとはデータに、出どころと最後に確認した時期の控えを添えたものです。",
			caption: "各パックと、その出典、最後に突き合わせた日。",
			fromEngine: "エンジンから",
			columns: {
				kind: "kind",
				rows: "行数",
				source: "出典",
				checked: "最終確認",
			},
		},
		filtering: {
			body: "250 か国すべてを先頭に並べたいフォームはそうありません。どのパックも同じ 4 つを受け取り、重ねて使えます。`only`、次に `except`、次に `first` の順です。",
			props: {
				only: "コードで指定したものだけを残します。",
				except: "指定したものを除きます。",
				first: "下の一覧から消さずに、先頭へ引き上げます。",
				sections: "パックが見出しを持つ場合に、それを描きます。",
				locale: "ページの言語ではなく、この言語で行の名前を出します。",
			},
		},
		staleness: {
			body: "かつて正しかったデータは、静かに誤りへ変わります。各パックは最後に確認した日と、どれくらいの頻度で見直す価値があるかを記録していて、`bun run data:check` が期限切れのものを教えます。終了コードが 0 以外になるので、CI の工程を失敗させられます。",
			drift:
				"これでわかるのは誰かが*見たか*どうかです。データが今も*正しいか*はテストが確かめ、ネットワークなしで動きます。すべてのコードがブラウザー自身の表で解決できること、そして 2 つのコードが同じ名前にならないこと。後者が内側から見た廃止コードの姿です。CLDR は廃止されたコードを削除せず、後継へ読み替えるからです。",
		},
		cadence: {
			never: "固定",
			years: "毎年",
			months: "毎月",
			weeks: "毎週",
		},
	},
	app: {
		brandName: "Simba",
		pageTitle: "%{name} · simba",
		pageFailed: "このページの一部を読み込めませんでした。",
		retry: "再試行",
		components: "コンポーネント",
		guides: "ガイド",
		siteNav: "サイト",
		// the button that opens the navigation on a narrow window
		menu: "メニュー",
		filterComponents: "コンポーネントを絞り込む",
		noComponentsMatch: "「%{query}」に一致するコンポーネントはありません",
		home: {
			description:
				"Adobe Spectrumのスタイルを適用したImbaコンポーネント。各コンポーネントは3つのImbaファイルで構成されます。タグ、ImbaにコピーされたSpectrumのCSS(.styles.imba)、そしてすべてのデータを持つmobx-state-treeストア(.store.imba)です。このページにはライブプレビュー、オプション、双方向のコードエディタ、API、Spectrumの--mod-*オーバーライドがあります。",
			useComponent: "コンポーネントを使う",
			why: "なぜ simba？",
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
		// the switch that shows the custom theme or simba's own look; %{name} is the theme's name
		custom: "「%{name}」を使う",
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
		colorType: "CSS の色",
		colorListType: "CSS の色、カンマ区切り",
	},
	docs: {
		aboutProp: "%{name} について",
		coerce: {
			boolean: "yesかnoを指定してください",
			number: "数値を指定してください",
			enum: "%{values} のいずれかを指定してください",
			text: "テキストを指定してください",
		},
		groups: {
			behaviour: "ふるまい",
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
			auto: "自動",
			elevated: "浮き上がり",
			"2": "レイヤー 2",
			"1": "レイヤー 1",
			base: "ベース",
			evenly: "均等",
			around: "周囲に均等",
			between: "間に均等",
			baseline: "ベースライン",
			stretch: "引き伸ばす",
			column: "列",
			row: "行",
			clear: "透明",
			heading: "見出し",
			body: "本文",
			detail: "詳細",
			code: "コード",
			overflow: "オーバーフロー",
			workflow: "ワークフロー",
			ui: "UI",
			confirmation: "確認",
			information: "情報",
			destructive: "破壊的",
			side: "横",
			detached: "分離",
			thumbnail: "サムネイル",
			help: "ヘルプ",
			heavy: "太字",
			letterSpacing: "字間",
			wordSpacing: "語間",
			transform: "大文字・小文字",
			decoration: "装飾線",
			align: "行揃え",
			verticalAlign: "縦方向の揃え",
			position: "上付き",
			caps: "スモールキャップス",
			numeric: "数字",
			features: "フォント機能",
			more: "その他",
			all: "5 つすべて",
			weight: "ウェイト",
			size: "サイズ",
			family: "フォントファミリー",
			style: "スタイル",
			lineHeight: "行の高さ",
			corners: "角",
			circular: "円形",
			color: "色",
			hue: "色相",
			opacity: "不透明度",
			photo: "写真 1 枚",
			photos: "画像",
			papers: "書類",
			mixed: "画像とファイル",
			asc: "小さい順",
			desc: "大きい順",
			rectangle: "長方形",
			password: "パスワード",
			time: "時刻",
			noSearchResults: "該当なし",
			timeout: "時間切れ",
			unauthorized: "権限がありません",
			unavailable: "利用できません",
			search: "検索",
			text: "テキスト",
			date: "日付",
			number: "数値",
			email: "メール",
			tel: "電話",
			url: "ウェブアドレス",
			"top-start": "左上",
			"top-end": "右上",
			"bottom-start": "左下",
			"bottom-end": "右下",
			page: "ページボタン",
			and: "すべて",
			or: "どれか一つ",
			menu: "すること",
			listbox: "選択肢",
			single: "一つずつ",
			multiple: "いくつも",
			explicit: "ページを入力",
			button: "前へと次へ",
			standalone: "単独",
			marker: "蛍光ペンの帯",
			full: "行全体",
			underline: "下線",
			upload: "アップロード",
			notFound: "見つからない",
			error: "エラー",
			polite: "合間を待つ",
			assertive: "割り込む",
			staticBlack: "常に黒",
			inline: "行の中",
			screen: "ページの上",
			invalid: "検査して誤り",
			valid: "検査して問題なし",
			contains: "どこでも",
			starts: "先頭",
			decimal: "そのままの数",
			currency: "金額",
			percent: "パーセント",
			browser: "ブラウザーの窓",
			phone: "スマートフォン",
			both: "両方",
			square: "四角",
			"hue-lightness": "レインボー：色相と明るさ",
			"hue-saturation": "レインボー：色相と濃さ",
			hsv: "HSV",
			oklch: "OKLCH",
			okhsv: "OKHSV",
			hex: "Hex",
			rgb: "rgb()",
			hsl: "hsl()",
			x: "色の濃さ",
			y: "明るさ",
			saturation: "色の濃さ",
			value: "明るさ",
			alpha: "不透明さ",
			center: "中央",
			"space-between": "均等に配置",
			vertical: "縦向き",
			horizontal: "横向き",
			overBackground: "背景の上",
			staticWhite: "固定白",
			pointerdown: "押した時",
			click: "離したとき",
			start: "先頭側",
			end: "末尾側",
			compact: "コンパクト",
			regular: "標準",
			spacious: "ゆったり",
			checkbox: "角のマーク",
			ordered: "番号つき",
			highlight: "強調のみ",
			image: "画像",
			file: "ファイル",
			folder: "フォルダー",
			chevron: "山形",
			slash: "スラッシュ",
			dot: "中黒",
			toolbar: "ツールバー",
			group: "グループ",
			left: "左",
			right: "右",
			informative: "情報",
			neutral: "ニュートラル",
			colored: "状態で",
			positive: "良好",
			notice: "注意",
			negative: "問題",
			gray: "グレー",
			red: "レッド",
			orange: "オレンジ",
			yellow: "イエロー",
			chartreuse: "シャルトリューズ",
			celery: "セロリ",
			green: "グリーン",
			seafoam: "シーフォーム",
			cyan: "シアン",
			indigo: "インディゴ",
			purple: "パープル",
			fuchsia: "フクシア",
			magenta: "マゼンタ",
			blue: "ブルー",
			none: "固定しない",
			"block-start": "上",
			"block-end": "下",
			"inline-start": "先頭",
			"inline-end": "末尾",
			online: "オンライン",
			idle: "離席中",
			busy: "取り込み中",
			offline: "オフライン",
			XXXS: "極小",
			XXXL: "極大",
			standard: "標準",
			quiet: "クワイエット",
			white: "固定の白",
			black: "固定の黒",
			default: "既定",
			current: "文字色",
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
			success: "成功",
			danger: "危険",
			warning: "警告",
			info: "情報",
			light: "ライト",
			dark: "ダーク",
			fill: "塗りつぶし",
			outline: "アウトライン",
			top: "上",
			bottom: "下",
			fullscreen: "全画面",
			fullscreenTakeover: "画面いっぱい",
			verticalRight: "右側",
			step: "1 つずつ",
			continuous: "止まらない",
		},
	},
	components: {
		"app-frame": {
			name: "アプリフレーム",
			description:
				"アプリの骨組み。ヘッダー、横のナビゲーション、ページ本体、必要ならサイドとフッター。それぞれスクリーンリーダーが期待するランドマークになります。ウィンドウではなくフレーム自身が狭くなると、ナビゲーションはメニューボタンで開くパネルになります。",
			props: {
				stickyHeader: { description: "ページをスクロールしてもヘッダーは上に、ナビゲーションは横に留まります。" },
				navWidth: { description: "ページ横のナビゲーションの幅。CSS の長さかピクセル数。" },
				asideWidth: { description: "サイドがあるときのその幅。" },
				narrowAt: {
					description:
						"この幅（フレーム自身の幅）を下回ると、ナビゲーションはメニューボタンで開くパネルになります。空なら切り替えません。",
				},
				navOpen: { description: "パネルが開いている（狭いときのみ）。" },
				contained: {
					description:
						"ウィンドウではなく親要素を満たします。ページ内に表示するアプリ向けで、パネルもフレームの上だけに出ます。",
				},
				navLabel: { description: "ナビゲーションの名前。ランドマーク名として読み上げられます。" },
				menuLabel: { description: "それを開くメニューボタンの名前。" },
			},
			presets: {
				default: "広い",
				narrow: "狭い",
				narrowOpen: "狭い・メニューを開く",
			},
			slots: {
				header: "上部に並べるもの。ブランドやアプリ全体の操作。",
				nav: "横のナビゲーション。たいてい SideNav。",
				default: "ページ本体。",
				aside: "ページの横に置くもの。詳細、ヘルプ、アクティビティ。",
				footer: "下部に置くもの。",
			},
			demo: {
				aside: "開いているメッセージの詳細",
				brand: "Simba メール",
				sections: "フォルダー",
				inbox: "受信トレイ",
				sent: "送信済み",
				drafts: "下書き",
				page: "ここにページが入ります。",
				footer: "フッター",
			},
		},
		"scroll-area": {
			name: "スクロール領域",
			description:
				"単独でスクロールし、ページ全体には波及しない領域です。名前を付けると Tab で止まる領域になり、キーボードでもスクロールできます。",
			props: {
				direction: { description: "スクロールする向き。" },
				maxHeight: { description: "スクロールが始まるまでの最大の高さ。CSS の長さかピクセル数。" },
				label: { description: "中身の名前。領域の名前として読み上げられ、名前があると Tab で止まります。" },
				contain: { description: "端まで達したスクロールが背後のページに伝わりません。" },
			},
			presets: {
				default: "縦",
				horizontal: "横",
			},
			slots: {
				default: "スクロールする内容。",
			},
			demo: {
				row: "%{n} 行目",
			},
		},
		toolbar: {
			name: "ツールバー",
			description:
				"キーボードでは 1 つの停止点として扱う操作の並び。Tab で最後に使った操作に入り、矢印キーで移動し、Tab で抜けます。テキスト入力欄では矢印キーは入力欄のものです。",
			props: {
				size: {
					description: "中の操作の共通サイズ。サイズを指定していない操作がこのサイズになります。Auto ならそのまま。",
				},
				overflow: {
					description:
						"収まらないボタンを、次の行ではなく末尾の「その他」メニューに入れます。移るのはボタンだけで、ピッカーや検索はそのままです。",
				},
				moreLabel: { description: "「その他」メニューのボタン名。" },
				label: { description: "操作の用途。ツールバーの名前として読み上げられます。ページに複数あるときは必須です。" },
				wrap: { description: "収まらない操作は切れずに次の行に回ります。" },
				gap: { description: "操作間の余白。Spectrum の余白番号か CSS の値。" },
				plainTabbing: { description: "矢印キー移動をやめ、すべての操作を個別の Tab 停止点にします。" },
			},
			presets: {
				small: "小さい操作",
				overflow: "その他メニュー",
				default: "矢印キー",
				plainTabbing: "操作ごとに Tab",
			},
			slots: {
				default: "並び順どおりの操作。",
			},
			demo: {
				bold: "太字",
				italic: "斜体",
				underline: "下線",
				style: "スタイル",
				body: "本文",
				heading: "見出し",
				find: "検索",
			},
		},
		container: {
			name: "コンテナ",
			description:
				"コンテンツを読みやすい幅に保ち、左右に余白を取ります。S は読み物の段、M はフォームのページ、L は表のあるページ。独自の幅も指定できます。",
			props: {
				size: { description: "コンテンツの最大幅。" },
				maxWidth: { description: "サイズの代わりに使う独自の幅。CSS の長さかピクセル数。" },
				padding: { description: "左右の余白。狭いウィンドウではこれだけになります。" },
				centered: { description: "先頭ではなく中央に置きます。" },
			},
			presets: {
				default: "広いページ",
				reading: "読み物の段",
				own: "独自の幅",
			},
			slots: {
				default: "ページの内容。",
			},
			demo: {
				content: "内容",
			},
		},
		"page-header": {
			name: "ページヘッダー",
			description:
				"ページのタイトル、その説明、同じ行に並ぶ操作。ウィンドウではなくヘッダー自身の幅が足りなくなると、操作はタイトルの下に回ります。",
			props: {
				heading: { description: "ページのタイトル。" },
				description: { description: "タイトルの下の 1〜2 文。" },
				level: { description: "ページ構造での見出しレベル。ページ自体のタイトルなら h1。" },
				size: { description: "Spectrum の見出しスケールでのタイトルの大きさ。" },
				divider: { description: "ヘッダー全体の下、ページとの間に引く線。" },
			},
			presets: {
				default: "操作あり",
				divider: "区切り線あり",
				small: "セクションの大きさ",
			},
			slots: {
				actions: "ページでできる操作のボタン。タイトル行の末尾に置かれます。",
				default: "ヘッダー全体の下に置くもの。パンくずやタブ。",
			},
			demo: {
				action: "作成",
			},
		},
		"visually-hidden": {
			name: "視覚的に非表示",
			description:
				"スクリーンリーダーは読み上げるが画面には出ない言葉。チェックボックス列の名前やアイコンの役割など。focusable にすると、スキップリンクのように Tab で到達したときに表示されます。",
			props: {
				focusable: {
					description: "中の何かがキーボードフォーカスを持つ間は表示されます。「本文へスキップ」リンクなど。",
				},
			},
			slots: { default: "隠す言葉やリンク。" },
			presets: {
				default: "隠れた言葉",
				skipLink: "スキップリンク",
			},
			demo: {
				note: "ここには何も見えませんが、スクリーンリーダーは「新着メッセージ 3 件」と読み上げます。",
				hidden: "新着メッセージ 3 件",
				tab: "Tab を押してください。下のリンクはフォーカスがある間だけ表示されます。",
				skip: "本文へスキップ",
			},
		},
		box: {
			name: "Box",
			description:
				"ものを載せる面です。Spectrum の背景レイヤーのひとつで、内側に余白があり、たいてい枠線があります。見出しと操作が必要なら Card、くぼんだ枠なら Well を使います。",
			props: {
				layer: {
					description:
						"どの Spectrum の背景で塗るか。ページ（ベース）、その上のパネル（1）、さらにその上（2）、またはなし。",
				},
				padding: { description: "内側の余白。Spectrum の余白番号か CSS の余白値。" },
				bordered: { description: "Spectrum のカードと同じグレーの枠線。" },
				radius: { description: "角の丸み。" },
				label: { description: "中身の名前。スクリーンリーダーが移動できる領域の名前として読み上げられます。" },
			},
			slots: { default: "Box に入れる内容。" },
			presets: {
				default: "パネル",
				layer2: "パネルの上",
				elevated: "浮き上がり",
				region: "名前付き領域",
			},
			demo: {
				text: "Box の上には何でも置けます。",
			},
		},
		spacer: {
			name: "Spacer",
			description:
				"Flex の中の余白。残りすべてを取って後続を反対端へ押し出すか、決まった量を取ります。スクリーンリーダーは読み飛ばします。",
			props: {
				size: { description: "空なら残りすべて。指定すればその量だけ。Spectrum の余白番号か CSS の値。" },
			},
			presets: {
				default: "残りすべて",
				fixed: "決まった量",
			},
		},
		grid: {
			name: "Grid",
			description:
				"子要素を列に並べます。列数を指定するか、入るだけ並べるか、列幅を指定します。ウィンドウではなく自身の幅が足りなくなると 1 列に積み重ねられます。",
			props: {
				columns: { description: "列数（'3'）、minItemWidth で入るだけ並べる 'auto'、または列そのもの（'2fr 1fr'）。" },
				minItemWidth: { description: "columns が 'auto' のときの列の最小幅。CSS の長さかピクセル数。" },
				gap: { description: "セル間の余白。Flex と同じ書き方です。" },
				rowGap: { description: "行間の余白。gap と違うときだけ指定します。" },
				align: { description: "行の中でのセルの揃え方。" },
				stackBelow: {
					description:
						"この幅（ウィンドウではなくグリッド自身の幅）を下回ると 1 列になります。CSS の長さかピクセル数。",
				},
				list: { description: "子要素をリストの項目にします。スクリーンリーダーが数えます。" },
				label: { description: "グリッドやリストの名前として読み上げられます。" },
			},
			slots: { default: "列に並べる子要素。" },
			presets: {
				default: "入るだけ",
				three: "3 列",
				split: "積み重なる分割",
				sidebar: "固定と可変",
			},
		},
		flex: {
			name: "Flex",
			description:
				"子要素を行または列に並べ、間に余白を取ります。専用のストアを持たないため、div とほぼ同じコストです。",
			props: {
				direction: { description: "子要素を行に並べるか列に並べるか。" },
				gap: { description: "子要素の間の余白。Spectrum の余白番号（'300'）か、CSS の余白値（'1rem'、'clamp(…)'）。" },
				align: { description: "並ぶ方向と直交する向きでの揃え方。" },
				justify: { description: "並ぶ方向に沿った余白の分け方。" },
				wrap: { description: "収まらない子要素を次の行に送ります。" },
				inline: { description: "独立した行を取らず、子要素の幅で文中に置かれます。" },
				padding: { description: "内側の余白。gap と同じ書き方で、CSS の padding のように最大 4 つの値。" },
				list: { description: "子要素をリストの項目にします。スクリーンリーダーが数えます。" },
				label: { description: "グループやリストの名前として読み上げられます。" },
			},
			slots: { default: "並べる子要素。" },
			presets: {
				default: "デフォルト",
				column: "列",
				toolbar: "両端に配置",
				wrapping: "折り返し",
				css: "CSS の値",
			},
		},
		"time-field": {
			name: "時刻フィールド",
			description:
				"時刻を入力または選択します。14:30、2pm、9h30 など普段の書き方で受け付け、読み手の言語の書き方で表示し、24 時間制の HH:MM で送信します。",
			props: {
				value: { description: "フォームが送信する時刻。24 時間制の HH:MM、または空。" },
				text: { description: "入力中にフィールドに入っている内容。コンポーネントが書き込みます。" },
				label: { description: "フィールドの上の文字。" },
				placeholder: { description: "フィールドが空のあいだ表示されます。" },
				locale: { description: "時刻を書く言語。空なら読み手の言語です。" },
				min: { description: "最も早い時刻(HH:MM)。リストはここから始まり、これより前の時刻は無効です。" },
				max: { description: "最も遅い時刻(HH:MM)。min より前なら、範囲は真夜中をまたぎます。" },
				step: { description: "リストの時刻の間隔(分)。矢印キーで時刻が動く幅でもあります。" },
				size: { description: "フィールドとその操作部品の大きさ。" },
				quiet: { description: "使われるまでフィールドの枠線を消します。" },
				sideLabel: { description: "ラベルをフィールドの上ではなく横に置きます。" },
				fullWidth: { description: "フィールドが入れ物いっぱいに広がります。" },
				clearable: { description: "フィールドの末尾に、中身を消す × を付けます。" },
				validation: {
					description:
						"有効、無効、またはどちらでもない。時刻でない文字や、min と max の外の時刻は、この値にかかわらず無効です。",
				},
				helpText: { description: "フィールドの下の一行。" },
				errorText: { description: "フィールドが無効なあいだ、ヘルプテキストの代わりに表示されます。" },
				required: { description: "これがないとフォームは送信されません。" },
				readOnly: { description: "表示され読み上げられますが、変更はできません。" },
				disabled: { description: "フィールドを使えません。" },
				name: { description: "フォームが時刻(HH:MM)を送る名前。" },
				open: { description: "リストが開いているかどうか。" },
			},
			presets: {
				default: "既定",
				officeHours: "勤務時間、15 分ごと",
				german: "ドイツ語",
				open: "開いた状態",
				sideLabel: "ラベルを横に",
				invalid: "無効",
				disabled: "無効化",
			},
			events: {
				change: "時刻が決まりました(選択、矢印キー、または入力して離れたとき)。detail に値と文字が入ります。",
				input: "時刻を入力しています。",
				open: "リストが開いた、または閉じました。",
			},
		},
		"tree-view": {
			name: "ツリービュー",
			description:
				"フォルダーとその中身を一行ずつ並べ、その場で開閉します。ファイルブラウザーのサイドバー、レイヤーパネル、目次などに使います。タブ移動先は一つで、矢印キーで行を移動し、右と左で開閉します。",
			props: {
				items: {
					description:
						"行の一覧。各行は label と、必要に応じて value、icon、thumbnail、disabled、children を持ちます。heading を付けた最上位の行はセクションの見出しになります。",
				},
				size: { description: "行のサイズ。" },
				variant: { description: "端から端までの行、個別のタイル、またはラベルの前にサムネイル付き。" },
				quiet: { description: "ホバーまたは選択されるまで行に背景を付けません。" },
				selection: { description: "なし、一度に一行、または複数。" },
				selected: { description: "選択中の行のキー。" },
				expanded: { description: "開いているフォルダーのキー。" },
				label: { description: "スクリーンリーダー向けのツリーの名前。" },
			},
			presets: {
				default: "デフォルト",
				quiet: "控えめ",
				detached: "分離",
				thumbnail: "サムネイル",
				multiple: "複数選択",
				small: "小",
				large: "大",
			},
			events: {
				select: "行が選択された。detail にはそのキーと現在選択中のキーが入ります。",
				toggle: "フォルダーが開いた、または閉じた。detail にはそのキーと open が入ります。",
			},
			demo: {
				projects: "プロジェクト",
				archive: "アーカイブ",
				music: "音楽",
			},
		},
		form: {
			name: "フォーム",
			description:
				"ラベル付きのフィールド（ラベルは上、または横の専用の列）と、送信するボタンを並べます。各フィールドはラベルと一緒に FormItem に入れます。本物のフォームなので、Enter キーで送信し、ブラウザーが必須フィールドを確認し、submit に値が入ります。",
			props: {
				labelPosition: { description: "ラベルをフィールドの上に置くか、横の専用の列に置くか。" },
				labelAlignment: { description: "横に置いたラベルを列の中でどう揃えるか。" },
				disabled: { description: "中のすべてのフィールドを一度に無効にします。" },
				name: { description: "ページのスクリプト向けのフォーム名。" },
				action: {
					description: "ブラウザーの送信先。空のときはページに留まり、submit に入った値をページが送信します。",
				},
				method: { description: "action があるときのブラウザーの送信方法。" },
				noValidate: { description: "ブラウザーの確認を省略します。独自に確認するページ向けです。" },
				label: { description: "スクリーンリーダー向けのフォームの名前。これによりランドマークになります。" },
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
		},
		tray: {
			name: "トレイ",
			description:
				"ウィンドウの下端から暗くなったページの上にせり上がるパネルで、大きな画面なら Popover やダイアログに入れるもの（メニュー、ピッカー、短いフォーム）を入れます。縦向きではウィンドウ幅、横向きでは 375px です。",
			props: {
				label: { description: "スクリーンリーダー向けのトレイの名前。中身に見出しを置くほうが適切です。" },
				dismissable: { description: "暗くなったページのクリックで閉じます。" },
				dismissOnEscape: { description: "Escape キーで閉じます。" },
				open: { description: "表示されているかどうか。" },
			},
			presets: {
				default: "デフォルト",
				mustAnswer: "回答が必要",
			},
			events: {
				close: "閉じた（Escape キー、ページのクリック、またはページが open を設定した）。",
			},
			slots: {
				default: "トレイの中身。",
			},
			demo: {
				open: "トレイを開く",
				heading: "並べ替え",
				name: "名前",
				date: "変更日",
				size: "サイズ",
			},
		},
		"alert-dialog": {
			name: "アラートダイアログ",
			description:
				"「3 件のファイルを削除しますか？」のように、ページが答えを待つ質問や警告で、短い説明と最大 3 つのボタンを持ちます。Escape キーでキャンセルし、暗くなったページのクリックでは閉じません。コードからは confirm() で質問して答えを待てます。",
			props: {
				variant: {
					description:
						"Spectrum の種類：確認（アクセントボタン）、情報・警告・エラー（アウトラインボタン。警告とエラーは記号付き）、破壊的（赤いボタン。フォーカスはキャンセルから始まります）。",
				},
				heading: { description: "質問。スクリーンリーダー向けのダイアログの名前になります。" },
				content: { description: "見出しの下の文言。スクリーンリーダー向けの説明になります。子要素で置き換えます。" },
				primaryLabel: { description: "ダイアログが求める答え。最後に置かれ、最も目立ちます。" },
				secondaryLabel: { description: "主な答えの前に置く 2 つ目の答え。空のときはなし。" },
				cancelLabel: { description: "答えずに抜ける方法。最初に置かれます。空のときはなし。" },
				dismissOnEscape: { description: "Escape キーでキャンセルします。ボタンで答える必要があるときはオフにします。" },
				open: { description: "表示されているかどうか。どのボタンでも閉じます。" },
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
		},
		"alert-banner": {
			name: "アラートバナー",
			description:
				"ページやパネルの上部に横に伸びるバーで、接続の切断やセッションの終了などアプリ全体に関わることを伝え、必要ならそれに対する操作を一つ添えます。ページの一部についてのメッセージはインラインアラート、現れて消えるものは Toast を使います。",
			props: {
				variant: {
					description:
						"ニュートラル、情報、成功、警告、エラー。成功と警告は simba 独自で、Spectrum の成功色と注意色を使います。警告はオレンジに暗い文字です。",
				},
				text: { description: "メッセージ。子要素で置き換えます。" },
				actionLabel: { description: "それに対する一つの操作。末尾のアウトラインボタンになります。空のときはなし。" },
				dismissable: {
					description: "区切り線の後の閉じるボタン。原因が解消するまで残す必要のあるバナーではオフにします。",
				},
				closeLabel: { description: "スクリーンリーダー向けの閉じるボタンの名前。" },
				open: { description: "表示されているかどうか。閉じるボタンで閉じます。" },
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
		},
		"contextual-help": {
			name: "コンテキストヘルプ",
			description:
				"フィールドや見出しの横に置く小さな控えめのボタンで、それについての短い説明と、必要なら詳細へのリンクを開きます。一、二文向けです。フォームや入力するものには専用の Popover を使います。",
			props: {
				icon: { description: "隣の要素について知っておくとよいことには情報、使い方にはヘルプ。" },
				heading: { description: "カードの上部のタイトル。スクリーンリーダー向けのカードの名前にもなります。" },
				body: { description: "見出しの下の文言。一、二文を超えるときは子要素で置き換えます。" },
				linkLabel: { description: "末尾のリンクの文言。詳しい説明のある場所へのリンクです。" },
				linkHref: { description: "そのリンクの行き先。両方あるときだけリンクが表示されます。" },
				placement: { description: "ボタンのどちら側にカードを開くか。" },
				alignment: { description: "その辺に沿ってカードをどこに揃えるか。" },
				label: {
					description: "スクリーンリーダー向けのボタンの名前。空のときはアイコンに応じて「情報」または「ヘルプ」。",
				},
				open: { description: "カードが表示されているかどうか。Escape キーか外側のクリックで閉じます。" },
			},
			presets: {
				default: "デフォルト",
				open: "表示",
				withLink: "リンク付き",
				above: "上",
			},
			events: {
				open: "カードが開いた、または閉じた。開いたときは detail が true です。",
			},
			slots: {
				default: "見出しの下の文言。body の代わりになります。",
			},
			demo: {
				label: "権限",
			},
		},
		toast: {
			name: "トースト",
			description:
				"何かが起きた後にページの上に現れ、ひとりでに消える短いメッセージです（「保存しました」「アップロードに失敗しました」など）。ページに ToastRegion を一つ置き、toast() を呼びます。ポインターやフォーカスがある間は時間が止まります。操作の内容は関数で渡せます（タグの onAction、または toast() で）。Popover と同じようにフェードとスライドで出入りします。",
			props: {
				variant: { description: "ニュートラル、情報、成功、エラー。" },
				message: { description: "メッセージ。子要素で置き換えます。" },
				actionLabel: {
					description: "それに対する操作。アウトラインボタンになります。操作のあるトーストは時間切れになりません。",
				},
				dismissable: { description: "閉じるボタン。" },
				timeout: {
					description:
						"表示しておく時間（ミリ秒、5000 以上）。0 のときは閉じるまで表示します。プレイグラウンドは表示したままにするため 0 から始まります。",
				},
				closeLabel: { description: "スクリーンリーダー向けの閉じるボタンの名前。" },
				open: { description: "表示されているかどうか。時間切れか閉じると閉じます。" },
				id: { description: "キューの中のどのトーストか。同じ id を二度使うと最初のものを置き換えます。" },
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
		},
		tooltip: {
			name: "ツールチップ",
			description:
				"ポインターがコントロールの上で止まっている間、またはキーボードフォーカスがある間に、その横に表示される短いラベルです。コントロールの名前や説明を示します。じっくり読む内容や押すものは Popover に入れます。",
			props: {
				color: {
					description:
						"バリアントの代わりの独自の背景色（任意の CSS カラー）。記号はそのまま残ります。文言は読みやすいほうの黒か白になります。",
				},
				label: { description: "表示する文言。名前や一行程度に短くします。" },
				variant: {
					description:
						"Badge と同じすべての色：ニュートラルとアクセント、文言の前に記号が付く情報・成功・注意・エラー、グレーからマゼンタまでの 14 の名前付きの色、または背後の上に文言だけを置く透明。",
				},
				placement: { description: "コントロールのどちら側に表示するか。開始と終了は読む方向に従います。" },
				alignment: { description: "その辺に沿ってどこに揃えるか。" },
				tip: { description: "コントロールを指す小さな三角形。" },
				delay: {
					description:
						"表示されるまでポインターが止まっている時間（ミリ秒）。キーボードフォーカスではすぐに表示されます。",
				},
				disabled: { description: "表示しません。" },
				open: { description: "表示中かどうか。ツアーやスクリーンショットのために表示したままにするときに設定します。" },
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
			},
			slots: {
				default: "対象のコントロール。最初の子要素で、aria-describedby で説明を関連付けます。",
			},
			demo: {
				button: "リンクをコピー",
			},
		},
		code: {
			name: "コード",
			description: "名前、値、コードの一行を Spectrum のコード書体で。",
			props: {
				color: {
					description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-code-font-color フックを使います。",
				},
				inline: { description: "独立したブロックではなく、周りの文章の行の中に置きます。" },
				noMargin: { description: "Typography ブロックの中で Spectrum が上下に付ける余白をなくします。" },
				pre: { description: "改行と空白を保つコードブロック（<pre> の中）。" },
				text: { description: "タグに子要素がないときの文字。" },
				size: { description: "Spectrum のコードスケールでのサイズ(XS〜XL)。" },
				strong: { description: "Spectrum の strong 変種として強調します。" },
				emphasized: { description: "強調:ラテン文字では斜体、中国語・日本語・韓国語では太めになります。" },
			},
			presets: {
				block: "コードブロック",
				default: "既定",
				large: "大",
				strong: "強調(strong)",
			},
			slots: {
				default: "コード。",
			},
		},
		detail: {
			name: "詳細",
			description: "Spectrum の小さな大文字。グループの上のラベルや、いつ起きたかの表示に。",
			props: {
				color: {
					description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-detail-font-color フックを使います。",
				},
				inline: { description: "独立したブロックではなく、周りの文章の行の中に置きます。" },
				noMargin: { description: "Typography ブロックの中で Spectrum が上下に付ける余白をなくします。" },
				text: { description: "タグに子要素がないときの文字。" },
				size: { description: "Spectrum の詳細スケールでのサイズ(S〜XL)。" },
				light: { description: "詳細用の Spectrum の細めの太さ。" },
				serif: { description: "Spectrum のサンセリフではなくセリフ体で組みます。" },
				strong: { description: "Spectrum の strong 変種として強調します。" },
				emphasized: { description: "強調:ラテン文字では斜体、中国語・日本語・韓国語では太めになります。" },
			},
			presets: {
				default: "既定",
				large: "大",
				light: "細字",
				serif: "セリフ",
			},
			slots: {
				default: "詳細の文字。",
			},
		},
		body: {
			name: "本文",
			description: "Spectrum の文字スケールでの本文。段落、説明、メッセージなどに。",
			props: {
				color: {
					description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-body-font-color フックを使います。",
				},
				inline: { description: "独立したブロックではなく、周りの文章の行の中に置きます。" },
				noMargin: { description: "Typography ブロックの中で Spectrum が上下に付ける余白をなくします。" },
				text: { description: "タグに子要素がないときの文字。" },
				size: { description: "Spectrum の本文スケールでのサイズ(XS〜XXXL)。" },
				serif: { description: "Spectrum のサンセリフではなくセリフ体で組みます。" },
				strong: { description: "Spectrum の strong 変種として強調します。" },
				emphasized: { description: "強調:ラテン文字では斜体、中国語・日本語・韓国語では太めになります。" },
			},
			presets: {
				default: "既定",
				large: "大",
				serif: "セリフ",
				strong: "強調(strong)",
				emphasized: "強調",
			},
			slots: {
				default: "段落の文字。",
			},
		},
		heading: {
			name: "見出し",
			description:
				"ページやセクションの見出し。Spectrum の文字スケールに沿います。アウトラインのレベルは、指定がなければサイズから決まります。",
			props: {
				color: {
					description: "文言の独自の色（任意の CSS カラー）。Spectrum の --mod-heading-font-color フックを使います。",
				},
				inline: { description: "独立したブロックではなく、周りの文章の行の中に置きます。" },
				noMargin: { description: "Typography ブロックの中で Spectrum が上下に付ける余白をなくします。" },
				text: { description: "タグに子要素がないときの文字。" },
				size: { description: "Spectrum の見出しスケールでのサイズ(XXS〜XXXL)。" },
				weight: { description: "Spectrum の太字または細字。既定はそのままの太さ。" },
				serif: { description: "Spectrum のサンセリフではなくセリフ体で組みます。" },
				strong: { description: "Spectrum の strong 変種として強調します。" },
				emphasized: { description: "強調:ラテン文字では斜体、中国語・日本語・韓国語では太めになります。" },
				level: {
					description:
						"ページのアウトラインでの見出しレベル(1〜6)。0 ならサイズから決まります(XL 以上は 1、L は 2、M は 3 など)。",
				},
			},
			presets: {
				default: "既定",
				large: "大",
				heavy: "太字",
				light: "細字",
				serif: "セリフ",
				emphasized: "強調",
			},
			slots: {
				default: "見出しの文字。",
			},
		},
		"opacity-checkerboard": {
			name: "透明度チェッカーボード",
			description: "透明な部分の後ろに敷く Spectrum の灰色の市松模様。透明と白を見分けられます。",
			props: {
				position: {
					description: "マス目の開始位置(CSS の background-position)。並べた 2 つは同じ値なら揃います。空なら左上。",
				},
				size: { description: "マス 1 つの一辺(CSS の長さ)。空なら Spectrum の既定値。" },
			},
			presets: {
				default: "既定",
				small: "小さなマス",
				shifted: "ずらした位置",
			},
			slots: {
				default: "模様の上に重ねるもの。",
			},
			demo: {
				leaf: "切り抜かれた葉",
			},
		},
		underlay: {
			name: "アンダーレイ",
			description:
				"ページが自前で作るオーバーレイの後ろに敷く暗い層。Modal・Dialog・Drawer はブラウザー自身の背景を使います。",
			props: {
				open: { description: "表示するかどうか。フェードで出入りし、開いているあいだだけ押下を受け付けます。" },
				contained: { description: "ウィンドウ全体ではなく、位置指定された親だけを暗くします。" },
			},
			presets: {
				default: "開いた状態",
				shut: "閉じた状態",
			},
			events: {
				press: "押されました。ページはこれで上のオーバーレイを閉じます。",
			},
			demo: {
				text: "アンダーレイの下のパネル。暗い部分を押すと閉じます。",
			},
		},
		typography: {
			name: "タイポグラフィ",
			description:
				"見出し、段落、詳細、コードを Spectrum の間隔で並べるブロックです。ここの設定は 4 つのタグすべてに同時にかかり、それぞれが持つものだけを使います。コードには各タグがそのまま書かれます。",
			props: {
				lang: {
					description:
						"中の文章の言語。Spectrum は中国語・日本語・韓国語を CJK 書体とサイズで、アラビア語とヘブライ語をそれぞれの書体で組みます。空ならページに従います。このフィールドはこのドキュメントの言語を候補に出します。どの言語コードも入力できます。",
				},
				parts: {
					description:
						"4 つのうちどれを表示するか：詳細・見出し・本文・コードをそれぞれオン・オフでき、最初は 4 つすべてオンです。",
				},
				text: { description: "各タグに表示する文言。空のときはそれぞれ独自の文言。" },
				size: { description: "4 つすべてのサイズ。そのサイズがないタグは最も近いものを使います。" },
				color: { description: "4 つすべての文言の色。各タグの font-color フックを使います。" },
				serif: { description: "Spectrum のセリフ体（Code 以外）。" },
				emphasized: { description: "強調：ラテン文字では斜体。" },
				strong: { description: "太字：より重いウェイト。" },
				light: { description: "見出しと詳細の細いウェイト。本文とコードにはありません。" },
				inline: { description: "それぞれを周りの文章の行の中に置きます。" },
				pre: { description: "改行を保つブロックとしてのコード。" },
				noMargin: { description: "ブロック内の間隔をなくします。" },
			},
			presets: {
				default: "デフォルト",
				large: "特大",
				serif: "セリフ体",
				colored: "アクセントカラー、太字",
				inline: "インライン、余白なし",
				japanese: "日本語",
			},
			slots: {
				default: "見出し、本文、詳細、コード。",
			},
			demo: {
				detail: "アカウント",
				heading: "請求と請求書",
				body: "プランは毎月 1 日に更新されます。いつでも変更または停止できます。",
				code: "plan.renew()  # 毎月1日",
			},
		},
		well: {
			name: "ウェル",
			description: "周囲のページから何かを控えめに区切る枠。コード例、プレビュー、プレーヤーなどに。",
			props: {
				padding: { description: "枠が中身の周りに取る余白。なしは、中身が自前の余白を持つ場合に。" },
				label: { description: "枠の中身が何か。名前付きの領域として読み上げられます。空なら枠は装飾のままです。" },
			},
			presets: {
				default: "既定",
				noPadding: "余白なし",
				region: "名前付きの領域",
			},
			slots: {
				default: "ウェルが囲むもの。",
			},
			demo: {
				text: "ウェルには何でも入ります。コード例、プレビュー、プレーヤーなど。",
			},
		},
		thumbnail: {
			name: "サムネイル",
			description:
				"画像・レイヤー・色の小さな正方形のプレビュー。透明部分のある画像には市松模様が透けて見え、透明と白を見分けられます。",
			props: {
				src: { description: "画像のアドレス。" },
				alt: {
					description:
						"画像に写っているもの(見えない読み手のため)。空なら装飾として扱います。横のラベルが同じことを言っている場合はそれで構いません。",
				},
				size: { description: "Spectrum のサムネイルサイズ(50〜1000)。どの数値も最も近いサイズで描かれます。" },
				cover: { description: "画像を正方形いっぱいに広げて切り抜きます(収めるのではなく)。" },
				layer: { description: "レイヤーパネルのレイヤーとして、枠と選択状態付きで描きます。" },
				background: { description: "市松模様の代わりに画像の後ろに置く色。" },
				selected: { description: "選ばれたものとして示します(レイヤー用)。" },
				disabled: { description: "淡色表示:見えますが使えません。" },
			},
			presets: {
				selected: "選択中",
				default: "既定",
				transparent: "透明部分あり",
				cover: "切り抜いて全面に",
				background: "色の上",
				layer: "選択されたレイヤー",
				large: "大",
				disabled: "無効",
			},
		},
		"spacing-field": {
			name: "スペーシングフィールド",
			description:
				"変数を保持できる長さの入力欄。ステッパーは数値しか扱えませんが、テーマ付きのページにある長さの多くは数値ではなく名前です。そこでスペーシングスケールを備えたテキストフィールドとし、入力されたものをそのまま保ちます。",
			props: {
				clearable: { description: "フィールドを空にする×印を描きます。" },
				value: {
					description:
						"入力または選択されたままの長さ（`12px`、`0`、`auto`、`var(--spectrum-spacing-200)`）。解決後の値に書き換えられることはありません。",
				},
				label: { description: "フィールドの上に置く文言。" },
				placeholder: { description: "フィールドが空のあいだ表示されます。" },
				scale: {
					description: "一覧に出すトークン。1行に1つ、またはカンマ区切り。空の場合は Spectrum のスペーシングスケール。",
				},
				variables: { description: "ページ自身が宣言した変数も、長さになるものに絞って提示します。" },
				size: { description: "フィールドと操作部のサイズ。" },
				quiet: { description: "使うまで枠線を省きます。" },
				sideLabel: { description: "ラベルをフィールドの上ではなく横に置きます。" },
				fullWidth: { description: "フィールドが親要素いっぱいに広がります。" },
				validation: { description: "有効、無効、またはどちらでもない。" },
				helpText: { description: "フィールドの下に出す一行。" },
				errorText: { description: "フィールドが無効なあいだ、ヘルプテキストに代えて表示されます。" },
				required: { description: "これがないとフォームは送信されません。" },
				readOnly: { description: "表示も読み上げもされますが、変更はできません。" },
				disabled: { description: "フィールドを使えません。" },
				name: { description: "フォームが値を送るときの名前。" },
				resolved: { description: "フィールドの変数がここで何になるか。コンポーネントが書き込みます。" },
				chain: { description: "変数が値に至るまでに通る名前。コンポーネントが書き込みます。" },
				open: { description: "一覧が開いているかどうか。" },
			},
			presets: {
				default: "デフォルト",
				aPlainLength: "素の長さ",
				pageVariables: "ページの変数",
				sideLabel: "ラベルを横に",
				invalid: "無効",
				disabled: "使用不可",
			},
			events: {
				change: "長さが変わりました。",
				input: "長さを入力中です。",
				open: "一覧が開閉しました。",
			},
		},
		"color-field-group": {
			name: "カラーフィールドグループ",
			description:
				"1 行に 1 つのフィールドで色を並べた一覧です。追加、削除、並べ替えができます。値はスウォッチグループと同じカンマ区切りの並びです。",
			props: {
				colors: { description: "色の一覧。1 行に 1 つ、またはカンマ区切りで指定します。" },
				label: { description: "グループ全体の上に出る文字。" },
				addLabel: { description: "末尾のボタンに出る文字。" },
				helpText: { description: "下に出る説明。" },
				size: { description: "各行の大きさ。" },
				compact: { description: "スウォッチと文字だけの行。長い一覧向けです。" },
				colorSpace: { description: "各行が扱う色空間。" },
				format: { description: "各色の書き戻し方。" },
				alpha: { description: "色を透過させられるようにします。" },
				spacePicker: { description: "各ピッカーで色空間を変えられるようにします。" },
				variables: { description: "行が独自の色ではなく CSS 変数を持てるようにします。" },
				maxColors: { description: "行数の上限。0 は無制限です。" },
				disabled: { description: "グループ全体を操作できなくします。" },
				readOnly: { description: "変更させずに色を見せます。" },
				dragging: { description: "ドラッグ中の行。設定ではなく算出されます。" },
				dropAt: { description: "その行が落ちる位置。設定ではなく算出されます。" },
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
		},
		"color-field": {
			name: "カラーフィールド",
			description:
				"色を入れるテキストフィールドで、末尾のスウォッチからピッカーが開きます。ブラウザーが読めるもの（16 進数、色名、rgb）は何でも受け取り、返すときは常に同じ書き方にそろえます。",
			props: {
				clearable: { description: "フィールドを空にする×印を描きます。" },
				value: { description: "色。色として読めて、フィールドを離れたときに選んだ形式で書き直されます。" },
				label: { description: "フィールドの上の言葉。" },
				placeholder: { description: "何も打つ前にフィールドの中に見える文字。" },
				size: { description: "フィールドの大きさ。" },
				quiet: { description: "枠ではなく下線で描きます。" },
				sideLabel: { description: "ラベルを上ではなく横に置きます。" },
				fullWidth: { description: "与えられた幅いっぱいに広げます。" },
				disabled: { description: "何も受け取らず、キーボードからも飛ばされます。" },
				readOnly: { description: "色は読めてコピーもできますが、変えられません。" },
				required: { description: "フォームを送る前に入力が必要です。" },
				validation: { description: "ページが色について言うこと。色でないものはどちらにせよ誤りです。" },
				helpText: { description: "フィールドの下の行。" },
				errorText: { description: "色が誤っているときにヘルプの代わりに出る行。" },
				name: { description: "フォームで送るときのフィールドの名前。" },
				colorSpace: { description: "ピッカーが扱い、値を書くときの色空間。" },
				format: { description: "色の書き方：hex、rgb、hsl、oklch。" },
				alpha: { description: "色を透かせるようにし、ピッカーにアルファのスライダーを出します。" },
				spacePicker: { description: "ピッカーの中で色空間を変えられるようにします。" },
				mode: { description: "フィールドの用途。色全体か、色相だけか、不透明度だけか。" },
				variables: {
					description: "CSS 変数を色として使えるようにします。書かれたまま保たれ、解決された色が表示されます。",
				},
				placeholderColor: {
					description: "フィールドが空のあいだスウォッチに表示される色。書き戻されることはありません。",
				},
				resolved: { description: "このページでフィールドの変数が示す色。設定ではなく、算出されます。" },
				chain: {
					description: "フィールドの変数が解決されるまでにたどる変数を順に示します。設定ではなく、算出されます。",
				},
				palette: { description: "エリアの前に並べる色。1 行に 1 つ、またはカンマ区切り。" },
				open: { description: "ピッカーが開いているかどうか。" },
			},
			events: {
				change: "色が決まった（入力し終えた、または選んだ）。",
				input: "スライダーを動かしている途中、または入力している途中の色。",
				open: "ピッカーが開いた、または閉じた。",
			},
			presets: {
				hue: "色相のみ",
				opacity: "不透明度のみ",
				default: "既定",
				named: "色名で",
				palette: "よく使う色つき",
				alpha: "透かし",
				oklch: "OKLCH で",
				invalid: "色ではないもの",
				sideLabel: "ラベルを横に",
				disabled: "無効",
			},
		},
		table: {
			name: "テーブル",
			description:
				"値の列。並べ替えできる見出し、チェックできる行、下に詳細を開ける行を持ちます。列は人が読むとおりの順か、ページが渡す関数の順で並びます。",
			props: {
				columns: { description: "列。'キー=名前' の形で並べて書きます。" },
				rows: { description: "行。1 行に 1 つ、セルは縦棒で区切ります。> で始まる行は、その上の行の詳細です。" },
				label: { description: "このテーブルが何のものか。読み上げにも使われます。" },
				size: { description: "テーブル内の文字の大きさ。" },
				density: { description: "行の高さ。詰めると画面に多く入り、空けると横に読みやすくなります。" },
				quiet: { description: "テーブル全体の輪郭をなくします。すでに枠の中にあるテーブル向け。" },
				emphasized: { description: "チェックした行を灰色ではなくアクセント色で描きます。" },
				striped: { description: "1行おきに色を付け、幅の広い行を目で追いやすくします。" },
				plain: {
					description:
						"作業するグリッドではなく、読むためのデータの表。スクリーンリーダーには、矢印キーやチェックを前提にしたグリッドではなく、セルと行見出しのある表として伝わります。並べ替えは使えますが、行のチェックはできません。",
				},
				sortable: {
					description:
						"列を並べ替えられるようにします。列の見出しを押すとその列で行が並び、もう一度押すと逆順になります。",
				},
				sortRows: {
					description:
						"並べ替えたときに表が自分で行を並べ替えるかどうか。サーバー側など、ページ自身が並べ替えて、どの列をどちら向きにするかだけを知りたい場合はオフにします。",
				},
				sortColumn: { description: "並べ替えの対象の列。キーで指定します。" },
				sortDirection: { description: "その列をどちら向きに並べ替えるか。" },
				selection: { description: "行にチェックを付けられるかどうかと、一度にいくつ付けられるか。" },
				selected: { description: "チェックされている行。キーで指定します。" },
				expandable: { description: "行の下を開いて詳細を見せられるようにします。" },
				expanded: { description: "開いている行。キーで指定します。" },
				stickyHeader: { description: "本体がスクロールしても見出しをその場に留めます。スクロールする高さが必要です。" },
				maxHeight: { description: "スクロールが始まるまでにテーブルが伸びられる高さ。0 は好きなだけ。" },
			},
			presets: {
				default: "既定",
				sortable: "並べ替えできる列",
				picking: "行にチェック",
				expandable: "開く行",
				sticky: "見出し固定",
				striped: "しま模様の行",
				plain: "読むための表",
				compact: "詰めて静かに",
				spacious: "ゆったり",
			},
			slots: {
				default: "rows の行の代わりに置く `<TableRow>` と `<TableCell>` の子要素。",
			},
			events: {
				sort: "列の見出しが押されたときに、その列と現在の向きとともに。",
				change: "行にチェックが付いた、または外れたときに、そのときチェックされている全行とともに。",
				expand: "行が開いた、または閉じたときに、そのとき開いている全行とともに。",
			},
		},
		"swatch-group": {
			name: "スウォッチ グループ",
			description:
				"複数のスウォッチを格子状に並べ、場所がなくなると次の行へ折り返します。グループ全体で 1 つのタブ位置になり、矢印キーで中のスウォッチを移動します。",
			props: {
				colors: { description: "色。1 行に 1 つ、またはコンマ区切り。CSS が受け取るどの書き方でも構いません。" },
				label: { description: "このグループが何のものか。読み上げにも使われます。" },
				size: { description: "グループ内のすべてのスウォッチの大きさ。" },
				density: { description: "互いの間隔。詰めると一枚の色面に見え、空けると選ぶものが並んでいるように見えます。" },
				selection: { description: "色を選べるかどうかと、一度にいくつ選べるか。" },
				selected: { description: "選ばれている色。colors と同じ名前で指定します。" },
				border: { description: "グループ内のすべてのスウォッチの輪郭。" },
				rounding: { description: "すべてのスウォッチの角の丸さ。" },
				disabled: { description: "グループ全体を灰色にします。" },
				active: { description: "矢印キーがどのスウォッチにあるか。" },
			},
			presets: {
				default: "既定",
				picked: "1 つ選択",
				compact: "詰めて配置",
				multiple: "複数",
				round: "完全な丸",
				disabled: "無効",
			},
			slots: {
				default: "colors の色の代わりに置く `<Swatch>` の子要素。",
			},
			events: {
				change: "色が選ばれた、または外されたときに、そのとき選ばれているすべてとともに。",
			},
		},
		swatch: {
			name: "スウォッチ",
			description:
				"一つの色、または一つの画像を小さな四角として示し、選べるようにします。色を選ぶのは操作なのでボタンとして作られており、名前のない四角を読み上げさせないよう、色の名前を伝えます。",
			props: {
				color: { description: "示す色。CSS が受け取るどの書き方でも構いません。" },
				image: { description: "色の代わりに置く画像。模様や写真のため。色と画像はどちらか一方です。" },
				label: { description: "色の名前。値の代わりに読み上げられます。" },
				size: { description: "スウォッチの大きさ。" },
				shape: { description: "正方形、または名前と並べて一覧の行にするときの長方形。" },
				rounding: { description: "角の丸さ。" },
				border: { description: "周囲の輪郭。薄い輪郭は暗い背景向け、輪郭なしは隣もスウォッチという格子向けです。" },
				selected: { description: "選ばれた状態として描きます。" },
				nothing: { description: "色なし。斜線で示します。" },
				mixed: { description: "複数が選ばれていて色がそろっていない状態。ダッシュで示します。" },
				disabled: { description: "灰色にして、押しても何も起きません。" },
				value: { description: "表示されている色がそのもの自体でないときに、何を表すか。" },
			},
			presets: {
				default: "既定",
				selected: "選択済み",
				rectangle: "長方形",
				round: "完全な丸",
				lightBorder: "薄い輪郭",
				nothing: "色なし",
				mixed: "複数の色",
				disabled: "無効",
			},
			events: {
				click: "押されたときに、それが表すものとともに。",
			},
		},
		"tag-group": {
			name: "タグ グループ",
			description:
				"複数のタグを横に並べ、場所がなくなると次の行へ折り返します。グループ全体で 1 つのタブ位置になり、矢印キーで中のタグを移動し、グループが許していれば Backspace で 1 つ外せます。",
			props: {
				invalid: {
					description:
						"すべてのタグを Spectrum の無効スタイルで描きます。フォームがリスト全体を受け付けなかったときに。子として書いたタグは各自で指定します。",
				},
				tags: { description: "タグ。1 行に 1 つ、またはコンマ区切り。" },
				label: { description: "このグループが何のものか。読み上げにも使われます。" },
				size: { description: "グループ内のすべてのタグの大きさ。" },
				removable: { description: "すべてのタグに × を付けます。" },
				selection: { description: "タグを選べるかどうかと、一度にいくつ選べるか。" },
				selected: { description: "選ばれているタグ。tags と同じ名前で指定します。" },
				emphasized: { description: "選ばれたタグを灰色ではなくアクセント色で描きます。" },
				disabled: { description: "グループ全体を灰色にします。" },
				active: { description: "矢印キーがどのタグにあるか。" },
			},
			presets: {
				invalid: "無効",
				default: "既定",
				removable: "× つき",
				picking: "複数",
				oneAtATime: "単一選択",
				small: "小",
				disabled: "無効",
			},
			slots: {
				default: "tags の文字の代わりに置く `<Tag>` の子要素。",
			},
			events: {
				change: "タグが選ばれた、または外されたときに、そのとき選ばれているすべてとともに。",
				remove: "タグの × が押されたときに、残ったものとともに。",
			},
		},
		tag: {
			name: "タグ",
			description:
				"選ばれた、または適用された一つのものをチップとして示します。前に印を置くことも、末尾の × で取り除けるようにすることもできます。× のあるタグは取り消せる選択、ないタグは単なる名札です。",
			props: {
				label: { description: "タグの文字。" },
				size: { description: "タグの大きさ。" },
				icon: { description: "文字の前に置くワークフローアイコン。" },
				avatar: { description: "タグが人を表すときに文字の前に置く顔。顔と記号は同時に出しません。" },
				removable: {
					description: "末尾に × を付けます。× は「外してよい」と知らせるだけで、それ自体は何も消しません。",
				},
				selected: { description: "選ばれた状態として描きます。" },
				emphasized: { description: "選ばれたタグを灰色ではなくアクセント色で描きます。" },
				invalid: { description: "このタグに問題があります — 多すぎる、許されない、見つからない。" },
				disabled: { description: "灰色にして、押しても何も起きません。" },
				value: {
					description: "表示されている文字がそのもの自体でないときに、何を表すか。remove イベントで渡されます。",
				},
				listRole: {
					description:
						"周りのリストの中でこのタグが何であるか。単独のタグには役割がありません。リストの外の 'listitem' は検査で見破られる嘘です。",
				},
				color: {
					description: "Badge と同じ色のどれを着せるか。`none` はいつもの灰色。",
				},
				soft: {
					description: "同じ色を控えめに。文字の下ではなく後ろに薄く敷く。",
				},
				ownColor: {
					description:
						"ページ側の色。CSS の色ならなんでも。`color` にも、スタイルシートの `--mod-tag-color` にも勝つ。",
				},
			},
			presets: {
				default: "既定",
				removable: "× つき",
				icon: "アイコンつき",
				avatar: "顔つき",
				selected: "選択済み",
				invalid: "問題あり",
				disabled: "無効",
			},
			slots: {
				default: "タグの文字。ただの文字列でないとき。",
			},
			events: {
				remove: "× が押されたときに、そのタグが表すものとともに。",
			},
		},
		"text-field": {
			name: "テキストフィールド",
			description:
				"1 行の入力欄で、名前は上か横に、説明は下に置かれます。受け取る文字の種類を示すため、スマートフォンのキーボードやブラウザーの自動入力もそれに従います。",
			props: {
				clearable: { description: "フィールドの末尾に、内容を空にする×印を描きます。" },
				clearLabel: {
					description:
						'その×印の名前です。目で見られない人のために使われます。空のときは "Clear the writing" になります。',
				},
				label: { description: "フィールドの名前。読み上げにも使われます。" },
				ariaLabel: {
					description:
						"ラベルを表示しないときのフィールドの名前。表示はされず、読み上げにだけ使われます。ないとスクリーンリーダーは「テキストフィールド」と読みます。",
				},
				placeholder: {
					description: "空のときに灰色で出る文字。入力を始めると消えるため、その後も必要なことは名前か説明に書きます。",
				},
				value: { description: "フィールドの中身。" },
				type: { description: "受け取る文字の種類。" },
				size: { description: "フィールドの大きさ。" },
				quiet: { description: "枠ではなく 1 本の下線として描きます。" },
				sideLabel: { description: "名前を上ではなく横に置きます。" },
				fullWidth: { description: "与えられた幅いっぱいに広がります。" },
				validation: { description: "中身が確認済みかどうかと、その結果。" },
				helpText: { description: "何を期待しているかを示す、フィールドの下の文字。" },
				errorText: { description: "中身が誤っている間、説明の代わりに出る文字。" },
				maxLength: { description: "受け取れる最大の文字数。0 は無制限。" },
				showCount: { description: "名前の行の端に、上限までの残りを表示します。" },
				required: { description: "必ず入力する欄として示します。" },
				readOnly: { description: "中身は見えますが入力はできません。" },
				disabled: { description: "灰色にして入力を受け付けません。" },
				name: { description: "フォームが送るときの名前。" },
				autoComplete: { description: "ブラウザーがここに自動入力してよいもの。" },
				pattern: { description: "フォームが入力を照らし合わせるパターン。" },
			},
			presets: {
				default: "既定",
				help: "残り文字数と説明つき",
				invalid: "確認して誤り",
				valid: "確認して正しい",
				quiet: "静かな表示",
				sideLabel: "名前を横に",
				readOnly: "読み取り専用",
				disabled: "無効",
			},
			events: {
				input: "打鍵ごとに、そのときの中身とともに。",
				change: "入力が終わったときに、中身とともに。",
			},
		},
		"text-area": {
			name: "テキストエリア",
			description:
				"複数行の入力欄で、名前は上か横に、説明は下に置かれます。ドラッグして大きくすることも、打鍵のたびに自分の高さを測って文章に合わせて伸びることもできます。",
			props: {
				clearable: { description: "上の角に、入力内容を空にする×印を描きます。既定ではオフです。" },
				label: { description: "エリアの名前。読み上げにも使われます。" },
				placeholder: { description: "空のときに灰色で出る文字。入力を始めると消えます。" },
				value: { description: "エリアの中身。" },
				size: { description: "エリアの大きさ。" },
				rows: { description: "書き込む前に何行で描くか。0 は Spectrum の最小の高さに任せます。" },
				grows: { description: "決まった高さの中でスクロールせず、文章とともに伸びます。" },
				resize: {
					description: "どの向きにドラッグして大きくできるか。伸びるエリアと控えめなエリアはドラッグしません。",
				},
				quiet: { description: "枠ではなく 1 本の下線として描きます。" },
				sideLabel: { description: "名前を上ではなく横に置きます。" },
				fullWidth: { description: "与えられた幅いっぱいに広がります。" },
				validation: { description: "中身が確認済みかどうかと、その結果。" },
				helpText: { description: "何を期待しているかを示す、エリアの下の文字。" },
				errorText: { description: "中身が誤っている間、説明の代わりに出る文字。" },
				maxLength: { description: "受け取れる最大の文字数。0 は無制限。" },
				showCount: { description: "名前の行の端に、上限までの残りを表示します。" },
				required: { description: "必ず入力する欄として示します。" },
				readOnly: { description: "中身は見えますが入力はできません。" },
				disabled: { description: "灰色にして入力を受け付けません。" },
				name: { description: "フォームが送るときの名前。" },
			},
			presets: {
				default: "既定",
				counted: "残り文字数つき",
				grows: "文章とともに伸びる",
				invalid: "確認して誤り",
				quiet: "静かな表示",
				fixed: "高さ固定",
				readOnly: "読み取り専用",
				disabled: "無効",
			},
			events: {
				input: "打鍵ごとに、そのときの中身とともに。",
				change: "入力が終わったときに、中身とともに。",
			},
		},
		switch: {
			name: "スイッチ",
			description:
				"切り替えた瞬間に効く設定です。確認の要らない場面に使います。あとでフォームが送る選択にはチェックボックスを使ってください。",
			props: {
				label: { description: "スイッチの横の文字。何を切り替えるかを示します。" },
				size: { description: "スイッチと文字の大きさ。" },
				checked: { description: "オンかどうか。" },
				emphasized: { description: "強調表示のスイッチ。重要な設定に。" },
				readOnly: {
					description:
						"読み取りとフォーカスはできますが切り替えられません。ポインターで示し、スクリーンリーダーにも伝えます。",
				},
				disabled: { description: "読み取りも切り替えもできません。" },
				labelFirst: { description: "文字を先に置き、スイッチを末尾に。設定を縦に並べる場合に。" },
				name: { description: "フォームが送信するときの名前。" },
				value: { description: "オンのときにフォームが送る値。" },
				fullWidth: { description: "文字の幅ではなく、列いっぱいに広がります。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
			},
			presets: {
				default: "デフォルト",
				on: "オン",
				settingsRow: "設定の行",
				readOnly: "読み取り専用",
				disabled: "使用不可",
			},
			events: {
				change: "切り替えられた（オンかどうかと、持っている値つき）。",
			},
		},
		search: {
			name: "検索",
			description:
				"虫眼鏡と、中身を消すバツ印を備えた入力欄。入力に応じて候補を出したり、すでに検索した語をチップとして保持したりできます。",
			props: {
				ariaLabel: {
					description: "見えるラベルがないときのフィールド名。名前として読み上げられます（ツールバーの中など）。",
				},
				clearable: { description: "検索を空にする×印を描きます。" },
				value: { description: "入力欄の中身。" },
				placeholder: { description: "空のときに出る薄い文字。" },
				defaultValue: {
					description: "何も入力せずに検索したときの既定値。プレースホルダーがなければその位置に表示されます。",
				},
				label: { description: "この入力欄が何のためのものか。上に書かれます。" },
				size: { description: "入力欄と虫眼鏡、バツ印の大きさ。" },
				quiet: { description: "ホバーまたはフォーカスされるまで枠線を出しません。" },
				disabled: { description: "読み取りも入力もできません。" },
				readOnly: { description: "読み取れますが入力できません。" },
				loading: { description: "すでに検索中：結果が返るまでバツ印が回転表示になります。" },
				fullWidth: { description: "与えられた幅いっぱいに広がります。" },
				fullHeight: { description: "背の高い入力欄と大きな虫眼鏡。検索がページの主役である場合に。" },
				name: { description: "フォームが文字を送信するときの名前。" },
				inputType: { description: "受け取る種類。日付なら日付選択、数値なら数字キーパッドになります。" },
				validation: { description: "入力内容が有効か、無効か、まだ判定していないか。" },
				helpText: { description: "入力欄の下の文字。何を入れるべきか。" },
				errorText: { description: "無効なあいだ、ヘルプテキストの代わりに下に出す文字。" },
				tags: { description: "すでに検索した語を入力欄内のチップとして。1 行に 1 つ、またはカンマ区切り。" },
				tagsRemovable: { description: "各チップにバツ印が付き、押すと外せます。" },
				tagsReorderable: {
					description: "チップをドラッグして並べ替えられます。順序が問い合わせそのものになる検索向け。",
				},
				collects: { description: "一覧から選んだ行は、入力欄を埋めるのではなくチップになります。" },
				suggestions: {
					description:
						"検索できる候補。1 行に 1 つ、またはカンマ区切り。入力で絞り込まれ、語頭だけでなく語中でも一致します。",
				},
				external: { description: "候補はページ側で絞り込み済み。届いたものをそのまま表示します。" },
				suggestionsLoading: { description: "候補を取得中：「何もない」ではなく「待っている」と表示します。" },
				open: { description: "入力欄の下の一覧が開いている。" },
				highlighted: { description: "一覧のどの行にキーボードがあるか。" },
				limit: { description: "一度に出す行の上限。" },
			},
			presets: {
				default: "デフォルト",
				suggestions: "候補つき",
				collecting: "チップを集める",
				loading: "検索中",
				waiting: "候補を待つ",
				quiet: "静かな表示",
				fullHeight: "全高",
				invalid: "無効",
				disabled: "使用不可",
			},
			events: {
				input: "入力があった（現在の中身つき）。",
				search: "選べる行がない状態で Enter が押された。入力文字がそのまま検索語になる。",
				select: "一覧から行が選ばれた。",
				clear: "バツ印で中身が消された。",
				tags: "チップが追加・削除・移動された（並び全体つき）。",
				open: "一覧が開いた、または閉じた。",
			},
		},
		"side-nav": {
			demo: {
				overview: "概要",
				reports: "レポート",
				settings: "設定",
				recent: "最近",
				all: "すべて",
				daily: "日次",
				weekly: "週次",
			},
			name: "サイドナビゲーション",
			description:
				"アプリの横に並ぶページの一覧。各行は子要素として書き、ページへのリンク、またはひとまとまりの行に付ける見出しになります。",
			props: {
				multiLevel: { description: "行の中にさらに行を置け、その下に字下げして描かれます。" },
				hasIcon: { description: "どの行にもアイコンの場所を空け、アイコンの有無にかかわらず文字をそろえます。" },
				label: { description: "一覧全体が何のためのものか。名前として読み上げられます。" },
				value: { description: "今いるページがどの行か。各行の値またはリンクと照らし合わせます。" },
				disabled: { description: "どの行も押せません。" },
			},
			presets: {
				default: "デフォルト",
				icons: "アイコンつき",
				multiLevel: "グループと見出し",
				disabled: "使用不可",
			},
			slots: {
				default: "行。ラベルとリンクまたは値を持つ SideNavItem、あるいは中に行を含む見出し。",
			},
			events: {
				select: "行が押された（値・文字・リンクつき）。",
			},
		},
		"split-view": {
			demo: {
				pane1: "ナビゲーション",
				pane2: "コンテンツ",
				pane3: "詳細",
				pane4: "メモ",
			},
			name: "分割ビュー",
			description:
				"2〜4 つのペインと、その各組の間のバーで場所を分け合います。作業している側に窓を広く割り当てるため、読み手はバーをドラッグします。",
			props: {
				split: { description: "1 つ目のペインが占める割合（パーセント）。" },
				min: { description: "1 つ目のペインに与えられる最小量。" },
				max: { description: "1 つ目のペインに与えられる最大量。" },
				vertical: { description: "横並びではなく上下に並べます。" },
				resizable: { description: "バーをドラッグできます。オフならペインの間の線にすぎません。" },
				collapsible: {
					description:
						"バーのどちら側のペインも完全にたためます。バーをそのペインの最小量より先へドラッグするか、Enter を押します。たためるのは 2 つのときで、3 つや 4 つでは大きさは変わってもたたまれません。",
				},
				collapsed: { description: "ペインがたたまれている。" },
				collapsedSide: { description: "どちらのペインがたたまれているか（バーの手前か、その先か）。" },
				sizes: {
					description:
						"ペインごとの割合（3 つまたは 4 つのとき）。空なら場所を等分し、2 つのときは代わりに分割位置を使います。",
				},
				gripper: { description: "バーにつまみを描き、つかめるものだと分かるようにします。" },
				panes: { description: "このデモが見せるペインの数。ビュー自体は渡された子要素を数えます。" },
				label: { description: "バーの名前（スクリーンリーダー用）。" },
				step: { description: "矢印キー 1 回でバーが動く量。" },
				disabled: { description: "バーを動かせません。" },
			},
			presets: {
				default: "デフォルト",
				plain: "つまみなし",
				vertical: "上下に並べる",
				collapsible: "たためる 1 つ目のペイン",
				fixed: "固定",
				three: "3 つのペイン",
				four: "4 つのペイン",
			},
			slots: {
				default: "ペイン（順番どおり）。各組の間にバーが現れ、最大 4 つまで。",
			},
			events: {
				input: "バーが動いている（現在位置つき）。",
				change: "バーを離した（確定位置と、ペインがたたまれているかどうかつき）。",
			},
		},
		slider: {
			name: "スライダー",
			description:
				"つまみをトラック上で滑らせて数値を選びます。音量や価格の上限、ブラシの柔らかさのように、数字そのものより感覚が大事な値に。",
			props: {
				fillColor: {
					description:
						"トラックの塗られた部分、または範囲の 2 つのハンドルの間の色。任意の CSS カラーで指定します。空なら Spectrum 既定の色です。",
				},
				value: { description: "つまみの数値。範囲指定では 1 つ目のつまみの値。" },
				secondValue: {
					description: "範囲指定での 2 つ目のつまみの数値。順序は固定せず、どちらのつまみも相手を追い越せます。",
				},
				min: { description: "下限。" },
				max: { description: "上限。" },
				step: { description: "矢印キー 1 回、またはドラッグ 1 目盛りで動く幅。" },
				range: { description: "つまみ 2 つで、その間を塗りつぶします。開始と終了の指定に。" },
				ramp: {
					description: "トラックをくさび形に描き、何もない状態から最大の太さまで広げます。自然な単位のない値に。",
				},
				filled: { description: "トラックの端からつまみまでを色で塗ります。" },
				fillFrom: { description: "塗りの起点。バランス調整のように中央の左右へ振れるスライダー向け。" },
				label: { description: "この数値が何を表すか。トラックの上に書かれます。" },
				showValue: { description: "数値そのもの。ラベル行の末尾に表示します。" },
				sideLabel: { description: "ラベルをトラックの上ではなく横に置きます。" },
				ticks: { description: "トラック上に等間隔で置く目盛りの数。" },
				tickLabels: {
					description: "目盛りの下の文字。1 行に 1 つ、またはカンマ区切り。空にすれば一部だけに文字を付けられます。",
				},
				size: { description: "つまみとトラックの大きさ。" },
				disabled: { description: "つまみを動かせません。" },
				name: { description: "フォームが数値（範囲なら 2 つ）を送信するときの名前。" },
			},
			presets: {
				fillColor: "独自の塗りの色",
				default: "デフォルト",
				filled: "塗りつぶし",
				fromMiddle: "中央から塗る",
				range: "範囲",
				ramp: "くさび形",
				ticks: "目盛りと文字",
				sideLabel: "ラベルを横に",
				disabled: "使用不可",
			},
			events: {
				input: "つまみが動いている（通過中の数値つき）。",
				change: "つまみを離した（確定した数値つき）。",
			},
		},
		"split-button": {
			demo: {
				acted: "保存しました",
				copy: "コピーを保存",
				template: "テンプレートとして保存",
				export: "PDF として書き出し",
			},
			name: "分割ボタン",
			description:
				"通常の操作を行うボタンと、その他の操作を開く小さなボタンをつないだもの。1 つに 2 つの役割を持たせず 2 つに分けます。主ボタンは操作を実行するもので、一覧を開くものではないからです。",
			props: {
				label: { description: "主ボタンの文字であり、その動作。" },
				icon: { description: "主ボタンの文字の前に描くワークフローアイコンの名前。" },
				variant: { description: "色と意味。ボタンと同じ一式です。" },
				treatment: { description: "塗りか枠線か。ボタンと同じです。" },
				size: { description: "両方のボタンの大きさ。" },
				side: { description: "シェブロンをどちら端に置くか。" },
				open: { description: "一覧が開いているか。" },
				disabled: { description: "どちらのボタンも押せません。" },
				actionDisabled: {
					description: "主ボタンだけを無効にし、一覧は使えるままにします。既定の操作はないが選択肢は多い画面向け。",
				},
				menuLabel: { description: "シェブロン側のボタンの名前（スクリーンリーダー用）。" },
			},
			presets: {
				default: "デフォルト",
				secondary: "セカンダリ（枠線）",
				left: "シェブロンを左に",
				actionOff: "主ボタンを無効",
				disabled: "無効",
			},
			slots: {
				default: "シェブロンが開く中身。Menu でも、それ以外でも。",
			},
			events: {
				action: "主ボタンが押された。",
				select: "一覧の行が選ばれた（選択後、一覧は閉じます）。",
				open: "一覧が開いた、または閉じた。",
			},
		},
		stepper: {
			name: "ステッパー",
			description:
				"小さなボタン 2 つで値を上げ下げする数値入力。コピー部数や席数、ズーム倍率のように、打ち込むより少しずつ調整したい数値に。",
			props: {
				value: { description: "数値そのもの。どこから設定されても、刻みと範囲に収められます。" },
				min: { description: "下限。" },
				max: { description: "上限。" },
				step: { description: "1 回の押下、または矢印キー 1 回で動く幅。小数も可：`0.25` なら 1/4 刻み。" },
				label: { description: "この数値が何を表すか。フィールドの上に書かれます。" },
				size: { description: "フィールドとボタンの大きさ。" },
				quiet: { description: "ホバーまたはフォーカスされるまで枠線を出しません。" },
				autoWidth: { description: "固定幅ではなく、数値の長さぶんだけの幅にします。" },
				typable: { description: "数値を直接入力できます。オフならボタンだけで動かします。" },
				disabled: { description: "数値の読み取りも変更もできません。" },
				readOnly: { description: "数値は読めますが変更できません。" },
				validation: { description: "入力内容が有効か、無効か、まだ判定していないか。" },
				helpText: { description: "フィールドの下の文字。何を入れるべきか。" },
				errorText: { description: "無効なあいだ、ヘルプテキストの代わりにフィールドの下に出す文字。" },
				name: { description: "フォームが送信するときの名前。" },
			},
			presets: {
				default: "デフォルト",
				quiet: "静かな表示",
				fractions: "1/4 刻み",
				buttonsOnly: "ボタンのみ",
				invalid: "無効",
				disabled: "使用不可",
			},
			events: {
				change: "押下・キー・入力のいずれかで数値が動いた。",
			},
		},
		steplist: {
			name: "ステップリスト",
			description:
				"購入手続きやウィザード、分割されたフォームなどで、どこまで進んだかを示します。現在のステップより前は完了、後ろはこれからとして描かれます。",
			props: {
				steps: {
					description: "ステップ。1 行に 1 つ、またはカンマ区切り。末尾に `!` を付けると、そのステップには飛べません。",
				},
				at: { description: "現在のステップ（0 から数えます）。" },
				showLabels: { description: "各マーカーの下の文字。オフにしてもスクリーンリーダーとツールチップには残ります。" },
				interactive: { description: "ステップに飛べるようにし、各マーカーをボタンにします。" },
				small: { description: "マーカーを小さく、間隔を詰めます。別のものの一部として置く場合に。" },
				tooltip: { description: "ラベルなしで描くとき、ホバーでそのステップの文字を表示します。" },
				label: { description: "リスト全体が何のためのものか。名前として読み上げられます。" },
			},
			presets: {
				default: "デフォルト",
				interactive: "飛べるステップ",
				markersOnly: "マーカーのみ",
				small: "小",
			},
			events: {
				change: "別のステップに移動した（番号と文字つき）。",
			},
		},
		"status-light": {
			name: "ステータスライト",
			description:
				"色付きの点と、その横の文字。ビルド、サービス、ドキュメントなどの状態を表します。状態を伝えるのは文字で、色はそれを繰り返すだけです。",
			props: {
				ownColor: {
					description: "バリアントの色に代えて、ドットにページ独自の色。状態を伝えるのは引き続き文字です。",
				},
				label: { description: "状態を表す文字。これがないと、緑と赤を見分けられない人には何も伝わりません。" },
				variant: { description: "色と意味。最初の 6 つは意味として読まれ、残りは種類を見分けるための色です。" },
				size: { description: "点と文字の大きさ。" },
				disabled: { description: "対象が動いていないことを示します。" },
				live: { description: "状態が変わったら読み上げます。ページの一部として置くだけの場合はオフにします。" },
			},
			presets: {
				ownColor: "独自の色",
				default: "デフォルト",
				positive: "ポジティブ",
				notice: "注意",
				negative: "ネガティブ",
				color: "用意された色",
				disabled: "無効",
			},
			slots: {
				default: "`label` プロパティの代わりに表示する文字。",
			},
		},
		"quick-actions": {
			name: "クイックアクション",
			description: "カードや画像、行などの上に現れる小さなボタンバー。そこで行う 2〜3 の操作を並べます。",
			props: {
				open: { description: "バーが表示されているか。通常は onHover に任せます。" },
				onHover: {
					description: "対象の上にポインターがある間、またはその中の何かがキーボード焦点を持つ間、バーを表示します。",
				},
				placement: { description: "対象のどの隅に置くか。" },
				label: { description: "このボタン群が何のためのものか。グループの名前として読み上げられます。" },
				overlay: { description: "ボタンの後ろに敷くスクリム。画像の上など、そのままでは土台のない場合に使います。" },
				disabled: { description: "バーを出しません。薄く表示するのではなく、そもそも描画しません。" },
			},
			presets: {
				default: "デフォルト",
				bottomStart: "左下",
				overlay: "画像の上",
				always: "常に表示",
			},
			slots: {
				default: "ボタン（ActionButton）。通常はアイコンのみ、静かな表示で。",
			},
			demo: {
				edit: "編集",
				delete: "削除",
				hover: "ポインターを載せるか Tab で入る",
			},
		},
		rating: {
			name: "レーティング",
			description:
				"いくつか塗られた星の列。ボタンの集まりではなくスライダーなので、スクリーンリーダーは「5 段階中 3」と読み、矢印キーも他と同じように使えます。",
			props: {
				value: { description: "塗られている星の数。" },
				max: { description: "星の総数。" },
				label: { description: "何を評価しているか。ラベルがないと、何の星列か分かりません。" },
				emphasized: { description: "評価が重い場面で Spectrum が使う強調された星。" },
				readOnly: { description: "表示され、読み上げられ、変更できません。無効とは違い、タブ順には残ります。" },
				disabled: { description: "評価できません。" },
				name: { description: "フォームが値を送るときの名前。" },
			},
			presets: {
				default: "デフォルト",
				emphasized: "強調",
				readOnly: "読み取り専用",
				outOfTen: "10 段階",
				disabled: "無効",
			},
			events: {
				change: "評価が変わった（新しい値つき）。",
			},
		},
		radio: {
			name: "ラジオグループ",
			description:
				"ラジオボタンのひとそろい。問いはひとつ、答えもひとつ。グループが値を保持し、すべてのボタンに同じ大きさと装いを渡します。",
			props: {
				label: { description: "ひとそろい全体が尋ねていること。グループの名前として読み上げられます。" },
				value: { description: "選ばれているボタンの値。" },
				horizontal: { description: "ボタンを縦ではなく横に並べます。" },
				size: { description: "ボタンと文字の大きさ。" },
				emphasized: { description: "重い選択に Spectrum が使う強調された点。" },
				validation: {
					description: "答えが正しいか誤りかをページが示すかどうか。リングを描き、スクリーンリーダーにも伝えます。",
				},
				readOnly: { description: "表示され、読み上げられ、変更できません。無効とは違い、タブ順には残ります。" },
				disabled: { description: "答えられません。" },
				required: { description: "答えが必須であることを示します。" },
				name: { description: "フォーム送信時に各ボタンが使う名前。空にするとグループが自動で作ります。" },
				sideLabel: { description: "ラベルをボタンの上ではなく横に置きます。" },
				helpText: { description: "ひとそろいの下に置く文字。何が求められているか。" },
				errorText: { description: "不正な間、ヘルプ文の代わりにひとそろいの下に置く文字。" },
			},
			presets: {
				default: "デフォルト",
				horizontal: "横並び",
				emphasized: "強調",
				invalid: "不正",
				readOnly: "読み取り専用",
			},
			slots: {
				default: "ボタン（Radio）。それぞれにラベルと値を持たせます。",
			},
			events: {
				change: "ボタンが選ばれた（値つき）。",
			},
			demo: {
				email: "メールで",
				text: "SMS で",
				none: "受け取らない",
			},
		},
		"progress-bar": {
			name: "プログレスバー",
			description:
				"処理がどこまで進んだか。値がない場合は、長さがまだ分からない処理向けに、スライドするバーになります。",
			props: {
				ownColor: {
					description: "既定の青に代えて、バーにページ独自の色。",
				},
				value: { description: "min と max の間での進み具合。省略するとバーは満ちずにスライドします。" },
				min: { description: "トラックの始まりの数値。" },
				max: { description: "トラックの終わりの数値。" },
				label: { description: "何の処理か。ラベルのないバーは読み取れません。" },
				size: { description: "トラックの高さと文字の大きさ。" },
				indeterminate: { description: "値があってもスライドするバーにします。" },
				showValue: { description: "ラベル行の末尾に進み具合を表示します。" },
				valueLabel: { description: "パーセントでは意味が伝わらないときの、値を表す文字。" },
				sideLabel: { description: "ラベルをバーの上ではなく横に置きます。" },
				staticWhite: { description: "テーマに関わらず白。画像や色付きの面の上のバー向け。" },
			},
			presets: {
				ownColor: "独自の色",
				default: "デフォルト",
				indeterminate: "値なし",
				sideLabel: "ラベルを横に",
				ownWords: "独自の文字",
				large: "大",
			},
			slots: {
				default: "`label` プロパティの代わりに表示するラベルの文字。",
			},
		},
		picker: {
			name: "ピッカー",
			description:
				"選ばれているものを示し、ほかの選択肢の一覧を開くボタン。Spectrum の行と記号による select です。フィールドとしてもピッカーボタンとしても描け、単一選択にも複数選択にも対応します。",
			props: {
				options: {
					description:
						"選択肢の行。1 行に 1 つ、またはカンマ区切り。値と文字が違う場合は `value=Label`、選べない行は末尾に `!` を付けます。",
				},
				value: { description: "単一選択のときに選ばれている行の値。" },
				values: {
					description:
						"複数選択のときに選ばれている行の値（カンマ区切り）。`value` はそのまま残るので、ページは両形式を行き来しても値を失いません。",
				},
				multiple: { description: "複数の行を選べます。その間、一覧は開いたままです。" },
				selectedWord: {
					description:
						"2 つ以上選ばれたときに件数のあとに付く語。「3 件選択」「3 品」など。1 つだけならその行の文字を表示します。",
				},
				allSelector: {
					description:
						"ほかの行の上に置く「すべて」の行。フィルターでいう「絞り込みなし」です。選ぶとほかの選択が解除されます。",
				},
				allSelectorText: { description: "その行に表示する文字。ほかに何も選ばれていない間、ボタンにも表示されます。" },
				label: { description: "ピッカーの名前。ボタンの上または横に表示します。" },
				placeholder: { description: "何も選ばれておらず「すべて」の行もないときにボタンが表示する文字。" },
				size: { description: "ボタンと行の大きさ。" },
				asButton: {
					description:
						"独立したフィールドではなく、Spectrum のピッカーボタンとして描画し、その下に一覧を出します。ツールバーや他のフィールドの端に向く形です。",
				},
				buttonRounded: { description: "ボタン形式で四隅すべてを丸くし、何にもつなぎません。" },
				direction: { description: "ボタン形式をフィールドのどちらの端につなぐか。" },
				iconOnly: { description: "ボタン形式で文字をいっさい出さず、記号だけにします。" },
				icon: {
					description: "ボタン内の記号。空ならどのピッカーも持つシェブロン、それ以外はワークフローアイコンの名前です。",
				},
				fullWidth: { description: "外側の要素いっぱいの幅にします。" },
				sideLabel: { description: "ラベルをボタンの上ではなく横に置きます。" },
				quiet: { description: "ポインターが載るまで枠も背景も描きません。" },
				loading: { description: "行が読み込み中。シェブロンの代わりにスピナーを出し、届くまで一覧は開きません。" },
				open: { description: "一覧が開いているか。" },
				disabled: { description: "開くことも選ぶこともできません。" },
				readOnly: { description: "選ばれているものを表示し、開きません。" },
				validation: {
					description:
						"答えが正しいか誤りかをページが示すかどうか。Spectrum の記号を描き、スクリーンリーダーにも伝えます。",
				},
				helpText: { description: "フィールドの下に置く文字。何が求められているか。" },
				errorText: { description: "不正な間、ヘルプ文の代わりにフィールドの下に置く文字。" },
			},
			presets: {
				default: "デフォルト",
				picked: "選択済み",
				multiple: "複数選択",
				allSelector: "「すべて」の行つき",
				asButton: "ピッカーボタンとして",
				iconOnly: "記号のみ",
				loading: "行を読み込み中",
				quiet: "静かな表示",
				invalid: "不正",
			},
			events: {
				change: "行が選ばれた。値、選ばれているすべての値、ボタンに表示される文字つき。",
				open: "一覧が開いた、または閉じた。",
			},
		},
		"picker-button": {
			name: "ピッカーボタン",
			description:
				"フィールドの端にある小さなボタン。コンボボックスのリスト、日付ピッカーのカレンダー、ピッカーのメニューなど、そのフィールドが選ぶ対象を開きます。",
			props: {
				size: { description: "ボタンの大きさ。つながるフィールドに合わせます。" },
				position: {
					description: "フィールドのどちらの端につなぐか。単独の場合はボタン単体で、四隅すべてが丸くなります。",
				},
				icon: {
					description:
						"中の記号。chevron と calendar はコンポーネントが描画し、それ以外は読み込むワークフローアイコンの名前です。",
				},
				label: { description: "記号の横に置く文字。フィールドの端ではなく、それ自体がピッカーであるボタン向け。" },
				quiet: { description: "ポインターが載るまで枠も背景も描きません。" },
				rounded: { description: "四隅すべてを丸くします。何にもつながないボタン向け。" },
				open: { description: "開く対象が表示されているか。押された状態で描画します。" },
				invalid: { description: "属するフィールドに問題があります。" },
				disabled: { description: "押せません。" },
				focusable: {
					description:
						"ボタンがキーボードを受け取ります。フィールド内ではオフにし、フィールドが受け取って矢印キーでリストを開きます。",
				},
			},
			presets: {
				default: "デフォルト",
				calendar: "カレンダー記号",
				withLabel: "文字つき",
				quietOpen: "静かで開いた状態",
			},
			events: {
				click: "ボタンが押された。",
			},
		},
		popover: {
			name: "ポップオーバー",
			description:
				"何かに付いて開き、ページ上の他のすべてより前面に表示されるカード。ライブラリのメニュー、リスト、カレンダーはいずれも中身が違うだけでこれです。",
			props: {
				open: { description: "ポップオーバーが開いているかどうか。" },
				placement: { description: "アンカーのどちら側に開くか。場所がなければ反対側に反転します。" },
				alignment: { description: "もう一方の軸で、アンカーのどの端に揃えるか。" },
				tip: { description: "アンカーを指す Spectrum の小さな三角を描きます。" },
				card: {
					description:
						"内容の周りにカードを描きます。自前のカードを描く内容ではオフにすると、ポップオーバーは位置だけになります。",
				},
				gap: { description: "アンカーとポップオーバーの間隔（ピクセル）。" },
				matchWidth: { description: "フィールドの下のリストのように、アンカーと同じ幅にします。" },
				minWidth: { description: "ボタンの下のメニューのように、アンカーより狭くしません。" },
				dismissable: {
					description: "Escape と外側のクリックで閉じます。ページが自分で閉じるポップオーバーではオフにします。",
				},
				label: { description: "フィールドのリストではなく独立したものであるとき、スクリーンリーダーが読む名前。" },
			},
			presets: {
				default: "デフォルト",
				withTip: "三角つき",
				beside: "アンカーの横",
				above: "アンカーの上",
			},
			slots: {
				default: "ポップオーバーに入れるもの。",
			},
			events: {
				open: "経路を問わず、ポップオーバーが開いた、または閉じた。",
				dismiss: "利用者が閉じた（Escape、外側のクリック、Tab）。",
			},
			demo: {
				open: "ポップオーバーを表示",
				text: "ポップオーバーには、何かの隣に置きたいものを何でも入れられます。短い文章、フォーム、リストなど。",
			},
		},
		"miller-columns": {
			name: "ミラーカラム",
			description: "横に歩く木。各列は、前の列で選んだ行が抱えているものを並べるので、上からの道筋がすべて画面に残る。",
			props: {
				items: {
					description: "木。行の下に行がある。",
				},
				path: {
					description: "各列でどの行が選ばれているか、左から。歩くにつれて書かれる。",
				},
				selected: {
					description:
						"選択できるときに、チェックされた行。フォルダーをチェックすると中身すべてがチェックされ、フォルダー自体は中身がすべてチェックされたときだけチェックされます。",
				},
				label: {
					description: "全体の呼び名。読み上げのために。",
				},
				selectable: {
					description: "各行に印。一つへ歩くのではなく、いくつも選ぶために。",
				},
				columnWidth: {
					description: "各列の幅。",
				},
				height: {
					description: "列の高さ。",
				},
			},
			presets: {
				default: "既定",
				selectable: "印つき",
				narrowColumns: "狭い列",
				tall: "高い",
			},
			events: {
				choose: "行が選ばれた。列、値、そこまでの道筋付き。",
				select: "行の印が付いた、または外れた。",
			},
			demo: {
				projects: "プロジェクト",
				twentySix: "2026",
				twentyFive: "2025",
				music: "音楽",
			},
		},

		pagination: {
			name: "ページ送り",
			description:
				"一画面に収まらない一覧をたどる道。Spectrum の三つの形。前へと次へ、ページ番号を打つ欄、ページごとのボタン。",
			props: {
				variant: {
					description: "三つのうちどれを描くか。",
				},
				page: {
					description: "いま見ているページ。1 から数える。",
				},
				total: {
					description: "ページがいくつあるか。",
				},
				size: {
					description: "ボタンの大きさ。",
				},
				label: {
					description: "全体の呼び名。読み上げのために。",
				},
				siblings: {
					description: "現在のページの両側に、省略に入る前いくつ番号ボタンを描くか。",
				},
				previousLabel: {
					description: "前のページへのボタンの名前。",
				},
				nextLabel: {
					description: "次のページへのボタンの名前。",
				},
				pageLabel: {
					description: "ページ欄の呼び名。読み上げのために。",
				},
				ofLabel: {
					description: "ページ番号と総数のあいだに入る語。",
				},
				disabled: {
					description: "無効。押すことも打つこともできない。",
				},
			},
			presets: {
				default: "既定",
				explicit: "番号を打つ",
				numbered: "ページごとのボタン",
				fewPages: "ページが少ない",
				disabled: "無効",
			},
			events: {
				change: "ページが変わった。",
			},
		},

		modal: {
			name: "モーダル",
			description:
				"暗くしたページの上に出る箱。中身は自由。ダイアログは見出しとボタンのある箱で、これは自前の中身を入れる器。",
			props: {
				open: {
					description: "箱が出ているかどうか。",
				},
				size: {
					description: "窓のどれだけを占めるか。最後の二つは窓いっぱい。",
				},
				label: {
					description: "箱の呼び名。読み上げのために。",
				},
				dismissable: {
					description: "暗い部分を押すと閉じる。",
				},
				dismissOnEscape: {
					description: "Escape で閉じる。必ず答えさせたいときは切る。",
				},
				responsive: {
					description: "電話ほどの窓では、中央に浮かべず画面いっぱいにする。",
				},
			},
			presets: {
				cannotEscape: "Escape では閉じない",
				default: "既定",
				large: "大、閉じられる",
				fullscreen: "窓いっぱい",
			},
			slots: {
				default: "箱に入れるもの。",
			},
			events: {
				close: "箱が消えた。Escape、外側の押下、または指示によって。",
			},
			demo: {
				open: "開く",
				close: "閉じる",
				heading: "プランを選ぶ",
				text: "Standard のすべてに、ご要望のものを加えて。",
			},
		},

		meter: {
			name: "メーター",
			description:
				"容量・割当・電池などが、どれだけ残っているか使われているかを示す棒。色がその状態の良し悪しを伝える。",
			props: {
				ownColor: {
					description:
						"バリアントの色に代えて、バーにページ独自の色。色に意味を持たせるならバリアントを使ってください。",
				},
				label: {
					description: "何を測っているか。これがないと読めない棒になる。",
				},
				value: {
					description: "棒がどこまで満ちているか。最小と最大のあいだ。",
				},
				min: {
					description: "棒が空になる値。",
				},
				max: {
					description: "棒が満ちる値。",
				},
				variant: {
					description: "その数が何を意味するか。特になし、十分、心もとない、尽きた。",
				},
				size: {
					description: "棒の太さ。",
				},
				showValue: {
					description: "ラベルの行末に進み具合を描く。",
				},
				valueLabel: {
					description: "百分率が意味に合わないときの、値の言い換え。",
				},
				sideLabel: {
					description: "ラベルを棒の上ではなく横に置く。",
				},
				fullWidth: {
					description: "Spectrum の決まった幅ではなく、与えられた幅いっぱいに棒を伸ばす。",
				},
				staticWhite: {
					description: "テーマに関わらず白。画像や色のついた面のために。",
				},
			},
			presets: {
				ownColor: "独自の色",
				default: "既定",
				gettingTight: "心もとない",
				full: "尽きた",
				plenty: "十分",
				small: "小、ラベルは横",
				acrossTheRow: "横幅いっぱい",
			},
			slots: {
				default: "`label` で渡さないときのラベルの文言。",
			},
		},

		"logic-button": {
			name: "論理ボタン",
			description:
				"クエリビルダーで二つの条件をつなぐ AND と OR。押すと、両方満たす必要があるか、どちらか一つでよいかが切り替わる。",
			props: {
				operator: {
					description: "周りの条件のつなぎ方。",
				},
				label: {
					description: "表示する文言。空なら、設定された言語での演算子の名前。",
				},
				readOnly: {
					description: "つなぎ方を示すだけで、変える手段にはしない。",
				},
				disabled: {
					description: "無効。ポインターもキーボードも押下も受け付けない。",
				},
			},
			presets: {
				default: "既定",
				or: "どれか一つ",
				readOnly: "読み取り専用",
				disabled: "無効",
			},
			events: {
				change: "演算子が切り替わった。",
			},
		},

		menu: {
			name: "メニュー",
			description:
				"ボタンやピッカー、入力欄から開く行の一覧。することか、選ぶもの。一覧そのものだけで、開く場所や位置は、それを抱えている側のもの。",
			props: {
				label: {
					description: "メニュー全体の呼び名。読み上げのために。",
				},
				size: {
					description: "行と文字の大きさ。",
				},
				role: {
					description: "何のためのメニューか。すること、選ぶもの、あるいはその中の一区切り。",
				},
				selection: {
					description: "同時にいくつ選べるか。none は操作のメニューで、何も選ばれたままにならない。",
				},
				roving: {
					description: "矢印キーで行から行へ移る。焦点が別の場所にあるときは切る。",
				},
			},
			presets: {
				default: "既定",
				settings: "印を付ける設定",
				options: "選ぶ候補",
				large: "大",
			},
			slots: {
				default: "行。MenuItem、MenuSection、MenuDivider。",
			},
			events: {
				select: "行が選ばれた。値と文言付き。",
			},
			demo: {
				rename: "名前を変更",
				duplicate: "複製",
				export: "書き出し",
				exportKinds: "PNG、JPG、PDF",
				delete: "削除",
			},
		},

		loading: {
			name: "読み込み中",
			description:
				"待ち時間を描く。進捗の輪、あるいは自前のアイコンを回して、待っている場所に置く。行の中、面の中央、面の上、ページの上。",
			props: {
				active: {
					description: "何かを待っている。束ねておけば、それに合わせて出入りする。",
				},
				placement: {
					description: "どこに置くか。後ろを暗くするかどうかも決まる。",
				},
				size: {
					description: "輪の大きさ。",
				},
				label: {
					description: "何を待っているか。文言を描かないときも読み上げられる。",
				},
				showLabel: {
					description: "読み上げるだけでなく、輪の下に文言も描く。",
				},
				icon: {
					description: "進捗の輪の代わりに回すワークフローアイコン。",
				},
				delay: {
					description: "何も描かずに待つ時間（ミリ秒）。これより早く終われば何も出ない。",
				},
				value: {
					description: "どこまで進んだか（0〜100）。長さが分からないときは空のまま。",
				},
				current: {
					description: "周りの文字と同じ色で描く。画像や色のついた面のために。",
				},
			},
			presets: {
				partWayThrough: "途中まで",
				unknownLength: "長さの分からない待ち",
				default: "既定",
				inAPanel: "面の中",
				overAPanel: "面の上",
				anIcon: "自前のアイコン",
				delayed: "少し待ってから",
			},
			demo: { panel: "この面の中身" },
		},

		"highlight-text": {
			name: "ハイライト",
			description: "蛍光ペン。文言の後ろに色の帯を敷く。色は飾りなので読み上げには出ない。",
			props: {
				label: {
					description: "印をつける文言。",
				},
				color: {
					description: "どの Spectrum の色で引くか。",
				},
				ownColor: {
					description: "任意の CSS の色。上の指定より優先される。",
				},
				treatment: {
					description: "文言を横切る帯、行全体の塗り、あるいは下の太い線。",
				},
				weight: {
					description: "帯の高さ。行に対する割合で、1 は行全体。",
				},
			},
			presets: {
				default: "既定",
				underline: "下線",
				full: "行全体",
				thin: "細い帯",
				aColorOfYourOwn: "自前の色",
			},
			demo: { fromTheSlot: "スロットから", fromTheStore: "ストアから" },
			slots: {
				default: "`label` で渡さないときの文言。",
			},
		},

		link: {
			name: "リンク",
			description:
				"文章の中の、どこかへ連れていく一語二語。このアプリ内へのリンクはルーターが引き受けるのでページは読み込み直されず、それ以外はただのアンカーになる。",
			props: {
				label: {
					description: "リンクになる文言。",
				},
				href: {
					description: "どこへ行くか。",
				},
				target: {
					description: "どの窓で開くか。_blank は新しいタブで開き、rel=noopener が付く。",
				},
				download: {
					description: "開かずに、この名前で保存する。",
				},
				variant: {
					description: "青、または周りの文字と同じ色。",
				},
				treatment: {
					description: "テーマに関わらず白か黒。画像の上のリンクのために。",
				},
				quiet: {
					description: "ポインターが乗るまで下線を引かない。文章の中のリンクには向かない。",
				},
				active: {
					description: "いま見ているページ。",
				},
				disabled: {
					description: "無効。文言はそのままだが、タブで止まらず Enter でも動かない。",
				},
			},
			presets: {
				default: "既定",
				inText: "文章の中",
				quiet: "控えめ",
				external: "外部サイト",
				current: "いまのページ",
				disabled: "無効",
			},
			slots: {
				default: "`label` で渡さないときの文言。",
			},
		},

		"in-line-alert": {
			name: "インラインアラート",
			description:
				"ページの中、関わりのある場所に置く囲み。ダイアログのように上に重ねず、トーストのように隅にも出さない。",
			props: {
				ownColor: {
					description: "バリアントの色に代えて、枠線とアイコンにページ独自の色。",
				},
				footerButtons: { description: "消すボタンの代わりに、自前のボタンを二つ文言の下に置く。" },
				header: {
					description: "上に置く太字の一行。",
				},
				content: {
					description: "伝えたい内容。",
				},
				variant: {
					description: "何についてか。知らせ、うまくいったこと、気をつけること、うまくいかなかったこと。",
				},
				live: {
					description: "読み上げへの伝え方。最初からページにあるものは none のままでよい。",
				},
				dismissible: {
					description: "文言の下に、このアラートを消すボタンを描く。",
				},
				dismissLabel: {
					description: "そのボタンの名前。",
				},
				dismissed: {
					description: "すでに消されていて、何も描いていない。",
				},
			},
			presets: {
				ownColor: "独自の色",
				buttonsOfYourOwn: "自前のボタン",
				default: "既定",
				positive: "うまくいった",
				negative: "うまくいかなかった",
				notice: "知っておくこと",
				dismissible: "消せる",
			},
			demo: { later: "あとで", plans: "プランを見る" },
			slots: {
				default: "`content` で渡さないときの内容。",
				header: "`header` で渡さないときの上の行。",
				footer: "消すボタンに代わる、自前のボタン。",
			},
			events: {
				dismiss: "ボタンでアラートが消された。",
			},
		},

		"infield-button": {
			name: "入力欄内ボタン",
			description: "入力欄の端につながったボタン。一覧を開く山形、数を上げ下げする二つ半分、伏せ字を見せる目。",
			props: {
				icon: {
					description: "どのワークフローアイコンを描くか。",
				},
				label: {
					description: "何をするボタンか。アイコンが見えない人のために。",
				},
				position: {
					description:
						"入力欄のどの辺につながるか。その辺は角を立てたままになる。上と下は数の上げ下げの二つ半分、単独なら四隅とも丸いまま。",
				},
				size: {
					description: "乗る入力欄に合わせたボタンの大きさ。",
				},
				quiet: {
					description: "背景とつなぎ目をなくし、入力欄の上にアイコンだけを残す。",
				},
				controls: {
					description: "結びついている入力欄の id。読み上げのために。",
					placeholder: "乗っている入力欄の id",
				},
				disabled: {
					description: "無効。ポインターもキーボードも押下も受け付けない。",
				},
			},
			presets: {
				standalone: "単独",
				onTheLeft: "左側",
				default: "既定",
				stepperUp: "数の上げ下げの片方",
				quiet: "控えめ",
				large: "大",
				disabled: "無効",
			},
			events: {
				click: "ボタンが押された。",
			},
		},

		"illustrated-message": {
			name: "イラスト付きメッセージ",
			description:
				"絵と、何が起きたかの一行と、どうすればよいかの一行。空の一覧、結果のない検索、存在しないページのために。",
			props: {
				heading: {
					description: "何が起きたかを伝える行。",
				},
				description: {
					description: "どうすればよいかを伝える行。",
				},
				illustration: {
					description: "どの絵を出すか。none を選べば、イラスト用スロットに自前の絵を置ける。",
				},
				cta: {
					description: "文言の下にボタンの場所を空ける。",
				},
			},
			presets: {
				default: "既定",
				noResults: "見つからない",
				error: "消えている",
				wordsOnly: "文言のみ",
			},
			slots: {
				default: "`description` で渡さないときの、どうすればよいかの行。",
				illustration: "備え付けの絵に代わる自前の絵。",
				heading: "`heading` で渡さないときの、何が起きたかの行。",
				cta: "文言の下のボタン。`cta` が要る。",
			},
		},

		"help-text": {
			name: "ヘルプテキスト",
			description: "入力欄の下に置く一文。何を書けばよいか、あるいは書かれたものの何が違うかを伝える。",
			props: {
				label: {
					description: "表示する文言。",
				},
				variant: {
					description: "助言なら灰色、誤りなら赤。",
				},
				size: {
					description: "上の入力欄に合わせた文字の大きさ。",
				},
				icon: {
					description: "文言の前に警告の印を置く。赤のときだけ。",
				},
				disabled: {
					description: "灰色にする。入力欄が使えないとき。",
				},
			},
			presets: {
				default: "既定",
				error: "誤りの説明",
				large: "大",
				disabled: "無効",
			},
			slots: {
				default: "`label` で渡さないときの文言。",
			},
		},

		tour: {
			name: "ツアー",
			description: "ページを案内して回る仕組み。一つずつ立ち止まり、それが何のためのものかを札で伝える。",
			props: {
				steps: {
					description:
						"立ち寄り先。どこを指すかを CSS セレクタで、そこで何を言うかを文で書く。行き先のない立ち寄り先は窓の中央に出る。",
				},
				index: { description: "どの立ち寄り先を見せているか。0 から数える。" },
				open: { description: "ツアーが進行中。" },
				overlay: { description: "ページの残りを暗くし、指しているものの周りだけ切り抜く。" },
				spotlightPadding: { description: "切り抜きが対象からどれだけ外へ広がるか。ピクセル。" },
				dismissOnEscape: { description: "Escape でツアーを終える。" },
				backLabel: { description: "一つ戻るボタンの名前。" },
				nextLabel: { description: "一つ進むボタンの名前。" },
				doneLabel: { description: "最後の立ち寄り先で、そのボタンが何と出るか。" },
				skipLabel: { description: "途中で抜けるボタンの名前。" },
				skippable: { description: "途中で抜けるボタンを出すかどうか。" },
			},
			presets: {
				default: "既定",
				noOverlay: "暗くしない",
				wideSpotlight: "切り抜きを広く",
				noSkip: "抜けられない",
			},
			slots: {
				default: "立ち寄り先自身が文を持たないときに出す言葉。",
			},
			events: {
				start: "ツアーが始まった。",
				step: "別の立ち寄り先へ移った。詳細にどれか、何を指すかが入る。",
				end: "ツアーが終わった、または途中で抜けた。",
			},
			demo: {
				start: "案内してもらう",
				filtersTitle: "絞り込み",
				filters: "長い一覧を、探していたものだけに絞る。",
				saveTitle: "保存",
				save: "また使うとわかっている検索を取っておく。",
				shareTitle: "共有",
				share: "いま見ているものを誰かに送る。",
			},
		},
		"scroll-menu": {
			name: "スクロールメニュー",
			description: "長い本文の横に節の一覧を置き、いま読んでいる節に印をつける。",
			props: {
				sections: { description: "節の一覧。キーは指し示すページ部分の id、ラベルはメニューでの呼び名。" },
				current: { description: "どの節に印がついているか。キーで指す。空なら最初の節。" },
				side: { description: "本文のどちら側にメニューを置くか。狭い窓では、どちらにせよ上に回る。" },
				menuWidth: { description: "メニュー列の幅。" },
				label: { description: "このメニューが何のためのものか。単独で出会う読者に向けたもの。" },
				offset: {
					description:
						"本文の上端からどれだけ下で、その節を読んでいるとみなすか。独自のヘッダーがあるページでは、その高さくらいがよい。",
				},
			},
			presets: {
				default: "既定",
				end: "メニューを反対側に",
				wide: "広いメニュー",
			},
			slots: {
				default: "本文。キーと同じ id を持つ節に分けて置く。",
			},
			events: {
				change: "読んでいる節が変わった。詳細にそのキーが入る。",
				select: "メニューから節が選ばれた。",
			},
			demo: {
				section1: "はじめに",
				section2: "同意いただくこと",
				section3: "データの扱い",
				section4: "お問い合わせ",
			},
		},
		carousel: {
			name: "カルーセル",
			description: "一枚だけが見えるスライドの帯。押しても、払っても、時計仕掛けでも動く。",
			props: {
				index: { description: "どのスライドが見えているか。0 から数える。" },
				count: { description: "スライドの枚数。カルーセルが自分の子を数える。" },
				perView: { description: "同時に見えるスライドの数。二枚以上にすると、一枚ずつ送る棚になる。" },
				autoplay: {
					description:
						"ひとりでに進む。ポインタが重なっている間、キーボードが中にある間、タブが背面にある間は止まり、動きを控えたい読者には初めから動かない。",
				},
				interval: { description: "各スライドを出しておく時間。ミリ秒。" },
				motion: {
					description:
						"自動で動くときの動き方。ステップは各スライドを静止させてから次へ移ります。連続は止まることなく、ロゴの列のように一定の速さで流れ続けます。",
				},
				speed: {
					description:
						"スライド 1 枚分の移動にかける時間。0 のときはブラウザー自身のなめらかなスクロールに任せます。それ以外の数値は移動にかける時間なので、大きいほど遅くなります。",
				},
				loop: { description: "終わりを越えると初めへ戻る。" },
				arrows: { description: "両脇の矢印。" },
				dots: { description: "下に並ぶ点。" },
				label: { description: "このカルーセルが何のためのものか。単独で出会う読者に向けたもの。" },
				previousLabel: { description: "戻る矢印の名前。" },
				nextLabel: { description: "進む矢印の名前。" },
			},
			presets: {
				default: "既定",
				shelf: "三枚ずつ",
				autoplay: "ひとりでに動く",
				drifting: "流れ続ける",
				slowStep: "ゆっくりしたステップ",
				bare: "矢印なし",
			},
			slots: {
				default: "スライド。",
			},
			events: {
				change: "押下・払い・時計仕掛けのいずれかで別のスライドが出た。詳細にどれかが入る。",
			},
			demo: {
				slide: "スライド",
			},
		},
		calendar: {
			name: "カレンダー",
			description: "選ぶための一か月。一日、続いた何日か、あるいは離れた何日か。",
			props: {
				value: { description: "選んだ日、または期間の手前の端。YYYY-MM-DD で表す。" },
				end: { description: "期間の向こう側の端。" },
				range: { description: "続いた何日かを選ぶ。最初の押下で始まり、二度目で閉じる。" },
				multiple: { description: "離れた何日かを選ぶ。選んである日を押すと外れる。" },
				month: { description: "表示している月。空なら選んだ日、なければ今日に従う。" },
				values: { description: "複数選べるときに選ばれているすべての日。" },
				disabledDays: { description: "範囲の内側でも選べない日。すでに埋まっている日や、休みの日。" },
				cursor: { description: "格子の中でキーボードが当たっている日。" },
				hovered: { description: "期間が向こう側の端を待っている間、ポインタが重なっている日。" },
				pickingEnd: { description: "次の押下が新しい期間を始めるのではなく、向こう側の端を決めるかどうか。" },
				today: { description: "どの日を今日として描くか。空なら時計を読む。" },
				min: { description: "選べる最も早い日。" },
				max: { description: "選べる最も遅い日。" },
				locale: { description: "月と曜日を書く言語と、週の始まりの曜日。空なら読者のもの。" },
				size: { description: "格子と文字の大きさ。" },
				label: { description: "このカレンダーが何のためのものか。格子だけに出会う読者に向けたもの。" },
				years: { description: "一年ずつ動かす二組目の矢印。" },
				buttons: { description: "格子の下に並ぶボタン。" },
				todayLabel: { description: "今日へ戻るボタンの名前。" },
				clearLabel: { description: "選択を取り消すボタンの名前。" },
				selectionLabel: { description: "選んだ日へ戻るボタンの名前。" },
				disabled: { description: "読むためのカレンダーで、答えるためのものではない。" },
				readOnly: { description: "表示している日は変えられないが、淡くは描かない。" },
			},
			presets: {
				default: "既定",
				range: "続いた何日か",
				multiple: "離れた何日か",
				bounded: "範囲つき",
				withButtons: "ボタンつき",
				disabled: "無効",
			},
			events: {
				change: "日が選ばれた、または選択が外された。詳細にその日、向こう側の端、選ばれているすべての日が入る。",
				month: "別の月を表示した。",
			},
		},
		tabs: {
			name: "タブ",
			description: "一つのものの各面の名前を並べた帯。そのうち一つが開いていて、下に線が引かれる。",
			props: {
				selected: { description: "どのタブが開いているか。キーで指す。空なら開ける最初のタブを開く。" },
				orientation: {
					description: "帯の向きと、線が付く側。オーバーフローではタブがピッカーにまとまり、狭い場所に向きます。",
				},
				size: { description: "帯に並ぶ名前の大きさ。" },
				quiet: { description: "背景も区切り線もなし。すでに縁のあるものの中に置くタブ向け。" },
				compact: { description: "詰めた形。パネルやツールバーの中の帯向け。" },
				emphasized: { description: "線と開いているタブにアクセント色を使う。ページの主な案内向け。" },
				label: { description: "この帯が何のためのものか。単独で出会う読者に向けたもの。" },
				followFocus: {
					description:
						"矢印キーで移った先のタブをそのまま開く。切っておくと移動は移動だけで済み、開くのに手間のかかる面があるときはそのほうがよい。",
				},
			},
			presets: {
				overflow: "オーバーフロー",
				default: "既定",
				emphasized: "強調",
				quiet: "控えめ",
				vertical: "横に並べる",
				compact: "詰めた形",
			},
			slots: {
				default: "タブ。",
			},
			events: {
				change: "別のタブが開いた。詳細にそのキーが入る。",
			},
			demo: {
				overview: "概要",
				usage: "利用状況",
				billing: "請求",
			},
		},
		drawer: {
			name: "ドロワー",
			description: "窓の端から滑り出てくる面。ページの上ではなく横に置きたい設定や詳細に使う。",
			props: {
				open: { description: "ドロワーが見えている。" },
				side: { description: "どの端から出てくるか。先頭側と末尾側は読む向きに従う。" },
				size: { description: "端からどこまで入り込むか。" },
				heading: { description: "上端の行。中身を示す。" },
				content: { description: "ドロワーの本文。" },
				dismissable: { description: "閉じる十字を出し、外を押すと閉じられるようにする。" },
				modal: { description: "ページを暗くし、閉じるまでキーボードをドロワーの中に留める。" },
				dismissOnEscape: { description: "Escape キーでドロワーを閉じる。" },
				label: { description: "見出しが見えない読者に向けた、このドロワーの用途。" },
				closeLabel: { description: "閉じる十字の名前。" },
			},
			presets: { default: "既定", start: "先頭側から", bottom: "下から", large: "大" },
			slots: {
				default: "ドロワーの中身。",
				footer: "下端の行。ボタンを置く。",
			},
			events: {
				close: "ドロワーが閉じた。詳細に、何によって閉じたかが入る。",
			},
			demo: {
				open: "ドロワーを出す",
				done: "完了",
			},
		},
		"field-group": {
			name: "フィールドグループ",
			description:
				"一つの問いにまとめて答えるフィールドの束。上に名前、下に何を期待しているか、あるいは何が間違っていたかを置く。",
			props: {
				label: { description: "この束全体が何のためのものか。" },
				size: { description: "ラベルと下の文の大きさ。" },
				horizontal: { description: "フィールドを縦に積まず横に並べる。" },
				sideLabel: { description: "名前を上ではなくフィールドの横に置く。" },
				helpText: { description: "束の下の文。何を期待しているかを伝える。" },
				errorText: { description: "束が誤っているあいだ、助けの文に代えて出す文。" },
				validation: { description: "束の中身を検査したかどうかと、その結果。" },
				required: { description: "答えが必須であることを示す。" },
				disabled: { description: "束ごと使えなくする。" },
			},
			presets: {
				default: "既定",
				horizontal: "横並び",
				sideLabel: "名前をフィールドの横に",
				invalid: "検査して誤り",
				required: "必須",
			},
			slots: {
				default: "束に入れるフィールド。",
			},
			demo: { email: "メールで", text: "ショートメッセージで" },
		},
		"drop-zone": {
			name: "ドロップゾーン",
			description: "ファイルをドラッグして落とす破線の枠。選んで渡したい人のために、裏にリンクも置いてある。",
			props: {
				illustration: { description: "文言の上に置く絵。none を選べば、イラスト用スロットに自前の絵を置ける。" },
				heading: { description: "中央の行。何を落とせるかを示す。" },
				description: { description: "その下の行。ファイルを選ぶリンクが入る。" },
				accept: { description: "選択時に出すファイルの種類。ファイル入力がそのまま受け取る書き方。" },
				multiple: { description: "二つ以上のファイルを落とす、または選べる。" },
				disabled: { description: "何も受け取らず、キーボードからも飛ばされる。" },
				dragged: { description: "枠の上に何かがある。ドラッグの出入りに合わせてタグが設定する。" },
				files: {
					description: "ゾーンが持っているファイル。ページから入れておけば、最初からファイル入りで始まります。",
				},
				maxFiles: { description: "複数を受け取るとき、同時に持てる数。0 は無制限。" },
				demo: { description: "このデモがゾーンに入れるファイル。ゾーン自体は落とされたものを持ちます。" },
				preview: {
					description: "文言の代わりに見せる画像。落とされたばかりの写真でも、ページが既に持っている画像でもよい。",
				},
				previewLabel: {
					description: "画像が見えない読者に伝える内容。空にすると画像は飾り扱いになり、ファイル名がその役を担う。",
				},
				clearable: { description: "落としたファイルを取り出すためのボタンを出す。" },
				clearLabel: { description: "そのボタンの名前。見えない読者に向けたもの。" },
				moreLabel: { description: "複数を受け取るゾーンで、ファイルを追加するリンクの名前。" },
				refusedCount: { description: "直前の受け取りのうち、許す種類に合わず断った数。" },
				refusedText: { description: "受け取らない種類のものが落とされたときに出す文。" },
				refusedFull: { description: "受け取らなかったのは、いっぱいだったからだけ。" },
				fullText: { description: "いっぱいのときに言うこと。種類が違うという言い方の代わりに使います。" },
			},
			presets: {
				default: "既定",
				dragged: "ファイルが上にある間",
				images: "画像のみ",
				disabled: "無効",
				picture: "写真を落としたところ",
				filled: "ファイルを受け取った状態",
				gallery: "写真を何枚か",
				mixed: "写真と書類",
				refused: "受け取らない種類のもの",
			},
			slots: {
				default: "ファイルを選ぶリンクの文言。",
				illustration: "文言の上に置く絵。",
			},
			events: {
				change: "ドロップまたは選択でファイルが届いた。詳細にファイル自体、個数、一つ目の名前が入る。",
				refuse: "許す種類に入らないファイルが落とされた。詳細にそのファイルと数が入る。",
				clear: "落としたファイルを取り出した。",
			},
		},
		"data-picker": {
			name: "データ選択",
			description:
				"国・米国の州・タイムゾーンなどの一覧をあらかじめ備えたコンボボックスです。選択肢を書き出す代わりに、専用のプロパティで絞り込み、並べ替えます。",
			props: {
				kind: { description: "どの一覧から項目を出すか。" },
				only: { description: '値で指定したものだけを残します（"US,CA,MX"）。空のときはすべてです。' },
				except: {
					description: "値で指定したものを除きます。`only` のあとに適用されるため、常にこちらが優先されます。",
				},
				first: { description: "指定した順に先頭へ固定します。見出しよりも上に出ます。" },
				sections: { description: "一覧が見出しを持つ場合に、その見出しを描きます。" },
				locale: { description: "何語で名前を出すか。空のときはページの言語です。" },
			},
			presets: {
				default: "すべての国",
				pinned: "よく使う国を先頭に",
				narrowed: "一部の国だけ",
				states: "州（見出し付き）",
				zones: "タイムゾーン（見出し付き）",
				multiple: "複数の国",
			},
			events: {
				input: "フィールドに入力している間。",
				change: "行が選ばれたとき。",
			},
		},
		dialog: {
			name: "ダイアログ",
			description: "答えを待つためにページの上へ重ねる窓。確認、入力、何よりも先に読んでほしい警告に使う。",
			props: {
				open: { description: "ダイアログが見えている。" },
				size: { description: "ダイアログの幅。窓いっぱいまで広げられる。" },
				heading: { description: "上端の行。何を尋ねているかを示す。" },
				header: { description: "見出しの横に並ぶ二行目。手順や日付を置く。" },
				content: { description: "ダイアログの本文。" },
				footer: { description: "下端の行。ボタンの横に置く。" },
				dismissable: { description: "閉じる十字を出し、ダイアログの外を押すと閉じられるようにする。" },
				divider: { description: "見出しの下に区切り線を引く。" },
				modal: { description: "ページを暗くし、答えが出るまでキーボードをダイアログの中に留める。" },
				dismissOnEscape: { description: "Escape キーでダイアログを閉じる。" },
				label: { description: "見出しが見えない読者に向けた、このダイアログの用途。" },
				closeLabel: { description: "閉じる十字の名前。" },
			},
			presets: { default: "既定", dismissable: "閉じる十字あり", small: "小", takeover: "窓いっぱい" },
			slots: {
				default: "ダイアログの本文。",
				hero: "見出しの上に横幅いっぱいで置く画像。",
				buttons: "右下のボタン。",
			},
			events: {
				close: "ダイアログが閉じた。詳細に、何によって閉じたかが入る。",
			},
			demo: {
				open: "ダイアログを出す",
				cancel: "取り消す",
				confirm: "決定",
			},
		},
		"font-field": {
			name: "フォントフィールド",
			description:
				"書体を、まとめて、あるいは一つずつ設定します。フォントファミリー・ウェイト・サイズ・スタイル・行の高さは揃って初めて意味を持つため、既定では 5 つすべてを見本の 1 行とともに表示します。`facet` を渡すと、1 つしか持たない行のために 1 項目だけになります。",
			props: {
				clearable: { description: "各項目のリストの先頭に、その項目を空にする行を出します。" },
				family: {
					description:
						"フォントファミリー。入力または選択したまま — スタックか `var(--spectrum-serif-font-family-stack)`。",
				},
				weight: {
					description:
						"フォントウェイト。書かれたまま保たれます。テーマのあるページでは数値より名前が入ることがほとんどです。",
				},
				fontSize: { description: "フォントサイズ。`size` はフィールド自体の大きさなので、こちらは `fontSize` です。" },
				fontStyle: {
					description: "フォントスタイル。`style` は要素のインラインスタイルなので、こちらは `fontStyle` です。",
				},
				lineHeight: { description: "行の高さ。数値または長さ。" },
				facet: { description: "このフィールドがどの 1 項目か。空なら 5 つすべて。" },
				label: { description: "フィールドの上、または 5 行の上に出る文言。" },
				sample: { description: "いま入っている書体で描かれる文字。" },
				showSample: { description: "行の下に見本を描きます。" },
				variables: {
					description:
						"ページ自身が宣言した変数も候補に出します。設定中の項目に使えるものだけに絞られ、Spectrum の文字スタイル一式はここから辿れます。",
				},
				letterSpacing: {
					description: "文字と文字の間。入力したまま保たれます。長さか `normal`。",
				},
				wordSpacing: {
					description: "語と語の間。入力したまま保たれます。",
				},
				textTransform: {
					description: "大文字・小文字の扱い。`uppercase`、`lowercase`、`capitalize`、または指定なし。",
				},
				textDecoration: {
					description: "文字を貫く線、下線、上線。",
				},
				textAlign: {
					description: "与えられた幅の中で行をどう置くか。",
				},
				verticalAlign: {
					description: "行のベースラインに対する位置。ベースラインそのものを動かします。「上付き」は動かしません。",
				},
				variantPosition: {
					description:
						"フォントが持つ上付き・下付きのグリフを求めます。持たないフォントはそのままなので、効いていないように見えることがあります。",
				},
				variantCaps: {
					description: "スモールキャップスなど、フォントが備える字形の変種。",
				},
				variantNumeric: {
					description: "どの数字を使うか。桁の揃う列には `tabular-nums`、本文には `oldstyle-nums`。",
				},
				fontFeatures: {
					description: "OpenType の機能をタグで。CSS の書き方のまま：`'tnum' 1`。",
				},
				extras: {
					description: "グループの最後のボタンを描き、その他の組版を開けるようにします。",
				},
				keywords: {
					description:
						"各項目が取る素の CSS キーワード（`bold`、`oblique`、`sans-serif`）をトークンと並べて出します。Spectrum のスケールはこれらのプロパティを網羅していません。",
				},
				size: { description: "フィールドとその操作部の大きさ。" },
				quiet: { description: "使うまで枠線を消します。" },
				sideLabel: { description: "ラベルをフィールドの上ではなく横に。" },
				fullWidth: { description: "フィールドが収まる幅いっぱいに広がります。" },
				validation: { description: "有効、無効、またはどちらでもない。" },
				helpText: { description: "フィールドの下の 1 行。" },
				errorText: { description: "無効な間、ヘルプテキストに代わって出ます。" },
				required: { description: "入力がないとフォームは送信されません。" },
				readOnly: { description: "表示も読み上げもされますが、変更はできません。" },
				disabled: { description: "フィールドを使えません。" },
				name: { description: "フォームが各項目を送るときの名前。行ごとに自身の名が付きます。" },
				resolved: { description: "各項目がここで何になるか。`facet=値` の組。コンポーネントが書きます。" },
				query: {
					description: "開いているリストの入力欄に打ち込まれた文字。下の行を絞り込みます。コンポーネントが書きます。",
				},
				openFacet: { description: "どの項目のリストが開いているか。" },
			},
			presets: {
				default: "既定",
				aSerifBody: "セリフの本文",
				oneFacet: "1 項目だけ",
				plainValues: "素の値",
				pageVariables: "ページ自身の変数",
				disabled: "無効",
			},
			events: {
				change: "項目が変わりました。",
				input: "項目を入力しています。",
				open: "リストが開いた、または閉じました。",
			},
		},
		"floating-action-button": {
			name: "フローティングアクションボタン",
			description:
				"ページの上に浮かぶ丸いボタン。そこで主にしたい一つのこと――書く、追加する、通話を始める――のために置く。",
			props: {
				variant: { description: "ボタンの強さ。" },
				icon: { description: "載せるアイコン。" },
				label: { description: "アイコンが見えない読者に向けた、このボタンの働き。" },
				disabled: { description: "押せず、キーボードからも飛ばされる。" },
				size: { description: "ボタンと中のアイコンの大きさ。" },
			},
			presets: {
				default: "既定",
				secondary: "二次",
				disabled: "無効",
				danger: "危険",
				light: "画像の上",
				large: "大",
				small: "小",
			},
			events: {
				click: "ボタンが押された。",
			},
		},
		"drop-indicator": {
			name: "ドロップ位置の線",
			description: "ドラッグ中のものが落ちる先を示す線。行と行、または列と列のあいだに出る。",
			props: {
				vertical: { description: "縦向きに立てる。列と列のあいだに落とすとき用。" },
				label: {
					description:
						"線の意味。見えない読者に向けたもの。付けなければ読者からは隠す。行と行のあいだの線は、それだけでは何も伝えないため。",
				},
			},
			presets: { default: "既定", vertical: "縦向き", labelled: "読み上げ用の名前つき" },
		},
		divider: {
			name: "区切り線",
			description: "ページのある部分と次の部分を分ける線。必要なら真ん中に文字を入れられる。",
			props: {
				size: { description: "線の太さ。" },
				vertical: { description: "縦向きに立てる。横に並んだ二つのあいだ用。" },
				static: { description: "写真や色面の上でも自分の色を保つ。ページ本来の色では消えてしまう場所で使う。" },
				label: {
					description:
						"線の真ん中に入れる文字。なければ線はスクリーンリーダーから隠す。線は読み上げるものではないため。",
				},
			},
			presets: { default: "既定", large: "太め", small: "細め", labelled: "真ん中に文字", vertical: "縦向き" },
		},
		"date-picker": {
			name: "日付ピッカー",
			description:
				"下にカレンダーのつく入力欄。1 日でも期間でも選べます。日付は時刻もタイムゾーンもない素の日として出入りします。",
			props: {
				withTime: {
					description:
						"日付に加えて時刻も入力させます。時刻フィールドはカレンダーの下に出て、フィールドには両方が表示されます。",
				},
				time: { description: "時刻。24 時間制の HH:MM で指定し、読み手の言語の書き方で表示されます。" },
				endTime: { description: "期間の終わりの時刻。HH:MM で指定します。" },
				required: {
					description:
						"日付の選択が必須です。ラベルに Spectrum のアスタリスクが付き、フィールドは必須として読み上げられます。",
				},
				value: { placeholder: "2027-03-10", description: "選ばれた日。" },
				end: { placeholder: "2027-03-17", description: "期間を選ぶときの終わりの日。" },
				range: { description: "1 日ではなく 2 日を選びます。" },
				month: { description: "カレンダーが見せている月。" },
				cursor: { description: "矢印キーがいる日。" },
				today: { description: "今日がどの日か。タグがマウント時に入れます。" },
				min: { placeholder: "2027-01-01", description: "選べるいちばん早い日。" },
				max: { placeholder: "2027-12-31", description: "選べるいちばん遅い日。" },
				locale: { placeholder: "ja-JP", description: "月名・曜日・欄の言語。空なら読み手の言語。" },
				label: { placeholder: "開始", description: "何の欄か。" },
				placeholder: { placeholder: "日を選ぶ", description: "空のときに出す文字。" },
				size: { description: "欄の大きさ。" },
				quiet: { description: "枠を消して下の 1 本線だけにします。" },
				disabled: { description: "使えなくなり、キーボードも飛ばします。" },
				readOnly: { description: "日は読めますが、変えられません。" },
				open: { description: "カレンダーが開いています。" },
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				fullWidth: { description: "自分の幅ではなく、置かれた列いっぱいに広がります。" },
				pickingEnd: { description: "次に選ぶ日が期間の終わりか、始まりか。" },
				hovered: {
					description:
						"期間の終わりがまだ決まっていないあいだ、ポインタが乗っている日。押したときに選ばれる範囲を先に見せます。",
				},
				disabledDays: { description: "範囲の内側でも選べない日。すでに埋まっている日。" },
				multiple: { description: "欄向けではない。離れた何日かを選ぶのはカレンダーの役目。" },
				values: { description: "選ばれているすべての日。複数選べるカレンダーだけが使う。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				dateTime: "日付と時刻",
				required: "必須",
				default: "既定",
				range: "期間",
				bounded: "1 か月のうち",
				german: "ドイツ語で",
				quiet: "静か",
				invalid: "検査して誤り",
			},
			events: {
				change:
					"日が選ばれました。detail に日と、期間ならその終わりが入ります。時刻付きのときは detail に時刻も入り、時刻フィールドからも送られます。",
				open: "カレンダーが開いた、または閉じました。",
			},
		},
		"combo-box": {
			name: "コンボボックス",
			description: "下にリストのつく入力欄。数が多く、頭文字を打つほうが早いときの選び方です。",
			props: {
				name: { description: "フォームの項目名。通常のフォーム送信で値が一緒に送られます。" },
				autoComplete: { description: "自動入力のトークン。保存済みの値をブラウザーが入れられるようになります。" },
				sideLabel: { description: "ラベルをフィールドの上ではなく横に置きます。" },
				options: {
					placeholder: "gb=イギリス, fr=フランス, de=ドイツ!",
					description:
						"行をコンマ区切り、または 1 行に 1 つ。行ごとに値を持たせられ、選べない行は末尾に ! を付けます。",
				},
				value: { description: "選ばれた値。" },
				text: { description: "入力欄の中身。選ぶまでは選択結果ではありません。" },
				label: { placeholder: "国", description: "何の欄か。" },
				placeholder: { placeholder: "入力して検索", description: "空のときに出す文字。" },
				filter: { description: "入力に合わせてリストをどう絞るか。" },
				size: { description: "欄の大きさ。" },
				quiet: { description: "枠を消して下の 1 本線だけにします。" },
				loading: { description: "行を読み込み中だと示します。" },
				disabled: { description: "使えなくなり、キーボードも飛ばします。" },
				readOnly: { description: "読めてコピーもできますが、変えられません。" },
				open: { description: "リストが開いています。" },
				active: { description: "矢印キーがどの行にあるか。" },
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				fullWidth: { description: "自分の幅ではなく、置かれた列いっぱいに広がります。" },
				multiple: { description: "複数選べます。チェックしてもリストは開いたままで、欄には選んだ数が出ます。" },
				values: { placeholder: "fr,jp", description: "選ばれたものすべて。値をコンマ区切りで。" },
				selectedWord: { description: "複数選んだときに数の後ろに付く語（「3 件選択」）。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				sideLabel: "ラベルを横に",
				default: "既定",
				starts: "先頭一致",
				quiet: "静か",
				loading: "読み込み中",
				invalid: "誤り",
				valid: "検査して問題なし",
				multiple: "複数選択",
			},
			events: {
				input: "入力されました。detail に文字が入ります。",
				change: "行が選ばれました。detail に値、表示名、文字が入ります。",
				open: "リストが開いた、または閉じました。",
			},
		},
		dial: {
			name: "ダイヤル",
			description: "4 分の 3 回転するつまみ。音量、ミックス、速度など、狭い場所で値を決めたいときに。",
			props: {
				value: { description: "ダイヤルの向き（値）。" },
				min: { description: "下端の値。" },
				max: { description: "上端の値。" },
				step: { description: "1 段で動く量。0 なら滑らかに回ります。" },
				label: { placeholder: "音量", description: "何のダイヤルか。" },
				showValue: { description: "ラベルの横に数値を出します。" },
				size: { description: "ダイヤルの大きさ。" },
				disabled: { description: "回せなくなり、キーボードも飛ばします。" },
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				default: "既定",
				withValue: "値つき",
				steps: "5 刻み",
				small: "小",
				disabled: "無効",
				invalid: "検査して誤り",
			},
			events: {
				input: "回している最中。detail に値、割合、両端が入ります。",
				change: "手を離しました。detail は input と同じです。",
			},
		},
		"device-mockup": {
			name: "デバイスモック",
			description:
				"ブラウザーの窓、スマートフォン、あるいはその両方に収めたスクリーンショット。作ったものを紹介するページのために。",
			props: {
				kind: { description: "画面をどの機器に収めるか。" },
				screen: { placeholder: "/images/screen.svg", description: "ブラウザーの窓に入れる画像。" },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "スマートフォンに入れる画像。" },
				url: { placeholder: "simba.dev", description: "アドレスバーに出す文字。" },
				alt: { description: "画像の説明。なければ飾りとして、スクリーンリーダーからは隠します。" },
				shadow: { description: "影をつけて機器をページから浮かせます。" },
				wide: { description: "広いブラウザーの窓。余白の要る画像に。" },
			},
			presets: {
				default: "既定",
				phone: "スマートフォン",
				both: "両方",
				flat: "影なし",
			},
			demo: { page: "ここにあなたのページ", app: "ここにあなたのアプリ" },
			slots: {
				browser: "画像の代わりにブラウザーの窓に入れるもの。",
				phone: "画像の代わりにスマートフォンに入れるもの。",
			},
		},
		"cycle-button": {
			name: "切り替えボタン",
			description: "押すたびに短い状態の並びを一つずつ進むボタン。再生と一時停止、グリッドとリスト、オンとオフ。",
			props: {
				states: { placeholder: "play,pause", description: "進んでいく状態。コンマ区切り。" },
				icons: { placeholder: "Play,Pause", description: "各状態のアイコン。同じ順番で。" },
				labels: { placeholder: "Play,Pause", description: "各状態の呼び名。なければ状態名を使います。" },
				index: { description: "いまどの状態か。" },
				size: { description: "ボタンの大きさ。" },
				quiet: { description: "ホバーするまで背景を出しません。既定で有効です。" },
				emphasized: { description: "灰色ではなくアクセント色で描きます。" },
				hideLabel: { description: "アイコンだけを見せ、名前はスクリーンリーダーに残します。" },
				disabled: { description: "押せなくなり、キーボードも飛ばします。" },
				indeterminate: {
					description: "どちらでもない状態。切り替える対象が半分だけのときに出す横線で、次に押すと確定します。",
				},
				variant: {
					description:
						"色つきは状態を意味として読みます。最初は緑、最後は赤、半分のあいだは黄色。控えめなボタンではアイコンと文字に色がつきます。",
				},
			},
			presets: {
				default: "既定",
				play: "再生と一時停止",
				views: "3 つの表示",
				emphasized: "強調",
				colored: "状態に応じた色",
				coloredQuiet: "色つき・控えめ・ラベルあり",
				mixed: "半分だけ",
			},
			events: {
				change: "ボタンが次に進みました。detail に状態、その番号、呼び名が入ります。",
			},
		},
		countdown: {
			name: "カウントダウン",
			description:
				"ある時点までの残りを単位ごとに数えます。公開までの日数、キックオフまでの分、あるいは出来事からの経過時間。",
			props: {
				to: { placeholder: "2027-01-01T00:00:00Z", description: "数える先の時点（日付と時刻）。" },
				units: {
					placeholder: "days,hours,minutes,seconds",
					description: "見せる単位をコンマ区切りで。いちばん大きい単位より上の分は、その単位に繰り入れます。",
				},
				now: { description: "時計。タグが刻みごとに現在時刻を書き込みます。" },
				interval: { description: "刻む間隔（ミリ秒）。" },
				countUp: { description: "時点を過ぎたら、どれだけ経ったかを数え続けます。" },
				agoWord: { description: "時点を過ぎたあと、数字のうしろに置く語（「3 日前」）。" },
				pad: { description: "どの数字も 2 桁に揃えます。" },
				labels: { description: "数字の下に単位を出します。" },
				locale: { placeholder: "ja-JP", description: "単位名の言語。空なら読み手の言語。" },
				running: { description: "時計が動いています。止めると数字はそのまま。" },
			},
			presets: {
				default: "既定",
				short: "時・分・秒",
				long: "年と月",
				bare: "数字だけ",
			},
			events: {
				finish: "時点に達しました。detail に数えていた時点が入ります。",
			},
		},
		counter: {
			name: "カウンター",
			description:
				"数字をいきなり表示するのではなく、その値まで数え上げます。ダッシュボードの指標や、ページの主役になる一つの数字のために。",
			props: {
				value: { description: "数え上げる先の数。もう一度設定すると、いまの数から続けて数えます。" },
				from: { description: "数え始める数。数え直すときもここに戻ります。" },
				shown: { description: "いま数えている途中の数。タグが毎フレーム書き込みます。" },
				duration: { description: "数え上げにかける時間（ミリ秒）。0 なら一気に値になります。" },
				decimals: { description: "小数点以下を何桁数えて見せるか。" },
				format: { description: "数字の書き方。そのまま、通貨、パーセント、短縮形。" },
				currency: { description: "数字が金額のときの通貨コード（3 文字）。" },
				locale: { placeholder: "ja-JP", description: "数字を書く言語。空なら読み手の言語。" },
				prefix: { description: "数字の前に置く文字。" },
				suffix: { description: "数字の後ろに置く文字。" },
				counting: { description: "数えている間、カウンター自身が立てます。" },
			},
			presets: {
				default: "既定",
				money: "金額",
				compact: "短縮形",
				slow: "ゆっくり、語つき",
			},
			events: {
				complete: "数え上げが値に届きました。detail に値が入ります。",
			},
		},
		"color-wheel": {
			name: "カラーホイール",
			description: "色相を選ぶ輪。真ん中はカラーエリアのために空いていて、二つ合わせて色選びが一式になります。",
			props: {
				color: {
					description:
						"色。双方向です。設定すればコントロールがその色へ移動し、コントロールを動かせば書き換えられます。",
				},
				hue: { description: "輪の上のつまみの位置。0 から 360。" },
				size: { description: "ホイール全体の幅。CSS の書き方で。" },
				thickness: { description: "輪の太さ。真ん中に残る部分はカラーエリア用です。" },
				disabled: { description: "ドラッグできず、キーボードからも飛ばされます。" },
				withArea: {
					description:
						"真ん中の穴にカラーエリアを入れます。このデモ用の操作であって、ホイールのプロパティではありません。アプリでは自分で入れ子にします。",
				},
				colorSpace: { description: "輪を描く色空間。知覚的な二つの空間はどちらも色相を同じ明るさに揃えます。" },
				format: { description: "外に出すときの書き方。hex、rgb()、hsl()、oklch()。" },
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				default: "既定",
				withArea: "カラーエリアつき",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				thick: "太い輪",
				disabled: "無効",
			},
			slots: { default: "真ん中の穴に入るもの。たいていはカラーエリア。" },
		},
		"color-slider": {
			name: "カラースライダー",
			description: "色の一つの成分を一本の帯で選びます。カラーエリアを描く色相、あるいは色の濃さ、明るさ、不透明さ。",
			props: {
				channel: { description: "帯がどの成分を通るか。" },
				color: {
					description:
						"色。双方向です。設定すればコントロールがその色へ移動し、コントロールを動かせば書き換えられます。",
				},
				hue: { description: "ほかの成分を保つ色相。色相の帯では使いません。" },
				vertical: { description: "横一列ではなく縦一列。カラーエリアの横に置く形です。" },
				length: { description: "帯の長さ。CSS の書き方で。" },
				disabled: { description: "ドラッグできず、キーボードからも飛ばされます。" },
				x: { description: "色を固定しておく一つ目の軸。HSV では彩度、OKLCH ではクロマ。" },
				y: { description: "二つ目の軸。HSV では明度、OKLCH では明度（L）。" },
				alpha: { description: "色の不透明さ。アルファの帯はこの軸を透明から不透明まで動かします。" },
				colorSpace: {
					description: "帯が扱う色空間。知覚的な空間では一行が同じ明るさに見え、OKHSV は色域内に収まります。",
				},
				format: { description: "外に出すときの書き方。hex、rgb()、hsl()、oklch()。" },
				colors: {
					placeholder: "#fee8d2, #cfa87a, #658bb2",
					description: "色の軸ではなく、ページ自身の色でできた帯。CSS の色をカンマ区切りで並べた順に通ります。",
				},
				position: { description: "独自の帯の上でのつまみの位置。0 から 1。各チャンネルは色そのものに位置を持ちます。" },
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				fullWidth: { description: "自分の幅ではなく、置かれた列いっぱいに広がります。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				default: "色相",
				saturation: "色の濃さ",
				alpha: "不透明さ",
				oklch: "OKLCH の明度",
				okhsv: "OKHSV",
				vertical: "縦",
				disabled: "無効",
				range: "独自の帯",
				rangeOklch: "独自の帯（OKLCH 混色）",
			},
		},
		"color-area": {
			name: "カラーエリア",
			description: "色の濃さと明るさを選ぶ四角。色相は隣のスライダーかホイールから来ます。",
			props: {
				color: {
					description:
						"色。双方向です。設定すればコントロールがその色へ移動し、コントロールを動かせば書き換えられます。",
				},
				hue: { description: "四角を描く色相。0 から 360。スライダーかホイールが決めます。" },
				size: { description: "四角の幅と高さ。CSS の書き方で。" },
				disabled: { description: "ドラッグできず、キーボードからも飛ばされます。" },
				x: { description: "四角の横方向。色の濃さ。HSV では彩度、OKLCH ではクロマ。" },
				y: { description: "縦方向。明るさ。HSV では明度、OKLCH では明度（L）。" },
				alpha: { description: "選んだ色の不透明さ。ハンドルの市松模様の上に重なって見えます。" },
				colorSpace: {
					description: "四角が扱う色空間。OKLCH では一行が同じ明るさに見え、OKHSV は色域外の角がありません。",
				},
				format: { description: "外に出すときの書き方。hex、rgb()、hsl()、oklch()。" },
				mode: {
					description: "四角が何を二つ選ぶか。レインボーでは横方向に全色相が並ぶので、ホイールなしで色相も選べます。",
				},
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				default: "既定",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				muted: "くすんだ色",
				disabled: "無効",
				rainbow: "レインボー",
				rainbowSaturation: "レインボー（濃さ）",
				rainbowOklch: "レインボー（OKLCH）",
			},
		},
		"color-loupe": {
			name: "カラールーペ",
			description: "ドラッグ中のハンドルの上に浮かぶ泡。指で隠れてしまう、まさに選んでいる色を見せます。",
			props: {
				color: { description: "泡を塗る色。" },
				open: { description: "泡が出ている状態。ドラッグ中、各カラーコンポーネントが上げます。" },
				disabled: { description: "持ち主のコントロールが使えません。" },
				flipped: {
					description:
						"上下を返して、ハンドルの下にぶら下がります。画面の上端近くでは、そのままだと枠の外に描かれてしまいます。",
				},
			},
			presets: { default: "出ている", closed: "引っ込んでいる", flipped: "上下反転" },
		},
		"color-handle": {
			name: "カラーハンドル",
			description:
				"エリア、スライダー、ホイールの上で選んだ色を示す輪。各カラーコンポーネントが自前で置くので、直接書くことはほとんどありません。",
			props: {
				color: { description: "輪の中の色。ハンドルが今いる場所の色。" },
				focused: { description: "持ち主のコントロールがキーボードの焦点を持っています。" },
				disabled: { description: "持ち主のコントロールが使えません。" },
			},
			presets: { default: "既定", focused: "フォーカス", translucent: "半透明", disabled: "無効" },
		},
		"coach-mark": {
			name: "コーチマーク",
			description:
				"製品ツアーが立ち寄るカード。見出し、画像、ページ上の一つのことについての短い説明、そしてツアーを進めるボタンが入ります。",
			props: {
				title: { description: "見出し。この立ち寄り先が扱う一つのこと。" },
				step: { description: "何番目の立ち寄り先か。総数と一緒のときだけ表示されます。" },
				steps: { description: "立ち寄り先の総数。現在位置と一緒のときだけ表示されます。" },
				image: { description: "文章の上に置く画像か短い動画の URL。" },
				imageAlt: { description: "画像が何を写しているか。見られない人のための説明。" },
				mobile: { description: "狭い配置。ボタンが広がり、メニューが移ります。Spectrum が携帯で描く形です。" },
				open: { description: "カードが出ているかどうか。ツアーがその立ち寄り先に来ると現れ、離れると消えます。" },
			},
			presets: { default: "既定", withImage: "画像つき", alone: "単独", mobile: "狭い配置", shut: "閉じた状態" },
			slots: {
				menu: "見出しの横のメニュー。ツアーをやめる、または飛ばすため。",
				footer: "ツアーを進めるボタン。",
				default: "この立ち寄り先が伝える内容。",
			},
			demo: {
				body: "長い一覧を、探していたものだけに絞り込めます。",
				previous: "前へ",
				next: "次へ",
				show: "ヒントを表示",
				hide: "ヒントを隠す",
			},
		},
		clickout: {
			name: "外側クリック",
			description: "囲んだ範囲の外が押されたことをページに伝えます。閉じるしくみを持つものがどれも必要とする部品です。",
			props: {
				enabled: { description: "囲みをページから外さずに、見張りだけをやめます。" },
				on: { description: "押し始めに応えるか、離したときに応えるか。" },
				includeBlur: { description: "別のフレームへの押下やタブの切り替えも、外の押下として数えます。" },
			},
			presets: { default: "既定", onClick: "クリックで", withBlur: "フォーカス喪失も", off: "切" },
			slots: { default: "押下の内外を測る対象。" },
			demo: {
				panel: "この外を押してみて",
				inside: "直近の押下: 内側",
				outside: "直近の押下: 外側",
				waiting: "まだ押されていません",
				off: "監視していません",
			},
		},
		"card-container": {
			name: "カードコンテナー",
			description: "カードを並べる格子。入るだけ横に並べ、カードが細くなりすぎないようにします。",
			props: {
				gap: { description: "カードの間の余白。" },
				minCardWidth: { description: "列を減らす前に許すカードの最小の幅。" },
				scrolls: { description: "折り返す格子ではなく、横にスクロールする一列にします。" },
				padded: { description: "全体の周りに余白を取ります。大きさは間隔と同じです。" },
				label: { description: "この一式が何か。先に読み上げられます。" },
			},
			presets: { default: "既定", wide: "広いカード", scrolls: "スクロールする列", padded: "余白あり" },
			slots: { default: "カード。" },
			demo: { report: "四半期報告", photos: "写真", notes: "議事メモ", budget: "予算" },
		},
		"gallery-card": {
			name: "ギャラリーカード",
			description: "ほとんどが絵でできたカード。写真やテンプレート、表紙を並べる壁のために。",
			props: {
				title: { description: "絵の下に置くカードの名前。" },
				subtitle: { description: "名前の下の二行目。" },
				description: { description: "絵が何を写しているかの一言二言。" },
				coverPhoto: { description: "カードの大部分を占める絵。" },
				ratio: { description: "絵の幅に対する高さ。CSS の比で書きます。" },
				selection: { description: "選択の見せ方。角のチェック、順番の数字、全体の色づけ、または何もなし。" },
				selected: { description: "カードが選ばれている。" },
				order: { description: "順番付きの選択での、このカードの順番。0 だと輪のままです。" },
			},
			presets: { default: "既定", wide: "横長", ordered: "番号付き", checkbox: "チェックで選択" },
			slots: {
				preview: "カバー写真の代わりの絵。",
				actions: "タイトル脇のボタン。",
				default: "本文の下に置くその他。",
			},
		},
		"coach-indicator": {
			name: "コーチインジケーター",
			description: "コーチマークが指している対象を示す、脈打つ輪。",
			props: {
				ownColor: {
					description: "バリアントの色に代えて、リングにページ独自の色。",
				},
				variant: { description: "テーマに合わせた色か、テーマに従わない面のための固定の明暗か。" },
				quiet: { description: "脈打つ三重の輪ではなく、静かな一重の輪。" },
				label: { description: "輪が指しているもの。空ならば装飾として扱われます。" },
			},
			presets: { ownColor: "独自の色", default: "既定", quiet: "控えめ", danger: "危険", light: "明るい" },
		},
		"clear-button": {
			name: "クリアボタン",
			description: "入力欄を空にし、タグを外し、アップロードから画像を取り下げる、小さな丸い×。",
			props: {
				label: { description: "何を消すのか。×だけで文字がないため、これがないと何も伝わりません。" },
				size: { description: "ボタンと×の大きさ。" },
				treatment: { description: "ページ用の標準、色や写真の上用、暗い面用の固定白。" },
				quiet: { description: "ポインターが乗るまで丸い背景を描きません。" },
				disabled: { description: "ボタンを押せません。" },
			},
			presets: { default: "既定", quiet: "控えめ", overBackground: "背景の上", disabled: "無効" },
		},
		checkbox: {
			name: "チェックボックス",
			description: "入・切・どちらでもない、の三つを取る箱。脇の文字も操作の一部で、押せばチェックが付きます。",
			props: {
				label: { description: "箱の脇の文字。" },
				hideLabel: {
					description:
						"ラベルを読み上げには使い、画面には出しません。表の列の見出しにあるチェックボックスなど、置かれた場所から意味が分かる場合に。",
				},
				size: { description: "箱と文字の大きさ。" },
				checked: { description: "チェックが付いている。" },
				indeterminate: { description: "入でも切でもない状態。配下の一部だけが選ばれている親の箱が示す横線です。" },
				emphasized: { description: "選択に重みがあるときのアクセント色のチェック。" },
				readOnly: { description: "見えて読み上げられるが変えられない。無効と違いタブ順には残ります。" },
				disabled: { description: "チェックできず、キーボードも飛ばします。" },
				name: { description: "フォームが送るときの名前。" },
				value: { description: "チェックされているときにフォームが送る値。" },
				validation: { description: "入力内容を検査したかどうかと、その結果。" },
				fullWidth: { description: "自分の幅ではなく、置かれた列いっぱいに広がります。" },
				helpText: {
					description: "下に添える文言。ラベルだけでは足りないことを書く。",
				},
				errorText: {
					description: "不正なあいだ、その代わりに出す文言。",
				},
			},
			presets: {
				default: "既定",
				checked: "チェック済み",
				indeterminate: "中間",
				disabled: "無効",
				valid: "検査して問題なし",
				invalid: "検査して誤り",
			},
		},
		card: {
			name: "カード",
			description: "ページ上のひとつのもの（ファイル、プロジェクト、人）を、絵と名前と一言二言で表します。",
			props: {
				title: { description: "カードの名前。最初の一行です。" },
				subtitle: { description: "その下の二行目。種類、容量、日付など。" },
				description: { description: "カードが表すものについての一言二言。" },
				coverPhoto: { description: "上に渡す絵。横向きのカードでは脇に置かれます。" },
				footer: { description: "本文の下の細かい表示。横向きのカードでは Spectrum が省きます。" },
				quiet: { description: "枠線なし。すでに面になっているページにカードを並べるときに使います。" },
				orientation: { description: "絵を上に置く縦向きか、絵を脇に置く横向きか。" },
				selectable: { description: "カードを選べるようにします。クリックと Enter に応え、自分が何かを伝えます。" },
				selected: { description: "カードが選ばれている。" },
				dropTarget: { description: "カードの上に何かがドラッグされている。" },
			},
			presets: { default: "既定", quiet: "控えめ", horizontal: "横向き", selectable: "選択済み" },
			slots: {
				preview: "カバー写真の代わりの絵。",
				actions: "タイトル脇のボタン。",
				default: "本文の下に置くその他。",
			},
		},
		"button-group": {
			name: "ボタングループ",
			description: "ダイアログやフォーム、カードの最後に並ぶボタン。ひとまとまりとして読まれるものです。",
			props: {
				size: {
					description:
						"グループ内のボタンの大きさ。S ではボタン同士の間隔も狭くなり、M では各ボタンが自分の大きさのままです。",
				},
				vertical: { description: "ボタンを縦に積み、いちばん広いものに幅をそろえます。" },
				alignment: { description: "余白があるときにボタンをどこに寄せるか。" },
				label: { description: "これらのボタンが何のためのものか。先に読み上げられます。" },
			},
			presets: { default: "既定", vertical: "縦並び", end: "末尾寄せ", compact: "詰めて", large: "大" },
			slots: { default: "ボタン。" },
			demo: { save: "保存", cancel: "キャンセル" },
		},
		"audio-player": {
			name: "オーディオプレーヤー",
			description:
				"音を再生し、そのための操作をひと通り備えます。再生と一時停止、シークバー、時間表示、音量、再生速度。",
			props: {
				src: { description: "再生する音。audio 要素が読み込めるものなら何でも（ファイル、ストリーム、データ URI）。" },
				label: { description: "再生中のものを操作部の上に表示します。書くことがなければ省かれます。" },
				size: { description: "プレーヤーと文字の大きさ。" },
				download: { description: "ほかの操作と並べて、音をダウンロードできるようにします。" },
				loop: { description: "終わったら最初から繰り返します。" },
				autoplay: { description: "再生できるようになり次第始めます。ブラウザーは消音時しか許しません。" },
				disabled: { description: "操作は見えていますが、動かせません。" },
				playing: { description: "音が再生中かどうか。再生ボタンの操作もここに戻ります。" },
				muted: { description: "消音にしているかどうか。元の音量はそのまま覚えています。" },
				volume: { description: "音量。0 から 1 まで。" },
				rate: { description: "再生の速さ。1 は録音どおり。" },
			},
			presets: { default: "既定", labelled: "ラベルあり", large: "大", disabled: "無効" },
		},
		"action-menu": {
			name: "アクションメニュー",
			description:
				"押すと短い操作の一覧が開くボタンです。行は子要素で、選ぶとどれを選んだかが伝わり、メニューは閉じます。",
			props: {
				placement: { description: "メニューがボタンのどちら側に開くか。余白がないときは反対側に移ります。" },
				tip: { description: "ボタンを指す小さな三角形をメニューに付けます。" },
				size: { description: "ボタンと行の大きさ。" },
				label: { description: "ボタンの用途。アイコンだけで文字がないため、これがないと何も伝わりません。" },
				icon: { description: "ボタンのアイコン。アクションメニューはたいてい三点を使います。" },
				alignment: { description: "メニューをボタンのどちらの端に合わせるか。" },
				quiet: { description: "ポインターが乗るまでボタンの背景を消します。" },
				disabled: { description: "ボタンを押せず、メニューも開けません。" },
				open: { description: "メニューが出ているかどうか。ほかの方法で閉じてもここに戻ります。" },
			},
			presets: { default: "既定", open: "開いた状態", quiet: "控えめ", disabled: "無効", tip: "先端付き" },
			demo: {
				rename: "名前を変更",
				duplicate: "複製",
				sortName: "名前順で並べ替え",
				sortDate: "日付順で並べ替え",
				rulers: "ルーラーを表示",
				delete: "削除",
			},
			slots: { default: "行。`<ActionMenuItem>` の子要素として書きます。" },
		},
		accordion: {
			name: "アコーディオン",
			description:
				"押すと中身が開く見出しを積み重ねたものです。各区画は子要素で、開いているかどうかはそれぞれが覚えています。",
			props: {
				size: { description: "見出しの大きさと、それが取る余白。" },
				density: { description: "見出しが取る余白の量。regular が Spectrum 本来の値です。" },
				single: { description: "ひとつ開くと他が閉じます。順に読んでいく一覧に。" },
				disabled: { description: "すべての区画を使えなくします。区画ごとに無効にもできます。" },
			},
			presets: { default: "既定", single: "ひとつずつ", compact: "コンパクト", spacious: "ゆったり", disabled: "無効" },
			demo: {
				shippingLabel: "配送",
				shipping: "三日でお届け。レジでお申し出いただければ翌日にも。",
				returnsLabel: "返品",
				returns: "三十日以内、理由は問いません。箱に入れてお戻しください。",
				warrantyLabel: "保証",
				warranty: "発送日から二年間、部品と作業を含みます。",
			},
			slots: { default: "`<AccordionItem>` の子要素としての各区画。" },
		},
		"asset-list": {
			name: "アセットリスト",
			description:
				"ファイル、フォルダー、音、画像などを名前と種類とともに並べた一覧です。ツリーになっていて、フォルダーの行はその下の行を抱えます。行は子要素です。",
			props: {
				label: { description: "何の一覧か。名前のないツリーは読み上げる手がかりを持ちません。" },
				selectable: { description: "各行にチェックを置きます。選ぶための一覧に。" },
			},
			presets: { default: "既定", selectable: "選択できる" },
			demo: { report: "報告書.pdf", photos: "写真", picture: "boat.jpg", track: "テーマ.wav" },
			slots: { default: "`<AssetListItem>` の子要素。フォルダーの行はさらにその子要素を持ちます。" },
		},
		"asset-card": {
			name: "アセットカード",
			description:
				"一覧の中の一つ。その絵と名前、そして添えるべきことを示します。選べるカードは部品のひとつで、選ばれたことを伝え、その意味はアプリに委ねます。",
			props: {
				title: { description: "そのものの名前。" },
				detail: { description: "名前の横の小さな文字。ファイル形式、大きさ、日付など。" },
				content: { description: "見出しの下の一、二行。子要素があればそちらが使われます。" },
				kind: { description: "絵がないときに何を表すか。ファイルかフォルダー。" },
				src: { description: "絵。" },
				selection: {
					description: "選ばれたことの示し方。角の印、選んだ順の番号、または絵を少し小さくして色を敷くだけ。",
				},
				selected: { description: "このカードが選ばれているか。" },
				order: { description: "選んだ順での位置。番号付きのときに使います。0 は番号なし。" },
				dropTarget: { description: "カードの上に何かがドラッグされています。" },
			},
			presets: {
				default: "既定",
				checkbox: "選択・印つき",
				ordered: "選択・番号つき",
				highlight: "選択・強調",
				folder: "フォルダー",
			},
			slots: { default: "文字に代わる、そのものについての説明。" },
			events: { select: "カードが選ばれた、または外されました。詳細は新しい状態です。" },
		},
		asset: {
			name: "アセット",
			description:
				"開く前のものの見た目です。その写真か、写真がないときはファイルやフォルダーの絵が出ます。与えられた枠いっぱいに広がるので、大きさは枠が決めます。",
			props: {
				kind: { description: "何を表すか。画像はそのまま映り、ファイルとフォルダーは絵で示されます。" },
				src: { description: "画像の中身。示すものがなければファイルの絵になります。" },
				label: {
					description:
						"何が写っているか。名前の横に並ぶファイルやフォルダーは飾りなので、ここに書かない限り読み上げません。",
				},
			},
			presets: { image: "画像", file: "ファイル", folder: "フォルダー", empty: "中身のない画像" },
		},
		"address-form": {
			name: "住所フォーム",
			description:
				"その国の尋ね方で住所を尋ねるフォームです。国ごとの項目を、国ごとの順序で、国ごとの呼び名で表示し、郵便番号のない国には項目自体を出しません。",
			props: {
				countries: {
					description:
						"選べる国。グループ名、国コード、またはその両方を指定します。`eu`、`europe,GB,CH`、`US,CA,MX` など。1 か国だけなら固定となり、その行は出ません。",
				},
				exceptCountries: {
					description: "その集合から外す国。`countries` と同じくグループでもコードでも指定できます。",
				},
				onlyCountries: {
					description: "集合をこれらに絞り込みます。これも `exceptCountries` も、元から無い国を足すことはできません。",
				},
				countryNote: {
					description:
						"フォームが受け付ける国をどこに示すか: `field` は国の選択欄の下、`form` はフォーム全体の下、空なら示しません。",
				},
				except: { description: "外す項目。カンマ区切り。" },
				only: {
					description: "これらの項目だけを残します。これも `except` も、その国にない項目を増やすことはできません。",
				},
				errors: {
					description:
						"項目ごとのメッセージを `field=message` の形で指定します。ここに挙げた項目は不備扱いとなり、メッセージがその項目の補足になります。",
				},
				fieldHelp: { description: "項目ごとの補足。同じ形式です。不備がないときに項目の下に出ます。" },
				labels: { description: "項目ごとのラベル上書き。同じ形式です（例：`postalCode=郵便番号`）。" },
				autocompleteSection: { description: "自動入力のセクション。お届け先と請求先の両方があるページ向けです。" },
				submitted: {
					description: "送信が試みられると立ちます。以後は項目に触れていなくてもすべての不備を表示します。",
				},
				touched: { description: "どの項目から離れたか。不備の表示をそれまで待たせるために使います。" },
				country: {
					description: "どの国のレイアウトを使うかを ISO コードで指定します。変更するとフォーム全体を描き直します。",
				},
				helpText: { description: "フォーム全体の下に出す補足。" },
				errorText: { description: "フォームに不備があるときに出す文言。補足の下に重ねず、置き換えます。" },
				label: { description: "フォームの上に出す見出し。" },
				short: { description: "配送に必要な項目だけにし、会社名の行を省きます。" },
				hideCountry: { description: "届け先の国が決まっているフォームで、国の行を隠します。" },
				size: { description: "項目の大きさ。" },
				required: { description: "描画する項目すべてを必須にします。" },
				disabled: { description: "フォームを淡色にし、入力を受け付けなくします。" },
				readOnly: { description: "内容を表示しますが、変更はできません。" },
				validation: { description: "項目を通常・有効・無効のどれで描くか。" },
				givenName: { description: "名。" },
				familyName: { description: "姓。" },
				firstFamilyName: { description: "第一姓。姓を二つ使う国で。" },
				secondFamilyName: { description: "第二姓。姓を二つ使う国で。" },
				companyName: { description: "会社名。国のレイアウトにその行がある場合。" },
				address1: { description: "番地・丁目。" },
				address2: { description: "建物名・部屋番号。" },
				addressNum: { description: "建物番号。別項目として尋ねる国で。" },
				city: { description: "市区町村。" },
				postalCode: { description: "郵便番号。ない国ではそもそも描画しません。" },
				state: { description: "州。国がそう呼ぶ場合。" },
				region: { description: "地域。国がそう呼ぶ場合。" },
				province: { description: "省・州。国がそう呼ぶ場合。" },
				prefecture: { description: "都道府県。日本での呼び名。" },
				republic: { description: "共和国。ロシアでの呼び名。" },
				do: { description: "道。韓国での呼び名。" },
				si: { description: "市。韓国での呼び名。" },
				gu: { description: "区。韓国での呼び名。" },
				dong: { description: "洞。韓国での呼び名。" },
			},
			presets: {
				narrowed: "EU（島しょ国を除く）",
				noteOnForm: "フォームの下に注記",
				euOnly: "EU のみ",
				fixed: "国を固定",
				invalid: "エラーあり",
				default: "既定",
				japan: "日本",
				britain: "イギリス",
				noPostalCode: "郵便番号なし",
				short: "簡易",
				known: "国が既知",
			},
			events: {
				input: "いずれかの項目が変わったとき。detail に項目名・値・住所全体が入ります。",
			},
		},
		"action-bar": {
			name: "アクションバー",
			description:
				"何かを選ぶと現れるバーです。いくつ選ばれているかを示し、それらに対してできることを並べます。中身は子要素で、ふつうはアクショングループです。",
			props: {
				open: { description: "バーを出します。閉じているときは高さがなく、中のどれにも触れられません。" },
				selection: { description: "選ばれているものを言葉で。「2件選択」。数えるのはアプリ、見せるのはバーです。" },
				label: {
					description: "バーの読み上げ用の名前。なければ選択の文字列が使われますが、それは件数とともに変わります。",
				},
				closeLabel: { description: "閉じるボタンの読み上げ用の名前。" },
				emphasized: { description: "内容の上に重なるときのための、濃いめのバー。" },
				sticky: { description: "スクロールしても入れ物の下端に貼り付きます。" },
				fixed: { description: "入れ物ではなく画面に対して固定します。" },
				flexible: { description: "バー本来の最大幅を保たず、与えられた幅いっぱいに広がります。" },
			},
			presets: { default: "既定", emphasized: "強調", flexible: "可変幅", closed: "閉じた状態" },
			demo: { edit: "編集", copy: "複製", delete: "削除" },
			slots: { default: "選択に対してできること。ふつうは `<ActionGroup>`。" },
			events: { close: "閉じるボタンが押されました。選択の解除はアプリの仕事です。" },
		},
		breadcrumbs: {
			name: "パンくずリスト",
			description:
				"そのページがどこにあるかの道筋です。上の階層を順に並べ、最後に今のページが来ます。ナビゲーションのランドマークであり、各項目は子要素です。",
			props: {
				label: {
					description:
						"ナビゲーションランドマークの名前。ナビゲーションが複数あるページでは、これがないと読み上げで区別できません。",
				},
				compact: { description: "ページの上ではなくパネルの中に置く道筋のための、小さめの文字と詰めた間隔。" },
				multiline: { description: "道筋を折り返せるようにし、今のページを独立した行に置きます。" },
				size: { description: "道筋の文字の大きさ。simba の独自拡張で、Spectrum のパンくずは一種類です。" },
				separator: { description: "項目と項目の間に置くもの。simba の独自拡張で、Spectrum は山形を描きます。" },
			},
			presets: { default: "既定", compact: "コンパクト", multiline: "複数行", large: "大", slash: "スラッシュ区切り" },
			demo: { home: "ホーム", reports: "レポート", year: "2026年", quarter: "第3四半期" },
			slots: { default: "`<BreadcrumbItem>` の子要素。最後のものに `current` を付けます。" },
		},
		"action-group": {
			name: "アクショングループ",
			description:
				"ひとまとまりのアクションボタンの行、または列です。ボタンは子要素で、状態はそれぞれが持ちます。グループは並べ方を決め、全体に名前を与え、矢印キーでの移動を受け持ちます。",
			props: {
				emphasized: {
					description:
						"グループ内のすべてのボタンが、それぞれに `emphasized` があるかのように、選択状態をアクセントカラーで表示します。",
				},
				static: {
					description:
						"グループ内のすべてのボタンを Spectrum の静的な白または黒にします。写真や色付きのバナーの上のツールバー向け。独自の `static` を持つボタンはそれを保ちます。",
				},
				iconOnly: {
					description: "すべてのボタンがアイコンだけを表示します。ラベルはアクセシブルな名前として残ります。",
				},
				disabled: { description: "グループ内のすべてのボタンを一度に無効にします。" },
				label: {
					description: "グループの読み上げ用の名前。アイコンだけのツールバーは、これがないと何も名乗れません。",
				},
				size: { description: "グループの間隔の大きさ。ボタンにも同じ大きさを与えてください。" },
				role: {
					description: "ツールバーは何かを操作する一組の部品で、矢印キーに応じます。グループは単なる入れ物です。",
				},
				vertical: { description: "ボタンを行ではなく列に積みます。" },
				compact: { description: "ボタンを隙間なくつなげ、ひとつの輪郭にまとめます。" },
				quiet: { description: "ポインターが乗るまでボタンの背景を省きます。" },
				justified: { description: "ボタンを伸ばして行いっぱいに広げます。" },
				showLabels: {
					description:
						"アイコンに加えてボタンの文字も見せます。グループのプロパティではなく、この実演のための切り替えです。実際は各ボタンが `hideLabel` で決めます。",
				},
			},
			presets: {
				default: "既定",
				compact: "コンパクト",
				quiet: "控えめ",
				vertical: "縦",
				justified: "均等割り",
				withText: "文字あり",
				withTextCompact: "文字あり・コンパクト",
			},
			demo: { bold: "太字", italic: "斜体", underline: "下線" },
			slots: { default: "グループのボタン。それぞれに `item` を付けます。" },
		},
		"field-label": {
			name: "フィールドラベル",
			description:
				"フィールドの名前を示す小さな文字と、必須を表すアスタリスクです。ラベル付けする相手を渡せば <label> として、アクションバーの件数のような独立した文字列なら <span> として描画されます。",
			props: {
				label: { description: "文字列。文字列以上のものが必要なときは子要素が置き換えます。" },
				forId: {
					description: "ラベル付けするフォーム部品の id。あれば `<label for>`、なければ `<span>` になります。",
				},
				size: { description: "名前を示すフィールドに合わせた文字の大きさ。" },
				side: { description: "ラベルをフィールドの上ではなく横に、左寄せまたは右寄せで置きます。" },
				required: { description: "アスタリスクを表示します。フィールド自体にも必須の指定を。これは印にすぎません。" },
				disabled: { description: "使えないフィールドのために、ラベルを淡く表示します。" },
			},
			presets: {
				default: "既定",
				required: "必須",
				beside: "フィールドの横",
				standing: "独立した文字列",
				disabled: "無効",
			},
			slots: { default: "文字列に代わるラベルの内容。" },
		},
		"close-button": {
			name: "閉じるボタン",
			description:
				"ダイアログやトースト、アクションバーなどを閉じる十字のボタンです。文字を持たないため、代わりにラベルが読み上げられます。",
			props: {
				size: { description: "置かれる場所に合わせたボタンの大きさ。" },
				static: {
					description: "テーマの色では読めない、色地や写真の上のために色を固定します。",
				},
				disabled: { description: "ポインターでもキーボードでもボタンを使えなくします。" },
				label: {
					description: "読み上げ用の名前。ボタンは文字を表示しないので、スクリーンリーダーにはこれだけが伝わります。",
				},
			},
			presets: {
				default: "既定",
				small: "小",
				staticWhite: "暗い背景の上",
				staticBlack: "明るい背景の上",
				disabled: "無効",
			},
			events: { click: "ボタンが押されました。" },
		},
		"action-button": {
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
				quiet: { description: "ホバーするまで背景を出しません。" },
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
					description:
						"リクエスト制限(`retryAfter` を持つエラー)の後、ボタンがロックされる秒数。カウントダウンします。",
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
		},
		avatar: {
			name: "アバター",
			description:
				"アバターはその人を示します。写真、または写真がなければイニシャル。在席を示すドットも付けられ、その状態は読み上げにも含まれます。",
			props: {
				name: {
					description: "その人。写真がないときのイニシャルと、アバターのアクセシブルな名前に使われます。",
				},
				src: {
					description:
						"写真。ないときは `name` のイニシャルを、名前から決まる色で描きます。同じ人はどこでも同じ色になります。",
					placeholder: "例: /people/ada.jpg",
				},
				size: {
					description: "アバターの大きさ。",
				},
				status: {
					description: "在席ドット。色のドットだけでは見えない人に伝わらないため、アクセシブルな名前にも含めます。",
				},
				href: {
					description: "アバターをこのアドレスへのリンクにします。",
					placeholder: "例: /people/ada",
				},
				disabled: {
					description: "アバターを淡くし、リンクを外します。",
				},
			},
			presets: {
				initials: "イニシャル",
				picture: "写真",
				online: "オンライン",
				busy: "取り込み中",
				link: "リンクとして",
				pictureLink: "写真のリンク",
				small: "小",
				disabled: "無効",
			},
		},
		badge: {
			name: "バッジ",
			description:
				"バッジは状態やカテゴリーを小さく示します。見出しの横の状態、カードの上の件数など。6 つのセマンティックなバリアントは意味を持ち、色そのものは意味を持ちません。色だけで内容を伝えないでください。",
			props: {
				ownColor: {
					description:
						"バリアントの色に代えて、ページ独自の色。ラベルはそのままなので、白い文字が読める色を選んでください。",
				},
				label: {
					description:
						'バッジのテキスト。タグの内容（`<Badge> "下書き"`）または `label=` で指定します。アイコンのみでテキストがない場合は、これがアクセシブルな名前になります。',
				},
				variant: {
					description:
						"意味または色。`accent`、`informative`、`neutral`、`positive`、`notice`、`negative` は意味として読まれ、それ以外はカテゴリーを区別するための色です。",
				},
				size: {
					description: "バッジの大きさ。",
				},
				icon: {
					description:
						"テキストの前に表示する Spectrum ワークフローアイコンの名前。テキストがなければアイコンのみのバッジになります。",
					placeholder: "例: Checkmark",
				},
				hideLabel: { description: "アイコンのみのバッジ。スクリーンリーダーが読み上げられるよう `label` は残します。" },
				fixed: {
					description: "カードや画像の上に置くバッジのために、親要素の端に固定します。",
				},
			},
			presets: {
				ownColor: "独自の色",
				default: "デフォルト",
				shipped: "発送済み",
				failed: "失敗",
				notice: "要確認",
				category: "カテゴリー",
				large: "大・アクセント",
				iconOnly: "アイコンのみ",
			},
		},
		button: {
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
					description:
						"リクエスト制限(`retryAfter` を持つエラー)の後、ボタンがロックされる秒数。カウントダウンします。",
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
		},
		icon: {
			name: "アイコン",
			description:
				"名前で指定するSpectrumワークフローアイコンで、現在のテキストカラーで描画されます。それ自体が意味を持つ場合はラベルを付け、隣接するテキストがすでに同じことを示している場合はラベルを空にしてください。",
			props: {
				iconSet: {
					description:
						"名前がどの種類のアイコンか。アイコンパックのワークフローアイコンか、Spectrum の UI アイコン（Chevron100 など、大きさが名前に含まれるもの）かを選びます。",
				},
				fill: { description: "アイコンを描く色。任意の CSS カラーで指定します。空なら周りのテキストの色になります。" },
				name: {
					description:
						"ワークフローアイコン名(`Edit`、`Delete`、`Star` など)。アイコンフィールドは利用可能なすべての名前を提案します。`iconSet` が UI のときは Spectrum の UI アイコン(`ChevronDown100`、`Cross100` など)です。",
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
					description:
						"右から左のページでアイコンを反転します(矢印など、方向に依存するアイコン用)。左から右のページでは何も変わりません。確かめるにはページ上部の方向を RTL にしてください。",
				},
			},
			presets: {
				filled: "独自の色",
				uiIcon: "UI アイコン",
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
				staticWhite: { description: "テーマに関わらず白。画像や色付きの面の上の円向け。" },
				ownColor: {
					description: "リングの満ちた部分にページ独自の色。",
				},
				size: {
					description: "円のサイズ。",
				},
				color: {
					description:
						"色:Spectrum の灰色の上の青、または周囲の文字色を使う `current`(画像の上、色付きの背景、ボタンの中)。",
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
				ownColor: "独自の色",
				default: "デフォルト",
				loadingIndeterminate: "読み込み中(不確定)",
				almostDone: "ほぼ完了",
				overAnImage: "画像の上",
			},
		},
	},
	themePage: {
		moveHeading: "既存の値を置き換えますか？",
		moveConfirm: "置き換える",
		moveCancel: "そのままにする",
		moveBody: "%{name} は %{applies} にすでに設定されています。ここへ移すと、その値を上書きします。",
		changedHeading: "このテーマが変更するもの",
		usedByComponent: "使用しているコンポーネント",
		anyComponent: "すべてのコンポーネント",
		onlyRoots: "基底変数のみ",
		showUsedBy: "各変数を使用しているコンポーネントを表示",
		scopes: {
			all: "両方の配色",
			light: "ライトのみ",
			dark: "ダークのみ",
		},
		history: "履歴",
		historyHelp:
			"このテーマへのすべての変更を、古い順に並べています。元に戻す／やり直しはこの中を移動します。灰色の行は、すでに戻った先です。",
		historyEmpty: "まだ変更はありません。変数を設定すると、ここに表示されます。",
		historyLabel: "元に戻すとやり直し",
		historySet: "%{name} → %{value}",
		historyRemoved: "%{name} を削除",
		historyCleared: "%{count} 件の変数を消去",
		historyLoaded: "%{count} 件の変数を読み込み",
		savedAt: "%{when} に保存",
		undo: "元に戻す",
		redo: "やり直し",
		switchHeading: "テーマを切り替えますか？",
		switchConfirm: "切り替えて履歴を破棄",
		switchCancel: "このまま",
		switchBody: "「%{name}」に移ると、このテーマの元に戻す履歴 %{count} 件を破棄します。テーマ自体は残ります。",
		title: "テーマスタジオ",
		description:
			"アプリのテーマを作ります。Spectrum の変数を上書きし、両方の配色で実際のコンポーネントを確認し、ひとつのファイルとして持ち出せます。",
		themes: "テーマ",
		newTheme: "新しいテーマ",
		newName: "新しいテーマ",
		deleteTheme: "削除",
		drop: "テーマファイルをここにドロップ、またはクリックして選択",
		imported: "「%{name}」に %{count} 件の上書きを読み込みました。",
		importEmpty: "そのファイルに上書きはありませんでした。",
		preview: "見え方",
		previewHelp: "同じコンポーネントを両方の配色で。配色を限定した上書きは片方にだけ現れます。",
		variables: "すべての変数",
		variablesHelp:
			"このページが宣言するすべて。開くと、何から成り立ち、どのコンポーネントに届くかが分かり、配色ごとに設定できます。",
		onlyOverridden: "変更したものだけ",
		found: "%{count} 件の変数",
		overridden: "変更済み",
		default: "デフォルト",
		affects: "影響範囲",
		affectsNone: "読んでいるコンポーネントはありません。",
		contrast: "コントラスト",
		revert: "デフォルトに戻す",
		scheme: {
			light: "ライト",
			dark: "ダーク",
		},
		sample: {
			title: "メンバーを招待",
			text: "参加用リンクをメールで送ります。役割は後から変更できます。",
			field: "メール",
			fieldValue: "sam@example.com",
			save: "招待を送る",
			cancel: "キャンセル",
			primary: "プライマリ",
			done: "完了",
			careful: "注意",
			star: "スター付き",
			progress: "3 分の 2 完了",
			edit: "編集",
			copy: "コピー",
			delete: "削除",
			working: "処理中",
		},
	},

	themeStudio: {
		formatImba: "Imba",
		formatCss: "CSS",
		title: "テーマ",
		help: "Spectrum の変数に新しい値を与えます。作成中はサイト全体にテーマが反映され、アプリにそのまま置ける 1 つのファイルとして書き出せます。",
		variable: "変数",
		value: "値",
		scope: "適用先",
		useCurrent: "現在の色を使う",
		add: "テーマに追加",
		empty: "まだ上書きはありません。上で変数を指定して値を与えると、サイト全体に反映されます。",
		remove: "%{name} を削除",
		name: "テーマ名",
		format: "ファイル形式",
		download: "ダウンロード",
		clear: "テーマを消去",
		setToken: "%{name} を現在の色にする",
		scopes: {
			all: "両方の配色",
			light: "ライトのみ",
			dark: "ダークのみ",
		},
	},

	preview: {
		default: "デフォルト",
		view: "表示",
		viewCards: "操作",
		viewPresets: "すべてのプリセット",
		hideCode: "コードを隠す",
		code: "コード",
		presets: "%{name} のプリセット",
		description:
			"simba のすべてのコンポーネント。プリセットを切り替えてバリアントを確認したり、コードを開いてコピーしたり、コンポーネントのページですべてのオプションを確認したりできます。上部のテーマ切り替えもここに適用されます。",
	},
	codeBlock: {
		copied: "コピーしました",
		copy: "コピー",
	},
	mods: {
		expandAll: "すべて開く",
		collapseAll: "すべて閉じる",
		groupCount: "%{hooks} 件中 %{rows} 行",
		help: "Spectrumは独自のトークンよりも先にこれらのカスタムプロパティを読み取ります。タグ(以下のように)または任意の祖先要素に設定して、Spectrumのセレクタを上書きせずにスタイルを変更できます。",
		filter: "フィルター、例: radius",
		property: "カスタムプロパティ",
		current: "現在の値",
		override: "オーバーライド",
		value: "値",
		overrideName: "%{name} をオーバーライド",
		none: "一致するカスタムプロパティはありません。",
		sectionOwn: "自身のもの",
		sectionOther: "これを通して読まれるもの",
		sectionGlobal: "グローバル",
		kindColor: "色",
		kindSize: "サイズ",
		kindSpacing: "余白",
		kindCorner: "角",
		kindType: "文字",
		kindMotion: "モーション",
		kindLayout: "レイアウト",
		kindOther: "未分類",
		states: "%{count} 個の状態",
		collapse: "状態を隠す",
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
				"このパッケージはGitHub Packagesに `@illogikal/simba` として公開されています。パッケージを読み取れるGitHubトークン(`read:packages`)を `GITHUB_TOKEN` に設定し、`@illogikal` スコープをGitHubのレジストリに向けてください:",
			manager: "パッケージマネージャー",
			alias: "次に、プレーンな名前でインストールし、すべてのインポートが `simba/…` になるようにします:",
		},
		compile: {
			browser:
				"このパッケージはコンパイル済みのJavaScriptではなくImbaのソースを配布しているため、ビルドは `node_modules/simba` 内の.imbaファイルもコンパイルする必要があります。パッケージにはそれを行うBunプラグイン(`simba/bun-plugin`)が含まれています。ブラウザ向けビルドで使用してください:",
			preload:
				"Bunが直接実行するコード(サーバー、テスト)にも、`bunfig.toml` に記載されたプリロードファイル(`preload = ['./preload.ts']`)からプラグインが必要です:",
		},
		theme: {
			apply:
				"パッケージをインポートすると、Spectrumのトークンが読み込まれます。`theme.apply!` は色、スケール、方向のクラスを<html>に設定し、(localStorageに保存される)テーマストアと同期させます。",
			manual: "`theme.apply!` を使わない場合は、自分でクラスを<html>に設定してください:",
			strings:
				"コンポーネントには独自の言葉がいくつかあります。ProgressCircle のラベルと、待機中の Button が名前に付け加える言葉（「保存 処理中」）です。英語なので、ストアを作る前にアプリの言語で一度設定します：",
		},
		icons: {
			serve:
				"アイコンはパックから読み込まれます。既定では `spectrum` パックがあり、Spectrum のワークフローアイコンを `/icons/<Name>.svg` から名前で取得します。アイコン自体はパッケージに同梱されているので、そこから配信するか、`setIconBaseUrl(url)` で取得元を変更してください。",
			packs:
				"パックとは名前の付いた図形の集まりです。独自のライブラリも、フォークではなく設定 1 行で使えます。大きなライブラリでは 1 つずつ取得するのが最も安上がりです。各ファイルは数百バイトで、個別にキャッシュされ、ページは描いたぶんだけ支払います。アプリが必ず使う少数のアイコンは、取得なしでバンドルに埋め込むこともできます。",
			sprite:
				"すでにスプライトがある場合：`spriteIconPack` は `<symbol>` 要素のファイルまたは JSON マップを 1 回で取得し、`symbolIconPack` はアプリが HTML に埋め込んだシンボルを読み取ります。`bun run icons:split <sprite> <out>` はスプライトをアイコン 1 つにつき 1 ファイルへ分割し、そのまま配信できます。",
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
	usedBy: {
		label: "使用箇所",
		count: {
			one: "%{count} 個のコンポーネントで使用",
			other: "%{count} 個のコンポーネントで使用",
		},
		help: "その変数、またはそれに解決される変数を読むコンポーネントが並びます。つまり、より具体的な変数が設定されていない限り、そのコンポーネントが使う値です。",
	},

	variables: {
		details: "%{name} の詳細",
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
	colorReadout: {
		hue: "色相",
		saturation: "彩度",
		value: "明度",
		chroma: "クロマ",
		lightness: "明度(L)",
		alpha: "不透明度",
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
		addAllFromImage: "すべてパレットに追加 (%{count})",
		allInPalette: "すべてパレットにあります",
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
		unclosedHandler: "イベントハンドラーの ( が閉じられていません",
		unexpected: '予期しない "%{char}"',
		unclosedTag: "<%{tag}> の閉じる > がありません",
		noContent: "<%{tag}> はテキストコンテンツを受け付けません",
		unclosedContent: "> の後の文字列が閉じられていません",
		contentString: "> の後のコンテンツは引用符で囲まれた文字列である必要があります",
	},
	formSubmit: {
		description:
			"実際のフォームで起こるすべての状態を送信ボタンで示すフォームです。送信中は保留、その後は送信完了・一部のみ送信・失敗を表示します。さらに、フィールドのエラー、再試行、タイムアウト、二重送信、オフライン、リクエスト制限、セッション切れ、キャンセル、ページ離脱への対処も扱います。すべてボタンの `run` で動きます。",
		sections: {
			demo: "試してみる",
			how: "仕組み",
			validation: "フィールドのエラー",
			errors: "エラーと再試行",
			timeout: "遅いサーバー、タイムアウト、キャンセル",
			duplicates: "二重送信",
			offline: "オフライン",
			limits: "リクエスト制限とセッション切れ",
			partial: "一部のみ送信",
			leaving: "ページを離れるとき",
			code: "コード",
		},
		demo: {
			intro:
				"疑似サーバーの動作を選び、フォームに入力して「送信」(または Enter)を押してください。下のログに、サーバーが受け取ったリクエストがすべて表示されます。",
			server: "サーバー",
			pretendOffline: "オフラインのふりをする",
			modes: {
				ok: "応答する",
				partial: "一部だけ成功する",
				rejects: "メールアドレスを拒否する",
				flaky: "1 回失敗してから応答する",
				fails: "失敗し続ける",
				slow: "遅すぎる",
				limited: "リクエストが多すぎると返す",
				expired: "セッション切れと返す",
			},
			name: "名前",
			email: "メールアドレス",
			send: "送信",
			sent: "送信しました",
			partlySent: "一部のみ送信",
			failed: "失敗しました",
			pending: "送信中",
			stillSending: "まだ送信中…",
			wait: "{seconds} 秒後に再試行",
			cancel: "キャンセル",
			errors: {
				nameRequired: "名前を入力してください。",
				emailRequired: "メールアドレスを入力してください。",
				emailInvalid: "name@example.com のような形式でメールアドレスを入力してください。",
				emailTaken: "このメールアドレスはすでに登録されています。",
			},
			thanks: "%{name} さん、ありがとうございます。メッセージを送信しました。",
			partialWhy: "確認メールを送れませんでした",
			partial: "%{name} さん、ありがとうございます。メッセージは送信しましたが、%{why}。",
			cancelled: "送信をキャンセルしました。もう一度送るには「送信」を押してください。",
			offline: "オフラインです。オンラインに戻ると、メッセージは自動的に送信されます。",
			timedOut:
				"サーバーの応答に %{seconds} 秒以上かかりました。もう一度「送信」を押してください。最初の送信が届いていても、二重には保存されません。",
			limited: "試行回数が多すぎます。もう一度送信できるまで、ボタンがカウントダウンします。",
			expired: "セッションが切れました。メッセージは残っています。",
			logIn: "もう一度ログイン",
			loggedIn: "再ログインしました。「送信」を押してください。",
			failedAll:
				"%{tries} 回試しましたが送信できませんでした。サーバーでエラーが起きています。入力内容は残っています。後でもう一度お試しください。",
			logTitle: "サーバーが受け取ったもの",
			logEmpty: "まだありません。",
			log: {
				stored: "%{name}:保存しました(%{attempt} 回目)",
				repeat: "%{name}:保存済みメッセージの再送のため無視しました(%{attempt} 回目)",
				rejected: "%{name}:拒否しました。メールアドレスが使用済みです(422)",
				error: "%{name}:サーバーエラー。何も保存していません(503、%{attempt} 回目)",
				limited: "%{name}:リクエストが多すぎます(429)",
				expired: "%{name}:ログインしていません(401)",
			},
		},
		how: {
			store:
				"送信ボタン用のボタンストアを 1 つ用意します。`type: 'submit'` でフィールド内の Enter で送信され、状態ごとのラベル(`successLabel`、`errorLabel` など)を指定します。",
			submit:
				"フォームの `@submit.prevent` ハンドラーがフィールドをチェックしてから `send.run(task)` を呼びます。`task` が送信を行い、Promise を返します。",
			pending:
				"`task` の実行中、ボタンは保留状態です(スピナー表示、ラベルは表示されたまま、クリックと Enter は無視)。`<fieldset disabled=send.pending>` でフィールドをロックし、フォーカスを保つためボタンはその外に置きます。",
			success:
				"`task` が完了すると、ボタンは `successDuration` ミリ秒(既定は 2000)のあいだ成功(緑、チェックマーク、`successLabel`)を表示し、元に戻ります。",
		},
		validation: {
			body: "送信前にフィールドをチェックします。フォームに `noValidate=yes` を付けると、ブラウザーのメッセージの代わりに自分のメッセージを出せます。各メッセージはそのフィールドの下に置き、フィールドに `aria-invalid` と `aria-describedby` を付け、最初の誤りのあるフィールドにフォーカスを移し、`run` は呼びません。それでもサーバーがフィールドを拒否することがあります(「メールアドレスを拒否する」)。`fields` を持つエラー(または `ValidationError` という名前のエラー)を投げると、`run` は「失敗しました」を表示せずにボタンを元に戻すので、メッセージは該当するフィールドに出せます。フィールドが編集されたら、そのメッセージはすぐに消します。",
		},
		errors: {
			body: "`task` がエラーを投げるか Promise が拒否されると、ボタンは `errorDuration` ミリ秒のあいだエラー(赤、警告アイコン、`errorLabel`)を表示し、`run` はエラーをそのまま渡します。何が起きたかを伝え、入力内容は残してください。`retries` を設定すると、先に再試行します。待ち時間は `retryDelay` ミリ秒で、以後は毎回 2 倍になります。ただし再試行する価値のあるエラーだけです。ネットワークの失敗と 5xx の応答、または `retryable: true` を持つエラーが対象です。拒否されたリクエスト(4xx)は、また同じように失敗するのですぐに失敗とします。「1 回失敗してから応答する」は再試行がうまくいく例、「失敗し続ける」は再試行を使い切る例です。",
		},
		timeout: {
			body: "`timeout`(ミリ秒)は各試行の期限です。期限を過ぎると `run` は待つのをやめ、ボタンはエラー(`TimeoutError` という名前の Error)を表示します。その前に `slowAfter` と `slowLabel` で「まだ送信中…」と表示し、ページの再読み込みを防ぎます。`send.cancel()` は手動で中止します(キャンセルボタン用)。ボタンは元に戻り、`run` は `AbortError` で拒否されます。どちらも `task` に渡される `signal` を中止します。`fetch` に渡せばリクエストも止まります。",
		},
		duplicates: {
			body: "タイムアウトしたリクエストも、実際には届いていることがあります。デモの「遅すぎる」では、ボタンは 6 秒であきらめても、サーバーは 10 秒後にメッセージを保存します。そこでもう一度「送信」を押すと、サーバーは二重に保存してしまいます。メッセージごとに冪等キーを作り、リクエストごとに送ってください(`Idempotency-Key` ヘッダー)。`run` は `task` にキーを渡します(再試行でも同じキー)。`run(task, key: key)` で自分のキーを渡すこともできます。メッセージが保存されるまでキーを保ち、メッセージが変わったら新しいキーを作ります。サーバーは保存済みのキーを無視します。ログを見ると、2 回目の送信は 2 通目ではなく再送として表示されます。",
		},
		offline: {
			body: "ブラウザーがオフラインだとわかっている場合(`navigator.onLine` が false)、`run` はタイムアウトを待たずにすぐ `OfflineError` で失敗し、ボタンは元に戻ります(何も壊れていないため)。そのことを伝え、メッセージを残し、`online` イベントが来たら自動で送信します。デモの「オフラインのふりをする」も同じ動きです。チェックを外すと、待っていたメッセージが送信されます。",
		},
		limits: {
			body: "429(リクエストが多すぎる)の応答には、たいてい待つべき時間が含まれます(`Retry-After`)。`retryAfter`(秒)を持つエラーを投げると、ボタンはロックされ、`waitLabel` でカウントダウンします(「{seconds} 秒後に再試行」)。401(セッション切れ)はメッセージの失敗ではありません。ボタンが赤くならないようエラーに `quiet: true` を付け、入力内容を残し、ユーザーにもう一度ログインしてもらってから(ここでは「もう一度ログイン」)送信します。",
		},
		partial: {
			body: "肝心な処理は成功したのに、別の処理が失敗することがあります。メッセージは保存できたのに、確認メールが送れなかった場合などです。`task` を `{ warning: … }` で完了させると、ボタンは警告(黄色、警告アイコン、`warningLabel`)を表示します。`run` はその結果を返すので、何がうまくいかなかったかを伝えてください。",
		},
		leaving: {
			body: "入力途中や送信中にページが閉じられそうなときは、先に確認します。`preventDefault()` を呼ぶ `beforeunload` リスナーを登録すると、ブラウザーが「サイトを離れますか?」と尋ねます。フォーム自体がなくなる場合(アプリ内の別ページへの移動)は、`unmount` で `send.cancel()` を呼んでリクエストを止めます。`action=` を使ったボタンは自動でそうします。",
		},
		code: {
			action:
				"フォームの外のボタンでは、`action=` で同じことが 1 行でできます:`<Button action=(do(signal) await save(signal)) successLabel='Saved'> \"Save\"`。 `type='submit'` のボタンに `action=` を付けないでください。クリックでフォームも送信され、処理が 2 回実行されます。フォームでは上の例のように `type: 'submit'` を使い、`@submit` から `run` を呼びます。両方が設定されていると、開発中はボタンが警告します。",
		},
	},
	library: {
		loading: "読み込み中…",
		pending: "処理中",
		selected: "件選択",
		ago: "前",
		close: "閉じる",
		clear: "取り除く",
		rejected: "この種類のファイルはここに置けません",
		today: "今日",
		goToSelection: "選んだ日へ",
		previousMonth: "前の月",
		nextMonth: "次の月",
		previousYear: "前の年",
		nextYear: "次の年",
		skip: "とばす",
	},
	why: {
		kb: "%{size} kB",
		toc: "このページの内容",
		hero: {
			eyebrow: "simba + Imba を選ぶ理由",
			title: "Spectrum 品質のアプリを、わずかなコードで。",
			sub: "simba は Adobe Spectrum のデザインとアクセシビリティを、それぞれストアを持つ Imba コンポーネントとして提供します。React より書くコードが少なく、React + React Spectrum より配信するサイズが小さく、ボタンの難しい部分（待機、タイムアウト、再試行、スクリーンリーダーへの通知）は最初から揃っています。",
			start: "はじめる",
			components: "コンポーネントを見る",
			note: "このページの数値はすべて %{date} に `bun run why:numbers` で計測しました。出典は最後にあります。",
		},
		sections: {
			reasons: "群れに加わる 3 つの理由",
			compare: "並べて比較",
			demo: "試してみる",
			included: "標準で入っているもの",
			table: "比較表",
			tradeoffs: "正直なトレードオフ",
			start: "はじめる",
			sources: "出典",
			setup: "ゼロから動くアプリまで",
		},
		reasons: {
			less: {
				title: "コードが少ない",
				body: "Imba は素の JavaScript にコンパイルされ、マークアップ・ロジック・スタイルを 1 つのインデント構文で書きます。JSX もフックも依存配列もありません。この柔軟さのおかげで、新しいロジックやコンポーネントをすぐに作れます。状態・イベント・スタイルを持つタグが 1 ファイルの数行で書けるので、次に読む人が理解すべき行も少なくなります。simba の各コンポーネントは型付きストアにデータを持ち、どこから変更してもコンポーネントが追従します。",
				proof:
					"Express サーバー込みのカウンターアプリ一式は、Imba で %{imbaFiles} ファイル %{imbaLines} 行、React で %{reactFiles} ファイル %{reactLines} 行。待機から完了に変わる送信ボタンは simba で %{simba} 行、React + React Spectrum で %{rs} 行です。",
			},
			spectrum: {
				title: "Spectrum を内蔵",
				body: "コンポーネントは Adobe Spectrum 自身の CSS とデザイントークンを Imba に変換して使うため、ライト・ダーク・ハイコントラストで Spectrum と同じ見た目と動きになります。フォーカスリング、ライブリージョン、動きの軽減も備え、axe がドキュメントの全ページを検査します。",
				proof:
					"このページは simba の Button と Spectrum のトークンでできています。ヘッダーか下のデモでテーマを切り替えると、すべてが追従します。",
			},
			light: {
				title: "大事なところで軽い",
				body: "Imba には仮想 DOM がありません。タグのツリーをメモ化された DOM にコンパイルし、変わった部分だけを更新します。Imba 自身のバンドラーは使うランタイムだけを残すので、カウンターアプリでは Svelte とほぼ同じ、Vue の半分、React の 5 分の 1 で、より小さいのは Solid だけです。simba は Spectrum の CSS をライブラリ全体ではなくコンポーネント単位で持ち込みます。",
				proof:
					"カウンターアプリの JS は Imba で %{imbaSize}、React で %{reactSize}（gzip）。送信ボタンのアプリのダウンロード量（JS + CSS）は simba で %{simbaSize}、React + React Spectrum で %{rsSize}。%{saved}% 少なくなります。",
			},
		},
		compare: {
			intro:
				"同じ機能を両方の方法で：送信中はスピナーを表示し、その後チェックマーク付きの「送信しました」か警告付きの「失敗しました」を出し、%{seconds} 秒でタイムアウトし、結果をスクリーンリーダーに伝える Spectrum ボタンです。どちらのファイルもコンパイルして動き、このページで計測したものです。",
			simba: "Imba + simba",
			react: "React + React Spectrum",
			lines: "%{count} 行",
			note: "公平のために：React のファイルは一度書けば再利用できるコンポーネントです。simba の Button はそれを内蔵し、さらに再試行、「まだ送信中…」の表示、レート制限、オフライン対応、キャンセルも備えています。どれも React ではさらにコードが必要です。",
		},
		demo: {
			intro:
				"画像ではなく本物の Button です。仮のサーバーの動きを選び、ボタンを押して、ダークモードでも試してください。",
			outcome: "サーバー",
			outcomes: {
				success: "応答する",
				error: "失敗する",
				timeout: "応答しない（%{seconds} 秒で中止）",
			},
			variant: "バリアント",
			treatment: "スタイル",
			theme: "テーマ",
			send: "送信",
			sending: "送信中…",
			sent: "送信しました",
			failed: "失敗しました",
			code: "このボタンのコード",
		},
		included: {
			stores: {
				title: "コンポーネントごとのストア",
				body: "各コンポーネントのデータは mobx-state-tree のストアにあります。属性・コード・別のコンポーネントのどこから設定しても、コンポーネントが追従します。",
			},
			states: {
				title: "待機・成功・エラー",
				body: "`action=` はボタンを待機状態にして関数を実行し、結果を表示します。再試行、タイムアウト、「まだ送信中…」、レート制限、キャンセルは書くコードではなくオプションです。",
			},
			a11y: {
				title: "アクセシビリティ",
				body: "結果はライブリージョンで通知され、ハイコントラストと動きの軽減に対応し、axe がドキュメントの全ページと全タブを検査します。",
			},
			i18n: {
				title: "5 言語のドキュメント",
				body: "このドキュメントは英語・ドイツ語・スペイン語・日本語・中国語で読め、中国語・日本語・韓国語向けの文字設定もあります。ヘッダーで選べます。",
			},
			playground: {
				title: "プレイグラウンド",
				body: "各コンポーネントのページには、ライブプレビュー、オプション、双方向のコードエディター、Spectrum の `--mod-*` オーバーライドがあります。",
			},
			types: {
				title: "型付きストア",
				body: "`bun run types` がすべてのストアの TypeScript 型を書き出すので、エディターがオプションを補完し、打ち間違いを見つけます。",
			},
			tests: {
				title: "テスト",
				body: "ユニットテスト、Chromium での E2E テスト、axe、ライト・ダーク・Express のカラースナップショットが、リリース前にリグレッションを見つけます。",
			},
		},
		table: {
			caption:
				"最初の 3 行は、Express サーバー付きの同じカウンターアプリを各フレームワーク自身のツールでビルドし（`tools/why/setup`）、私たちが計測したものです。その他は各プロジェクトのドキュメントによります（出典にリンクあり）。",
			what: "項目",
			frameworks: {
				imba: "Imba + simba",
				react: "React",
				vue: "Vue",
				svelte: "Svelte",
				solid: "Solid",
			},
			rows: {
				files: "カウンターアプリ、ファイル数",
				lines: "カウンターアプリ、行数",
				size: "カウンターアプリ、JS（gzip）",
				rendering: "ページの更新方法",
				styling: "スタイル",
				state: "状態",
				learning: "学習コスト",
				ecosystem: "エコシステム",
			},
			cells: {
				imba: {
					rendering: "メモ化された DOM、コンパイル済み。仮想 DOM なし",
					styling: "タグ内の `css`。ファイルやタグにスコープされ、省略記法あり",
					state: "普通のフィールド。simba コンポーネントごとに型付きストア",
					learning: "新しい構文、JavaScript と同じセマンティクス",
					ecosystem: "小さい。普通の JavaScript パッケージが使える",
				},
				react: {
					rendering: "コンポーネントを再レンダリングし、変更を DOM にコミット",
					styling: "自由に選択：CSS Modules、CSS-in-JS、Tailwind など",
					state: "フック。さらに Redux、Zustand など",
					learning: "JSX はすぐ覚えられるが、フック・エフェクト・メモ化は時間がかかる",
					ecosystem: "最大",
				},
				vue: {
					rendering: "仮想 DOM。テンプレートコンパイラーが最適化",
					styling: "単一ファイルコンポーネント内のスコープ付き `<style>`",
					state: "リアクティブな ref。Pinia",
					learning: "緩やか。テンプレートは HTML",
					ecosystem: "大きい",
				},
				svelte: {
					rendering: "DOM を直接更新するコードにコンパイル",
					styling: "コンポーネント内のスコープ付き `<style>`",
					state: "ルーン（`$state`）とストア",
					learning: "緩やか。HTML に近い",
					ecosystem: "中規模で成長中",
				},
				solid: {
					rendering: "細粒度のシグナル。仮想 DOM なし",
					styling: "自由に選択",
					state: "シグナルとストア",
					learning: "React と同じ JSX だが、コンポーネントは一度だけ実行",
					ecosystem: "小さい",
				},
			},
		},
		tradeoffs: {
			intro: "simba は新しく、Imba は React ではありません。その代償と、その対処法です。",
			ecosystem: {
				title: "エコシステムとコミュニティが小さい",
				body: "チュートリアルもネット上の回答も、同じバグに当たった人も少なめです。",
				fix: "対処法：Imba は JavaScript にコンパイルされ、React を必要としない npm パッケージ（日付、グラフ、バリデーション）なら何でも読み込めます。`COMPONENT_NOTES.md` とこのドキュメントを手元に置き、Imba の Discord コミュニティで質問しましょう。",
			},
			alpha: {
				title: "Imba 2 はまだアルファ版",
				body: "Imba 2 は 2019 年から 2.0.0-alpha として公開されています。このリポジトリは %{version} を使っています。リリースで変更が入ることがあります。",
				fix: "対処法：このリポジトリのようにバージョンを固定し、意図してアップグレードします。ユニット・E2E・axe・カラースナップショットのテストが、何が変わったかを示します。",
			},
			hiring: {
				title: "採用",
				body: "履歴書に Imba と書ける開発者は多くありません。",
				fix: "対処法：JavaScript の開発者を採用しましょう。Imba は JavaScript のセマンティクスを保っているので、新しいのは構文とタグだけです。最初のコンポーネントはペアで作り、`COMPONENT_NOTES.md` の手順で新しいコンポーネントをそろえます。",
			},
			libraries: {
				title: "既製のコンポーネントが少ない",
				body: "simba のコンポーネントは現在 %{count} 個です（Button、Icon、ProgressCircle）。React にはデータグリッド、日付ピッカー、リッチテキストエディターのライブラリが丸ごとあります。",
				fix: "対処法：普通の JavaScript ライブラリや Web Component をタグで包むか、`bun run new <name>` でコンポーネントを追加します。タグ、ストア、スタイル、ドキュメント、プレビューが生成されます。",
			},
			react: {
				title: "それでも React が向いている場合",
				body: "React Native とコードを共有する、大きな React のコードベースがすでにある、アプリの中心に React 専用のライブラリが必要、サーバーレンダリングに Next.js のようなフレームワークを使いたい。そんなときは React を選びましょう。simba が向いているのは、小さなチームが少ないコードと Spectrum のデザインを重視する新しい Web アプリです。",
			},
		},
		start: {
			intro:
				"simba は GitHub Packages にあります。@illogikal スコープをそこに向け（方法はガイドにあります）、シンプルな名前でインストールして、最初のボタンを表示しましょう：",
			more: "[はじめる](/get-started) ガイドでは、レジストリのトークン、Bun プラグイン、テーマ、アイコンを説明しています。",
		},
		sources: {
			measured:
				"私たちの数値：`bun run why:numbers` が `tools/why/setup` の各構成をそのフレームワーク自身のツールでインストール・ビルドし、送信ボタンは Bun でバンドルします（最小化、本番ビルド）。サイズは gzip レベル 9、最終実行は %{date} です。simba の送信ボタンは Bun でバンドルしており、Imba のランタイム全体が含まれます。Imba 自身のビルドならもっと小さくなります。simba のアイコンは表示時に小さな SVG ファイルとして読み込まれ、数値には含みません。サンプルファイルは簡潔に書き、フォーマッターは通していません。Prettier を通すと React のファイルはもっと長くなります。",
			docs: "このドキュメント自体は 5 言語すべてを含めて JS が %{js}、CSS が %{css}（gzip）です。コードエディターは使うページでだけ読み込まれます。",
			links: {
				imbaRendering: "Imba：レンダリングとメモ化された DOM",
				imbaCss: "Imba：スタイル",
				imbaVersions: "npm 上の Imba のリリース",
				react: "React：レンダーとコミット",
				vue: "Vue：レンダリングの仕組み",
				svelte: "Svelte：概要",
				solid: "Solid：リアクティビティ入門",
				spectrum: "Adobe Spectrum デザインシステム",
				npmtrends: "npm のダウンロード数の比較（npm trends、最新）",
				imbaFullStack: "Imba：Express を使ったフルスタックアプリ",
				vite: "Vite：はじめに",
				express: "Express",
			},
		},
		setup: {
			intro:
				"サーバーを含むアプリ全体です。Express が配信するクリックカウンターを、各フレームワークが推奨する方法で構成しました。Imba はサーバーとクライアントを 1 つのツールでビルドし、ほかは各フレームワークのプラグインを入れた Vite を使います。書くファイルはこれですべてで、どれもビルドして動きます。",
			compareWith: "比較する相手",
			summary: "%{files} ファイル · %{lines} 行 · JS %{size}",
			dev: "開発中は `imba -w server.imba` が 1 つのプロセスで Express を動かし、クライアントを再ビルドします。Vite では Express の横で Vite の開発サーバーを動かすか、サーバーに Vite のミドルウェアモードを組み込みます。その分コードが増えます。",
		},
	},
	showcase: {
		title: "ショーケース",
		description:
			"simba のコンポーネントで組み立てた画面一式です。サインイン、メール、ダッシュボード、購入手続きなど。テンプレートはそれぞれ src/showcase の下に専用のフォルダーとストアを持つので、一つずつ読んでそのまま使えます。",
		lines: {
			one: "%{count} 行のコードで実装",
			other: "%{count} 行のコードで実装",
		},
		view: "表示",
		views: {
			preview: "プレビュー",
			code: "コード",
		},
		sourceFiles: "ファイル",
		copy: "コピー",
		copied: "コピーしました",
		loading: "コードを読み込んでいます…",
		tabs: {
			login: "サインイン",
			mail: "メール",
			dashboard: "ダッシュボード",
			cards: "カード",
			playground: "プレイグラウンド",
			forms: "フォーム",
			music: "ミュージック",
			checkout: "購入手続き",
			files: "ファイル",
			admin: "ユーザー管理",
			settings: "設定",
		},
		login: {
			brandTitle: "Acme Studio",
			brandQuote:
				"「このライブラリのおかげで何時間もの作業が省け、これまでにない速さで素晴らしいデザインをクライアントに届けられるようになりました。」",
			brandAuthor: "Sofia Davis",
			title: "サインイン",
			subtitle: "メールアドレスとパスワードを入力してアカウントにサインインします。",
			email: "メールアドレス",
			emailPlaceholder: "name@example.com",
			password: "パスワード",
			passwordHelp: "8 文字以上。",
			remember: "サインインしたままにする",
			forgot: "パスワードをお忘れですか？",
			signIn: "サインイン",
			signedIn: "サインインしました",
			noAccount: "アカウントをお持ちでないですか？",
			signUp: "登録する",
			welcomeTitle: "おかえりなさい",
			welcome: "%{email} としてサインインしています。",
			signOut: "サインアウト",
			errors: {
				emailEmpty: "メールアドレスを入力してください。",
				emailInvalid: "メールアドレスの形式ではないようです。",
				passwordShort: "パスワードは 8 文字以上必要です。",
			},
		},
		mail: {
			panes: "フォルダー、メッセージ一覧、開いているメッセージ",
			account: "アカウント",
			accounts: {
				work: "alicia@example.com",
				personal: "alicia.koch@example.net",
			},
			folders: {
				label: "フォルダー",
				inbox: "受信トレイ",
				drafts: "下書き",
				sent: "送信済み",
				junk: "迷惑メール",
				trash: "ごみ箱",
				archive: "アーカイブ",
			},
			categories: {
				label: "カテゴリー",
				social: "ソーシャル",
				updates: "新着情報",
				forums: "フォーラム",
				shopping: "ショッピング",
				promotions: "プロモーション",
			},
			show: "表示",
			all: "すべて",
			unread: "未読",
			unreadCount: {
				one: "未読 %{count} 件",
				other: "未読 %{count} 件",
			},
			search: "メールを検索",
			empty: "メッセージはありません。",
			noneOpen: "開いているメッセージはありません",
			noneOpenHint: "一覧からメッセージを選ぶと読めます。",
			replyTo: "返信先: %{address}",
			replyLabel: "%{name} さんに返信",
			mute: "このスレッドをミュート",
			send: "送信",
			sent: "送信しました",
			actions: {
				label: "メッセージ",
				respond: "返信",
				archive: "アーカイブ",
				junk: "迷惑メールに移動",
				trash: "ごみ箱に移動",
				snooze: "スヌーズ",
				reply: "返信",
				forward: "転送",
				unread: "未読にする",
			},
			tags: {
				meeting: "会議",
				work: "仕事",
				important: "重要",
				personal: "個人",
				budget: "予算",
			},
			messages: {
				m1: {
					from: "William Smith",
					address: "williamsmith@example.com",
					subject: "明日の打ち合わせ",
					body: "こんにちは。明日、プロジェクトについて打ち合わせをしましょう。詳細を見直して、共有したいアイデアがいくつかあります。",
					full: "こんにちは。明日、プロジェクトについて打ち合わせをしましょう。詳細を見直して、共有したいアイデアがいくつかあります。プロジェクトを成功させるために、次の段取りをそろえておくことが大切です。\n\n質問や気づいたことがあれば、ぜひ持ってきてください。打ち合わせを楽しみにしています。\n\nよろしくお願いします。William",
				},
				m2: {
					from: "Alice Smith",
					address: "alicesmith@example.com",
					subject: "Re: プロジェクトの進捗",
					body: "進捗の共有ありがとうございます。とても良いですね！報告書を読みましたが、進み具合は見事です。",
					full: "進捗の共有ありがとうございます。とても良いですね！報告書を読みましたが、進み具合は見事です。チームの皆さんの頑張りに感謝しています。\n\n細かい提案をいくつか添付の資料にまとめました。次の打ち合わせで話しましょう。\n\nこの調子でお願いします！\n\nよろしくお願いします。Alice",
				},
				m3: {
					from: "Bob Johnson",
					address: "bobjohnson@example.com",
					subject: "週末の予定",
					body: "週末の予定はある？近くの山にハイキングに行こうかと思っているんだ。しばらく外で遊んでいないしね。",
					full: "週末の予定はある？近くの山にハイキングに行こうかと思っているんだ。しばらく外で遊んでいないしね。\n\n興味があったら教えて。細かいことは一緒に決めよう。のんびり自然を楽しめると思う。\n\n返事を待ってるね！\n\nBob",
				},
				m4: {
					from: "Emily Davis",
					address: "emilydavis@example.com",
					subject: "Re: 予算についての質問",
					body: "次のプロジェクトの予算について質問があります。リソースの配分に食い違いがあるようです。",
					full: "次のプロジェクトの予算について質問があります。リソースの配分に食い違いがあるようです。\n\n予算報告書を確認したところ、品質を落とさずに支出を抑えられそうな箇所がいくつか見つかりました。\n\n詳しい分析を添付しますので、ご確認ください。次の打ち合わせでさらに相談させてください。\n\nEmily",
				},
				m5: {
					from: "Michael Wilson",
					address: "michaelwilson@example.com",
					subject: "重要なお知らせ",
					body: "チームミーティングで重要なお知らせがあります。今度の製品リリースの進め方を戦略的に変えることについてです。",
					full: "チームミーティングで重要なお知らせがあります。今度の製品リリースの進め方を戦略的に変えることについてです。ベータテスターから貴重な意見をもらったので、いくつか調整する時期だと考えています。\n\nリリースの成功には皆さんの意見と協力が欠かせません。ミーティングへの参加をお願いします。\n\nよろしくお願いします。Michael",
				},
				m6: {
					from: "Sarah Brown",
					address: "sarahbrown@example.com",
					subject: "Re: 提案へのご意見",
					body: "提案へのご意見ありがとうございます。とても良いですね！見込みがあると感じていただけて嬉しいです。",
					full: "提案へのご意見ありがとうございます。とても良いですね！見込みがあると感じていただけて嬉しいです。\n\nご指摘いただいた点にはチームで一つずつ取り組みました。これでプロジェクトのしっかりした土台ができたと思います。\n\n修正した提案書を添付します。ほかにもご意見やご提案があればお知らせください。\n\nよろしくお願いします。Sarah",
				},
				m7: {
					from: "David Lee",
					address: "davidlee@example.com",
					subject: "新しいプロジェクトのアイデア",
					body: "相談したい新しいプロジェクトのアイデアがあります。サービスをニッチな市場に広げるというものです。",
					full: "相談したい新しいプロジェクトのアイデアがあります。ここ数か月で大きく伸びているニッチな市場に、サービスを広げるというものです。\n\n期待できる効果と進め方をまとめた提案書を用意しました。目を通す時間を取りましょう。\n\nDavid",
				},
				m8: {
					from: "Olivia Wilson",
					address: "oliviawilson@example.com",
					subject: "休暇の計画",
					body: "来月の休暇の計画を立てましょう。どう思う？南の島の楽園に行きたいなと思っています。",
					full: "来月の休暇の計画を立てましょう。どう思う？南の島の楽園に行きたいなと思っていて、行き先の候補をいくつか選んでおきました。\n\nそろそろのんびりして元気を取り戻す頃だと思うの。候補を見て、気に入ったものを教えてね。決まったら予約を始めましょう。\n\nOlivia",
				},
			},
		},
		dashboard: {
			title: "ダッシュボード",
			team: "チーム",
			teams: {
				acme: "Acme Inc.",
				monsters: "Monsters Ltd.",
			},
			nav: "セクション",
			sections: {
				overview: "概要",
				customers: "顧客",
				products: "製品",
				settings: "設定",
			},
			search: "検索",
			range: "期間",
			download: "ダウンロード",
			tabs: {
				overview: "概要",
				analytics: "分析",
				reports: "レポート",
				notifications: "通知",
			},
			kpi: {
				revenue: "総売上",
				revenueChange: "前期比 +20.1%",
				subscriptions: "定期購入",
				subscriptionsChange: "前期比 +180.1%",
				sales: "販売数",
				salesChange: "前期比 +19%",
				active: "現在アクティブ",
				activeChange: "1 時間前から +201",
			},
			chart: {
				title: "売上の推移",
				soon: "ここにグラフが入ります。",
				todo: "simba にはまだグラフのコンポーネントがありません。To-do リストに載っています。",
			},
			recent: {
				title: "最近の販売",
				subtitle: {
					one: "今月の販売は %{count} 件です。",
					other: "今月の販売は %{count} 件です。",
				},
			},
			people: {
				you: "Alicia Koch",
				olivia: "Olivia Martin",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				william: "William Kim",
				sofia: "Sofia Davis",
			},
			emails: {
				olivia: "olivia.martin@email.com",
				jackson: "jackson.lee@email.com",
				isabella: "isabella.nguyen@email.com",
				william: "will@email.com",
				sofia: "sofia.davis@email.com",
			},
			sources: {
				title: "訪問者の流入元",
				search: "検索エンジン",
				direct: "直接",
				social: "ソーシャルメディア",
				email: "メール",
			},
			reports: {
				title: "レポート",
				name: "レポート",
				period: "期間",
				size: "サイズ",
				items: {
					monthly: "月次売上",
					quarterly: "四半期のまとめ",
					churn: "顧客の解約",
					tax: "消費税",
				},
				periods: {
					monthly: "11 月",
					quarterly: "第 3 四半期",
					churn: "過去 90 日",
					tax: "今年",
				},
			},
			notes: {
				markRead: "既読にする",
				done: "既読",
				payout: {
					title: "入金を送信しました",
					text: "$12,340.00 を銀行口座に送金中です。",
				},
				refund: {
					title: "返金の依頼",
					text: "Jackson Lee さんが注文 #3021 の返金を依頼しました。",
				},
				failed: {
					title: "支払いに失敗しました",
					text: "Pro プランの更新でカードが拒否されました。",
				},
				signup: {
					title: "新規登録",
					text: "Isabella Nguyen さんが無料トライアルを始めました。",
				},
			},
		},
		cards: {
			email: "メールアドレス",
			emailPlaceholder: "m@example.com",
			password: "パスワード",
			continue: "続ける",
			cancel: "キャンセル",
			signup: {
				title: "アカウントを作成",
				subtitle: "下にメールアドレスを入力してアカウントを作成します。",
				github: "GitHub",
				google: "Google",
				or: "または次で続ける",
				create: "アカウントを作成",
			},
			payment: {
				title: "支払い方法",
				subtitle: "アカウントに新しい支払い方法を追加します。",
				method: "支払い方法",
				card: "カード",
				paypal: "PayPal",
				apple: "Apple Pay",
				name: "カードの名義",
				number: "カード番号",
				month: "月",
				year: "年",
				cvc: "セキュリティコード",
			},
			team: {
				title: "チームメンバー",
				subtitle: "チームのメンバーを招待して一緒に作業しましょう。",
				role: "役割",
			},
			roles: {
				owner: "オーナー",
				member: "メンバー",
				billing: "請求担当",
				viewer: "閲覧者",
			},
			share: {
				title: "このドキュメントを共有",
				subtitle: "リンクを知っている人は誰でも閲覧できます。",
				link: "リンク",
				copy: "リンクをコピー",
				copied: "コピーしました",
				people: "アクセスできるユーザー",
				access: "権限",
			},
			access: {
				edit: "編集可",
				view: "閲覧のみ",
			},
			people: {
				sofia: "Sofia Davis",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				olivia: "Olivia Martin",
			},
			emails: {
				sofia: "m@example.com",
				jackson: "p@example.com",
				isabella: "i@example.com",
				olivia: "o@example.com",
			},
			issue: {
				title: "問題を報告",
				subtitle: "どの分野で問題が起きていますか？",
				area: "分野",
				level: "重大度",
				subject: "件名",
				subjectPlaceholder: "次のことで困っています…",
				description: "説明",
				descriptionPlaceholder: "できるだけ詳しく書いてください。",
				submit: "送信",
				sent: "送信しました",
			},
			areas: {
				team: "チーム",
				billing: "請求",
				account: "アカウント",
				deployments: "デプロイ",
				support: "サポート",
			},
			levels: {
				"1": "重大度 1（最高）",
				"2": "重大度 2",
				"3": "重大度 3",
				"4": "重大度 4（最低）",
			},
			cookies: {
				title: "Cookie の設定",
				subtitle: "Cookie の設定はここで管理できます。",
				save: "設定を保存",
				necessary: {
					title: "必須",
					text: "サイトとその機能を使うために欠かせない Cookie です。",
				},
				functional: {
					title: "機能 Cookie",
					text: "サイトが個人に合わせた機能を提供するための Cookie です。",
				},
				performance: {
					title: "パフォーマンス Cookie",
					text: "サイトの性能を改善するための Cookie です。",
				},
			},
			notify: {
				title: "通知",
				subtitle: "通知を受け取る内容を選びます。",
				everything: {
					title: "すべて",
					text: "メールのまとめ、メンション、すべてのアクティビティ。",
				},
				available: {
					title: "対応可能",
					text: "メンションとコメントだけ。",
				},
				ignoring: {
					title: "通知しない",
					text: "すべての通知をオフにします。",
				},
			},
			repo: {
				title: "simba",
				subtitle: "Imba 用の Spectrum コンポーネント。どれもどこからでも操作できるストアを持っています。",
				language: "Imba",
				stars: "スター",
				updated: "2026 年 12 月に更新",
				star: "スターを付ける",
				starred: "スター済み",
			},
		},
		playground: {
			title: "プレイグラウンド",
			preset: "プリセット",
			presetPlaceholder: "プリセットを読み込む…",
			save: "保存",
			viewCode: "コードを見る",
			share: "共有",
			more: "その他",
			menu: {
				filters: "コンテンツフィルターの設定",
				delete: "プリセットを削除",
			},
			instruction: "指示",
			instructionPlaceholder: {
				insert: "間に何を入れますか？",
				edit: "文法を直してください。",
			},
			text: "テキスト",
			textPlaceholder: "アイスクリーム店のキャッチコピーを書いて。",
			submit: "送信",
			done: "完了",
			undo: "最後の実行を取り消す",
			mode: "モード",
			modes: {
				complete: "続きを書く",
				insert: "挿入",
				edit: "編集",
			},
			model: "モデル",
			models: {
				large: "大",
				medium: "中",
				small: "小",
				code: "コード",
			},
			settings: {
				temperature: {
					label: "温度",
					help: "低いほど出力が絞られて再現しやすくなり、高いほど変化に富みます。",
				},
				maxLength: {
					label: "最大長",
					help: "1 回の実行で追加できるトークン数の上限。1 トークンはおよそ単語の 4 分の 3 です。",
				},
				topP: {
					label: "Top P",
					help: "次の語には、確率を足してこの割合になるまでの、最もありそうな語だけが候補になります。",
				},
			},
			presetNames: {
				grammar: "正しい日本語に直す",
				tweet: "ツイートの分類",
				summary: "小学生向けに要約",
				translate: "フランス語に翻訳",
			},
			presets: {
				grammar: {
					text: "昨日は市場に行かなかったでした。",
					instruction: "正しい日本語に直してください。",
				},
				tweet: {
					text: "ツイートの感情が肯定的、中立、否定的のどれかを判断してください。\n\nツイート: 新しいバットマンの映画、最高だった！\n感情:",
					instruction: "感情を分類してください。",
				},
				summary: {
					text: "木星は太陽から 5 番目の惑星で、太陽系で最も大きな惑星です。",
					instruction: "小学生向けに要約してください。",
				},
				translate: {
					text: "空いている部屋はありますか？",
					instruction: "フランス語に翻訳してください。",
				},
			},
			reply: {
				default:
					"ひとすくいの幸せを、毎日。 コーンはすべて手作りで、 近くの農園の果物を使い、 よくわからないものは入れていません。",
				grammar: "昨日は市場に行きませんでした。",
				tweet: "肯定的",
				summary: "木星は私たちの近くでいちばん大きな惑星です。 とても大きくて、 地球が千個以上も入ってしまいます！",
				translate: "Quelles chambres avez-vous de disponibles ?",
			},
		},
		forms: {
			title: "設定",
			subtitle: "アカウントの設定とメールの受け取り方を管理します。",
			saved: "保存しました",
			profile: {
				title: "プロフィール",
				subtitle: "サイト上でほかの人にはこう見えます。",
				username: "ユーザー名",
				usernameHelp: "公開される表示名です。30 日に 1 回変更できます。",
				email: "メールアドレス",
				emailPlaceholder: "確認済みのアドレスを選ぶ",
				emailHelp: "確認済みのアドレスはメール設定で管理できます。",
				bio: "自己紹介",
				bioPlaceholder: "あなたについて少し教えてください",
				urls: "URL",
				urlNumber: "URL %{number}",
				addUrl: "URL を追加",
				save: "プロフィールを更新",
			},
			addresses: {
				m: "m@example.com",
				google: "m@google.com",
				support: "m@support.com",
			},
			account: {
				title: "アカウント",
				subtitle: "アカウントの設定を更新します。言語とタイムゾーンを選んでください。",
				name: "名前",
				birthday: "生年月日",
				birthdayHelp: "生年月日は年齢の計算に使われます。",
				language: "言語",
				save: "アカウントを更新",
			},
			languages: {
				en: "English",
				de: "Deutsch",
				es: "Español",
				ja: "日本語",
				zh: "中文",
			},
			appearance: {
				title: "外観",
				subtitle: "アプリの見た目を変えます。ライトとダークのテーマを切り替えられます。",
				font: "フォント",
				fontHelp: "ダッシュボードで使うフォントを選びます。",
				theme: "テーマ",
				light: "ライト",
				dark: "ダーク",
				save: "設定を更新",
			},
			fonts: {
				inter: "Inter",
				manrope: "Manrope",
				system: "システム",
			},
			notifications: {
				title: "通知",
				subtitle: "通知の受け取り方を設定します。",
				notifyAbout: "通知する内容…",
				notify: {
					all: "すべての新着メッセージ",
					mentions: "ダイレクトメッセージとメンション",
					nothing: "なし",
				},
				emails: "メール通知",
				topics: {
					communication: {
						title: "連絡メール",
						text: "アカウントのアクティビティについてのメール。",
					},
					marketing: {
						title: "マーケティングメール",
						text: "新製品や新機能などについてのメール。",
					},
					social: {
						title: "ソーシャルメール",
						text: "友達リクエストやフォローなどについてのメール。",
					},
					security: {
						title: "セキュリティメール",
						text: "アカウントのアクティビティとセキュリティについてのメール。",
					},
				},
				mobile: "モバイル端末では別の設定を使う",
				save: "通知を更新",
			},
			display: {
				title: "表示",
				subtitle: "項目をオン・オフして、アプリに表示する内容を決めます。",
				sidebar: "サイドバーに表示する項目を選んでください。",
				items: {
					recents: "最近使った項目",
					home: "ホーム",
					applications: "アプリケーション",
					desktop: "デスクトップ",
					downloads: "ダウンロード",
					documents: "書類",
				},
				save: "表示を更新",
			},
			errors: {
				usernameShort: "ユーザー名は 2 文字以上にしてください。",
				usernameLong: "ユーザー名は 30 文字以内にしてください。",
				emailMissing: "表示するメールアドレスを選んでください。",
				nameMissing: "名前を入力してください。",
				urlInvalid: "正しい URL を入力してください。",
			},
		},
		music: {
			library: "ライブラリ",
			discover: "見つける",
			playlists: "プレイリスト",
			pages: {
				listenNow: "今すぐ聴く",
				browse: "見て回る",
				radio: "ラジオ",
				playlists: "プレイリスト",
				songs: "曲",
				madeForYou: "あなたへのおすすめ",
				artists: "アーティスト",
				albums: "アルバム",
			},
			lists: {
				recentlyAdded: "最近追加した項目",
				recentlyPlayed: "最近再生した項目",
				topSongs: "よく聴く曲",
				topAlbums: "よく聴くアルバム",
				topArtists: "よく聴くアーティスト",
				discography: "Logic のディスコグラフィー",
				bedtime: "おやすみ前のビート",
				happy: "ハッピーな気分",
			},
			tabsLabel: "再生するもの",
			tabs: {
				music: "ミュージック",
				podcasts: "ポッドキャスト",
				live: "ライブ",
			},
			add: "ミュージックを追加",
			listenNow: "今すぐ聴く",
			topPicks: "あなたへのイチオシ。毎日更新。",
			madeForYou: "あなたへのおすすめ",
			personal: "あなた専用のプレイリスト。毎日更新。",
			like: "いいね",
			player: "再生中",
			albums: {
				moonlit: {
					title: "Moonlit Serenade",
					artist: "Luna Melody",
				},
				echoes: {
					title: "Echoes of the Future",
					artist: "The Harmonic Shift",
				},
				neon: {
					title: "Neon Dreamscape",
					artist: "DJ Pulsewave",
				},
				rhythms: {
					title: "Rhythms of the Heart",
					artist: "Sylvia Keys",
				},
				whispers: {
					title: "Whispers in the Wind",
					artist: "Crimson Strings",
				},
				timeless: {
					title: "Timeless Journey",
					artist: "Echoes & Keys",
				},
			},
			mixes: {
				thinking: {
					title: "Thinking Components",
					artist: "Lofi Lounge",
				},
				focus: {
					title: "Functional Fury",
					artist: "The Stateful Band",
				},
				reading: {
					title: "React Rendezvous",
					artist: "Async Ensemble",
				},
				travel: {
					title: "Stateful Symphony",
					artist: "The Hooks Collective",
				},
				sleep: {
					title: "Async Awakenings",
					artist: "Promise Trio",
				},
				workout: {
					title: "The Art of Reusability",
					artist: "Modular Melodies",
				},
			},
		},
		checkout: {
			title: "購入手続き",
			steps: {
				cart: "カート",
				shipping: "配送",
				payment: "支払い",
				review: "確認",
			},
			back: "戻る",
			continue: "次へ",
			products: {
				vinyl: {
					name: "Moonlit Serenade（アナログ盤）",
					detail: "Luna Melody · 180 g 重量盤",
				},
				headphones: {
					name: "スタジオヘッドホン",
					detail: "密閉型 · ケーブル付き",
				},
				poster: {
					name: "ツアーポスター",
					detail: "A2 · バンドのサイン入り",
				},
			},
			cart: {
				title: "カート",
				quantity: "数量",
				remove: "カートから削除",
				empty: "カートは空です",
				emptyHint: "追加した商品はここに入ります。",
			},
			shipping: {
				title: "お届け先はどこですか？",
				address: "お届け先の住所",
				delivery: "配送方法",
				standard: "通常配送（3〜5 営業日）",
				express: "お急ぎ便（翌営業日）",
			},
			payment: {
				title: "お支払い方法を選んでください",
				with: "支払い方法",
				iban: "銀行振込（IBAN）",
				card: "カード",
				holder: "口座名義",
				ibanLabel: "IBAN",
				ibanPlaceholder: "DE89 3704 0044 0532 0130 00",
				ibanHelp: "入力中に確認します。空白はあってもなくても構いません。",
				ibanErrors: {
					empty: "IBAN を入力してください。",
					country: "IBAN の国コードがこのフォームで扱えないものです。",
					length: "この国の IBAN としては長さが合いません。",
					shape: "この IBAN の一部が、その国の形式になっていません。",
					checksum: "チェック番号が一致しません。どこかの文字を打ち間違えているようです。",
				},
				cardTitle: "カード情報は次に入力します",
				cardText: "注文後、カード会社のページで入力します。",
			},
			review: {
				title: "ご注文の確認",
				shipTo: "お届け先",
				delivery: "配送方法",
				payment: "支払い",
				place: "注文する · %{total}",
				placed: "注文しました",
			},
			summary: {
				title: "注文内容",
				items: {
					one: "%{count} 点",
					other: "%{count} 点",
				},
				shipping: "送料",
				free: "無料",
				tax: "税",
				total: "合計",
				freeShipping: "送料無料",
				toGo: "あと %{amount}",
				freeShippingDone: "送料は無料です。",
			},
			done: {
				title: "ご注文ありがとうございます",
				text: "注文番号 %{number} を承りました。発送したらメールでお知らせします。",
				again: "最初からやり直す",
			},
		},
		files: {
			where: "現在の場所",
			root: "ファイル",
			search: "このフォルダーを検索",
			view: "表示",
			views: {
				list: "リスト",
				grid: "グリッド",
				columns: "カラム",
			},
			contents: "このフォルダーの中身",
			folders: {
				label: "フォルダー",
				projects: "プロジェクト",
				brand: "ブランド",
				website: "ウェブサイト",
				photos: "写真",
				music: "ミュージック",
				documents: "書類",
			},
			items: {
				one: "%{count} 項目",
				other: "%{count} 項目",
			},
			kind: "種類",
			kinds: {
				folder: "フォルダー",
				file: "書類",
				image: "画像",
				sound: "オーディオ",
			},
			size: "サイズ",
			changed: "変更日",
			download: "ダウンロード",
			share: "共有",
			nothingPicked: "選択されていません",
			nothingPickedHint: "ファイルを選ぶと詳しい情報が表示されます。",
			empty: "何もありません",
			emptyHint: "フォルダーが空か、検索に合うものがありません。",
			drop: "ここにファイルをドロップ",
			dropHint: "または押して選択します。今いるフォルダーに追加されます。",
		},
		admin: {
			title: "ユーザー",
			subtitle: {
				one: "このワークスペースには %{count} 人がアクセスできます。",
				other: "このワークスペースには %{count} 人がアクセスできます。",
			},
			invite: "メンバーを招待",
			search: "検索",
			searchPlaceholder: "名前またはメールアドレス",
			filterRoles: "役割",
			filterStatus: "状態",
			columns: {
				email: "メールアドレス",
				name: "名前",
				role: "役割",
				status: "状態",
				seen: "最終アクセス",
			},
			roles: {
				admin: "管理者",
				editor: "編集者",
				viewer: "閲覧者",
			},
			statuses: {
				active: "有効",
				invited: "招待中",
				suspended: "停止中",
			},
			online: "オンライン",
			showing: "%{count} 件中 %{from}–%{to} 件",
			pages: "ページ",
			empty: "該当するユーザーはいません",
			emptyHint: "別の名前を試すか、絞り込みを解除してください。",
			bulk: "選択したユーザーに",
			selected: {
				one: "%{count} 件選択",
				other: "%{count} 件選択",
			},
			setRole: "役割を変更",
			suspend: "停止",
			activate: "有効にする",
			remove: "削除",
			people: {
				"olivia-martin": "Olivia Martin",
				"jackson-lee": "Jackson Lee",
				"isabella-nguyen": "Isabella Nguyen",
				"william-kim": "William Kim",
				"sofia-davis": "Sofia Davis",
				"liam-chen": "Liam Chen",
				"emma-garcia": "Emma Garcia",
				"noah-patel": "Noah Patel",
				"ava-rossi": "Ava Rossi",
				"lucas-muller": "Lucas Müller",
				"mia-tanaka": "Mia Tanaka",
				"ethan-novak": "Ethan Novak",
				"amelia-silva": "Amelia Silva",
				"james-okafor": "James Okafor",
				"harper-jensen": "Harper Jensen",
				"henry-dubois": "Henry Dubois",
				"ella-kowalski": "Ella Kowalski",
				"leo-moreau": "Léo Moreau",
			},
		},
		settings: {
			title: "ワークスペース",
			save: "変更を保存",
			saved: "保存しました",
			general: {
				title: "一般",
				subtitle: "ワークスペースの名前と、日付を表示するタイムゾーン。",
				name: "ワークスペース名",
				namePlaceholder: "Acme Studio",
				timezone: "タイムゾーン",
			},
			appearance: {
				title: "外観",
				subtitle: "メンバー全員に見えるワークスペースの見た目です。変更するとプレビューも変わります。",
				accent: "アクセントカラー",
				accentHelp: "ボタン、リンク、リストで選択中の項目がこの色で表示されます。",
				font: "書体",
				fontHelp:
					"ワークスペースの文章に使うフォントファミリー。デザイントークンを選ぶか、CSS のフォント指定を入力します。",
				spacing: "余白",
				spacingHelp: "ページ上の要素の間隔。広いと落ち着いた印象に、狭いと一度に多く表示できます。",
				radius: "角の丸み",
				radiusHelp: "カードやボタンの角の丸み（ピクセル）。",
				compact: "コンパクト表示",
				motion: "動きを減らす",
				preview: "プレビュー",
				reset: "初期設定に戻す",
				sampleName: "Sofia Davis",
				sampleRole: "デザインリード",
				sampleText: "春のキャンペーンの確認準備ができました。金曜日までに見てもらえますか？",
				sampleAction: "確認する",
				sampleSecondary: "あとで",
			},
			notifications: {
				title: "通知",
				subtitle: "ワークスペースが何を、いつ知らせるか。",
				channels: {
					email: "アクティビティをメールで知らせる",
					push: "この端末にプッシュ通知",
					digest: "週 1 回のまとめ",
					mentions: "メンションされたら知らせる",
				},
				quiet: "おやすみ時間",
				hours: "通知を送る時間帯",
				hoursText: "%{from}:00–%{to}:00 以外の通知は朝まで待ちます。",
			},
		},
	},
};

export default ja;
