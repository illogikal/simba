import { TABS_ORIENTATIONS, TABS_SIZES } from "simba/tabs";
import { defineDocs, enumOptions } from "../../docs/spec";

export const tabsDocs = defineDocs({
	id: "tabs",
	tag: "Tabs",
	importFrom: "simba/tabs",
	spectrum: {
		package: "@spectrum-css/tabs",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-tabs--docs",
	},
	props: {
		// no `example`: an example is where the playground starts, and a strip that opens on
		// its second tab for no reason is a strip whose first tab looks broken
		selected: { type: "string", default: "", group: "state" },
		orientation: {
			type: "enum",
			default: "horizontal",
			group: "appearance",
			options: enumOptions(TABS_ORIENTATIONS),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(TABS_SIZES),
		},
		quiet: { type: "boolean", default: false, group: "appearance" },
		compact: { type: "boolean", default: false, group: "appearance" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "Report", group: "content" },
		followFocus: { type: "boolean", default: false, group: "behaviour" },
	},
	presets: [
		{ id: "default", values: { label: "Report" } },
		{ id: "emphasized", values: { label: "Report", emphasized: true } },
		{ id: "quiet", values: { label: "Report", quiet: true } },
		{ id: "vertical", values: { label: "Report", orientation: "vertical" } },
		{ id: "compact", values: { label: "Report", compact: true } },
	],
	events: ["change"],
	slots: ["default"],
	sample: {
		imports: ["import { Tab, Tabs } from 'simba/tabs'"],
		children: [
			"<Tab value='overview'> \"Overview\"",
			"<Tab value='usage'> \"Usage\"",
			"<Tab value='billing' disabled> \"Billing\"",
		],
	},
	mods: [
		"--mod-tabs-selection-indicator-color",
		"--mod-tabs-divider-size",
		"--mod-tabs-item-horizontal-spacing",
		"--mod-tabs-animation-duration",
	],
});
