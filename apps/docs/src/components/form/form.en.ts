// The words the docs site shows for <form>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Form",
	description:
		"Fields laid out with their labels, above them or in a column of their own, and the buttons that send it. Each field goes in a FormItem with its label. It is a real form: Enter sends it, the browser checks required fields, and submit has the values.",
	props: {
		labelPosition: {
			description: "Labels above their fields, or in a column of their own beside them.",
		},
		labelAlignment: {
			description: "How labels beside their fields line up in their column.",
		},
		disabled: {
			description: "Turns off every field in it at once.",
		},
		name: {
			description: "The form's name, for the page's scripts.",
		},
		action: {
			description:
				"Where the browser sends it. Empty keeps it in the page: submit has the values and the page sends them.",
		},
		method: {
			description: "How the browser sends it, when it has an action.",
		},
		noValidate: {
			description: "Skips the browser's own checks, for a page that does its own.",
		},
		label: {
			description: "What the form is called for screen readers, which makes it a landmark.",
		},
	},
	presets: {
		default: "Labels above",
		side: "Labels beside",
		sideEnd: "Labels beside, at the end",
		disabled: "Disabled",
	},
	events: {
		submit: "It was sent; the detail has values, one per field name, and the form element.",
		reset: "Every field went back to how it started.",
	},
	slots: {
		default: "The FormItems, each a label and its field.",
	},
	demo: {
		name: "Name",
		email: "Email",
		updates: "Send me updates",
		reset: "Clear",
		send: "Send",
	},
};
