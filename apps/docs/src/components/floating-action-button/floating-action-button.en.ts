// The words the docs site shows for <floating-action-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Floating action button",
	description:
		"The round button that sits over a page, for the one thing it is mostly there to do: write a message, add a record, start a call.",
	props: {
		variant: {
			description: "How loud the button is.",
		},
		icon: {
			description: "Which icon it carries.",
		},
		label: {
			description: "What the button does, for a reader who cannot see the icon.",
		},
		disabled: {
			description: "The button cannot be pressed and is skipped by the keyboard.",
		},
		size: {
			description: "Size of the button and the icon in it.",
		},
	},
	presets: {
		default: "Default",
		secondary: "Secondary",
		disabled: "Disabled",
		danger: "Danger",
		light: "Over a picture",
		large: "Large",
		small: "Small",
	},
	events: {
		click: "The button was pressed.",
	},
};
