import { LOADING_PLACEMENTS, LOADING_SIZES } from "simba/loading";
import { defineDocs, enumOptions } from "../../docs/spec";

export const loadingDocs = defineDocs({
	id: "loading",
	tag: "Loading",
	importFrom: "simba/loading",
	props: {
		active: {
			type: "boolean",
			default: true,
			group: "state",
		},
		placement: {
			type: "enum",
			default: "inline",
			group: "appearance",
			options: enumOptions(LOADING_PLACEMENTS),
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(LOADING_SIZES),
		},
		label: {
			type: "string",
			default: "Loading…",
			group: "content",
		},
		showLabel: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		icon: {
			type: "string",
			default: "",
			group: "content",
		},
		delay: {
			type: "number",
			default: 0,
			min: 0,
			max: 2000,
			step: 50,
			group: "state",
		},
		value: {
			type: "number",
			default: null,
			min: 0,
			max: 100,
			step: 1,
			group: "state",
		},
		current: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "unknownLength", values: { value: null, showLabel: true } },
		{ id: "partWayThrough", values: { value: 60 } },
		{ id: "inAPanel", values: { placement: "center", showLabel: true } },
		{ id: "overAPanel", values: { placement: "fill" } },
		{ id: "anIcon", values: { icon: "Refresh", size: "L" } },
		{ id: "delayed", values: { delay: 400 } },
	],
	mods: ["--mod-loading-scrim-color"],
});
