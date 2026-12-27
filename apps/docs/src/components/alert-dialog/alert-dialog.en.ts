// The words the docs site shows for <alert-dialog>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Alert dialog",
	description:
		"A question or a warning the page waits on, such as “Delete 3 files?”, with a few words about it and up to three buttons. Escape cancels it; a press on the dimmed page does nothing. From code, confirm() asks and waits for the answer.",
	props: {
		variant: {
			description:
				"Spectrum's kind: confirmation (an accent button), information, warning and error (an outline button; warning and error with a mark), or destructive (a red button, and focus starts on Cancel).",
		},
		heading: {
			description: "The question, which names the dialog for screen readers.",
		},
		content: {
			description: "The words under the heading, which describe it for screen readers. Children replace them.",
		},
		primaryLabel: {
			description: "The answer the dialog asks for: last, and the most prominent.",
		},
		secondaryLabel: {
			description: "A second answer, before the primary one. Empty is none.",
		},
		cancelLabel: {
			description: "The way out without answering, first. Empty is none.",
		},
		dismissOnEscape: {
			description: "Escape cancels it. Off for one that must be answered with a button.",
		},
		open: {
			description: "Whether it is showing. Each button shuts it.",
		},
	},
	presets: {
		default: "Confirmation",
		information: "Information",
		warning: "Warning",
		error: "Error",
		destructive: "Destructive",
	},
	events: {
		primary: "The primary button was pressed.",
		secondary: "The secondary button was pressed.",
		cancel: "The cancel button or Escape was pressed.",
		close: "It shut; the detail's answer is primary, secondary or cancel.",
	},
	slots: {
		default: "The words under the heading, in place of content.",
	},
	demo: {
		open: "Open the dialog",
		ask: "Ask with confirm()",
		answer: "The answer:",
	},
};
