// <address-form> in ja. Keys follow address-form.en.ts; tools/docs-registry.ts assembles them.
export default {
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
		except: {
			description: "外す項目。カンマ区切り。",
		},
		only: {
			description: "これらの項目だけを残します。これも `except` も、その国にない項目を増やすことはできません。",
		},
		errors: {
			description:
				"項目ごとのメッセージを `field=message` の形で指定します。ここに挙げた項目は不備扱いとなり、メッセージがその項目の補足になります。",
		},
		fieldHelp: {
			description: "項目ごとの補足。同じ形式です。不備がないときに項目の下に出ます。",
		},
		labels: {
			description: "項目ごとのラベル上書き。同じ形式です（例：`postalCode=郵便番号`）。",
		},
		autocompleteSection: {
			description: "自動入力のセクション。お届け先と請求先の両方があるページ向けです。",
		},
		submitted: {
			description: "送信が試みられると立ちます。以後は項目に触れていなくてもすべての不備を表示します。",
		},
		touched: {
			description: "どの項目から離れたか。不備の表示をそれまで待たせるために使います。",
		},
		country: {
			description: "どの国のレイアウトを使うかを ISO コードで指定します。変更するとフォーム全体を描き直します。",
		},
		helpText: {
			description: "フォーム全体の下に出す補足。",
		},
		errorText: {
			description: "フォームに不備があるときに出す文言。補足の下に重ねず、置き換えます。",
		},
		label: {
			description: "フォームの上に出す見出し。",
		},
		short: {
			description: "配送に必要な項目だけにし、会社名の行を省きます。",
		},
		hideCountry: {
			description: "届け先の国が決まっているフォームで、国の行を隠します。",
		},
		size: {
			description: "項目の大きさ。",
		},
		required: {
			description: "描画する項目すべてを必須にします。",
		},
		disabled: {
			description: "フォームを淡色にし、入力を受け付けなくします。",
		},
		readOnly: {
			description: "内容を表示しますが、変更はできません。",
		},
		validation: {
			description: "項目を通常・有効・無効のどれで描くか。",
		},
		givenName: {
			description: "名。",
		},
		familyName: {
			description: "姓。",
		},
		firstFamilyName: {
			description: "第一姓。姓を二つ使う国で。",
		},
		secondFamilyName: {
			description: "第二姓。姓を二つ使う国で。",
		},
		companyName: {
			description: "会社名。国のレイアウトにその行がある場合。",
		},
		address1: {
			description: "番地・丁目。",
		},
		address2: {
			description: "建物名・部屋番号。",
		},
		addressNum: {
			description: "建物番号。別項目として尋ねる国で。",
		},
		city: {
			description: "市区町村。",
		},
		postalCode: {
			description: "郵便番号。ない国ではそもそも描画しません。",
		},
		state: {
			description: "州。国がそう呼ぶ場合。",
		},
		region: {
			description: "地域。国がそう呼ぶ場合。",
		},
		province: {
			description: "省・州。国がそう呼ぶ場合。",
		},
		prefecture: {
			description: "都道府県。日本での呼び名。",
		},
		republic: {
			description: "共和国。ロシアでの呼び名。",
		},
		do: {
			description: "道。韓国での呼び名。",
		},
		si: {
			description: "市。韓国での呼び名。",
		},
		gu: {
			description: "区。韓国での呼び名。",
		},
		dong: {
			description: "洞。韓国での呼び名。",
		},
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
};
