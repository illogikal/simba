// <pagination> in ja. Keys follow pagination.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ページ送り",
	description:
		"一画面に収まらない一覧をたどる道。Spectrum の三つの形。前へと次へ、ページ番号を打つ欄、ページごとのボタン。",
	props: {
		variant: {
			description: "三つのうちどれを描くか。",
		},
		page: {
			description: "いま見ているページ。1 から数える。",
		},
		total: {
			description: "ページがいくつあるか。",
		},
		size: {
			description: "ボタンの大きさ。",
		},
		label: {
			description: "全体の呼び名。読み上げのために。",
		},
		siblings: {
			description: "現在のページの両側に、省略に入る前いくつ番号ボタンを描くか。",
		},
		previousLabel: {
			description: "前のページへのボタンの名前。",
		},
		nextLabel: {
			description: "次のページへのボタンの名前。",
		},
		pageLabel: {
			description: "ページ欄の呼び名。読み上げのために。",
		},
		ofLabel: {
			description: "ページ番号と総数のあいだに入る語。",
		},
		disabled: {
			description: "無効。押すことも打つこともできない。",
		},
	},
	presets: {
		default: "既定",
		explicit: "番号を打つ",
		numbered: "ページごとのボタン",
		fewPages: "ページが少ない",
		disabled: "無効",
	},
	events: {
		change: "ページが変わった。",
	},
};
