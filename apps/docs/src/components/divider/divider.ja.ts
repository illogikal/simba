// <divider> in ja. Keys follow divider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "区切り線",
	description: "ページのある部分と次の部分を分ける線。必要なら真ん中に文字を入れられる。",
	props: {
		size: {
			description: "線の太さ。",
		},
		vertical: {
			description: "縦向きに立てる。横に並んだ二つのあいだ用。",
		},
		static: {
			description: "写真や色面の上でも自分の色を保つ。ページ本来の色では消えてしまう場所で使う。",
		},
		label: {
			description: "線の真ん中に入れる文字。なければ線はスクリーンリーダーから隠す。線は読み上げるものではないため。",
		},
	},
	presets: {
		default: "既定",
		large: "太め",
		small: "細め",
		labelled: "真ん中に文字",
		vertical: "縦向き",
	},
};
