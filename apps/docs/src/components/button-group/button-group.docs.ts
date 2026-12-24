import { BUTTON_GROUP_ALIGNMENTS, BUTTON_GROUP_SIZES } from "simba/button-group";
import { defineDocs, enumOptions } from "../../docs/spec";

export const buttonGroupDocs = defineDocs({
	id: "button-group",
	tag: "ButtonGroup",
	importFrom: "simba/button-group",
	spectrum: {
		package: "@spectrum-css/buttongroup",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-button-group--docs",
	},
	props: {
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(BUTTON_GROUP_SIZES) },
		vertical: { type: "boolean", default: false, group: "appearance" },
		alignment: { type: "enum", default: "start", group: "appearance", options: enumOptions(BUTTON_GROUP_ALIGNMENTS) },
		label: { type: "string", default: "", example: "Form actions", group: "accessibility" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "vertical", values: { vertical: true } },
		{ id: "end", values: { alignment: "end" } },
		{ id: "compact", values: { size: "S" } },
		{ id: "large", values: { size: "L" } },
	],
	slots: ["default"],
	sample: {
		imports: ["import { Button } from 'simba/button'"],
		children: ["<Button variant='accent' label='Save'>", "<Button treatment='outline' label='Cancel'>"],
	},
});
