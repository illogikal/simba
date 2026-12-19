import { LOGIC_OPERATORS } from "simba/logic-button";
import { defineDocs, enumOptions } from "../../docs/spec";

export const logicButtonDocs = defineDocs({
	id: "logic-button",
	tag: "LogicButton",
	importFrom: "simba/logic-button",
	spectrum: {
		package: "@spectrum-css/logicbutton",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-logic-button--docs",
	},
	props: {
		operator: { type: "enum", default: "and", group: "state", options: enumOptions(LOGIC_OPERATORS) },
		label: { type: "string", default: "", group: "content" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "or", values: { operator: "or" } },
		{ id: "readOnly", values: { readOnly: true } },
		{ id: "disabled", values: { disabled: true } },
	],
	events: ["change"],
	mods: [],
});
