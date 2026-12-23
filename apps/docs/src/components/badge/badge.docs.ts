import { BADGE_COLOR_VARIANTS, BADGE_FIXED, BADGE_SEMANTIC_VARIANTS, BADGE_SIZES } from "simba/badge";
import { defineDocs, enumOptions } from "../../docs/spec";

export const badgeDocs = defineDocs({
	id: "badge",
	tag: "Badge",
	importFrom: "simba/badge",
	spectrum: {
		package: "@spectrum-css/badge",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-badge--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		label: {
			type: "string",
			default: "",
			example: "Badge",
			group: "content",
		},
		variant: {
			type: "enum",
			default: "neutral",
			group: "appearance",
			options: [...enumOptions(BADGE_SEMANTIC_VARIANTS), ...enumOptions(BADGE_COLOR_VARIANTS)],
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(BADGE_SIZES),
		},
		icon: {
			type: "icon",
			default: "",
			group: "content",
		},
		hideLabel: {
			type: "boolean",
			default: false,
			group: "content",
		},
		fixed: {
			type: "enum",
			default: "none",
			group: "appearance",
			options: enumOptions(BADGE_FIXED),
		},
	},
	presets: [
		{ id: "ownColor", values: { label: "Marketing", ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: { label: "Draft" } },
		{ id: "shipped", values: { label: "Shipped", variant: "positive", icon: "Checkmark" } },
		{ id: "failed", values: { label: "Failed", variant: "negative", icon: "AlertTriangle" } },
		{ id: "notice", values: { label: "Review needed", variant: "notice", icon: "InfoCircle" } },
		{ id: "category", values: { label: "Marketing", variant: "purple" } },
		{ id: "large", values: { label: "Accent", variant: "accent", size: "L" } },
		{
			id: "iconOnly",
			values: { label: "Needs attention", icon: "AlertTriangle", hideLabel: true, variant: "negative" },
		},
	],
	mods: [],
});
