// <data-picker> in ja. Keys follow data-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "データ選択",
	description:
		"国・米国の州・タイムゾーンなどの一覧をあらかじめ備えたコンボボックスです。選択肢を書き出す代わりに、専用のプロパティで絞り込み、並べ替えます。",
	props: {
		kind: {
			description: "どの一覧から項目を出すか。",
		},
		only: {
			description: '値で指定したものだけを残します（"US,CA,MX"）。空のときはすべてです。',
		},
		except: {
			description: "値で指定したものを除きます。`only` のあとに適用されるため、常にこちらが優先されます。",
		},
		first: {
			description: "指定した順に先頭へ固定します。見出しよりも上に出ます。",
		},
		sections: {
			description: "一覧が見出しを持つ場合に、その見出しを描きます。",
		},
		locale: {
			description: "何語で名前を出すか。空のときはページの言語です。",
		},
		icons: {
			description:
				"パックに独自のアイコンがあれば各行と欄の中に描きます：国と国際電話番号では国旗、通貨では発行国の国旗。国旗には simba/icon-sets の registerIconSets() が必要です。",
		},
		names: {
			description:
				"言語の名前の表し方：ページの言語（page）、それぞれの言語自身（own：Deutsch、日本語）、または両方（both：Deutsch — ドイツ語）。並び順は常にページの言語の順です。ほかのリストでは無視されます。",
		},
	},
	presets: {
		default: "すべての国",
		pinned: "よく使う国を先頭に",
		narrowed: "一部の国だけ",
		states: "州（見出し付き）",
		zones: "タイムゾーン（見出し付き）",
		multiple: "複数の国",
		dialing: "電話の国番号",
		plain: "国旗なし",
		money: "通貨",
		languages: "言語をその言語の名前で",
	},
	events: {
		input: "フィールドに入力している間。",
		change: "行が選ばれたとき。",
	},
};
