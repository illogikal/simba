// The words the docs site shows for <counter>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Counter",
	description:
		"A number that counts up to its value instead of appearing at it, for the figures on a dashboard or the one number a page is built around.",
	props: {
		value: {
			description: "The number it counts to. Setting it again counts from wherever the number has got to.",
		},
		from: {
			description: "The number it starts from, and goes back to when the count is started again.",
		},
		shown: {
			description: "Where the count has got to. The tag writes it on every frame.",
		},
		duration: {
			description: "How long the count takes, in milliseconds. Zero puts the number straight there.",
		},
		decimals: {
			description: "How many digits after the point, counted and shown.",
		},
		format: {
			description: "How the number is written: plainly, as money, as a percentage, or shortened.",
		},
		currency: {
			description: "Which currency, as its three-letter code, when the number is money.",
		},
		locale: {
			placeholder: "de-AT",
			description: "The language the number is written in. Empty is the reader's own.",
		},
		prefix: {
			description: "Put before the number.",
		},
		suffix: {
			description: "Put after the number.",
		},
		counting: {
			description: "Set by the counter while it is counting.",
		},
	},
	presets: {
		default: "Default",
		money: "Money",
		compact: "Shortened",
		slow: "Slow, with words",
	},
	events: {
		complete: "The count reached its value. The detail carries the value.",
	},
};
