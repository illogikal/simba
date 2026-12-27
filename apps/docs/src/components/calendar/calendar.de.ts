// <calendar> in de. Keys follow calendar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Kalender",
	description: "Ein Monat zum Auswählen: ein Tag, eine Strecke davon oder mehrere einzelne.",
	props: {
		value: {
			description: "Der gewählte Tag oder das nahe Ende einer Strecke, als YYYY-MM-DD.",
		},
		end: {
			description: "Das ferne Ende einer Strecke.",
		},
		range: {
			description: "Eine Strecke von Tagen wählen: der erste Druck beginnt sie, der zweite schließt sie.",
		},
		multiple: {
			description: "Mehrere einzelne Tage wählen; ein Druck auf einen gewählten nimmt ihn wieder heraus.",
		},
		month: {
			description: "Welcher Monat zu sehen ist. Leer folgt dem gewählten Tag oder heute.",
		},
		values: {
			description: "Alle gewählten Tage, wenn mehrere möglich sind.",
		},
		disabledDays: {
			description:
				"Tage innerhalb der Grenzen, die trotzdem nicht gewählt werden können — die schon belegten, die Tage, an denen geschlossen ist.",
		},
		cursor: {
			description: "Der Tag, auf dem die Tastatur im Raster steht.",
		},
		hovered: {
			description: "Der Tag unter dem Zeiger, solange eine Strecke auf ihr fernes Ende wartet.",
		},
		pickingEnd: {
			description: "Ob der nächste Druck das ferne Ende setzt statt eine neue Strecke zu beginnen.",
		},
		today: {
			description: "Welcher Tag als heute gezeichnet wird. Leer liest die Uhr.",
		},
		min: {
			description: "Der früheste wählbare Tag.",
		},
		max: {
			description: "Der späteste wählbare Tag.",
		},
		locale: {
			description:
				"Die Sprache für Monat und Wochentage und der Tag, an dem die Woche beginnt. Leer ist die des Lesers.",
		},
		size: {
			description: "Größe des Rasters und seiner Schrift.",
		},
		label: {
			description: "Wofür der Kalender da ist, für wen dem Raster allein begegnet.",
		},
		years: {
			description: "Ein zweites Paar Pfeile, das um ein Jahr springt.",
		},
		buttons: {
			description: "Die Schaltflächenreihe unter dem Raster.",
		},
		todayLabel: {
			description: "Wie die Schaltfläche zurück zu heute heißt.",
		},
		clearLabel: {
			description: "Wie die Schaltfläche heißt, die die Auswahl wieder herausnimmt.",
		},
		selectionLabel: {
			description: "Wie die Schaltfläche zurück zum gewählten Tag heißt.",
		},
		disabled: {
			description: "Der Kalender wird gelesen, nicht beantwortet.",
		},
		readOnly: {
			description: "Die gezeigten Tage lassen sich nicht ändern, der Kalender ist aber nicht ausgegraut.",
		},
	},
	presets: {
		default: "Standard",
		range: "Eine Strecke von Tagen",
		multiple: "Mehrere Tage",
		bounded: "Mit Grenzen",
		withButtons: "Mit den Schaltflächen",
		disabled: "Deaktiviert",
	},
	events: {
		change:
			"Ein Tag wurde gewählt oder die Auswahl herausgenommen. Das Detail trägt den Tag, das ferne Ende und alle gewählten Tage.",
		month: "Ein anderer Monat wurde gezeigt.",
	},
};
