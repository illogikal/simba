import { SLIDER_SIZES } from "simba/slider";
import { defineDocs, enumOptions } from "../../docs/spec";

export const sliderDocs = defineDocs({
	id: "slider",
	tag: "Slider",
	importFrom: "simba/slider",
	spectrum: {
		package: "@spectrum-css/slider",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-slider--docs",
	},
	props: {
		value: { type: "number", default: 50, min: -100, max: 200, step: 1, group: "form" },
		secondValue: { type: "number", default: 75, min: -100, max: 200, step: 1, group: "form" },
		min: { type: "number", default: 0, min: -100, max: 100, step: 1, group: "form" },
		max: { type: "number", default: 100, min: 0, max: 200, step: 1, group: "form" },
		step: { type: "number", default: 1, min: 0, max: 25, step: 0.05, group: "form" },
		range: { type: "boolean", default: false, group: "appearance" },
		ramp: { type: "boolean", default: false, group: "appearance" },
		filled: { type: "boolean", default: false, group: "appearance" },
		fillFrom: { type: "number", default: 0, min: -100, max: 200, step: 1, group: "appearance" },
		fillColor: { type: "string", default: "", group: "appearance" },
		label: { type: "string", default: "", example: "Volume", group: "content" },
		showValue: { type: "boolean", default: true, group: "content" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		ticks: { type: "number", default: 0, min: 0, max: 11, step: 1, group: "appearance" },
		tickLabels: { type: "string", default: "", example: "Low, , , , High", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(SLIDER_SIZES) },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "form" },
	},
	presets: [
		{ id: "default", values: { label: "Volume", value: 30 } },
		{ id: "filled", values: { label: "Volume", value: 30, filled: true } },
		{ id: "fillColor", values: { label: "Heat", value: 60, filled: true, fillColor: "var(--spectrum-red-800)" } },
		{ id: "fromMiddle", values: { label: "Balance", value: 20, min: -50, max: 50, filled: true, fillFrom: 0 } },
		{ id: "range", values: { label: "Price", range: true, value: 20, secondValue: 80, step: 5 } },
		{ id: "ramp", values: { label: "Softness", ramp: true, min: 0, max: 1, step: 0.05, value: 0.4, showValue: false } },
		{ id: "ticks", values: { label: "Rating", ticks: 5, step: 25, value: 50, tickLabels: "Low, , , , High" } },
		{ id: "sideLabel", values: { label: "Volume", value: 30, sideLabel: true } },
		{ id: "disabled", values: { label: "Volume", value: 30, disabled: true } },
	],
	binding: {
		code: ["def changed e", "\tmixer.volume = e.detail.value"],
		attribute: "@change=changed",
	},
	events: ["input", "change"],
});
