// <meter> in ja. Keys follow meter.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "メーター",
	description: "容量・割当・電池などが、どれだけ残っているか使われているかを示す棒。色がその状態の良し悪しを伝える。",
	props: {
		ownColor: {
			description: "バリアントの色に代えて、バーにページ独自の色。色に意味を持たせるならバリアントを使ってください。",
		},
		label: {
			description: "何を測っているか。これがないと読めない棒になる。",
		},
		value: {
			description: "棒がどこまで満ちているか。最小と最大のあいだ。",
		},
		min: {
			description: "棒が空になる値。",
		},
		max: {
			description: "棒が満ちる値。",
		},
		variant: {
			description: "その数が何を意味するか。特になし、十分、心もとない、尽きた。",
		},
		size: {
			description: "棒の太さ。",
		},
		showValue: {
			description: "ラベルの行末に進み具合を描く。",
		},
		valueLabel: {
			description: "百分率が意味に合わないときの、値の言い換え。",
		},
		sideLabel: {
			description: "ラベルを棒の上ではなく横に置く。",
		},
		fullWidth: {
			description: "Spectrum の決まった幅ではなく、与えられた幅いっぱいに棒を伸ばす。",
		},
		staticWhite: {
			description: "テーマに関わらず白。画像や色のついた面のために。",
		},
	},
	presets: {
		ownColor: "独自の色",
		default: "既定",
		gettingTight: "心もとない",
		full: "尽きた",
		plenty: "十分",
		small: "小、ラベルは横",
		acrossTheRow: "横幅いっぱい",
	},
	slots: {
		default: "`label` で渡さないときのラベルの文言。",
	},
};
