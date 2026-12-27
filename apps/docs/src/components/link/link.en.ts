// The words the docs site shows for <link>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Link",
	description:
		"A word or two in running text that goes somewhere. A link into this app is handed to the router, so it opens without the page reloading; anything else is a plain anchor.",
	props: {
		label: {
			description: "The words that are the link.",
		},
		href: {
			description: "Where it goes.",
		},
		target: {
			description: "Which window it opens in. _blank opens a new tab, and the link is given rel=noopener.",
		},
		download: {
			description: "Save the file instead of opening it, under this name.",
		},
		variant: {
			description: "Blue, or the color of the text around it.",
		},
		treatment: {
			description: "White or black whatever the theme says, for a link on a picture.",
		},
		quiet: {
			description: "No underline until the pointer is on it. Not for a link inside a block of text.",
		},
		active: {
			description: "This is the page the person is on.",
		},
		disabled: {
			description: "Switched off: the right words, but not a tab stop and nothing happens on Enter.",
		},
	},
	presets: {
		default: "Default",
		inText: "In a block of text",
		quiet: "Quiet",
		external: "Another site",
		current: "The page you are on",
		disabled: "Disabled",
	},
	slots: {
		default: "The words, when they are not given as `label`.",
	},
};
