import { QUICK_ACTIONS_PLACEMENTS } from "simba/quick-actions";
import { defineDocs, enumOptions } from "../../docs/spec";

export const quickActionsDocs = defineDocs({
	id: "quick-actions",
	tag: "QuickActions",
	importFrom: "simba/quick-actions",
	// Spectrum's own package for this one is from before its tokens, so the bar is drawn from
	// simba's: there is no `spectrum.package` to point at.
	props: {
		open: { type: "boolean", default: false, group: "state" },
		onHover: { type: "boolean", default: true, group: "state" },
		placement: {
			type: "enum",
			default: "top-end",
			group: "appearance",
			options: enumOptions(QUICK_ACTIONS_PLACEMENTS),
		},
		label: { type: "string", default: "Quick actions", example: "Quick actions", group: "content" },
		overlay: { type: "boolean", default: false, group: "appearance" },
		disabled: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "bottomStart", values: { placement: "bottom-start" } },
		{ id: "overlay", values: { overlay: true, open: true } },
		{ id: "always", values: { onHover: false, open: true } },
	],
	sample: {
		imports: ["import { ActionButton } from 'simba/action-button'"],
		children: [
			"<ActionButton icon='Edit' label='Edit' hideLabel quiet>",
			"<ActionButton icon='Delete' label='Delete' hideLabel quiet>",
		],
	},
	events: [],
	slots: ["default"],
	mods: ["--mod-quick-actions-background-color", "--mod-quick-actions-overlay-color"],
});
