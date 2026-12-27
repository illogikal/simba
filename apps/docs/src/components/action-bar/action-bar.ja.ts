// <action-bar> in ja. Keys follow action-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アクションバー",
	description:
		"何かを選ぶと現れるバーです。いくつ選ばれているかを示し、それらに対してできることを並べます。中身は子要素で、ふつうはアクショングループです。",
	props: {
		open: {
			description: "バーを出します。閉じているときは高さがなく、中のどれにも触れられません。",
		},
		selection: {
			description: "選ばれているものを言葉で。「2件選択」。数えるのはアプリ、見せるのはバーです。",
		},
		label: {
			description: "バーの読み上げ用の名前。なければ選択の文字列が使われますが、それは件数とともに変わります。",
		},
		closeLabel: {
			description: "閉じるボタンの読み上げ用の名前。",
		},
		emphasized: {
			description: "内容の上に重なるときのための、濃いめのバー。",
		},
		sticky: {
			description: "スクロールしても入れ物の下端に貼り付きます。",
		},
		fixed: {
			description: "入れ物ではなく画面に対して固定します。",
		},
		flexible: {
			description: "バー本来の最大幅を保たず、与えられた幅いっぱいに広がります。",
		},
	},
	presets: {
		default: "既定",
		emphasized: "強調",
		flexible: "可変幅",
		closed: "閉じた状態",
	},
	demo: {
		edit: "編集",
		copy: "複製",
		delete: "削除",
	},
	slots: {
		default: "選択に対してできること。ふつうは `<ActionGroup>`。",
	},
	events: {
		close: "閉じるボタンが押されました。選択の解除はアプリの仕事です。",
	},
};
