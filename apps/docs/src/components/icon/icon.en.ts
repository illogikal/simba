// The words the docs site shows for <icon>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Icon",
	description:
		"A Spectrum workflow icon by name, drawn in the current text color. Give it a label when it carries meaning on its own; leave the label empty when text next to it already says the same.",
	props: {
		iconSet: {
			description:
				"Which kind of icon the name is: a workflow icon from an icon pack, or one of Spectrum's UI icons (such as Chevron100), whose size is in its name.",
		},
		fill: {
			description: "The color the icon is drawn in, as any CSS color. Empty takes the color of the text around it.",
		},
		name: {
			description:
				"The icon's name. A workflow icon by itself (`Edit`, `Star`); another set's with its pack first: `ui:ChevronDown100` for Spectrum's UI icons, `lucide:rocket`, `flags:jp`. The field's library menu picks the set, and its list shows each icon.",
		},
		size: {
			description: "Spectrum icon size.",
		},
		label: {
			description: "Accessible name. Empty: the icon is decorative and hidden from screen readers.",
			placeholder: "e.g. Favorite",
		},
		flipRtl: {
			description:
				"Mirror the icon in right-to-left pages (for arrows and other direction-dependent icons). Left to right it does nothing: set Direction to RTL at the top of the page to see it.",
		},
	},
	presets: {
		filled: "A color of its own",
		uiIcon: "A UI icon",
		default: "Default",
		largeLabelled: "Large, labelled",
		directionAware: "Direction-aware",
		small: "Small",
		lucide: "From Lucide",
		tabler: "From Tabler",
		phosphor: "From Phosphor, duotone",
		spinner: "An animated spinner",
	},
};
