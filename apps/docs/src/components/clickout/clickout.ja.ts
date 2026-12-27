// <clickout> in ja. Keys follow clickout.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "外側クリック",
	description: "囲んだ範囲の外が押されたことをページに伝えます。閉じるしくみを持つものがどれも必要とする部品です。",
	props: {
		enabled: {
			description: "囲みをページから外さずに、見張りだけをやめます。",
		},
		on: {
			description: "押し始めに応えるか、離したときに応えるか。",
		},
		includeBlur: {
			description: "別のフレームへの押下やタブの切り替えも、外の押下として数えます。",
		},
	},
	presets: {
		default: "既定",
		onClick: "クリックで",
		withBlur: "フォーカス喪失も",
		off: "切",
	},
	slots: {
		default: "押下の内外を測る対象。",
	},
	demo: {
		panel: "この外を押してみて",
		inside: "直近の押下: 内側",
		outside: "直近の押下: 外側",
		waiting: "まだ押されていません",
		off: "監視していません",
	},
};
