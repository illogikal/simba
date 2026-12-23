import { METER_SIZES, METER_VARIANTS } from "simba/meter";
import { defineDocs, enumOptions } from "../../docs/spec";

export const meterDocs = defineDocs({
	id: "meter",
	tag: "Meter",
	importFrom: "simba/meter",
	spectrum: {
		package: "@spectrum-css/meter",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-meter--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		label: { type: "string", default: "", example: "Storage", content: true, group: "content" },
		value: { type: "number", default: 0, example: 64, min: 0, max: 100, step: 1, group: "state" },
		min: { type: "number", default: 0, group: "state" },
		max: { type: "number", default: 100, group: "state" },
		variant: { type: "enum", default: "informative", group: "appearance", options: enumOptions(METER_VARIANTS) },
		size: { type: "enum", default: "L", group: "appearance", options: enumOptions(METER_SIZES) },
		showValue: { type: "boolean", default: true, group: "appearance" },
		valueLabel: { type: "string", default: "", group: "content" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		staticWhite: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "ownColor", values: { value: 64, ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: {} },
		{ id: "gettingTight", values: { value: 88, variant: "notice", valueLabel: "17.6 of 20 GB" } },
		{ id: "full", values: { value: 100, variant: "negative", label: "Seats used", valueLabel: "20 of 20" } },
		{ id: "plenty", values: { value: 24, variant: "positive" } },
		{ id: "small", values: { size: "S", sideLabel: true } },
		{ id: "acrossTheRow", values: { label: "Storage", value: 72, sideLabel: true, fullWidth: true } },
	],
	slots: ["default"],
	mods: [],
});
