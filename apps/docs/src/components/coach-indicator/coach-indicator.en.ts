// The words the docs site shows for <coach-indicator>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Coach indicator",
	description: "The pulsing rings that point at the thing a coach mark is talking about.",
	props: {
		ownColor: {
			description: "A color of the page's own for the rings, in place of the variant's.",
		},
		variant: {
			description: "Colored with the theme, or fixed light or dark for a surface that does not follow it.",
		},
		quiet: {
			description: "A single still ring rather than three that pulse.",
		},
		label: {
			description: "What the rings are pointing at. Left empty they are treated as decoration.",
		},
	},
	presets: {
		ownColor: "A color of its own",
		default: "Default",
		quiet: "Quiet",
		danger: "Danger",
		light: "Light",
	},
};
