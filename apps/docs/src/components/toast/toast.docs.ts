import { TOAST_VARIANTS } from "simba/toast";
import { defineDocs, enumOptions } from "../../docs/spec";

export const toastDocs = defineDocs({
	id: "toast",
	tag: "Toast",
	importFrom: "simba/toast",
	spectrum: {
		package: "@spectrum-css/toast",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-toast--docs",
	},
	props: {
		variant: { type: "enum", default: "neutral", group: "appearance", options: enumOptions(TOAST_VARIANTS) },
		message: { type: "string", default: "", example: "Moved to the bin.", group: "content", content: true },
		actionLabel: { type: "string", default: "", example: "Undo", group: "content" },
		dismissable: { type: "boolean", default: true, group: "behaviour" },
		// the playground's toast stays until closed, so it can be looked at; `toast()` uses 5000
		timeout: { type: "number", default: 5000, example: 0, min: 0, max: 20000, step: 1000, group: "behaviour" },
		closeLabel: { type: "string", default: "Close", group: "accessibility" },
		open: { type: "boolean", default: true, group: "state" },
		id: { type: "string", default: "", group: "behaviour", hidden: true },
	},
	presets: [
		{ id: "default", values: { message: "Your file was uploaded.", actionLabel: "", timeout: 0 } },
		{ id: "info", values: { variant: "info", message: "A new version is ready.", actionLabel: "Update", timeout: 0 } },
		{ id: "positive", values: { variant: "positive", message: "Changes saved.", actionLabel: "", timeout: 0 } },
		{
			id: "negative",
			values: { variant: "negative", message: "The upload failed.", actionLabel: "Retry", timeout: 0 },
		},
		{
			id: "long",
			values: {
				variant: "info",
				message: "A new version is ready. Update now to get the latest fixes, or carry on and update later.",
				actionLabel: "Update",
				timeout: 0,
			},
		},
		{
			id: "notDismissable",
			values: { variant: "positive", message: "Copied", actionLabel: "", dismissable: false, timeout: 0 },
		},
	],
	slots: ["default"],
	events: ["action", "close"],
	// What the action does is a function of the page's own, handed to the tag, and so is what
	// happens when the toast has gone; the sample shows both, as `toast()` takes them too.
	binding: {
		code: [
			"def undo",
			"\trestore!  # put back what the toast was about",
			"",
			"def toastClosed reason",
			'\tconsole.log "the toast went: {reason}"  # timeout, button or action',
		],
		attribute: "onAction=(do undo!) onClose=(do(reason) toastClosed(reason))",
	},
});
