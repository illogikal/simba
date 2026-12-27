// <asset> in ja. Keys follow asset.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アセット",
	description:
		"開く前のものの見た目です。その写真か、写真がないときはファイルやフォルダーの絵が出ます。与えられた枠いっぱいに広がるので、大きさは枠が決めます。",
	props: {
		kind: {
			description: "何を表すか。画像はそのまま映り、ファイルとフォルダーは絵で示されます。",
		},
		src: {
			description: "画像の中身。示すものがなければファイルの絵になります。",
		},
		label: {
			description:
				"何が写っているか。名前の横に並ぶファイルやフォルダーは飾りなので、ここに書かない限り読み上げません。",
		},
	},
	presets: {
		image: "画像",
		file: "ファイル",
		folder: "フォルダー",
		empty: "中身のない画像",
	},
};
