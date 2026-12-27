// The words the docs site shows for <tree-view>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Tree view",
	description:
		"Folders and the things in them, one row each, opening and shutting in place: a file browser's sidebar, a layers panel, a table of contents. One tab stop; the arrow keys walk the rows, Right and Left open and shut.",
	props: {
		items: {
			description:
				"The rows, each with a label and perhaps a value, an icon, a thumbnail, disabled, and children. A top row marked heading is a section title.",
		},
		size: {
			description: "Size of the rows.",
		},
		variant: {
			description: "Rows edge to edge, as separate tiles, or with a thumbnail before the label.",
		},
		quiet: {
			description: "No background on the rows until they are hovered or selected.",
		},
		selection: {
			description: "None, one row at a time, or several.",
		},
		selected: {
			description: "The keys of the selected rows.",
		},
		expanded: {
			description: "The keys of the open folders.",
		},
		label: {
			description: "What the tree is called for screen readers.",
		},
	},
	presets: {
		default: "Default",
		quiet: "Quiet",
		detached: "Detached",
		thumbnail: "Thumbnails",
		multiple: "Several selected",
		small: "Small",
		large: "Large",
	},
	events: {
		select: "A row was selected; the detail has its key and the keys now selected.",
		toggle: "A folder opened or shut; the detail has its key and open.",
	},
	demo: {
		projects: "Projects",
		archive: "Archive",
		music: "Music",
	},
};
