import { MODAL_SIZES } from "simba/modal";
import { defineDocs, enumOptions } from "../../docs/spec";

export const modalDocs = defineDocs({
	id: "modal",
	tag: "Modal",
	importFrom: "simba/modal",
	spectrum: {
		package: "@spectrum-css/modal",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-modal--docs",
	},
	props: {
		open: { type: "boolean", default: false, group: "state" },
		size: { type: "enum", default: "M", group: "appearance", options: enumOptions(MODAL_SIZES) },
		label: { type: "string", default: "", example: "Pick a plan", group: "content" },
		dismissable: { type: "boolean", default: false, group: "state" },
		dismissOnEscape: { type: "boolean", default: true, group: "state" },
		responsive: { type: "boolean", default: false, group: "appearance" },
	},
	// No preset opens the box. A modal is a real <dialog> in the top layer, so one left open
	// here sits over every other preview on the page and takes the presses meant for them —
	// the Dialog's presets leave it shut for the same reason. The demo's button opens it, and
	// so does the `open` switch in the Options panel.
	presets: [
		{ id: "default", values: { label: "Pick a plan" } },
		{ id: "large", values: { size: "L", dismissable: true } },
		{ id: "fullscreen", values: { size: "fullscreen" } },
		{ id: "cannotEscape", values: { dismissOnEscape: false } },
	],
	sample: {
		children: () => ['<h2> "Pick a plan"', '<p> "Everything in Standard, plus the things you asked for."'],
	},
	events: ["close"],
	slots: ["default"],
	mods: ["--mod-modal-backdrop-color", "--mod-modal-background-color", "--mod-modal-corner-radius"],
});
