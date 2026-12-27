// The words the docs site shows for <avatar>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Avatar",
	description:
		"An avatar shows who someone is: their picture, or their initials when there is no picture. A status dot can say whether they are around — and the status is spoken as well as shown.",
	props: {
		name: {
			description:
				"The person. Used for the initials when there is no picture, and as the accessible name of the avatar.",
		},
		src: {
			description:
				"The picture. With none, the initials of `name` are drawn in a color taken from the name, so one person keeps the same color everywhere.",
			placeholder: "e.g. /people/ada.jpg",
		},
		size: {
			description: "Size of the avatar.",
		},
		status: {
			description:
				"A presence dot. It is added to the accessible name too, since a colored dot alone says nothing to someone who cannot see it.",
		},
		href: {
			description: "Makes the avatar a link to this address.",
			placeholder: "e.g. /people/ada",
		},
		disabled: {
			description: "Dims the avatar and drops the link.",
		},
	},
	presets: {
		initials: "Initials",
		picture: "Picture",
		online: "Online",
		busy: "Busy",
		link: "As a link",
		pictureLink: "Picture, as a link",
		small: "Small",
		disabled: "Disabled",
	},
};
