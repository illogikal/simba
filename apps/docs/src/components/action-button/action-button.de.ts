// <action-button> in de. Keys follow action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Aktionsschaltfläche",
	description:
		"Aktionsschaltflächen sind die kleinen Schaltflächen in Symbolleisten und Aktionsgruppen. Anders als ein Button haben sie einen eigenen Zustand – ausgewählt oder nicht – passend für „Fett“, „Listenansicht“, „Raster anzeigen“.",
	props: {
		controls: {
			description:
				"Die id dessen, was die Schaltfläche ein- und ausblendet. Gesetzt wird selected als auf- oder zugeklappt statt als gedrückt vorgelesen.",
		},
		hasPopup: {
			description:
				"Was der Button öffnet, für Screenreader (`aria-haspopup`): `menu`, `listbox`, `tree`, `grid` oder `dialog`, oder `true` für ein Menü. Sichtbar ändert sich nichts; das Eckzeichen zeichnet `hold`.",
		},
		label: {
			description: "Text der Schaltfläche. Mit `hideLabel` bleibt er als zugänglicher Name.",
		},
		icon: {
			description: "Name eines Spectrum-Workflow-Icons vor dem Text.",
			placeholder: "z. B. Edit",
		},
		hideLabel: {
			description: "Nur Icon. Ein `label` behalten, damit Screenreader es benennen können.",
		},
		size: {
			description: "Größe der Schaltfläche.",
		},
		quiet: {
			description: "Lässt den Hintergrund weg, bis die Schaltfläche überfahren wird.",
		},
		emphasized: {
			description: "Färbt den ausgewählten Zustand in der Akzentfarbe statt in Grau.",
		},
		static: {
			description:
				"Fixiert die Farben auf Weiß oder Schwarz – für eine Schaltfläche über einem Foto oder farbigen Banner, wo die Themenfarben untergehen.",
		},
		variant: {
			description:
				"Farbe und Bedeutung – dieselbe Auswahl wie beim Button. `neutral` ist Spectrums eigene Aktionsschaltfläche, also das Aussehen in einer Symbolleiste.",
		},
		look: {
			description:
				"Gefüllt oder umrandet, wie beim Button. Unabhängig von `treatment`, das die Schaltfläche leise macht.",
		},
		pending: {
			description:
				"Zeigt einen Fortschrittskreis neben dem Label, in den Farben des Buttons, leicht verblasst. Der Button bleibt fokussierbar, schluckt aber Klicks.",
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
		selected: {
			description: "Ob die Schaltfläche gedrückt ist. Wird als `aria-pressed` gemeldet.",
		},
		disabled: {
			description: "Deaktiviert die Schaltfläche und dimmt sie.",
		},
		hold: {
			description:
				"Zeigt die Ecke, die auf mehr beim Gedrückthalten hinweist – für eine Schaltfläche, die ein Menü öffnet.",
		},
		item: {
			description:
				"Markiert die Schaltfläche als Element einer `<ActionGroup>`; erst dadurch kann die Gruppe sie formen und anordnen.",
		},
		toggles: {
			description:
				"Ob die Schaltfläche ein Umschalter ist. Aus für eine Schaltfläche, die etwas auslöst, statt gedrückt zu bleiben; dann entfällt auch `aria-pressed`.",
		},
	},
	presets: {
		default: "Standard",
		iconOnly: "Nur Icon",
		selected: "Ausgewählt",
		emphasized: "Betont",
		quiet: "Leise",
		hold: "Halten",
		disabled: "Deaktiviert",
		variants: "Gefahr",
		outline: "Erfolg, umrandet",
		saving: "Speichern",
		failing: "Speichern mit Fehler",
	},
};
