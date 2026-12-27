// The words the docs site shows for <action-button>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Action button",
	description:
		"Action buttons are the small buttons of toolbars and action groups. Unlike a button, one has a state of its own — selected or not — which suits “bold”, “list view”, “show grid”.",
	props: {
		controls: {
			description:
				"The id of what the button shows and hides. Set, selected is read out as expanded or collapsed rather than pressed.",
		},
		hasPopup: {
			description:
				"What the button opens, for screen readers (`aria-haspopup`): `menu`, `listbox`, `tree`, `grid` or `dialog`, or `true` for a menu. Nothing changes on screen; `hold` draws the corner mark.",
		},
		label: {
			description: "Text of the button. With `hideLabel`, it stays as the accessible name.",
		},
		icon: {
			description: "Name of a Spectrum workflow icon shown before the label.",
			placeholder: "e.g. Edit",
		},
		hideLabel: {
			description: "Icon-only button. Keep a `label` so screen readers can name it.",
		},
		size: {
			description: "Size of the button.",
		},
		quiet: {
			description: "Drops the background until the button is hovered.",
		},
		emphasized: {
			description: "Colors the selected state with the accent color instead of grey.",
		},
		static: {
			description:
				"Fixes the colors to white or black, for a button over a photo or a colored banner where the theme's own colors would disappear.",
		},
		variant: {
			description:
				"Color and meaning, the same set the Button has. `neutral` is Spectrum's own action button, which is what one looks like in a toolbar.",
		},
		look: {
			description: "Filled or outlined, as on the Button. Separate from `treatment`, which makes the button quiet.",
		},
		pending: {
			description:
				"Shows a progress circle next to the label, in the button's own colors, slightly faded. The button stays focusable but swallows clicks.",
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
		selected: {
			description: "Whether the button is pressed. Reported as `aria-pressed`.",
		},
		disabled: {
			description: "Stops the button working and dims it.",
		},
		hold: {
			description:
				"Shows the corner mark that says there is more behind a press and hold, for a button that opens a menu.",
		},
		item: {
			description:
				"Marks the button as one item of an `<ActionGroup>`, which is what lets the group shape and space it.",
		},
		toggles: {
			description:
				"Whether the button is a toggle. Off for a button that triggers something instead of staying pressed, which also drops `aria-pressed`.",
		},
	},
	presets: {
		default: "Default",
		iconOnly: "Icon only",
		selected: "Selected",
		emphasized: "Emphasized",
		quiet: "Quiet",
		hold: "Hold",
		disabled: "Disabled",
		variants: "Danger",
		outline: "Outlined success",
		saving: "Saving",
		failing: "Saving, with an error",
	},
};
