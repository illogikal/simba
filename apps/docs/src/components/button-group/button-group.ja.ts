// <button-group> in ja. Keys follow button-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ボタングループ",
	description: "ダイアログやフォーム、カードの最後に並ぶボタン。ひとまとまりとして読まれるものです。",
	props: {
		size: {
			description:
				"グループ内のボタンの大きさ。S ではボタン同士の間隔も狭くなり、M では各ボタンが自分の大きさのままです。",
		},
		vertical: {
			description: "ボタンを縦に積み、いちばん広いものに幅をそろえます。",
		},
		alignment: {
			description: "余白があるときにボタンをどこに寄せるか。",
		},
		label: {
			description: "これらのボタンが何のためのものか。先に読み上げられます。",
		},
	},
	presets: {
		default: "既定",
		vertical: "縦並び",
		end: "末尾寄せ",
		compact: "詰めて",
		large: "大",
	},
	slots: {
		default: "ボタン。",
	},
	demo: {
		save: "保存",
		cancel: "キャンセル",
	},
};
