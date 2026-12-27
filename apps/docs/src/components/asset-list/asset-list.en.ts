// The words the docs site shows for <asset-list>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Asset list",
	description:
		"A list of things — files, folders, sounds, pictures — each with its name and what it is. It is a tree: a folder row holds the rows under it. The rows are its children.",
	props: {
		label: {
			description: "What this is a list of. A tree with no name gives a screen reader nothing to announce.",
		},
		selectable: {
			description: "Puts a tick on every row, for a list you pick from.",
		},
	},
	presets: {
		default: "Default",
		selectable: "Selectable",
	},
	demo: {
		report: "Report.pdf",
		photos: "Photos",
		picture: "boat.jpg",
		track: "Theme.wav",
	},
	slots: {
		default: "The rows, as `<AssetListItem>` children. A folder's rows are its children in turn.",
	},
};
