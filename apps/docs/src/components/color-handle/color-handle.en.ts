// The words the docs site shows for <color-handle>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Color handle",
	description:
		"The ring that marks the picked color on an area, a slider or a wheel. The color components place their own, so there is rarely a reason to write one.",
	props: {
		color: {
			description: "The color inside the ring: whatever the handle is sitting on.",
		},
		focused: {
			description: "The control it belongs to has the keyboard's attention.",
		},
		disabled: {
			description: "The control it belongs to cannot be used.",
		},
	},
	presets: {
		default: "Default",
		focused: "Focused",
		translucent: "Part transparent",
		disabled: "Disabled",
	},
};
