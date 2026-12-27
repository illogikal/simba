// The words the docs site shows for <asset>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Asset",
	description:
		"What a thing looks like before you open it: a picture of it, or the drawing of a file or a folder when there is no picture. It fills the box it is given, so the box decides how big it is.",
	props: {
		kind: {
			description: "What the asset stands for. An image shows itself; a file and a folder are drawn.",
		},
		src: {
			description: "The picture, for an image. With nothing to show it falls back to the file drawing.",
		},
		label: {
			description:
				"What the picture is of. A file or a folder beside its own name is decoration, and is left out of the reading unless this says otherwise.",
		},
	},
	presets: {
		image: "Image",
		file: "File",
		folder: "Folder",
		empty: "Image with nothing to show",
	},
};
