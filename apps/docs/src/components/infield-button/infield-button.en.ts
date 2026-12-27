// The words the docs site shows for <infield-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Infield button",
	description:
		"The button joined to the end of a field: the chevron that opens a picker, the two halves of a stepper, the eye that shows a password.",
	props: {
		icon: {
			description: "Which workflow icon it draws.",
		},
		label: {
			description: "What it does, for a reader who cannot see the icon.",
		},
		position: {
			description:
				"Which edge of the field it is joined to — that edge is kept square. Top and bottom are the two halves of a stepper; standalone keeps all four corners rounded.",
		},
		size: {
			description: "Size of the button, to match the field it sits on.",
		},
		quiet: {
			description: "Drop the background and the join, leaving the icon on the field.",
		},
		controls: {
			description: "The id of the field it belongs to, for a screen reader.",
			placeholder: "the id of the input it sits on",
		},
		disabled: {
			description: "Switched off: no pointer, no keyboard, no press.",
		},
	},
	presets: {
		standalone: "On its own",
		onTheLeft: "On the left",
		default: "Default",
		stepperUp: "Half a stepper",
		quiet: "Quiet",
		large: "Large",
		disabled: "Disabled",
	},
	events: {
		click: "The button was pressed.",
	},
};
