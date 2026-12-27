// The words the docs site shows for <typography>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Typography",
	description:
		"A block of headings, paragraphs, details and code with Spectrum's spacing between them. The controls here set all four tags at once; each takes what it has, and the code shows each one.",
	props: {
		lang: {
			description:
				"The language of the text in it. Spectrum sets Chinese, Japanese and Korean in its CJK faces and sizes, and Arabic and Hebrew in theirs. Empty leaves it to the page. The field suggests the languages these docs are in; any code can be typed.",
		},
		parts: {
			description:
				"Which of the four to show: each of Detail, Heading, Body and Code is on or off, all four to start with.",
		},
		text: {
			description: "The words every tag shows. Empty, each shows its own.",
		},
		size: {
			description: "The size for all four. A tag without that size takes its nearest.",
		},
		color: {
			description: "A color for the words of all four, through each tag's font-color hook.",
		},
		serif: {
			description: "Spectrum's serif, on all but Code.",
		},
		emphasized: {
			description: "Emphasized: italic in Latin scripts.",
		},
		strong: {
			description: "Strong: a heavier weight.",
		},
		light: {
			description: "A Heading's light weight and a Detail's light. Body and Code have none.",
		},
		inline: {
			description: "Each in the line of the text round it.",
		},
		pre: {
			description: "Code as a block that keeps its line breaks.",
		},
		noMargin: {
			description: "None of the block's spacing between them.",
		},
	},
	presets: {
		default: "Default",
		large: "Extra large",
		serif: "Serif",
		colored: "Accent color, strong",
		inline: "Inline, no margins",
		japanese: "Japanese",
	},
	slots: {
		default: "Headings, Bodies, Details and Codes.",
	},
	demo: {
		detail: "Account",
		heading: "Billing and invoices",
		body: "Your plan renews on the first of each month. You can change it, or stop it, at any time.",
		code: "plan.renew()  # on the first of each month",
	},
};
