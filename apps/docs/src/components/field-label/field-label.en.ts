// The words the docs site shows for <field-label>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Field label",
	description:
		"The small text that names a field, with the asterisk that marks it required. It renders a <label> when it is given a field to label and a <span> when it is standing text, such as the count in an action bar.",
	props: {
		label: {
			description: "The text. Children replace it, for a label that needs more than a string.",
		},
		forId: {
			description:
				"The id of the form control this labels. With one it is a `<label for>`; without one it is a `<span>`.",
		},
		size: {
			description: "Size of the text, matched to the field it names.",
		},
		side: {
			description: "Puts the label beside its field instead of above it, aligned left or right.",
		},
		required: {
			description: "Shows the asterisk. Mark the field itself required too — this is only the sign of it.",
		},
		disabled: {
			description: "Dims the label, for a field that is out of use.",
		},
	},
	presets: {
		default: "Default",
		required: "Required",
		beside: "Beside the field",
		standing: "Standing text",
		disabled: "Disabled",
	},
	slots: {
		default: "The label's content, in place of the text.",
		contextualHelp:
			"A ContextualHelp (the ⓘ) shown after the label, outside it, so its button isn't read as part of the field's name.",
	},
};
