import { defineDocs } from "../../docs/spec";

export const ratingDocs = defineDocs({
	id: "rating",
	tag: "Rating",
	importFrom: "simba/rating",
	spectrum: {
		package: "@spectrum-css/rating",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-rating--docs",
	},
	props: {
		value: { type: "number", default: 0, min: 0, max: 20, step: 1, group: "form" },
		max: { type: "number", default: 5, min: 1, max: 20, step: 1, group: "appearance" },
		label: { type: "string", default: "", example: "Rate this film", group: "content" },
		emphasized: { type: "boolean", default: false, group: "appearance" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "form" },
	},
	presets: [
		{ id: "default", values: { label: "Rate this film", value: 3 } },
		{ id: "emphasized", values: { label: "Rate this film", value: 4, emphasized: true } },
		{ id: "readOnly", values: { label: "Average score", value: 4, readOnly: true } },
		{ id: "outOfTen", values: { label: "Rate this film", value: 7, max: 10 } },
		{ id: "disabled", values: { label: "Rate this film", value: 2, disabled: true } },
	],
	binding: {
		code: ["def rated e", "\treview.stars = e.detail.value"],
		attribute: "@change=rated",
	},
	events: ["change"],
	mods: ["--mod-rating-icon-color-default", "--mod-rating-emphasized-icon-color-default"],
});
