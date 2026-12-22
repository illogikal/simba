import { SWITCH_SIZES } from "simba/switch";
import { defineDocs, enumOptions } from "../../docs/spec";

export const switchDocs = defineDocs({
	id: "switch",
	tag: "Switch",
	importFrom: "simba/switch",
	spectrum: {
		package: "@spectrum-css/switch",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-switch--docs",
	},
	props: {
		label: { type: "string", default: "", example: "Wi-Fi", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(SWITCH_SIZES) },
		checked: { type: "boolean", default: false, group: "state" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		labelFirst: { type: "boolean", default: false, group: "appearance" },
		name: { type: "string", default: "", group: "content" },
		value: { type: "string", default: "on", example: "on", group: "content" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		helpText: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: { label: "Wi-Fi" } },
		{ id: "on", values: { label: "Wi-Fi", checked: true, emphasized: true } },
		{ id: "settingsRow", values: { label: "Aeroplane mode", labelFirst: true, fullWidth: true } },
		{ id: "readOnly", values: { label: "Managed by your organisation", checked: true, readOnly: true } },
		{ id: "disabled", values: { label: "Wi-Fi", disabled: true, checked: true } },
	],
	slots: [],
	binding: {
		code: ["def flick on", "\tsettings.wifi = on"],
		attribute: "@change=(do flick($1.detail.checked))",
	},
	events: ["change"],
	mods: ["--mod-switch-background-color-selected", "--mod-switch-handle-size"],
});
