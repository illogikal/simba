// <miller-columns> in ja. Keys follow miller-columns.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ミラーカラム",
	description: "横に歩く木。各列は、前の列で選んだ行が抱えているものを並べるので、上からの道筋がすべて画面に残る。",
	props: {
		items: {
			description: "木。行の下に行がある。",
		},
		path: {
			description: "各列でどの行が選ばれているか、左から。歩くにつれて書かれる。",
		},
		selected: {
			description:
				"選択できるときに、チェックされた行。フォルダーをチェックすると中身すべてがチェックされ、フォルダー自体は中身がすべてチェックされたときだけチェックされます。",
		},
		label: {
			description: "全体の呼び名。読み上げのために。",
		},
		selectable: {
			description: "各行に印。一つへ歩くのではなく、いくつも選ぶために。",
		},
		columnWidth: {
			description: "各列の幅。",
		},
		height: {
			description: "列の高さ。",
		},
	},
	presets: {
		default: "既定",
		selectable: "印つき",
		narrowColumns: "狭い列",
		tall: "高い",
	},
	events: {
		choose: "行が選ばれた。列、値、そこまでの道筋付き。",
		select: "行の印が付いた、または外れた。",
	},
	demo: {
		projects: "プロジェクト",
		twentySix: "2026",
		twentyFive: "2025",
		music: "音楽",
	},
};
