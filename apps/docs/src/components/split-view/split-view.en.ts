// The words the docs site shows for <split-view>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	demo: {
		pane1: "Navigation",
		pane2: "Content",
		pane3: "Details",
		pane4: "Notes",
	},
	name: "Split view",
	description:
		"Two to four panes with a bar between each pair that shares the room out. The reader drags a bar to give more of the window to whichever side they are working in.",
	props: {
		split: {
			description: "How much of the room the first pane takes, as a percentage.",
		},
		min: {
			description: "The least the first pane can be given.",
		},
		max: {
			description: "The most the first pane can be given.",
		},
		vertical: {
			description: "One pane above the other rather than side by side.",
		},
		resizable: {
			description: "The bar can be dragged. Off, it is only a line between the panes.",
		},
		collapsible: {
			description:
				"A pane either side of the bar can be folded away entirely, by dragging the bar past that pane's minimum or pressing Enter on it. Folding is for two panes: three or four resize but none folds away.",
		},
		collapsed: {
			description: "A pane is folded away.",
		},
		collapsedSide: {
			description: "Which pane is folded: the one before the bar or the one after it.",
		},
		sizes: {
			description:
				"One percentage per pane, for three or four of them. Empty, they share the room equally; two panes use the split instead.",
		},
		gripper: {
			description: "The bar is drawn with a grip, so it reads as something to take hold of.",
		},
		panes: {
			description: "How many panes this demo shows. The view itself counts the children it is given.",
		},
		label: {
			description: "What the bar is called, for a screen reader.",
		},
		step: {
			description: "How far one arrow key moves the bar.",
		},
		disabled: {
			description: "The bar cannot be moved.",
		},
	},
	presets: {
		default: "Default",
		plain: "A bare bar",
		vertical: "One above the other",
		collapsible: "Foldable first pane",
		fixed: "Fixed",
		three: "Three panes",
		four: "Four panes",
	},
	slots: {
		default: "The panes, in order. A bar appears between each pair of them, up to four panes.",
	},
	events: {
		input: "The bar is moving, with where it is.",
		change: "The bar was let go, with where it landed and whether a pane is folded away.",
	},
};
