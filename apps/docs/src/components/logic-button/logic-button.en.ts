// The words the docs site shows for <logic-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Logic button",
	description:
		"The AND or OR between two rules in a query builder: press it to say whether both of them have to match or just one.",
	props: {
		operator: {
			description: "How the rules around it are joined.",
		},
		label: {
			description: "What it says. Empty means the operator's own name, in the language the library is set to.",
		},
		readOnly: {
			description: "Says how the rules are joined without being the way to change it.",
		},
		disabled: {
			description: "Switched off: no pointer, no keyboard, no press.",
		},
	},
	presets: {
		default: "Default",
		or: "Any of them",
		readOnly: "Read only",
		disabled: "Disabled",
	},
	events: {
		change: "The operator was switched, and is now the other one.",
	},
};
