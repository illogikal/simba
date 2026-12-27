// The words the docs site shows for <container>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Container",
	description:
		"Keeps content to a readable width, with room either side. S is a column of reading, M a page of forms, L a page with tables; or a width of its own.",
	props: {
		size: {
			description: "How wide the content may get.",
		},
		maxWidth: {
			description: "A width of its own instead of the size's: any CSS length, or pixels.",
		},
		padding: {
			description: "Room either side, which is all a narrow window gets.",
		},
		centered: {
			description: "In the middle of the room rather than at its start.",
		},
	},
	presets: {
		default: "Wide page",
		reading: "Reading column",
		own: "A width of its own",
	},
	slots: {
		default: "The page content.",
	},
	demo: {
		content: "Content",
	},
};
