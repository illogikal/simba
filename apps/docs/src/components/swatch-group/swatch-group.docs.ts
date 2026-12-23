import { SWATCH_BORDERS, SWATCH_ROUNDING } from "simba/swatch";
import { SWATCH_GROUP_DENSITY, SWATCH_GROUP_SELECTION, SWATCH_GROUP_SIZES } from "simba/swatch-group";
import { defineDocs, enumOptions } from "../../docs/spec";

export const swatchGroupDocs = defineDocs({
	id: "swatch-group",
	tag: "SwatchGroup",
	importFrom: "simba/swatch-group",
	spectrum: {
		package: "@spectrum-css/swatchgroup",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-swatch-group--docs",
	},
	props: {
		colors: { type: "colorList", default: "", example: "#4bcf7f, #0af, #f50, #1b1b1b", group: "content" },
		label: { type: "string", default: "", example: "Brand colors", group: "content" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(SWATCH_GROUP_SIZES) },
		density: {
			type: "enum",
			default: "regular",
			group: "appearance",
			options: enumOptions(SWATCH_GROUP_DENSITY),
		},
		selection: {
			type: "enum",
			default: "single",
			group: "behaviour",
			options: enumOptions(SWATCH_GROUP_SELECTION),
		},
		selected: { type: "colorList", default: "", group: "state" },
		border: { type: "enum", default: "default", group: "appearance", options: enumOptions(SWATCH_BORDERS) },
		rounding: {
			type: "enum",
			default: "default",
			group: "appearance",
			options: enumOptions(SWATCH_ROUNDING, { default: "corners", full: "circular" }),
		},
		disabled: { type: "boolean", default: false, group: "state" },
		active: { type: "number", default: 0, min: 0, max: 20, step: 1, group: "state", hidden: true },
	},
	presets: [
		{ id: "default", values: { label: "Brand colors", colors: "#4bcf7f, #0af, #f50, #1b1b1b" } },
		{
			id: "picked",
			values: { label: "Brand colors", colors: "#4bcf7f, #0af, #f50, #1b1b1b", selected: "#0af" },
		},
		{
			id: "compact",
			values: {
				label: "Palette",
				colors: "#4bcf7f, #0af, #f50, #1b1b1b, #fc0, #d73220",
				density: "compact",
				border: "none",
			},
		},
		{
			id: "several",
			values: {
				label: "Brand colors",
				colors: "#4bcf7f, #0af, #f50, #1b1b1b",
				selection: "multiple",
				selected: "#4bcf7f,#f50",
			},
		},
		{ id: "round", values: { label: "Palette", colors: "#4bcf7f, #0af, #f50", rounding: "full", size: "L" } },
		{ id: "disabled", values: { label: "Palette", colors: "#4bcf7f, #0af, #f50", disabled: true } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { Swatch } from 'simba/swatch'"],
		children: ["<Swatch color='#4bcf7f' label='Celery'>", "<Swatch color='#0af' label='Cerulean'>"],
	},
	binding: {
		code: ["def pick value", "\tbrand = value"],
		attribute: "@change=(do pick($1.detail.value))",
	},
	events: ["change"],
	mods: ["--mod-swatchgroup-spacing-regular", "--mod-swatchgroup-spacing-compact"],
});
