import { ALERT_BANNER_VARIANTS } from "simba/alert-banner";
import { defineDocs, enumOptions } from "../../docs/spec";

export const alertBannerDocs = defineDocs({
	id: "alert-banner",
	tag: "AlertBanner",
	importFrom: "simba/alert-banner",
	spectrum: {
		package: "@spectrum-css/alertbanner",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-alert-banner--docs",
	},
	props: {
		variant: { type: "enum", default: "neutral", group: "appearance", options: enumOptions(ALERT_BANNER_VARIANTS) },
		text: {
			type: "string",
			default: "",
			example: "A new version of the app is ready.",
			group: "content",
			content: true,
		},
		actionLabel: { type: "string", default: "", example: "Reload", group: "content" },
		dismissable: { type: "boolean", default: true, group: "behaviour" },
		closeLabel: { type: "string", default: "Close", group: "accessibility" },
		open: { type: "boolean", default: true, group: "state" },
	},
	presets: [
		{ id: "default", values: { text: "A new version of the app is ready.", actionLabel: "Reload" } },
		{ id: "info", values: { variant: "info", text: "Comments are read-only while we move servers.", actionLabel: "" } },
		{
			id: "positive",
			values: { variant: "positive", text: "You're back online. Your changes are saved.", actionLabel: "Review" },
		},
		{
			id: "warning",
			values: { variant: "warning", text: "Your session ends in 5 minutes.", actionLabel: "Stay signed in" },
		},
		{
			id: "negative",
			values: {
				variant: "negative",
				text: "You're offline. Changes will be saved when you reconnect.",
				actionLabel: "Retry",
			},
		},
		{
			id: "fixed",
			values: { variant: "warning", text: "Payments are paused for maintenance.", actionLabel: "", dismissable: false },
		},
	],
	slots: ["default"],
	events: ["action", "close"],
});
