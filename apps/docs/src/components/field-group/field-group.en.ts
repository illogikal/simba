// The words the docs site shows for <field-group>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Field group",
	description:
		"The set of fields that answer one question, with a name over them and the words underneath that say what is expected, or what went wrong.",
	props: {
		label: {
			description: "What the whole set is for.",
		},
		size: {
			description: "Size of the label and the words underneath.",
		},
		horizontal: {
			description: "The fields side by side rather than stacked.",
		},
		sideLabel: {
			description: "The name beside the fields rather than above them.",
		},
		helpText: {
			description: "The words under the set, which say what is expected of it.",
		},
		errorText: {
			description: "The words under the set while it is wrong, in place of the help.",
		},
		validation: {
			description: "Whether what the set holds has been checked, and how it came out.",
		},
		required: {
			description: "Marks the set as one that has to be answered.",
		},
		disabled: {
			description: "The whole set is out of use.",
		},
	},
	presets: {
		default: "Default",
		horizontal: "Side by side",
		sideLabel: "Name beside the fields",
		invalid: "Invalid",
		required: "Required",
	},
	slots: {
		default: "The fields in the set.",
	},
	demo: {
		email: "By email",
		text: "By text message",
	},
};
