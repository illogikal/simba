import metadata from "@spectrum-css/button/metadata.json";
import { BUTTON_SIZES, BUTTON_TREATMENTS, BUTTON_TYPES, BUTTON_VARIANTS } from "simba/button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const buttonDocs = defineDocs({
	id: "button",
	tag: "Button",
	importFrom: "simba/button",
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
		noWrap: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		fullWidth: {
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
		succeeded: {
			type: "boolean",
			default: false,
			group: "state",
		},
		successLabel: {
			type: "string",
			default: "",
			group: "state",
		},
		successDuration: {
			type: "number",
			default: 2000,
			group: "state",
		},
		failed: {
			type: "boolean",
			default: false,
			group: "state",
		},
		errorLabel: {
			type: "string",
			default: "",
			group: "state",
		},
		errorDuration: {
			type: "number",
			default: 3000,
			group: "state",
		},
		timeout: {
			type: "number",
			default: 0,
			group: "state",
		},
		warned: {
			type: "boolean",
			default: false,
			group: "state",
		},
		warningLabel: {
			type: "string",
			default: "",
			group: "state",
		},
		retries: {
			type: "number",
			default: 0,
			group: "state",
		},
		retryDelay: {
			type: "number",
			default: 1000,
			group: "state",
		},
		slowAfter: {
			type: "number",
			default: 0,
			group: "state",
		},
		slowLabel: {
			type: "string",
			default: "",
			group: "state",
		},
		slow: {
			type: "boolean",
			default: false,
			group: "state",
		},
		waitSeconds: {
			type: "number",
			default: 0,
			group: "state",
		},
		waitLabel: {
			type: "string",
			default: "",
			group: "state",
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
		{ id: "delete", values: { label: "Delete", variant: "danger", icon: "Delete" } },
		{ id: "iconOnly", values: { label: "Edit", icon: "Edit", hideLabel: true, variant: "secondary" } },
		{ id: "publish", values: { label: "Publish", variant: "success" } },
		{ id: "saving", values: { label: "Saving", pending: true } },
		{ id: "saveWithFeedback", values: { label: "Save", successLabel: "Saved" } },
		{
			id: "overAnImage",
			values: { label: "Learn more", variant: "light", treatment: "outline" },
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
	stage: (values) => (values.variant === "light" ? "dark" : values.variant === "dark" ? "light" : "default"),
});
