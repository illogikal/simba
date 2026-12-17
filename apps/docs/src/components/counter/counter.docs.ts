import { COUNTER_FORMATS } from "simba/counter";
import { defineDocs, enumOptions } from "../../docs/spec";

export const counterDocs = defineDocs({
	id: "counter",
	tag: "Counter",
	importFrom: "simba/counter",
	props: {
		value: { type: "number", default: 0, example: 45231.89, group: "content" },
		from: { type: "number", default: 0, group: "content" },
		shown: { type: "number", default: 0, group: "state", hidden: true },
		duration: { type: "number", default: 1200, min: 0, max: 10000, step: 100, group: "state" },
		decimals: { type: "number", default: 0, example: 2, min: 0, max: 6, step: 1, group: "appearance" },
		format: { type: "enum", default: "decimal", group: "appearance", options: enumOptions(COUNTER_FORMATS) },
		currency: { type: "string", default: "USD", group: "appearance" },
		locale: { type: "string", default: "", group: "appearance" },
		prefix: { type: "string", default: "", group: "content" },
		suffix: { type: "string", default: "", group: "content" },
		counting: { type: "boolean", default: false, group: "state", hidden: true },
	},
	events: ["complete"],
	presets: [
		{ id: "default", values: { value: 45231.89, decimals: 2 } },
		{ id: "money", values: { value: 45231.89, decimals: 2, format: "currency", currency: "USD" } },
		{ id: "compact", values: { value: 1284000, format: "compact", decimals: 1 } },
		{ id: "slow", values: { value: 573, duration: 4000, suffix: " orders" } },
	],
	mods: [],
});
