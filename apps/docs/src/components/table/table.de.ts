// <table> in de. Keys follow table.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tabelle",
	description:
		"Spalten mit Werten, mit einem sortierbaren Kopf, Zeilen zum Abhaken und Zeilen, die sich für mehr darunter öffnen. Eine Spalte sortiert so, wie Menschen lesen, oder nach einer Funktion, die die Seite ihr gibt.",
	props: {
		columns: {
			description: "Die Spalten, nacheinander als 'schlüssel=Name' geschrieben.",
		},
		rows: {
			description:
				"Die Zeilen, eine pro Zeile, Zellen durch einen Strich getrennt. Eine Zeile, die mit > beginnt, ist das Detail der Zeile darüber.",
		},
		label: {
			description: "Worum es in der Tabelle geht; wird mit vorgelesen.",
		},
		size: {
			description: "Schriftgröße in der Tabelle.",
		},
		density: {
			description: "Wie hoch die Zeilen sind. Kompakt zeigt mehr auf einmal, weit ist leichter zu lesen.",
		},
		quiet: {
			description: "Keine Umrandung um die ganze Tabelle, für eine, die in einem eigenen Bereich sitzt.",
		},
		emphasized: {
			description: "Stellt angekreuzte Zeilen in der Akzentfarbe statt in Grau dar.",
		},
		striped: {
			description:
				"Schattiert jede zweite Zeile, damit sich eine breite Zeile leicht über die Tabelle verfolgen lässt.",
		},
		plain: {
			description:
				"Eine Tabelle zum Lesen statt eines Rasters zum Arbeiten: Ein Screenreader hört eine Tabelle mit Zellen und Zeilenköpfen, kein Raster, das Pfeiltasten und Ankreuzen erwartet. Sortieren geht weiterhin, Ankreuzen nicht.",
		},
		sortable: {
			description:
				"Erlaubt das Sortieren der Spalten: Ein Druck auf den Kopf einer Spalte sortiert die Zeilen danach, ein weiterer kehrt die Reihenfolge um. Mit den Schlüsseln einiger Spalten (`sortable='name, size'`) sortieren nur diese; die anderen Köpfe bleiben schlicht.",
		},
		sortRows: {
			description:
				"Ob die Tabelle ihre Zeilen beim Sortieren selbst umordnet. Ausschalten für eine Seite, die selbst sortiert, etwa auf einem Server, und nur wissen will, welche Spalte und in welche Richtung.",
		},
		sortColumn: {
			description: "Welche Spalte sortiert ist, über ihren Schlüssel.",
		},
		sortDirection: {
			description: "In welche Richtung diese Spalte sortiert ist.",
		},
		selection: {
			description: "Ob Zeilen angekreuzt werden können und wie viele auf einmal.",
		},
		selected: {
			description: "Welche Zeilen angekreuzt sind, über ihre Schlüssel.",
		},
		expandable: {
			description: "Lässt Zeilen sich darunter für ihr Detail öffnen.",
		},
		expanded: {
			description: "Welche Zeilen offen sind, über ihre Schlüssel.",
		},
		stickyHeader: {
			description: "Hält den Kopf fest, während der Rumpf darunter scrollt. Dafür braucht es eine Höhe zum Scrollen.",
		},
		maxHeight: {
			description: "Wie hoch die Tabelle werden darf, bevor sie scrollt. 0 heißt so hoch sie mag.",
		},
	},
	presets: {
		default: "Standard",
		sortable: "Sortierbare Spalten",
		picking: "Zeilen ankreuzbar",
		expandable: "Zeilen, die sich öffnen",
		sticky: "Kopf bleibt stehen",
		striped: "Gestreifte Zeilen",
		plain: "Eine Tabelle zum Lesen",
		compact: "Kompakt und leise",
		spacious: "Weit",
	},
	slots: {
		default: "`<TableRow>`- und `<TableCell>`-Kinder anstelle der Zeilen in rows.",
	},
	events: {
		sort: "Wenn ein Spaltenkopf gedrückt wird, mit der Spalte und der jetzigen Richtung.",
		change: "Wenn eine Zeile an- oder abgekreuzt wird, mit allen jetzt angekreuzten Zeilen.",
		expand: "Wenn eine Zeile geöffnet oder geschlossen wird, mit allen jetzt offenen Zeilen.",
	},
};
