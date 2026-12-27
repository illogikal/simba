// The words the docs site shows for <toast>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Toast",
	description:
		"A short message that comes up over the page after something happened, such as “Saved” or “Upload failed”, and goes by itself. Put one ToastRegion in the page and call toast(); the clock stops while it is pointed at or focused. What the action does can be a function: onAction on the tag, or in toast(). It fades and slides in and out like a Popover.",
	props: {
		variant: {
			description: "Neutral, info, positive or negative.",
		},
		message: {
			description: "The message. Children replace it.",
		},
		actionLabel: {
			description: "One thing to do about it, as an outline button. A toast with one doesn't time out.",
		},
		dismissable: {
			description: "Its close button.",
		},
		timeout: {
			description:
				"How long it stays, in milliseconds, no less than 5000. 0 keeps it until it is closed. The playground starts at 0 so it stays put.",
		},
		closeLabel: {
			description: "What the close button is called for screen readers.",
		},
		open: {
			description: "Whether it is showing. It shuts when its time is up or it is closed.",
		},
		id: {
			description: "Which toast in a queue this is. The same id twice replaces the first.",
		},
	},
	presets: {
		default: "Default",
		info: "Info",
		positive: "Positive",
		negative: "Negative",
		long: "Long message",
		notDismissable: "Not dismissable",
	},
	events: {
		action: "Its button was pressed; the toast then shuts.",
		close: "It shut; the detail's reason is timeout, button or action.",
	},
	slots: {
		default: "The message, in place of message.",
	},
	demo: {
		show: "Show as a toast",
		region: "Notifications",
		calls: "What the functions were called with",
		none: "Press Undo, close a toast, or let one run out.",
	},
};
