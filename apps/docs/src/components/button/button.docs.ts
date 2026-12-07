import metadata from "@spectrum-css/button/metadata.json";
import {
	BUTTON_SIZES,
	BUTTON_STATIC_COLORS,
	BUTTON_TREATMENTS,
	BUTTON_TYPES,
	BUTTON_VARIANTS,
} from "imba-spectrum-next/button";
import { type DocSpec, enumOptions } from "../../docs/spec";

export const buttonDocs: DocSpec = {
	id: "button",
	name: "Button",
	tag: "Button",
	importFrom: "imba-spectrum-next/button",
	description:
		"Buttons let people take an action or navigate. Use one accent button for the most important action in a view, and primary or secondary buttons for the rest.",
	spectrum: {
		package: "@spectrum-css/button",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-button--docs",
	},
	props: {
		label: {
			type: "string",
			default: "",
			example: "Button",
			content: true,
			group: "Content",
			description:
				'Text of the button. Written as the tag\'s content (`<Button> "Save"`) or as `label=`. With `hideLabel`, it becomes the accessible name.',
		},
		icon: {
			type: "icon",
			default: "",
			group: "Content",
			placeholder: "e.g. Edit",
			description: "Name of a Spectrum workflow icon (`Edit`, `Delete`, `Add` …) shown before the label.",
		},
		iconAfter: {
			type: "boolean",
			default: false,
			group: "Content",
			description: "Show the icon after the label instead of before it.",
		},
		hideLabel: {
			type: "boolean",
			default: false,
			group: "Content",
			description: "Icon-only button. Keep a `label` so screen readers can name it.",
		},
		variant: {
			type: "enum",
			default: "accent",
			group: "Appearance",
			options: enumOptions(BUTTON_VARIANTS),
			description: "Visual weight and meaning of the action.",
		},
		treatment: {
			type: "enum",
			default: "fill",
			group: "Appearance",
			options: enumOptions(BUTTON_TREATMENTS),
			description: "Filled or outlined.",
		},
		size: {
			type: "enum",
			default: "M",
			group: "Appearance",
			options: enumOptions(BUTTON_SIZES),
			description: "Size of the button.",
		},
		staticColor: {
			type: "enum",
			default: "none",
			group: "Appearance",
			options: enumOptions(BUTTON_STATIC_COLORS),
			description:
				"Fixed white or black colors for buttons over images or colored backgrounds, in any theme. Use with the primary or secondary variant (accent supports fill only).",
		},
		noWrap: {
			type: "boolean",
			default: false,
			group: "Appearance",
			description: "Keep the label on one line and truncate it with an ellipsis.",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "State",
			description: "Not interactive. Clicks never reach your handlers.",
		},
		pending: {
			type: "boolean",
			default: false,
			group: "State",
			description: "Shows a progress circle in place of the content. The button stays focusable but swallows clicks.",
		},
		href: {
			type: "string",
			default: "",
			group: "Link",
			placeholder: "https://…",
			description: "Renders an `<a>` styled as a button.",
		},
		target: {
			type: "string",
			default: "",
			group: "Link",
			placeholder: "_blank",
			description: 'Link target. `_blank` also sets `rel="noopener noreferrer"`.',
		},
		type: {
			type: "enum",
			default: "button",
			group: "Form",
			options: enumOptions(BUTTON_TYPES, "raw"),
			description: "Native button type, for buttons inside forms.",
		},
	},
	slots: [{ name: "default", description: "The label. Replaces `label` when given." }],
	events: [{ name: "click", description: "Native click on the button. Not sent while `disabled` or `pending`." }],
	presets: [
		{ name: "Default", values: {} },
		{ name: "Save (primary action)", values: { label: "Save" } },
		{ name: "Cancel", values: { label: "Cancel", variant: "secondary", treatment: "outline" } },
		{ name: "Delete", values: { label: "Delete", variant: "negative", icon: "Delete" } },
		{ name: "Icon only", values: { label: "Edit", icon: "Edit", hideLabel: true, variant: "secondary" } },
		{ name: "Saving…", values: { label: "Saving", pending: true } },
		{
			name: "Over an image",
			values: { label: "Learn more", staticColor: "white", variant: "primary", treatment: "outline" },
		},
		{
			name: "Link",
			values: {
				label: "Read the docs",
				href: "https://opensource.adobe.com/spectrum-css/",
				target: "_blank",
				variant: "primary",
			},
		},
	],
	mods: (metadata as { modifiers: string[] }).modifiers.filter((name) => name.startsWith("--mod-button-")),
	stage: (values) => (values.staticColor === "white" ? "dark" : values.staticColor === "black" ? "light" : "default"),
};
