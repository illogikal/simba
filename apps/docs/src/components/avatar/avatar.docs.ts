import { AVATAR_SIZES, AVATAR_STATUSES } from "simba/avatar";
import { defineDocs, enumOptions } from "../../docs/spec";

/**
 * A stand-in portrait, drawn here rather than fetched: the docs work offline, the tests don't
 * depend on a picture host staying up, and nobody's face is borrowed for an example.
 */
const AVATAR_EXAMPLE =
	"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%2064%2064%22%3E%3Crect%20width%3D%2264%22%20height%3D%2264%22%20fill%3D%22%234b75ff%22%2F%3E%3Ccircle%20cx%3D%2232%22%20cy%3D%2225%22%20r%3D%2212%22%20fill%3D%22%23dbe4ff%22%2F%3E%3Cpath%20d%3D%22M8%2064c0-13%2011-21%2024-21s24%208%2024%2021z%22%20fill%3D%22%23dbe4ff%22%2F%3E%3C%2Fsvg%3E";

export const avatarDocs = defineDocs({
	id: "avatar",
	tag: "Avatar",
	importFrom: "simba/avatar",
	spectrum: {
		package: "@spectrum-css/avatar",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-avatar--docs",
	},
	props: {
		name: {
			type: "string",
			default: "",
			example: "Ada Lovelace",
			group: "content",
		},
		// no `example`: a prop's example is where every preset starts, so an example picture
		// would quietly turn the initials presets into photographs
		src: {
			type: "string",
			default: "",
			group: "content",
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(AVATAR_SIZES),
		},
		status: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(AVATAR_STATUSES),
		},
		href: {
			type: "string",
			default: "",
			group: "link",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
	},
	presets: [
		{ id: "initials", values: { name: "Ada Lovelace" } },
		{ id: "picture", values: { name: "Ada Lovelace", src: AVATAR_EXAMPLE } },
		{ id: "online", values: { name: "Grace Hopper", status: "online" } },
		{ id: "busy", values: { name: "Alan Turing", status: "busy", size: "L" } },
		{ id: "link", values: { name: "Ada Lovelace", href: "/components/avatar", size: "L" } },
		{ id: "pictureLink", values: { name: "Ada Lovelace", src: AVATAR_EXAMPLE, href: "/components/avatar", size: "L" } },
		{ id: "small", values: { name: "Katherine Johnson", size: "XS" } },
		{ id: "disabled", values: { name: "Ada Lovelace", disabled: true } },
	],
	mods: [],
});
