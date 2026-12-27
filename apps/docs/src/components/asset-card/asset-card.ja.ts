// <asset-card> in ja. Keys follow asset-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アセットカード",
	description:
		"一覧の中の一つ。その絵と名前、そして添えるべきことを示します。選べるカードは部品のひとつで、選ばれたことを伝え、その意味はアプリに委ねます。",
	props: {
		title: {
			description: "そのものの名前。",
		},
		detail: {
			description: "名前の横の小さな文字。ファイル形式、大きさ、日付など。",
		},
		content: {
			description: "見出しの下の一、二行。子要素があればそちらが使われます。",
		},
		kind: {
			description: "絵がないときに何を表すか。ファイルかフォルダー。",
		},
		src: {
			description: "絵。",
		},
		selection: {
			description: "選ばれたことの示し方。角の印、選んだ順の番号、または絵を少し小さくして色を敷くだけ。",
		},
		selected: {
			description: "このカードが選ばれているか。",
		},
		order: {
			description: "選んだ順での位置。番号付きのときに使います。0 は番号なし。",
		},
		dropTarget: {
			description: "カードの上に何かがドラッグされています。",
		},
	},
	presets: {
		default: "既定",
		checkbox: "選択・印つき",
		ordered: "選択・番号つき",
		highlight: "選択・強調",
		folder: "フォルダー",
	},
	slots: {
		default: "文字に代わる、そのものについての説明。",
	},
	events: {
		select: "カードが選ばれた、または外されました。詳細は新しい状態です。",
	},
};
