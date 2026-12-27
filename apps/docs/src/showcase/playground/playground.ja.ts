// The playground Showcase template in ja. Keys follow playground.en.ts.
export default {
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
};
