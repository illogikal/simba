// <button> in de. Keys follow button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Button",
	description:
		"Buttons ermöglichen eine Aktion oder eine Navigation. Verwenden Sie einen Akzent-Button für die wichtigste Aktion in einer Ansicht und primäre oder sekundäre Buttons für den Rest.",
	props: {
		uiIcon: {
			description:
				"Ein inline gezeichnetes Spectrum-UI-Symbol — ein Chevron, ein Kreuz — statt eines per Namen geladenen Workflow-Symbols. Die beiden Sätze sind getrennt: `icon` kann diese nicht zeichnen.",
		},
		label: {
			description:
				'Text des Buttons. Wird als Inhalt des Tags (`<Button> "Save"`) oder als `label=` geschrieben. Mit `hideLabel` wird er zum zugänglichen Namen.',
		},
		icon: {
			description:
				"Name eines Spectrum-Workflow-Symbols (`Edit`, `Delete`, `Add` …), das vor dem Label angezeigt wird.",
			placeholder: "z. B. Edit",
		},
		iconAfter: {
			description: "Symbol nach dem Label statt davor anzeigen.",
		},
		hideLabel: {
			description: "Nur-Symbol-Button. Behalten Sie ein `label`, damit Screenreader ihn benennen können.",
		},
		variant: {
			description: "Visuelles Gewicht und Bedeutung der Aktion.",
		},
		treatment: {
			description: "Gefüllt oder umrandet.",
		},
		size: {
			description: "Größe des Buttons.",
		},
		noWrap: {
			description: "Label in einer Zeile halten und mit Auslassungspunkten abschneiden.",
		},
		fullWidth: {
			description: "Füllt die Breite seines Containers, für Formulare, Dialoge und schmale Bildschirme.",
		},
		disabled: {
			description: "Nicht interaktiv. Klicks erreichen Ihre Handler nie.",
		},
		pending: {
			description:
				"Zeigt einen Fortschrittskreis neben dem Label, in den Farben des Buttons, leicht verblasst. Der Button bleibt fokussierbar, schluckt aber Klicks.",
		},
		href: {
			description: "Rendert ein `<a>`, das wie ein Button gestylt ist.",
			placeholder: "https://…",
		},
		target: {
			description: 'Linkziel. `_blank` setzt außerdem `rel="noopener noreferrer"`.',
			placeholder: "_blank",
		},
		type: {
			description:
				"Nativer Button-Typ, für Buttons in Formularen. Kombiniere `submit` nicht mit `action=`: Ein Klick würde das Formular absenden und die Aktion ausführen, die Arbeit liefe also doppelt (der Button warnt in der Entwicklung).",
		},
		pendingLabel: {
			description:
				"Wort, das nach dem Label während des Ladens vorgelesen wird („Save pending“). Zum Übersetzen anpassen.",
		},
		succeeded: {
			description:
				"Zeigt Erfolg: die Erfolgsvariante, ein Häkchen und `successLabel`. Wird von `action=` gesetzt, wenn die Aktion fertig ist, oder von dir.",
		},
		successLabel: {
			description: "Label bei Erfolg („Gespeichert“). Leer behält das Label.",
		},
		successDuration: {
			description: "Wie lange der Erfolg angezeigt wird, in Millisekunden. 0 behält ihn bis zum nächsten Klick.",
		},
		failed: {
			description:
				"Zeigt den Fehler: die Gefahr-Variante, ein Warnsymbol und `errorLabel`. Wird von `action=` gesetzt, wenn die Aktion fehlschlägt oder zu lange dauert, oder von dir.",
		},
		errorLabel: {
			description: "Label bei einem Fehler („Fehlgeschlagen“). Leer behält das Label.",
		},
		errorDuration: {
			description: "Wie lange der Fehler angezeigt wird, in Millisekunden. 0 behält ihn bis zum nächsten Klick.",
		},
		timeout: {
			description:
				"Millisekunden, die `action=` wartet, bevor es mit einem TimeoutError aufgibt. 0 wartet, so lange es dauert.",
		},
		warned: {
			description:
				"Zeigt die Warnung: die Warnvariante, ein Warnsymbol und `warningLabel`. Wird von `action=` gesetzt, wenn die Aktion mit `{ warning }` endet, oder von dir.",
		},
		warningLabel: {
			description: "Label bei einer Warnung („Teilweise gesendet“). Leer behält das Label.",
		},
		retries: {
			description: "Wie oft `action=` es nach einem wiederholbaren Fehler (Netzwerk oder 5xx) erneut versucht.",
		},
		retryDelay: {
			description: "Millisekunden bis zur ersten Wiederholung; jede weitere wartet doppelt so lange.",
		},
		slowAfter: {
			description: "Millisekunden ausstehend, bevor der Button `slowLabel` zeigt. 0: nie.",
		},
		slowLabel: {
			description: "Label, wenn es lange dauert („Wird noch gesendet …“). Leer behält das Label.",
		},
		slow: {
			description: "Länger als `slowAfter` ausstehend: zeigt `slowLabel`. Setzt der Button selbst.",
		},
		waitSeconds: {
			description:
				"Sekunden, die der Button nach einer Ratenbegrenzung (ein Fehler mit `retryAfter`) gesperrt bleibt, herunterzählend.",
		},
		waitLabel: {
			description:
				"Label während der Sperre; `{seconds}` ist der Countdown („Erneut in {seconds} s“). Leer behält das Label.",
		},
	},
	slots: {
		default: "Das Label. Ersetzt `label`, wenn angegeben.",
	},
	events: {
		click: "Natives Klick-Ereignis auf dem Button. Wird nicht gesendet, während `disabled` oder `pending`.",
	},
	presets: {
		default: "Standard",
		savePrimaryAction: "Speichern (primäre Aktion)",
		cancel: "Abbrechen",
		delete: "Löschen",
		iconOnly: "Nur Symbol",
		publish: "Veröffentlichen (Erfolg)",
		saving: "Wird gespeichert…",
		saveWithFeedback: "Speichern mit Rückmeldung (anklicken)",
		overAnImage: "Über einem Bild",
		link: "Link",
	},
};
