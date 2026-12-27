// The words the docs site shows for <clickout>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Clickout",
	description: "Tells a page when a press landed outside what it wraps — the piece every dismissable thing needs.",
	props: {
		enabled: {
			description: "Stop watching without taking the wrapper out of the page.",
		},
		on: {
			description: "Which press it answers: as one begins, or once it is released.",
		},
		includeBlur: {
			description: "Also count a press in another frame or a tab change as a press outside.",
		},
	},
	presets: {
		default: "Default",
		onClick: "On click",
		withBlur: "With blur",
		off: "Off",
	},
	slots: {
		default: "Whatever the presses are measured against.",
	},
	demo: {
		panel: "Press outside me",
		inside: "Last press: inside",
		outside: "Last press: outside",
		waiting: "No press yet",
		off: "Not watching",
	},
};
