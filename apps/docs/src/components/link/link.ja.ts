// <link> in ja. Keys follow link.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "リンク",
	description:
		"文章の中の、どこかへ連れていく一語二語。このアプリ内へのリンクはルーターが引き受けるのでページは読み込み直されず、それ以外はただのアンカーになる。",
	props: {
		label: {
			description: "リンクになる文言。",
		},
		href: {
			description: "どこへ行くか。",
		},
		target: {
			description: "どの窓で開くか。_blank は新しいタブで開き、rel=noopener が付く。",
		},
		download: {
			description: "開かずに、この名前で保存する。",
		},
		variant: {
			description: "青、または周りの文字と同じ色。",
		},
		treatment: {
			description: "テーマに関わらず白か黒。画像の上のリンクのために。",
		},
		quiet: {
			description: "ポインターが乗るまで下線を引かない。文章の中のリンクには向かない。",
		},
		active: {
			description: "いま見ているページ。",
		},
		disabled: {
			description: "無効。文言はそのままだが、タブで止まらず Enter でも動かない。",
		},
	},
	presets: {
		default: "既定",
		inText: "文章の中",
		quiet: "控えめ",
		external: "外部サイト",
		current: "いまのページ",
		disabled: "無効",
	},
	slots: {
		default: "`label` で渡さないときの文言。",
	},
};
