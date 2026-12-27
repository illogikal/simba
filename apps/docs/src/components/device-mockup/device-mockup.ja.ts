// <device-mockup> in ja. Keys follow device-mockup.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "デバイスモック",
	description:
		"ブラウザーの窓、スマートフォン、あるいはその両方に収めたスクリーンショット。作ったものを紹介するページのために。",
	props: {
		kind: {
			description: "画面をどの機器に収めるか。",
		},
		screen: {
			placeholder: "/images/screen.svg",
			description: "ブラウザーの窓に入れる画像。",
		},
		phoneScreen: {
			placeholder: "/images/screen-small.svg",
			description: "スマートフォンに入れる画像。",
		},
		url: {
			placeholder: "simba.dev",
			description: "アドレスバーに出す文字。",
		},
		alt: {
			description: "画像の説明。なければ飾りとして、スクリーンリーダーからは隠します。",
		},
		shadow: {
			description: "影をつけて機器をページから浮かせます。",
		},
		wide: {
			description: "広いブラウザーの窓。余白の要る画像に。",
		},
	},
	presets: {
		default: "既定",
		phone: "スマートフォン",
		both: "両方",
		flat: "影なし",
	},
	demo: {
		page: "ここにあなたのページ",
		app: "ここにあなたのアプリ",
	},
	slots: {
		browser: "画像の代わりにブラウザーの窓に入れるもの。",
		phone: "画像の代わりにスマートフォンに入れるもの。",
	},
};
