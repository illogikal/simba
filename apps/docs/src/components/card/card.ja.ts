// <card> in ja. Keys follow card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "カード",
	description: "ページ上のひとつのもの（ファイル、プロジェクト、人）を、絵と名前と一言二言で表します。",
	props: {
		title: {
			description: "カードの名前。最初の一行です。",
		},
		subtitle: {
			description: "その下の二行目。種類、容量、日付など。",
		},
		description: {
			description: "カードが表すものについての一言二言。",
		},
		coverPhoto: {
			description: "上に渡す絵。横向きのカードでは脇に置かれます。",
		},
		footer: {
			description: "本文の下の細かい表示。横向きのカードでは Spectrum が省きます。",
		},
		quiet: {
			description: "枠線なし。すでに面になっているページにカードを並べるときに使います。",
		},
		orientation: {
			description: "絵を上に置く縦向きか、絵を脇に置く横向きか。",
		},
		selectable: {
			description: "カードを選べるようにします。クリックと Enter に応え、自分が何かを伝えます。",
		},
		selected: {
			description: "カードが選ばれている。",
		},
		dropTarget: {
			description: "カードの上に何かがドラッグされている。",
		},
		href: {
			description:
				"カードのリンク先。カード全体がリンクになり、その名前はタイトルになります。選択できるカードでは使われません。",
		},
		headingLevel: {
			description:
				"タイトルをこのレベル（2〜6）の見出しにして、カードがページの見出し構造に入るようにします。0 ならただのテキストのままです。",
		},
	},
	presets: {
		default: "既定",
		quiet: "控えめ",
		horizontal: "横向き",
		selectable: "選択済み",
		link: "リンク",
	},
	slots: {
		preview: "カバー写真の代わりの絵。",
		actions: "タイトル脇のボタン。",
		default: "本文の下に置くその他。",
	},
};
