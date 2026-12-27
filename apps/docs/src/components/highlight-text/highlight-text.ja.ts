// <highlight-text> in ja. Keys follow highlight-text.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "ハイライト",
	description: "蛍光ペン。文言の後ろに色の帯を敷く。色は飾りなので読み上げには出ない。",
	props: {
		label: {
			description: "印をつける文言。",
		},
		color: {
			description: "どの Spectrum の色で引くか。",
		},
		ownColor: {
			description: "任意の CSS の色。上の指定より優先される。",
		},
		treatment: {
			description: "文言を横切る帯、行全体の塗り、あるいは下の太い線。",
		},
		weight: {
			description: "帯の高さ。行に対する割合で、1 は行全体。",
		},
	},
	presets: {
		default: "既定",
		underline: "下線",
		full: "行全体",
		thin: "細い帯",
		aColorOfYourOwn: "自前の色",
	},
	demo: {
		fromTheSlot: "スロットから",
		fromTheStore: "ストアから",
	},
	slots: {
		default: "`label` で渡さないときの文言。",
	},
};
