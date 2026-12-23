import { IN_LINE_ALERT_LIVE, IN_LINE_ALERT_VARIANTS } from "simba/in-line-alert";
import { defineDocs, enumOptions } from "../../docs/spec";

export const inLineAlertDocs = defineDocs({
	id: "in-line-alert",
	tag: "InLineAlert",
	importFrom: "simba/in-line-alert",
	spectrum: {
		package: "@spectrum-css/inlinealert",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-in-line-alert--docs",
	},
	props: {
		ownColor: {
			type: "color",
			default: "",
			group: "appearance",
		},
		header: {
			type: "string",
			default: "",
			example: "Payment taken",
			group: "content",
		},
		content: {
			type: "string",
			default: "",
			example: "Your receipt is on its way to you by email.",
			content: true,
			group: "content",
		},
		variant: {
			type: "enum",
			default: "neutral",
			group: "appearance",
			options: enumOptions(IN_LINE_ALERT_VARIANTS),
		},
		live: {
			type: "enum",
			default: "none",
			group: "state",
			options: enumOptions(IN_LINE_ALERT_LIVE),
		},
		dismissible: {
			type: "boolean",
			default: false,
			group: "state",
		},
		dismissLabel: {
			type: "string",
			default: "OK",
			group: "content",
		},
		dismissed: {
			type: "boolean",
			default: false,
			group: "state",
		},
		// not a field of the store: it fills the footer slot in the demo, so the buttons an
		// app would put under the words can be seen and pressed here
		footerButtons: {
			type: "boolean",
			default: false,
			group: "content",
			preview: true,
		},
	},
	presets: [
		{ id: "ownColor", values: { ownColor: "rgb(109 70 255)" } },
		{ id: "default", values: {} },
		{ id: "positive", values: { variant: "positive" } },
		{
			id: "negative",
			values: {
				variant: "negative",
				live: "assertive",
				header: "We could not take the payment",
				content: "The card was refused. Try another one.",
			},
		},
		{ id: "notice", values: { variant: "notice", header: "Your trial ends on Friday" } },
		{ id: "dismissible", values: { variant: "info", dismissible: true } },
		{
			id: "buttonsOfYourOwn",
			values: {
				variant: "notice",
				header: "Your trial ends on Friday",
				content: "Keep what you have made by moving to a plan now.",
				footerButtons: true,
			},
		},
	],
	// An alert that can be dismissed is one the page puts away itself, so the sample shows
	// where that is heard: the component has already taken itself off the page by then.
	binding: {
		code: [
			"def dismissed",
			"\t# the alert has gone; remember it so it does not come back on the next render",
			"\tsettings.sawTrialNotice = yes",
		],
		attribute: "@dismiss=dismissed",
	},
	events: ["dismiss"],
	slots: ["default", "header", "footer"],
	mods: [],
});
