// <illustrated-message> in ja. Keys follow illustrated-message.en.ts; tools/docs-registry.ts assembles them.
export default {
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
};
