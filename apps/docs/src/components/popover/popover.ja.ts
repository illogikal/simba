// <popover> in ja. Keys follow popover.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ポップオーバー",
	description:
		"何かに付いて開き、ページ上の他のすべてより前面に表示されるカード。ライブラリのメニュー、リスト、カレンダーはいずれも中身が違うだけでこれです。",
	props: {
		open: {
			description: "ポップオーバーが開いているかどうか。",
		},
		placement: {
			description: "アンカーのどちら側に開くか。場所がなければ反対側に反転します。",
		},
		alignment: {
			description: "もう一方の軸で、アンカーのどの端に揃えるか。",
		},
		tip: {
			description: "アンカーを指す Spectrum の小さな三角を描きます。",
		},
		card: {
			description:
				"内容の周りにカードを描きます。自前のカードを描く内容ではオフにすると、ポップオーバーは位置だけになります。",
		},
		gap: {
			description: "アンカーとポップオーバーの間隔（ピクセル）。",
		},
		matchWidth: {
			description: "フィールドの下のリストのように、アンカーと同じ幅にします。",
		},
		minWidth: {
			description: "ボタンの下のメニューのように、アンカーより狭くしません。",
		},
		dismissable: {
			description: "Escape と外側のクリックで閉じます。ページが自分で閉じるポップオーバーではオフにします。",
		},
		label: {
			description: "フィールドのリストではなく独立したものであるとき、スクリーンリーダーが読む名前。",
		},
	},
	presets: {
		default: "デフォルト",
		withTip: "三角つき",
		beside: "アンカーの横",
		above: "アンカーの上",
	},
	slots: {
		default: "ポップオーバーに入れるもの。",
	},
	events: {
		open: "経路を問わず、ポップオーバーが開いた、または閉じた。",
		dismiss: "利用者が閉じた（Escape、外側のクリック、Tab）。",
	},
	demo: {
		open: "ポップオーバーを表示",
		text: "ポップオーバーには、何かの隣に置きたいものを何でも入れられます。短い文章、フォーム、リストなど。",
	},
};
