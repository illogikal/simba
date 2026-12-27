// The words the docs site shows for <button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Button",
	description:
		"Buttons let people take an action or navigate. Use one accent button for the most important action in a view, and primary or secondary buttons for the rest.",
	props: {
		uiIcon: {
			description:
				"A Spectrum UI icon drawn inline — a chevron, a cross — rather than a workflow icon fetched by name. The two sets are separate: `icon` cannot draw one of these.",
		},
		label: {
			description:
				'Text of the button. Written as the tag\'s content (`<Button> "Save"`) or as `label=`. With `hideLabel`, it becomes the accessible name.',
		},
		icon: {
			description: "Name of a Spectrum workflow icon (`Edit`, `Delete`, `Add` …) shown before the label.",
			placeholder: "e.g. Edit",
		},
		iconAfter: {
			description: "Show the icon after the label instead of before it.",
		},
		hideLabel: {
			description: "Icon-only button. Keep a `label` so screen readers can name it.",
		},
		variant: {
			description: "Visual weight and meaning of the action.",
		},
		treatment: {
			description: "Filled or outlined.",
		},
		size: {
			description: "Size of the button.",
		},
		noWrap: {
			description: "Keep the label on one line and truncate it with an ellipsis.",
		},
		fullWidth: {
			description: "Fills the width of its container, for forms, dialogs and narrow screens.",
		},
		disabled: {
			description: "Not interactive. Clicks never reach your handlers.",
		},
		pending: {
			description:
				"Shows a progress circle next to the label, in the button's own colors, slightly faded. The button stays focusable but swallows clicks.",
		},
		href: {
			description: "Renders an `<a>` styled as a button.",
			placeholder: "https://…",
		},
		target: {
			description: 'Link target. `_blank` also sets `rel="noopener noreferrer"`.',
			placeholder: "_blank",
		},
		type: {
			description:
				"Native button type, for buttons inside forms. Don't combine `submit` with `action=`: one click would submit the form and run the action, so the work runs twice (the Button warns in development).",
		},
		pendingLabel: {
			description: "Word read after the label while pending (“Save pending”). Set it to translate it.",
		},
		succeeded: {
			description:
				"Shows success: the success variant, a checkmark and `successLabel`. Set by `action=` after the action finishes, or set it yourself.",
		},
		successLabel: {
			description: "Label shown on success (“Saved”). Empty keeps the label.",
		},
		successDuration: {
			description: "How long success shows, in milliseconds. 0 keeps it until the next click.",
		},
		failed: {
			description:
				"Shows the error: the danger variant, an alert icon and `errorLabel`. Set by `action=` when the action fails or times out, or set it yourself.",
		},
		errorLabel: {
			description: "Label shown on an error (“Failed”). Empty keeps the label.",
		},
		errorDuration: {
			description: "How long the error shows, in milliseconds. 0 keeps it until the next click.",
		},
		timeout: {
			description: "Milliseconds `action=` waits before it gives up with a TimeoutError. 0 waits as long as it takes.",
		},
		warned: {
			description:
				"Shows the warning: the warning variant, an alert icon and `warningLabel`. Set by `action=` when the action resolves with `{ warning }`, or set it yourself.",
		},
		warningLabel: {
			description: "Label shown for a warning (“Partly sent”). Empty keeps the label.",
		},
		retries: {
			description: "How many more times `action=` tries after a retryable error (network or 5xx).",
		},
		retryDelay: {
			description: "Milliseconds before the first retry; each later retry waits twice as long.",
		},
		slowAfter: {
			description: "Milliseconds pending before the button says `slowLabel`. 0 never does.",
		},
		slowLabel: {
			description: "Label while it's slow (“Still sending…”). Empty keeps the label.",
		},
		slow: {
			description: "Pending for longer than `slowAfter`: shows `slowLabel`. Set by the button itself.",
		},
		waitSeconds: {
			description: "Seconds the button stays locked after a rate limit (an error with `retryAfter`), counting down.",
		},
		waitLabel: {
			description:
				"Label while locked; `{seconds}` is the countdown (“Try again in {seconds} s”). Empty keeps the label.",
		},
	},
	slots: {
		default: "The label. Replaces `label` when given.",
	},
	events: {
		click: "Native click on the button. Not sent while `disabled` or `pending`.",
	},
	presets: {
		default: "Default",
		savePrimaryAction: "Save (primary action)",
		cancel: "Cancel",
		delete: "Delete",
		iconOnly: "Icon only",
		publish: "Publish (success)",
		saving: "Saving…",
		saveWithFeedback: "Save with feedback (click it)",
		overAnImage: "Over an image",
		link: "Link",
	},
};
