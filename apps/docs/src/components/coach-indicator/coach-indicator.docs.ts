import { COACH_INDICATOR_VARIANTS } from "simba/coach-indicator";
import { defineDocs, enumOptions } from "../../docs/spec";

export const coachIndicatorDocs = defineDocs({
	id: "coach-indicator",
	tag: "CoachIndicator",
	importFrom: "simba/coach-indicator",
	spectrum: {
		package: "@spectrum-css/coachindicator",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-coach-indicator--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		variant: { type: "enum", default: "standard", group: "appearance", options: enumOptions(COACH_INDICATOR_VARIANTS) },
		quiet: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "New: filters", group: "accessibility" },
	},
	presets: [
		{ id: "ownColor", values: { ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: {} },
		{ id: "quiet", values: { quiet: true } },
		{ id: "danger", values: { variant: "danger" } },
		{ id: "light", values: { variant: "light" } },
	],
	slots: [],
	mods: [],
});
