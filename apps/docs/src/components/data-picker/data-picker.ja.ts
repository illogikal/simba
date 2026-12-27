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
};
