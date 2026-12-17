import { CYCLE_BUTTON_SIZES, CYCLE_BUTTON_TREATMENTS, CYCLE_BUTTON_VARIANTS } from "simba/cycle-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const cycleButtonDocs = defineDocs({
	id: "cycle-button",
	tag: "CycleButton",
	importFrom: "simba/cycle-button",
	props: {
		states: { type: "string", default: "on,off", group: "content" },
		icons: { type: "string", default: "Checkmark,Close", group: "icon" },
		labels: { type: "string", default: "", example: "Done,Not done", group: "content" },
		index: { type: "number", default: 0, min: 0, max: 8, step: 1, group: "state" },
		indeterminate: { type: "boolean", default: false, group: "state" },
		variant: { type: "enum", default: "neutral", group: "appearance", options: enumOptions(CYCLE_BUTTON_VARIANTS) },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(CYCLE_BUTTON_SIZES) },
		treatment: {
			type: "enum",
			default: "quiet",
			group: "appearance",
			options: enumOptions(CYCLE_BUTTON_TREATMENTS),
		},
		emphasized: { type: "boolean", default: false, group: "appearance" },
		hideLabel: { type: "boolean", default: true, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	events: ["change"],
	presets: [
		{ id: "default", values: {} },
		{ id: "play", values: { states: "play,pause", icons: "Play,Pause", labels: "Play,Pause" } },
		{
			id: "views",
			values: { states: "grid,list,fluid", icons: "ViewGrid,ViewList,ViewGridFluid", hideLabel: false },
		},
		{ id: "emphasized", values: { treatment: "standard", emphasized: true } },
		{
			id: "colored",
			values: { states: "done,todo", icons: "Checkmark,Close", variant: "colored", treatment: "standard" },
		},
		{
			id: "coloredQuiet",
			values: {
				states: "done,todo",
				icons: "Checkmark,Close",
				labels: "Done,Not done",
				variant: "colored",
				hideLabel: false,
			},
		},
		{ id: "mixed", values: { states: "on,off", indeterminate: true, variant: "colored", treatment: "standard" } },
	],
	mods: ["--mod-cycle-button-animation-duration", "--mod-cycle-button-dash-size"],
});
