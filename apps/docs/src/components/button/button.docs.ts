import metadata from "@spectrum-css/button/metadata.json";
import {
	BUTTON_SIZES,
	BUTTON_STATIC_COLORS,
	BUTTON_TREATMENTS,
	BUTTON_TYPES,
	BUTTON_VARIANTS,
} from "imba-spectrum-next/button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const buttonDocs = defineDocs({
	id: "button",
	tag: "Button",
	importFrom: "imba-spectrum-next/button",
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
			group: "content",
		},
		icon: {
			type: "icon",
			default: "",
			group: "content",
		},
		iconAfter: {
			type: "boolean",
			default: false,
			group: "content",
		},
		hideLabel: {
			type: "boolean",
			default: false,
			group: "content",
		},
		variant: {
			type: "enum",
			default: "accent",
			group: "appearance",
			options: enumOptions(BUTTON_VARIANTS),
		},
		treatment: {
			type: "enum",
			default: "fill",
			group: "appearance",
			options: enumOptions(BUTTON_TREATMENTS),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(BUTTON_SIZES),
		},
		staticColor: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(BUTTON_STATIC_COLORS),
		},
		noWrap: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
		pending: {
			type: "boolean",
			default: false,
			group: "state",
		},
		pendingLabel: {
			type: "string",
			default: "pending",
			group: "accessibility",
		},
		href: {
			type: "string",
			default: "",
			group: "link",
		},
		target: {
			type: "string",
			default: "",
			group: "link",
		},
		type: {
			type: "enum",
			default: "button",
			group: "form",
			options: enumOptions(BUTTON_TYPES, "raw"),
		},
	},
	slots: ["default"],
	events: ["click"],
	presets: [
		{ id: "default", values: {} },
		{ id: "savePrimaryAction", values: { label: "Save" } },
		{ id: "cancel", values: { label: "Cancel", variant: "secondary", treatment: "outline" } },
		{ id: "delete", values: { label: "Delete", variant: "negative", icon: "Delete" } },
		{ id: "iconOnly", values: { label: "Edit", icon: "Edit", hideLabel: true, variant: "secondary" } },
		{ id: "saving", values: { label: "Saving", pending: true } },
		{
			id: "overAnImage",
			values: { label: "Learn more", staticColor: "white", variant: "primary", treatment: "outline" },
		},
		{
			id: "link",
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
});
