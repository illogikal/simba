// <clear-button> in ja. Keys follow clear-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "クリアボタン",
	description: "入力欄を空にし、タグを外し、アップロードから画像を取り下げる、小さな丸い×。",
	props: {
		label: {
			description: "何を消すのか。×だけで文字がないため、これがないと何も伝わりません。",
		},
		size: {
			description: "ボタンと×の大きさ。",
		},
		treatment: {
			description: "ページ用の標準、色や写真の上用、暗い面用の固定白。",
		},
		quiet: {
			description: "ポインターが乗るまで丸い背景を描きません。",
		},
		disabled: {
			description: "ボタンを押せません。",
		},
	},
	presets: {
		default: "既定",
		quiet: "控えめ",
		overBackground: "背景の上",
		disabled: "無効",
	},
};
