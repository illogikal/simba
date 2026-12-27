// The words the docs site shows for <status-light>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Status light",
	description:
		"A colored dot with words beside it, for the state of something — a build, a service, a document. The words are the status; the color repeats them.",
	props: {
		ownColor: {
			description:
				"A color of the page's own for the dot, in place of the variant's. The words still carry the status.",
		},
		label: {
			description:
				"The status, in words. A light without them tells a reader who cannot sort green from red nothing at all.",
		},
		variant: {
			description:
				"Color and meaning. The first six are read as meaning; the rest are colors for telling one kind of thing from another.",
		},
		size: {
			description: "Size of the dot and its words.",
		},
		disabled: {
			description: "The thing it describes is not in play.",
		},
		live: {
			description:
				"Announce the status when it changes under the reader. Off for a light that is simply part of the page.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		default: "Default",
		positive: "Positive",
		notice: "Notice",
		negative: "Negative",
		color: "One of the colors",
		disabled: "Disabled",
	},
	slots: {
		default: "The words, in place of the `label` prop.",
	},
};
