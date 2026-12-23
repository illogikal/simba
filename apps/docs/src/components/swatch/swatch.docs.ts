import { SWATCH_BORDERS, SWATCH_ROUNDING, SWATCH_SHAPES, SWATCH_SIZES } from "simba/swatch";
import { defineDocs, enumOptions } from "../../docs/spec";

export const swatchDocs = defineDocs({
	id: "swatch",
	tag: "Swatch",
	importFrom: "simba/swatch",
	spectrum: {
		package: "@spectrum-css/swatch",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-swatch--docs",
	},
	props: {
		color: { type: "color", default: "", example: "#4bcf7f", group: "content" },
		image: { type: "string", default: "", group: "content" },
		label: { type: "string", default: "", example: "Celery", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(SWATCH_SIZES) },
		shape: { type: "enum", default: "square", group: "appearance", options: enumOptions(SWATCH_SHAPES) },
		rounding: {
			type: "enum",
			default: "default",
			group: "appearance",
			options: enumOptions(SWATCH_ROUNDING, { default: "corners", full: "circular" }),
		},
		border: { type: "enum", default: "default", group: "appearance", options: enumOptions(SWATCH_BORDERS) },
		selected: { type: "boolean", default: false, group: "state" },
		nothing: { type: "boolean", default: false, group: "state" },
		mixed: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		value: { type: "string", default: "", group: "content" },
	},
	presets: [
		{ id: "default", values: { color: "#4bcf7f", label: "Celery" } },
		{ id: "selected", values: { color: "#4bcf7f", label: "Celery", selected: true } },
		{ id: "rectangle", values: { color: "#0af", label: "Cerulean", shape: "rectangle", size: "L" } },
		{ id: "round", values: { color: "#f50", label: "Flame", rounding: "full" } },
		{ id: "lightBorder", values: { color: "#1b1b1b", label: "Ink", border: "light" } },
		{ id: "nothing", values: { nothing: true, label: "No fill" } },
		{ id: "mixed", values: { mixed: true } },
		{ id: "disabled", values: { color: "#4bcf7f", label: "Celery", disabled: true } },
	],
	slots: [],
	binding: {
		code: ["def pick value", "\tchosen = value"],
		attribute: "@click=(do pick($1.detail.value))",
	},
	events: ["click"],
	mods: ["--mod-swatch-border-color", "--mod-swatch-border-radius"],
});
