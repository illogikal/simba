import { POPOVER_ALIGNMENTS, POPOVER_PLACEMENTS } from "simba/popover";
import { defineDocs, enumOptions } from "../../docs/spec";

export const popoverDocs = defineDocs({
	id: "popover",
	tag: "Popover",
	importFrom: "simba/popover",
	spectrum: {
		package: "@spectrum-css/popover",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-popover--docs",
	},
	props: {
		open: { type: "boolean", default: false, group: "state" },
		placement: {
			type: "enum",
			default: "bottom",
			group: "appearance",
			options: enumOptions(POPOVER_PLACEMENTS),
		},
		alignment: {
			type: "enum",
			default: "center",
			group: "appearance",
			options: enumOptions(POPOVER_ALIGNMENTS),
		},
		tip: { type: "boolean", default: false, group: "appearance" },
		card: { type: "boolean", default: true, group: "appearance" },
		gap: { type: "number", default: 4, group: "appearance", min: 0, max: 40 },
		matchWidth: { type: "boolean", default: false, group: "appearance" },
		minWidth: { type: "boolean", default: false, group: "appearance" },
		dismissable: { type: "boolean", default: true, group: "state" },
		label: { type: "string", default: "", example: "About this field", group: "content" },
	},
	// No preset puts one up. A popover is in the top layer, so one left open here would sit
	// over the other previews on the page and take the presses meant for them — Modal and
	// Dialog leave theirs shut for the same reason. The demo's button opens it.
	presets: [
		{ id: "default", values: {} },
		{ id: "withTip", values: { tip: true } },
		{ id: "beside", values: { placement: "end", alignment: "start", tip: true } },
		{ id: "above", values: { placement: "top" } },
	],
	sample: {
		children: () => ['<p> "Anything at all goes in here."'],
	},
	// `anchor` takes an element rather than a value, so it cannot be a prop the playground
	// edits — it is shown here instead, where the generated code can carry it.
	binding: {
		code: [
			"# `anchor` is what it hangs off: give the trigger in your own markup a ref,",
			"# as in `Button$trigger`, and pass `anchor=$trigger` below.",
			"",
			"def dismissed",
			"\t# Escape, a press outside or Tab: put focus back where it came from",
			"\t$trigger.focus!",
		],
		attribute: "@dismiss=dismissed",
	},
	events: ["open", "dismiss"],
	slots: ["default"],
	mods: ["--mod-popover-background-color", "--mod-popover-border-color", "--mod-popover-corner-radius"],
});
