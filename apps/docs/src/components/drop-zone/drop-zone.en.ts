// The words the docs site shows for <drop-zone>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Drop zone",
	description: "The dashed area a file is dragged onto, with a link behind it for everyone who would rather pick one.",
	props: {
		illustration: {
			description: "Which drawing sits above the words. Pick none to put one of your own in the illustration slot.",
		},
		heading: {
			description: "The line in the middle, which says what can be dropped.",
		},
		description: {
			description: "The line under it, where the link to pick a file sits.",
		},
		accept: {
			description: "Which files the picker offers, as the file input takes it.",
		},
		multiple: {
			description: "More than one file can be dropped or picked.",
		},
		disabled: {
			description: "The zone takes nothing and is skipped by the keyboard.",
		},
		dragged: {
			description: "Something is over the zone. The tag sets this as a drag arrives and leaves.",
		},
		files: {
			description: "The files the zone is holding. A page can set this to start it off with files already in.",
		},
		maxFiles: {
			description: "How many files it will hold at once, when it takes multiple. 0 is no limit.",
		},
		demo: {
			description: "Which files this demo puts in the zone. The zone itself holds whatever was dropped.",
		},
		preview: {
			description:
				"A picture to show in place of the message: a photo that has just been dropped, or one the page already has.",
		},
		previewLabel: {
			description:
				"What a reader who cannot see the picture is told it is. Empty, the picture is decorative and the file's name speaks for it.",
		},
		clearable: {
			description: "Draws a button for taking the dropped file back out again.",
		},
		clearLabel: {
			description: "What that button is called, for a reader who cannot see it.",
		},
		moreLabel: {
			description: "What the link for adding more files is called, on a zone that takes multiple.",
		},
		refusedCount: {
			description: "How many of the last drop were turned away for not matching the allowed types.",
		},
		refusedText: {
			description: "What the zone says when something was dropped that it does not take.",
		},
		refusedFull: {
			description: "What was turned away was turned away only because the zone is full.",
		},
		fullText: {
			description: "What it says when the zone is full, rather than that the file is the wrong kind.",
		},
	},
	presets: {
		default: "Default",
		dragged: "While a file is over it",
		images: "Pictures only",
		disabled: "Disabled",
		picture: "A photo dropped on it",
		filled: "Files taken",
		gallery: "Multiple pictures",
		mixed: "Pictures and documents",
		refused: "Something it does not take",
	},
	slots: {
		default: "The words on the link that picks a file.",
		illustration: "The picture above the words.",
	},
	events: {
		change: "Files arrived, by drop or by picking. The detail carries them, how many, and the first one's name.",
		refuse: "Files were dropped that the allowed types do not cover. The detail carries them and how many.",
		clear: "The dropped file was taken back out.",
	},
};
