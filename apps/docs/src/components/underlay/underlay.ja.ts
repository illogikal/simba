// <underlay> in ja. Keys follow underlay.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "アンダーレイ",
	description:
		"ページが自前で作るオーバーレイの後ろに敷く暗い層。Modal・Dialog・Drawer はブラウザー自身の背景を使います。",
	props: {
		open: {
			description: "表示するかどうか。フェードで出入りし、開いているあいだだけ押下を受け付けます。",
		},
		contained: {
			description: "ウィンドウ全体ではなく、位置指定された親だけを暗くします。",
		},
	},
	presets: {
		default: "開いた状態",
		shut: "閉じた状態",
	},
	events: {
		press: "押されました。ページはこれで上のオーバーレイを閉じます。",
	},
	demo: {
		text: "アンダーレイの下のパネル。暗い部分を押すと閉じます。",
	},
};
