// <table> in ja. Keys follow table.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "テーブル",
	description:
		"値の列。並べ替えできる見出し、チェックできる行、下に詳細を開ける行を持ちます。列は人が読むとおりの順か、ページが渡す関数の順で並びます。",
	props: {
		columns: {
			description: "列。'キー=名前' の形で並べて書きます。",
		},
		rows: {
			description: "行。1 行に 1 つ、セルは縦棒で区切ります。> で始まる行は、その上の行の詳細です。",
		},
		label: {
			description: "このテーブルが何のものか。読み上げにも使われます。",
		},
		size: {
			description: "テーブル内の文字の大きさ。",
		},
		density: {
			description: "行の高さ。詰めると画面に多く入り、空けると横に読みやすくなります。",
		},
		quiet: {
			description: "テーブル全体の輪郭をなくします。すでに枠の中にあるテーブル向け。",
		},
		emphasized: {
			description: "チェックした行を灰色ではなくアクセント色で描きます。",
		},
		striped: {
			description: "1行おきに色を付け、幅の広い行を目で追いやすくします。",
		},
		plain: {
			description:
				"作業するグリッドではなく、読むためのデータの表。スクリーンリーダーには、矢印キーやチェックを前提にしたグリッドではなく、セルと行見出しのある表として伝わります。並べ替えは使えますが、行のチェックはできません。",
		},
		sortable: {
			description:
				"列を並べ替えられるようにします。列の見出しを押すとその列で行が並び、もう一度押すと逆順になります。一部の列のキーを渡すと（`sortable='name, size'`）その列だけが並べ替えられ、ほかの見出しはそのままです。",
		},
		sortRows: {
			description:
				"並べ替えたときに表が自分で行を並べ替えるかどうか。サーバー側など、ページ自身が並べ替えて、どの列をどちら向きにするかだけを知りたい場合はオフにします。",
		},
		sortColumn: {
			description: "並べ替えの対象の列。キーで指定します。",
		},
		sortDirection: {
			description: "その列をどちら向きに並べ替えるか。",
		},
		selection: {
			description: "行にチェックを付けられるかどうかと、一度にいくつ付けられるか。",
		},
		selected: {
			description: "チェックされている行。キーで指定します。",
		},
		expandable: {
			description: "行の下を開いて詳細を見せられるようにします。",
		},
		expanded: {
			description: "開いている行。キーで指定します。",
		},
		stickyHeader: {
			description: "本体がスクロールしても見出しをその場に留めます。スクロールする高さが必要です。",
		},
		maxHeight: {
			description: "スクロールが始まるまでにテーブルが伸びられる高さ。0 は好きなだけ。",
		},
	},
	presets: {
		default: "既定",
		sortable: "並べ替えできる列",
		picking: "行にチェック",
		expandable: "開く行",
		sticky: "見出し固定",
		striped: "しま模様の行",
		plain: "読むための表",
		compact: "詰めて静かに",
		spacious: "ゆったり",
	},
	slots: {
		default: "rows の行の代わりに置く `<TableRow>` と `<TableCell>` の子要素。",
	},
	events: {
		sort: "列の見出しが押されたときに、その列と現在の向きとともに。",
		change: "行にチェックが付いた、または外れたときに、そのときチェックされている全行とともに。",
		expand: "行が開いた、または閉じたときに、そのとき開いている全行とともに。",
	},
};
