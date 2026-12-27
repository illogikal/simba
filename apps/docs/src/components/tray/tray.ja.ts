// <tray> in ja. Keys follow tray.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "トレイ",
	description:
		"ウィンドウの下端から暗くなったページの上にせり上がるパネルで、大きな画面なら Popover やダイアログに入れるもの（メニュー、ピッカー、短いフォーム）を入れます。縦向きではウィンドウ幅、横向きでは 375px です。",
	props: {
		label: {
			description: "スクリーンリーダー向けのトレイの名前。中身に見出しを置くほうが適切です。",
		},
		dismissable: {
			description: "暗くなったページのクリックで閉じます。",
		},
		dismissOnEscape: {
			description: "Escape キーで閉じます。",
		},
		open: {
			description: "表示されているかどうか。",
		},
	},
	presets: {
		default: "デフォルト",
		mustAnswer: "回答が必要",
	},
	events: {
		close: "閉じた（Escape キー、ページのクリック、またはページが open を設定した）。",
	},
	slots: {
		default: "トレイの中身。",
	},
	demo: {
		open: "トレイを開く",
		heading: "並べ替え",
		name: "名前",
		date: "変更日",
		size: "サイズ",
	},
};
