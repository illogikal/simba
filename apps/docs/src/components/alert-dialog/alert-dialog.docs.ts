import { ALERT_DIALOG_VARIANTS } from "simba/alert-dialog";
import { defineDocs, enumOptions } from "../../docs/spec";

export const alertDialogDocs = defineDocs({
	id: "alert-dialog",
	tag: "AlertDialog",
	importFrom: "simba/alert-dialog",
	spectrum: {
		package: "@spectrum-css/alertdialog",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-alert-dialog--docs",
	},
	props: {
		variant: {
			type: "enum",
			default: "confirmation",
			group: "appearance",
			options: enumOptions(ALERT_DIALOG_VARIANTS),
		},
		heading: { type: "string", default: "", example: "Enable smart filters?", group: "content" },
		content: {
			type: "string",
			default: "",
			example: "Smart filters are nondestructive and will preserve your original images.",
			group: "content",
			content: true,
		},
		primaryLabel: { type: "string", default: "OK", example: "Enable", group: "content" },
		secondaryLabel: { type: "string", default: "", group: "content" },
		cancelLabel: { type: "string", default: "", example: "Remind me later", group: "content" },
		dismissOnEscape: { type: "boolean", default: true, group: "behaviour" },
		open: { type: "boolean", default: false, group: "state" },
	},
	presets: [
		{ id: "default", values: {} },
		{
			id: "information",
			values: {
				variant: "information",
				heading: "Rate this app",
				content: "If you enjoy the app, would you mind taking a moment to rate it?",
				primaryLabel: "Rate now",
				secondaryLabel: "Remind me later",
				cancelLabel: "No, thanks",
			},
		},
		{
			id: "warning",
			values: {
				variant: "warning",
				heading: "Unverified format",
				content:
					"This format has not been verified and may not be viewable for some users. Do you want to continue publishing?",
				primaryLabel: "Continue",
				cancelLabel: "Cancel",
			},
		},
		{
			id: "error",
			values: {
				variant: "error",
				heading: "Unable to share",
				content: "An error occurred while sharing your project. Please verify the email address and try again.",
				primaryLabel: "Try again",
				cancelLabel: "Cancel",
			},
		},
		{
			id: "destructive",
			values: {
				variant: "destructive",
				heading: "Delete 3 documents?",
				content: "Are you sure you want to delete the 3 selected documents?",
				primaryLabel: "Delete",
				cancelLabel: "Cancel",
			},
		},
	],
	slots: ["default"],
	events: ["primary", "secondary", "cancel", "close"],
});
