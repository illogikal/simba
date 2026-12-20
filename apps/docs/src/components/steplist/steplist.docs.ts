import { defineDocs } from "../../docs/spec";

const STEPS = "Choose a plan,Details,Pay,Done";

export const steplistDocs = defineDocs({
	id: "steplist",
	tag: "Steplist",
	importFrom: "simba/steplist",
	spectrum: {
		package: "@spectrum-css/steplist",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-steplist--docs",
	},
	props: {
		steps: { type: "string", default: "", example: STEPS, group: "content" },
		at: { type: "number", default: 0, min: 0, max: 10, step: 1, group: "state" },
		showLabels: { type: "boolean", default: true, group: "appearance" },
		interactive: { type: "boolean", default: false, group: "state" },
		small: { type: "boolean", default: false, group: "appearance" },
		tooltip: { type: "boolean", default: false, group: "appearance" },
		label: { type: "string", default: "", example: "Checkout", group: "content" },
	},
	presets: [
		{ id: "default", values: { steps: STEPS, at: 1, label: "Checkout" } },
		{ id: "interactive", values: { steps: STEPS, at: 2, interactive: true, label: "Checkout" } },
		{ id: "markersOnly", values: { steps: STEPS, at: 1, showLabels: false, tooltip: true, label: "Checkout" } },
		{ id: "small", values: { steps: STEPS, at: 3, small: true, showLabels: false, label: "Checkout" } },
	],
	binding: {
		code: ["def moved e", "\tform.step = e.detail.at"],
		attribute: "@change=moved",
	},
	events: ["change"],
	mods: ["--mod-steplist-marker-color", "--mod-steplist-segment-color", "--mod-steplist-label-color"],
});
