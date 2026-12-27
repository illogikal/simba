// <flex> in ja. Keys follow flex.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Flex",
	description: "子要素を行または列に並べ、間に余白を取ります。専用のストアを持たないため、div とほぼ同じコストです。",
	props: {
		direction: {
			description: "子要素を行に並べるか列に並べるか。",
		},
		gap: {
			description: "子要素の間の余白。Spectrum の余白番号（'300'）か、CSS の余白値（'1rem'、'clamp(…)'）。",
		},
		align: {
			description: "並ぶ方向と直交する向きでの揃え方。",
		},
		justify: {
			description: "並ぶ方向に沿った余白の分け方。",
		},
		wrap: {
			description: "収まらない子要素を次の行に送ります。",
		},
		inline: {
			description: "独立した行を取らず、子要素の幅で文中に置かれます。",
		},
		padding: {
			description: "内側の余白。gap と同じ書き方で、CSS の padding のように最大 4 つの値。",
		},
		list: {
			description: "子要素をリストの項目にします。スクリーンリーダーが数えます。",
		},
		label: {
			description: "グループやリストの名前として読み上げられます。",
		},
	},
	slots: {
		default: "並べる子要素。",
	},
	presets: {
		default: "デフォルト",
		column: "列",
		toolbar: "両端に配置",
		wrapping: "折り返し",
		css: "CSS の値",
	},
};
