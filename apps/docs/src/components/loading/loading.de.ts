// <loading> in de. Keys follow loading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Ladeanzeige",
	description:
		"Ein Warten, gezeichnet: der Fortschrittskreis — oder ein eigenes, sich drehendes Symbol — dort, wo gewartet wird. In der Zeile, mitten in einem Bereich, über einem Bereich oder über der Seite.",
	props: {
		active: {
			description: "Es wird auf etwas gewartet. Binden, und die Anzeige kommt und geht damit.",
		},
		placement: {
			description: "Wo die Anzeige sitzt und ob das Dahinterliegende abgedunkelt wird.",
		},
		size: {
			description: "Größe der Anzeige.",
		},
		label: {
			description: "Worauf gewartet wird. Wird auch vorgelesen, wenn der Text nicht gezeichnet wird.",
		},
		showLabel: {
			description: "Den Text unter der Anzeige zeichnen, nicht nur vorlesen.",
		},
		icon: {
			description: "Ein Workflow-Symbol, das sich anstelle des Fortschrittskreises dreht.",
		},
		delay: {
			description:
				"Wie lange gewartet wird, bevor etwas gezeichnet wird, in Millisekunden. Ein kürzeres Warten zeigt gar nichts.",
		},
		value: {
			description: "Wie weit es ist, 0 bis 100. Leer lassen, wenn die Dauer unbekannt ist.",
		},
		current: {
			description: "In der Farbe des umgebenden Textes zeichnen, für ein Bild oder einen farbigen Bereich.",
		},
		spinner: {
			description:
				"Einer der animierten Spinner statt des Fortschrittskreises (ring-resize, 3-dots-bounce, …): 58 aus svg-spinners und SVG Loaders. Er bewegt sich von selbst und steht still, wenn weniger Bewegung gewünscht ist.",
		},
	},
	presets: {
		partWayThrough: "Teilweise erledigt",
		unknownLength: "Warten unbekannter Dauer",
		default: "Standard",
		inAPanel: "In einem Bereich",
		overAPanel: "Über einem Bereich",
		anIcon: "Eigenes Symbol",
		delayed: "Mit Verzögerung",
		aSpinner: "Ein animierter Spinner",
	},
	demo: {
		panel: "Wofür der Bereich da ist",
	},
};
