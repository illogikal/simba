import { STATUS_LIGHT_SIZES, STATUS_LIGHT_VARIANTS } from "simba/status-light";
import { defineDocs, enumOptions } from "../../docs/spec";

export const statusLightDocs = defineDocs({
	id: "status-light",
	tag: "StatusLight",
	importFrom: "simba/status-light",
	spectrum: {
		package: "@spectrum-css/statuslight",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-status-light--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		label: { type: "string", default: "", example: "Running", content: true, group: "content" },
		variant: {
			type: "enum",
			default: "neutral",
			group: "appearance",
			options: enumOptions(STATUS_LIGHT_VARIANTS),
		},
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(STATUS_LIGHT_SIZES) },
		disabled: { type: "boolean", default: false, group: "state" },
		live: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "ownColor", values: { label: "Syncing", ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: { label: "Idle" } },
		{ id: "positive", values: { label: "Deployed", variant: "positive" } },
		{ id: "notice", values: { label: "Needs review", variant: "notice" } },
		{ id: "negative", values: { label: "Failed", variant: "negative" } },
		{ id: "color", values: { label: "Design", variant: "magenta" } },
		{ id: "disabled", values: { label: "Archived", disabled: true } },
	],
	slots: ["default"],
	mods: ["--mod-status-light-dot-color", "--mod-status-light-font-color", "--mod-status-light-dot-size"],
});
