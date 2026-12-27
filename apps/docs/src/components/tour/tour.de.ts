// <tour> in de. Keys follow tour.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Rundgang",
	description:
		"Ein geführter Gang über die Seite: eine Karte, die an einer Sache nach der anderen hält und sagt, wofür sie da ist.",
	props: {
		steps: {
			description:
				"Die Halte: worauf jeder zeigt, als CSS-Selektor, und was er dort sagt. Ein Halt ohne Ziel erscheint in der Mitte des Fensters.",
		},
		index: {
			description: "Welcher Halt zu sehen ist, ab 0 gezählt.",
		},
		open: {
			description: "Der Rundgang läuft.",
		},
		overlay: {
			description: "Den Rest der Seite abdunkeln und um das Gezeigte ein Loch lassen.",
		},
		spotlightPadding: {
			description: "Wie weit das Loch über das Ziel hinausreicht, in Pixeln.",
		},
		dismissOnEscape: {
			description: "Escape beendet den Rundgang.",
		},
		backLabel: {
			description: "Wie die Schaltfläche einen Halt zurück heißt.",
		},
		nextLabel: {
			description: "Wie die Schaltfläche einen Halt weiter heißt.",
		},
		doneLabel: {
			description: "Was dieselbe Schaltfläche am letzten Halt sagt.",
		},
		skipLabel: {
			description: "Wie die Schaltfläche zum vorzeitigen Verlassen heißt.",
		},
		skippable: {
			description: "Die Schaltfläche zum vorzeitigen Verlassen zeichnen.",
		},
	},
	presets: {
		default: "Standard",
		noOverlay: "Ohne Abdunkeln",
		wideSpotlight: "Größeres Loch",
		noSkip: "Kein Überspringen",
	},
	slots: {
		default: "Was der Halt sagt, wenn der Halt die Worte nicht selbst trägt.",
	},
	events: {
		start: "Der Rundgang begann.",
		step: "Der Rundgang ging zu einem anderen Halt. Das Detail trägt welcher und worauf er zeigt.",
		end: "Der Rundgang endete oder wurde verlassen.",
	},
	demo: {
		start: "Zeig mir alles",
		filtersTitle: "Filter",
		filters: "Eine lange Liste auf das eingrenzen, was gesucht war.",
		saveTitle: "Sichern",
		save: "Eine Suche behalten, die man wieder brauchen wird.",
		shareTitle: "Teilen",
		share: "Das Gesehene an jemand anderen schicken.",
	},
};
