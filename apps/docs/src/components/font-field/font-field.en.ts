// The words the docs site shows for <font-field>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Font field",
	description:
		"A typeface, set either whole or one part at a time. Family, weight, size, style and line height only make sense together, so by default all five are drawn with a line of sample text under them; a `facet` narrows the field to one part for a row that has only one to give.",
	props: {
		clearable: {
			description: "Offers a row at the top of each part's list that empties it.",
		},
		family: {
			description:
				"The font family, exactly as typed or picked — a stack, or `var(--spectrum-serif-font-family-stack)`.",
		},
		weight: {
			description: "The font weight, kept as written. A name rather than a number is what a themed page usually holds.",
		},
		fontSize: {
			description: "The font size. Held as `fontSize` because `size` is the control's own size.",
		},
		fontStyle: {
			description: "The font style. Held as `fontStyle` because `style` is the element's inline style.",
		},
		lineHeight: {
			description: "The line height, a number or a length.",
		},
		facet: {
			description: "Which single part the field is. Empty draws all five.",
		},
		label: {
			description: "The words above the field, or above the five rows.",
		},
		sample: {
			description: "The words drawn in whatever the field currently holds.",
		},
		showSample: {
			description: "Draw the sample line under the rows.",
		},
		variables: {
			description:
				"Also offer the variables the page itself declares, narrowed to the ones that can work for the part being set. This is how Spectrum's type ramp is reached.",
		},
		letterSpacing: {
			description: "The space between letters, kept as typed. A length or `normal`.",
		},
		wordSpacing: {
			description: "The space between words, kept as typed.",
		},
		textTransform: {
			description: "Capitalisation: `uppercase`, `lowercase`, `capitalize`, or none.",
		},
		textDecoration: {
			description: "The line through, under or over the text.",
		},
		textAlign: {
			description: "How the lines sit in the space they are given.",
		},
		verticalAlign: {
			description:
				"Where the text sits against the line's baseline. This moves the baseline, which `Superscript` does not.",
		},
		variantPosition: {
			description:
				"Asks the font for its own superscript or subscript glyphs. A font without them is left as it is, so this can look like it does nothing.",
		},
		variantCaps: {
			description: "Small caps and the rest of the case variants the font carries.",
		},
		variantNumeric: {
			description:
				"Which figures the font uses — `tabular-nums` for a column of numbers that lines up, `oldstyle-nums` for text.",
		},
		fontFeatures: {
			description: "OpenType features by tag, as CSS takes them: `'tnum' 1`.",
		},
		extras: {
			description: "Draw the last button of the group, which opens the rest of typography.",
		},
		keywords: {
			description:
				"Offer the plain CSS keywords each part takes — `bold`, `oblique`, `sans-serif` — beside the tokens. Spectrum's scales do not cover any of these properties.",
		},
		size: {
			description: "Size of the fields and their controls.",
		},
		quiet: {
			description: "Drops the border until the field is used.",
		},
		sideLabel: {
			description: "The labels beside the fields rather than above them.",
		},
		fullWidth: {
			description: "The field fills what contains it.",
		},
		validation: {
			description: "Valid, invalid, or neither.",
		},
		helpText: {
			description: "A line under the field.",
		},
		errorText: {
			description: "Replaces the help text while the field is invalid.",
		},
		required: {
			description: "The form will not send without it.",
		},
		readOnly: {
			description: "Shown and read out, but not to be changed.",
		},
		disabled: {
			description: "The field cannot be used.",
		},
		name: {
			description: "The name a form would send the parts under; each row adds its own.",
		},
		resolved: {
			description: "What each part comes out as here, as `facet=value` pairs. Written by the component.",
		},
		query: {
			description:
				"What has been typed into the open list's box, which narrows the rows under it. Written by the component.",
		},
		openFacet: {
			description: "Which part's list is up, if any.",
		},
	},
	presets: {
		default: "Default",
		aSerifBody: "A serif body",
		oneFacet: "One part only",
		plainValues: "Plain values",
		pageVariables: "The page's own variables",
		disabled: "Disabled",
	},
	events: {
		change: "A part changed.",
		input: "A part is being typed.",
		open: "A list went up or came down.",
	},
};
