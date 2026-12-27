// <drop-indicator> in ja. Keys follow drop-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ドロップ位置の線",
	description: "ドラッグ中のものが落ちる先を示す線。行と行、または列と列のあいだに出る。",
	props: {
		vertical: {
			description: "縦向きに立てる。列と列のあいだに落とすとき用。",
		},
		label: {
			description:
				"線の意味。見えない読者に向けたもの。付けなければ読者からは隠す。行と行のあいだの線は、それだけでは何も伝えないため。",
		},
	},
	presets: {
		default: "既定",
		vertical: "縦向き",
		labelled: "読み上げ用の名前つき",
	},
};
