// The words the docs site shows for <scroll-menu>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Scroll menu",
	description: "A long page beside a menu of its sections, with the section you are reading marked.",
	props: {
		sections: {
			description:
				"The sections: a key, which is the id of the part of the page it names, and what to call it in the menu.",
		},
		current: {
			description: "Which section is marked, by key. Empty marks the first.",
		},
		side: {
			description: "Which side of the content the menu is on. A narrow window puts it above either way.",
		},
		menuWidth: {
			description: "How wide the menu column is.",
		},
		label: {
			description: "What the menu is for, for a reader meeting it on its own.",
		},
		offset: {
			description:
				"How far below the top of the content a section counts as the one being read. A page with a header of its own wants about that header's height.",
		},
	},
	presets: {
		default: "Default",
		end: "Menu on the other side",
		wide: "Wider menu",
	},
	slots: {
		default: "The content, in sections with ids that match the keys.",
	},
	events: {
		change: "The section being read changed. The detail carries its key.",
		select: "A section was chosen from the menu.",
	},
	demo: {
		section1: "Introduction",
		section2: "What you agree to",
		section3: "What we do with your data",
		section4: "Getting in touch",
	},
};
