import {
	ACTION_BUTTON_LOOKS,
	ACTION_BUTTON_POPUPS,
	ACTION_BUTTON_SIZES,
	ACTION_BUTTON_STATIC,
	ACTION_BUTTON_VARIANTS,
} from "simba/action-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const actionButtonDocs = defineDocs({
	id: "action-button",
	tag: "ActionButton",
	importFrom: "simba/action-button",
	spectrum: {
		package: "@spectrum-css/actionbutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-action-button--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Edit", group: "content" },
		icon: { type: "icon", default: "", group: "content" },
		hideLabel: { type: "boolean", default: false, group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(ACTION_BUTTON_SIZES) },
		variant: {
			type: "enum",
			default: "neutral",
			group: "appearance",
			options: enumOptions(ACTION_BUTTON_VARIANTS),
		},
		look: { type: "enum", default: "fill", group: "appearance", options: enumOptions(ACTION_BUTTON_LOOKS) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		static: { type: "enum", default: "none", group: "appearance", options: enumOptions(ACTION_BUTTON_STATIC) },
		selected: { type: "boolean", default: false, group: "state" },
		hold: { type: "boolean", default: false, group: "state" },
		toggles: { type: "boolean", default: true, group: "accessibility" },
		controls: { type: "string", default: "", group: "accessibility" },
		hasPopup: {
			type: "enum",
			default: "none",
			group: "accessibility",
			options: enumOptions(ACTION_BUTTON_POPUPS, "raw"),
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
		item: {
			type: "boolean",
			default: false,
			group: "appearance",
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
	},
	presets: [
		{ id: "default", values: { label: "Edit", icon: "Edit" } },
		{ id: "iconOnly", values: { label: "Edit", icon: "Edit", hideLabel: true } },
		{ id: "selected", values: { label: "Favourite", icon: "Star", selected: true } },
		{ id: "emphasized", values: { label: "Favourite", icon: "Star", selected: true, emphasized: true } },
		{ id: "quiet", values: { label: "Delete", icon: "Delete", hideLabel: true, quiet: true } },
		{ id: "hold", values: { label: "Add", icon: "Add", hideLabel: true, hold: true } },
		{ id: "disabled", values: { label: "Edit", icon: "Edit", disabled: true } },
		{ id: "variants", values: { label: "Delete", icon: "Delete", variant: "danger" } },
		{ id: "outline", values: { label: "Publish", icon: "Checkmark", variant: "success", look: "outline" } },
		{ id: "saving", values: { label: "Save", icon: "SaveFloppy", successLabel: "Saved" } },
		{ id: "failing", values: { label: "Save", icon: "SaveFloppy", successLabel: "Saved", errorLabel: "Failed" } },
	],
});
