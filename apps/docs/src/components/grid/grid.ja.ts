// <grid> in ja. Keys follow grid.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grid",
	description:
		"子要素を列に並べます。列数を指定するか、入るだけ並べるか、列幅を指定します。ウィンドウではなく自身の幅が足りなくなると 1 列に積み重ねられます。",
	props: {
		columns: {
			description: "列数（'3'）、minItemWidth で入るだけ並べる 'auto'、または列そのもの（'2fr 1fr'）。",
		},
		minItemWidth: {
			description: "columns が 'auto' のときの列の最小幅。CSS の長さかピクセル数。",
		},
		gap: {
			description: "セル間の余白。Flex と同じ書き方です。",
		},
		rowGap: {
			description: "行間の余白。gap と違うときだけ指定します。",
		},
		align: {
			description: "行の中でのセルの揃え方。",
		},
		stackBelow: {
			description: "この幅（ウィンドウではなくグリッド自身の幅）を下回ると 1 列になります。CSS の長さかピクセル数。",
		},
		list: {
			description: "子要素をリストの項目にします。スクリーンリーダーが数えます。",
		},
		label: {
			description: "グリッドやリストの名前として読み上げられます。",
		},
	},
	slots: {
		default: "列に並べる子要素。",
	},
	presets: {
		default: "入るだけ",
		three: "3 列",
		split: "積み重なる分割",
		sidebar: "固定と可変",
	},
};
