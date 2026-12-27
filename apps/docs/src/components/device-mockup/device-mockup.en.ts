// The words the docs site shows for <device-mockup>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Device mockup",
	description:
		"A screenshot in a device: a browser window, a phone, or the two together, for showing a piece of work on a page about it.",
	props: {
		kind: {
			description: "Which device the screen is shown in.",
		},
		screen: {
			placeholder: "/images/screen.svg",
			description: "The picture inside the browser window.",
		},
		phoneScreen: {
			placeholder: "/images/screen-small.svg",
			description: "The picture inside the phone.",
		},
		url: {
			placeholder: "simba.dev",
			description: "What the browser's address bar reads.",
		},
		alt: {
			description:
				"What a screen reader is told the pictures show. Without it they are decoration and are passed over.",
		},
		shadow: {
			description: "Lift the devices off the page with a shadow.",
		},
		wide: {
			description: "A wider browser window, for a screenshot that needs the room.",
		},
	},
	presets: {
		default: "Default",
		phone: "Phone",
		both: "Both",
		flat: "No shadow",
	},
	demo: {
		page: "Your page here",
		app: "Your app here",
	},
	slots: {
		browser: "What the browser window shows, in place of a picture.",
		phone: "What the phone shows, in place of a picture.",
	},
};
