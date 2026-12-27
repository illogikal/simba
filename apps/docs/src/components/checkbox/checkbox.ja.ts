// <checkbox> in ja. Keys follow checkbox.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "チェックボックス",
	description: "入・切・どちらでもない、の三つを取る箱。脇の文字も操作の一部で、押せばチェックが付きます。",
	props: {
		label: {
			description: "箱の脇の文字。",
		},
		hideLabel: {
			description:
				"ラベルを読み上げには使い、画面には出しません。表の列の見出しにあるチェックボックスなど、置かれた場所から意味が分かる場合に。",
		},
		size: {
			description: "箱と文字の大きさ。",
		},
		checked: {
			description: "チェックが付いている。",
		},
		indeterminate: {
			description: "入でも切でもない状態。配下の一部だけが選ばれている親の箱が示す横線です。",
		},
		emphasized: {
			description: "選択に重みがあるときのアクセント色のチェック。",
		},
		readOnly: {
			description: "見えて読み上げられるが変えられない。無効と違いタブ順には残ります。",
		},
		disabled: {
			description: "チェックできず、キーボードも飛ばします。",
		},
		name: {
			description: "フォームが送るときの名前。",
		},
		value: {
			description: "チェックされているときにフォームが送る値。",
		},
		validation: {
			description: "入力内容を検査したかどうかと、その結果。",
		},
		fullWidth: {
			description: "自分の幅ではなく、置かれた列いっぱいに広がります。",
		},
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
};
