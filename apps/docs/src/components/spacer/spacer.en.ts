// The words the docs site shows for <spacer>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Spacer",
	description:
		"Room in a Flex: all that is left, which pushes what follows to the far end, or a set amount. A screen reader passes over it.",
	props: {
		size: {
			description: "Empty: all the room left. Set: exactly this much, a Spectrum spacing number or a CSS value.",
		},
	},
	presets: {
		default: "All the room left",
		fixed: "A set amount",
	},
};
