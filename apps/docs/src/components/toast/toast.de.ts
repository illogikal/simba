// <toast> in de. Keys follow toast.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Toast",
	description:
		"Eine kurze Meldung, die nach einem Ereignis über der Seite erscheint, etwa „Gespeichert“ oder „Hochladen fehlgeschlagen“, und von selbst verschwindet. Eine ToastRegion in die Seite setzen und toast() aufrufen; die Zeit steht still, solange der Zeiger oder der Fokus darauf ist. Was die Aktion tut, kann eine Funktion sein: onAction am Tag oder in toast(). Er blendet sich wie ein Popover ein und aus.",
	props: {
		variant: {
			description: "Neutral, Info, Positiv oder Negativ.",
		},
		message: {
			description: "Die Meldung. Kinder ersetzen sie.",
		},
		actionLabel: {
			description: "Eine Sache, die man tun kann, als Kontur-Schaltfläche. Ein Toast mit einer läuft nicht ab.",
		},
		dismissable: {
			description: "Seine Schließen-Schaltfläche.",
		},
		timeout: {
			description:
				"Wie lange er bleibt, in Millisekunden, mindestens 5000. 0 hält ihn, bis er geschlossen wird. Der Playground beginnt bei 0, damit er stehen bleibt.",
		},
		closeLabel: {
			description: "Wie die Schließen-Schaltfläche für Screenreader heißt.",
		},
		open: {
			description: "Ob er angezeigt wird. Er geht zu, wenn seine Zeit um ist oder er geschlossen wird.",
		},
		id: {
			description: "Welcher Toast in einer Warteschlange das ist. Dieselbe ID zweimal ersetzt den ersten.",
		},
	},
	presets: {
		default: "Standard",
		info: "Info",
		positive: "Positiv",
		negative: "Negativ",
		long: "Lange Meldung",
		notDismissable: "Nicht schließbar",
	},
	events: {
		action: "Seine Schaltfläche wurde gedrückt; danach geht der Toast zu.",
		close: "Er ging zu; reason im detail ist timeout, button oder action.",
	},
	slots: {
		default: "Die Meldung, anstelle von message.",
	},
	demo: {
		show: "Als Toast anzeigen",
		region: "Benachrichtigungen",
		calls: "Womit die Funktionen aufgerufen wurden",
		none: "Auf Rückgängig drücken, einen Toast schließen oder einen ablaufen lassen.",
	},
};
