// <font-field> in de. Keys follow font-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Schriftfeld",
	description:
		"Eine Schrift, ganz oder in einzelnen Teilen gesetzt. Familie, Stärke, Größe, Schnitt und Zeilenhöhe ergeben nur zusammen einen Sinn, deshalb werden alle fünf mit einer Schriftprobe darunter gezeigt; mit `facet` bleibt nur ein Teil übrig, für eine Zeile, die nur einen hergibt.",
	props: {
		clearable: {
			description: "Bietet oben in der Liste jedes Teils eine Zeile an, die es leert.",
		},
		family: {
			description:
				"Die Schriftfamilie, genau wie eingegeben oder gewählt — ein Stapel oder `var(--spectrum-serif-font-family-stack)`.",
		},
		weight: {
			description:
				"Die Schriftstärke, unverändert gehalten. In einer Theme-Seite steht dort meist ein Name statt einer Zahl.",
		},
		fontSize: {
			description: "Die Schriftgröße. Heißt `fontSize`, weil `size` die Größe des Felds selbst ist.",
		},
		fontStyle: {
			description: "Der Schriftschnitt. Heißt `fontStyle`, weil `style` das Inline-Style-Attribut ist.",
		},
		lineHeight: {
			description: "Die Zeilenhöhe, eine Zahl oder eine Länge.",
		},
		facet: {
			description: "Welcher einzelne Teil das Feld ist. Leer zeigt alle fünf.",
		},
		label: {
			description: "Die Worte über dem Feld oder über den fünf Zeilen.",
		},
		sample: {
			description: "Die Worte, die in dem gezeigt werden, was das Feld gerade hält.",
		},
		showSample: {
			description: "Die Schriftprobe unter den Zeilen zeigen.",
		},
		variables: {
			description:
				"Auch die Variablen der Seite anbieten, beschränkt auf die, die zum gesetzten Teil passen. So wird Spectrums Typo-Skala erreicht.",
		},
		letterSpacing: {
			description: "Der Abstand zwischen Buchstaben, so gehalten wie eingegeben. Eine Länge oder `normal`.",
		},
		wordSpacing: {
			description: "Der Abstand zwischen Wörtern, so gehalten wie eingegeben.",
		},
		textTransform: {
			description: "Groß- und Kleinschreibung: `uppercase`, `lowercase`, `capitalize` oder nichts davon.",
		},
		textDecoration: {
			description: "Die Linie durch, unter oder über dem Text.",
		},
		textAlign: {
			description: "Wie die Zeilen in ihrem Raum stehen.",
		},
		verticalAlign: {
			description:
				"Wo der Text zur Grundlinie der Zeile steht. Das verschiebt die Grundlinie, was `Hochgestellt` nicht tut.",
		},
		variantPosition: {
			description:
				"Fragt die Schrift nach ihren eigenen hoch- oder tiefgestellten Glyphen. Eine Schrift ohne sie bleibt unverändert, es kann also wirkungslos aussehen.",
		},
		variantCaps: {
			description: "Kapitälchen und die übrigen Schreibungsvarianten der Schrift.",
		},
		variantNumeric: {
			description:
				"Welche Ziffern die Schrift nimmt — `tabular-nums` für eine Spalte, die untereinander steht, `oldstyle-nums` für Fließtext.",
		},
		fontFeatures: {
			description: "OpenType-Funktionen über ihr Kürzel, wie CSS sie nimmt: `'tnum' 1`.",
		},
		extras: {
			description: "Die letzte Schaltfläche der Gruppe zeichnen, die die übrige Typografie öffnet.",
		},
		keywords: {
			description:
				"Neben den Tokens auch die einfachen CSS-Schlüsselwörter des jeweiligen Teils anbieten — `bold`, `oblique`, `sans-serif`. Spectrums Skalen decken keine dieser Eigenschaften ganz ab.",
		},
		size: {
			description: "Größe der Felder und ihrer Bedienelemente.",
		},
		quiet: {
			description: "Nimmt dem Feld den Rahmen, bis es benutzt wird.",
		},
		sideLabel: {
			description: "Die Beschriftungen neben den Feldern statt darüber.",
		},
		fullWidth: {
			description: "Das Feld füllt seinen Platz aus.",
		},
		validation: {
			description: "Gültig, ungültig oder keines von beidem.",
		},
		helpText: {
			description: "Eine Zeile unter dem Feld.",
		},
		errorText: {
			description: "Ersetzt den Hilfetext, solange das Feld ungültig ist.",
		},
		required: {
			description: "Das Formular wird ohne Eingabe nicht abgeschickt.",
		},
		readOnly: {
			description: "Wird gezeigt und vorgelesen, aber nicht geändert.",
		},
		disabled: {
			description: "Das Feld lässt sich nicht benutzen.",
		},
		name: {
			description: "Der Name, unter dem ein Formular die Teile sendet; jede Zeile hängt ihren eigenen an.",
		},
		resolved: {
			description: "Was jeder Teil hier ergibt, als `facet=wert`-Paare. Wird von der Komponente geschrieben.",
		},
		query: {
			description:
				"Was in das Feld der offenen Liste getippt wurde und die Zeilen darunter einschränkt. Wird von der Komponente geschrieben.",
		},
		openFacet: {
			description: "Welche Liste gerade offen ist, falls eine.",
		},
	},
	presets: {
		default: "Standard",
		aSerifBody: "Serifen-Fließtext",
		oneFacet: "Nur ein Teil",
		plainValues: "Feste Werte",
		pageVariables: "Variablen der Seite",
		disabled: "Deaktiviert",
	},
	events: {
		change: "Ein Teil hat sich geändert.",
		input: "Ein Teil wird gerade eingegeben.",
		open: "Eine Liste ging auf oder zu.",
	},
};
