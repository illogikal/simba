/**
 * Deutsch. Übersetzt aus locales/en.ts; dieselben Schlüssel und `%{…}`-Platzhalter (siehe
 * dort und ../index.ts). `one`/`other` sind Pluralformen; `code` und [link](/path) werden
 * von docs/rich.imba gerendert und bleiben unverändert.
 */
import type { Messages } from "../index";

const de: Messages = {
	guides: {
		data: "Statische Daten",
		getStarted: "Erste Schritte",
		preview: "Komponenten-Vorschau",
		variables: "CSS-Variablen",
		theme: "Theme",
		colors: "Farbstudio",
		formSubmit: "Formular absenden",
		why: "Warum simba",
		showcase: "Showcase",
		layouts: "Layouts",
	},
	layouts: {
		title: "Layouts",
		description:
			"Die Komponenten, die die anderen anordnen: Zeilen und Spalten, Raster, Flächen, Kopf und Werkzeugleiste einer Seite und der Rahmen einer ganzen App. Sie nutzen die Abstände von Spectrum, richten sich nach ihrem eigenen Platz statt nach dem Fenster und kosten etwa so viel wie ein div.",
		onThisPage: "Auf dieser Seite",
		sections: {
			rows: "Zeilen und Spalten",
			grids: "Raster",
			surfaces: "Flächen und Breite",
			pages: "Kopf, Werkzeugleiste und Scrollen einer Seite",
			frame: "Der Rahmen einer App",
			values: "Abstandswerte",
		},
		rows: {
			body: "[Flex](/components/flex) legt seine Kinder in eine Zeile oder Spalte mit Abstand dazwischen, und [Spacer](/components/spacer) nimmt den restlichen Platz ein und schiebt Folgendes ans Ende. Mit `list` ist ein Flex eine Liste, die ein Screenreader mitzählt. `reverse` oder `order` gibt es nicht: Beide zeigen Dinge in einer Reihenfolge, der die Tastatur nicht folgt.",
		},
		grids: {
			body: "[Grid](/components/grid) setzt seine Kinder in Spalten: eine feste Anzahl, so viele wie bei einer Mindestbreite passen, oder selbst bemessene. `stackBelow` macht daraus eine Spalte, wo das Raster selbst zu schmal wird – ein Raster in einer schmalen Karte stapelt also, auch wenn das Fenster breit ist. Spalten dürfen immer schrumpfen, sodass eine lange Zeile in ihrer Zelle scrollt, statt die Seite zu verbreitern.",
		},
		surfaces: {
			body: "[Box](/components/box) ist eine Fläche: eine der Hintergrundebenen von Spectrum, mit Innenabstand und meist einem Rand. Card fügt Überschrift und Aktionen hinzu, Well ist der vertiefte Rahmen. [Container](/components/container) hält Inhalte auf lesbarer Breite, mit Abstand zu beiden Seiten.",
		},
		pages: {
			body: "[PageHeader](/components/page-header) ist der Titel einer Seite, eine Zeile, wozu sie dient, und ihre Aktionen, die unter den Titel rutschen, wenn der Kopf zu schmal wird. [Toolbar](/components/toolbar) macht eine Reihe von Bedienelementen zu einem Tab-Stopp, in dem die Pfeiltasten wechseln, und [ScrollArea](/components/scroll-area) ist ein Bereich, der für sich scrollt und sich benannt auch mit der Tastatur scrollen lässt.",
		},
		frame: {
			body: "[AppFrame](/components/app-frame) ist das Gerüst einer App: Kopf, Navigation neben der Seite, die Seite selbst und bei Bedarf Seitenleiste und Fußzeile, jeweils die Landmarke, die ein Screenreader erwartet. Ist der Rahmen schmal, wird die Navigation zu einem Panel hinter einer Menüschaltfläche. Diese Website ist eine; das Beispiel unten ist eingebettet und füllt daher seinen Kasten statt des Fensters.",
		},
		values: {
			body: "Abstände und Innenabstände nehmen eine Stufe aus der Abstandsskala von Spectrum – `'300'` ist `--spectrum-spacing-300`, ein Theme, das das Token ändert, verschiebt also jedes Layout, das es nutzt – oder einen beliebigen CSS-Abstandswert, und beides lässt sich in einem Wert mischen. Alles andere, eine Farbe oder eine Zahl ohne Einheit, wird abgelehnt, in der Entwicklung mit einer Warnung.",
		},
		demo: {
			inbox: "Posteingang",
			markRead: "Alle gelesen",
			compose: "Verfassen",
			card: "Karte %{n}",
			wide: "Zwei Teile des Platzes",
			narrow: "Ein Teil",
			layer1: "Ebene 1, mit Rand",
			layer2: "Ebene 2",
			elevated: "Erhöht",
			files: "Dateien",
			filesDescription: "Alles, was dein Team geteilt hat.",
			upload: "Hochladen",
			tiles: "Kacheln",
			list: "Liste",
			find: "Datei suchen",
			file: "Datei %{n}",
			folders: "Ordner",
			menu: "Menü",
			brand: "Simba Mail",
			sent: "Gesendet",
		},
	},
	data: {
		title: "Statische Daten",
		description:
			"Listen, die jede App braucht und niemand gern tippt: Länder, Bundesstaaten, Zeitzonen, Einheiten. Sie kommen als importierbare Daten und als Auswahlfeld, das eine davon lädt.",
		onThisPage: "Auf dieser Seite",
		sections: {
			try: "Ausprobieren",
			pickers: "Eine pro Paket",
			packs: "Was mitgeliefert wird",
			filtering: "Eine Liste eingrenzen",
			staleness: "Aktuell halten",
		},
		try: {
			body: "Ein `DataPicker` ist eine Combo-Box mit bereits gefüllter Liste. Tippen grenzt ein; die Namen erscheinen in der Sprache der Seite, denn sie kommen aus dem Browser und nicht aus einer Datei in diesem Repo.",
			label: "Land",
		},
		pickers: {
			body: "Dreizehn Tags, eines je Paket. Jedes ist `DataPicker` mit ausgefülltem `kind` und sonst unverändert, denn `<BloodTypePicker>` liest sich in einem Formular besser als `<DataPicker kind='blood-types'>`. Alle Combo-Box-Props gelten weiterhin, und `kind=` sticht nach wie vor.",
		},
		packs: {
			body: "%{count} Pakete. Ein Paket sind Daten plus eine Notiz, woher sie stammen und wann zuletzt jemand nachgesehen hat.",
			caption: "Alle Pakete, ihre Quelle und der Tag des letzten Abgleichs.",
			fromEngine: "aus der Engine",
			columns: {
				kind: "kind",
				rows: "Zeilen",
				source: "Quelle",
				checked: "Zuletzt geprüft",
			},
		},
		filtering: {
			body: "Kaum ein Formular will alle 250 Länder oben stehen haben. Jedes Paket nimmt dieselben vier, und sie greifen ineinander: `only`, dann `except`, dann `first`.",
			props: {
				only: "Nur diese behalten, nach Code.",
				except: "Diese weglassen.",
				first: "Diese nach oben holen, ohne sie aus der Liste darunter zu entfernen.",
				sections: "Die eigenen Überschriften des Pakets zeichnen, sofern vorhanden.",
				locale: "Die Zeilen in dieser Sprache benennen statt in der der Seite.",
			},
		},
		staleness: {
			body: "Daten, die einmal stimmten, gehen besonders leise kaputt. Jedes Paket hält fest, wann es zuletzt geprüft wurde und wie oft sich das lohnt; `bun run data:check` nennt die überfälligen. Es endet mit einem Fehlercode, ein CI-Schritt kann also daran scheitern.",
			drift:
				"Das beantwortet, ob jemand *nachgesehen* hat. Ob die Daten noch *stimmen*, prüft ein Test, und der läuft ohne Netz: Jeder Code muss sich weiterhin gegen die Tabellen des Browsers auflösen lassen, und keine zwei Codes dürfen denselben Namen ergeben — so sieht ein zurückgezogener Code von innen aus, denn CLDR verweist stillgelegte Codes auf ihre Nachfolger, statt sie zu entfernen.",
		},
		cadence: {
			never: "fest",
			years: "jährlich",
			months: "monatlich",
			weeks: "wöchentlich",
		},
	},
	app: {
		brandName: "Simba",
		pageTitle: "%{name} · simba",
		pageFailed: "Dieser Teil der Seite wurde nicht geladen.",
		retry: "Erneut versuchen",
		components: "Komponenten",
		guides: "Anleitungen",
		siteNav: "Navigation",
		// the button that opens the navigation on a narrow window
		menu: "Menü",
		filterComponents: "Komponenten filtern",
		noComponentsMatch: "Keine Komponente passt zu „%{query}“",
		home: {
			description:
				"Imba-Komponenten im Stil von Adobe Spectrum. Jede Komponente besteht aus drei Imba-Dateien: dem Tag, Spectrums in Imba kopiertem CSS (.styles.imba) und einem mobx-state-tree-Store mit allen seinen Daten (.store.imba). Die Seite hier bietet eine Live-Vorschau, Optionen, einen bidirektionalen Code-Editor, die API und Spectrums --mod-*-Overrides.",
			useComponent: "Eine Komponente verwenden",
			why: "Warum simba?",
		},
		notFound: {
			title: "Nicht gefunden",
			body: "Unter %{path} gibt es keine Seite.",
			back: "Zurück zur Übersicht",
		},
	},
	vision: {
		none: "Normal",
		protanopia: "Protanopie",
		protanomaly: "Protanomalie",
		deuteranopia: "Deuteranopie",
		deuteranomaly: "Deuteranomalie",
		tritanopia: "Tritanopie",
		tritanomaly: "Tritanomalie",
		achromatopsia: "Achromatopsie",
	},
	docPage: {
		tabs: {
			options: "Optionen",
			code: "Code",
			api: "API",
			mods: "Mods",
		},
		backgrounds: {
			auto: "Auto",
			default: "Seite",
			light: "Hell",
			dark: "Dunkel",
			checker: "Schachbrett",
		},
		previewRegion: "Vorschau von %{name}",
		preset: "Voreinstellung",
		custom: "Benutzerdefiniert",
		background: "Hintergrund",
		vision: "Sehschwäche",
		linkCopied: "Link kopiert",
		copyLink: "Link kopieren",
		reset: "Zurücksetzen",
		noPreview: "Keine Vorschau für %{id}.",
		sections: "Dokumentationsbereiche",
		code: {
			problems: {
				one: "%{count} Problem — die Vorschau behält den letzten gültigen Code",
				other: "%{count} Probleme — die Vorschau behält den letzten gültigen Code",
			},
			hint: "Code bearbeiten: Vorschau und Optionen folgen",
			copied: "Kopiert",
			copy: "Code kopieren",
			issue: "Zeile %{line}: %{message}",
		},
	},
	theme: {
		color: {
			label: "Farbschema",
			light: "Hell",
			dark: "Dunkel",
			system: "System",
		},
		scale: {
			label: "Skalierung",
			medium: "Mittel",
			large: "Groß",
		},
		dir: {
			label: "Richtung",
			ltr: "LTR",
			rtl: "RTL",
		},
		express: "Express",
		// the switch that shows the custom theme or simba's own look; %{name} is the theme's name
		custom: "„%{name}“ verwenden",
		language: "Sprache",
	},
	api: {
		props: "Props",
		slots: "Slots",
		events: "Events",
		name: "Name",
		description: "Beschreibung",
		type: "Typ",
		default: "Standard",
		styles: "Stile: ",
		spectrumDocs: "Spectrum-CSS-Dokumentation",
		iconType: "Name eines Workflow-Symbols",
		colorType: "CSS-Farbe",
		colorListType: "CSS-Farben, durch Kommas getrennt",
	},
	docs: {
		aboutProp: "Über %{name}",
		coerce: {
			boolean: "ja oder nein erwartet",
			number: "eine Zahl erwartet",
			enum: "eines von %{values} erwartet",
			text: "Text erwartet",
		},
		groups: {
			behaviour: "Verhalten",
			props: "Props",
			content: "Inhalt",
			appearance: "Erscheinungsbild",
			state: "Status",
			link: "Link",
			form: "Formular",
			icon: "Symbol",
			accessibility: "Barrierefreiheit",
			progress: "Fortschritt",
		},
		values: {
			auto: "Automatisch",
			elevated: "Erhöht",
			"2": "Ebene 2",
			"1": "Ebene 1",
			base: "Basis",
			evenly: "Gleichmäßig verteilt",
			around: "Abstand ringsum",
			between: "Abstand dazwischen",
			baseline: "Grundlinie",
			stretch: "Strecken",
			column: "Spalte",
			row: "Zeile",
			clear: "Transparent",
			heading: "Überschrift",
			body: "Fließtext",
			detail: "Detail",
			code: "Code",
			overflow: "Überlauf",
			workflow: "Workflow",
			ui: "UI",
			confirmation: "Bestätigung",
			information: "Information",
			destructive: "Destruktiv",
			side: "Seitlich",
			detached: "Abgesetzt",
			thumbnail: "Miniatur",
			help: "Hilfe",
			heavy: "Kräftig",
			letterSpacing: "Laufweite",
			wordSpacing: "Wortabstand",
			transform: "Groß- und Kleinschreibung",
			decoration: "Textdekoration",
			align: "Ausrichtung",
			verticalAlign: "Vertikale Ausrichtung",
			position: "Hochgestellt",
			caps: "Kapitälchen",
			numeric: "Ziffern",
			features: "Schriftfunktionen",
			more: "Mehr",
			all: "Alle fünf Teile",
			weight: "Schriftstärke",
			size: "Größe",
			family: "Schriftfamilie",
			style: "Schriftschnitt",
			lineHeight: "Zeilenhöhe",
			corners: "Ecken",
			circular: "Rund",
			color: "Farbe",
			hue: "Farbton",
			opacity: "Deckkraft",
			photo: "Ein Bild",
			photos: "Bilder",
			papers: "Dokumente",
			mixed: "Bilder und Dateien",
			asc: "Kleinste zuerst",
			desc: "Größte zuerst",
			rectangle: "Rechteck",
			password: "Passwort",
			time: "Uhrzeit",
			noSearchResults: "Keine Treffer",
			timeout: "Zeitüberschreitung",
			unauthorized: "Nicht erlaubt",
			unavailable: "Nicht verfügbar",
			search: "Suche",
			text: "Text",
			date: "Datum",
			number: "Zahl",
			email: "E-Mail",
			tel: "Telefon",
			url: "Webadresse",
			"top-start": "Oben links",
			"top-end": "Oben rechts",
			"bottom-start": "Unten links",
			"bottom-end": "Unten rechts",
			page: "Seitenschaltflächen",
			and: "Alle davon",
			or: "Eine davon",
			menu: "Dinge zum Tun",
			listbox: "Auswahl",
			single: "Eins nach dem anderen",
			multiple: "Mehrere",
			explicit: "Seite eingeben",
			button: "Zurück und Weiter",
			standalone: "Allein stehend",
			marker: "Markerstreifen",
			full: "Ganze Zeile",
			underline: "Unterstrichen",
			upload: "Hochladen",
			notFound: "Nichts gefunden",
			error: "Fehler",
			polite: "Auf eine Pause warten",
			assertive: "Unterbrechen",
			staticBlack: "Statisch schwarz",
			inline: "In der Zeile",
			screen: "Über der Seite",
			invalid: "Geprüft und falsch",
			valid: "Geprüft und richtig",
			contains: "Überall",
			starts: "Am Anfang",
			decimal: "Schlichte Zahl",
			currency: "Geld",
			percent: "Prozent",
			browser: "Browserfenster",
			phone: "Telefon",
			both: "Beides",
			square: "Quadrat",
			"hue-lightness": "Regenbogen: Farbton und Helligkeit",
			"hue-saturation": "Regenbogen: Farbton und Stärke",
			hsv: "HSV",
			oklch: "OKLCH",
			okhsv: "OKHSV",
			hex: "Hex",
			rgb: "rgb()",
			hsl: "hsl()",
			x: "Wie viel Farbe",
			y: "Wie hell",
			saturation: "Wie viel Farbe",
			value: "Wie hell",
			alpha: "Wie deckend",
			center: "Mittig",
			"space-between": "Verteilt",
			vertical: "Stehend",
			horizontal: "Liegend",
			overBackground: "Über Hintergrund",
			staticWhite: "Statisch weiß",
			pointerdown: "Beim Drücken",
			click: "Beim Loslassen",
			start: "Startkante",
			end: "Endkante",
			compact: "Kompakt",
			regular: "Normal",
			spacious: "Großzügig",
			checkbox: "Eckmarke",
			ordered: "Nummeriert",
			highlight: "Nur hervorheben",
			image: "Bild",
			file: "Datei",
			folder: "Ordner",
			chevron: "Winkelzeichen",
			slash: "Schrägstrich",
			dot: "Punkt",
			toolbar: "Symbolleiste",
			group: "Gruppe",
			left: "Links",
			right: "Rechts",
			informative: "Informativ",
			neutral: "Neutral",
			colored: "Nach Status",
			positive: "Positiv",
			notice: "Hinweis",
			negative: "Negativ",
			gray: "Grau",
			red: "Rot",
			orange: "Orange",
			yellow: "Gelb",
			chartreuse: "Chartreuse",
			celery: "Sellerie",
			green: "Grün",
			seafoam: "Seegrün",
			cyan: "Cyan",
			indigo: "Indigo",
			purple: "Violett",
			fuchsia: "Fuchsia",
			magenta: "Magenta",
			blue: "Blau",
			none: "Nicht fixiert",
			"block-start": "Oben",
			"block-end": "Unten",
			"inline-start": "Anfang",
			"inline-end": "Ende",
			online: "Online",
			idle: "Abwesend",
			busy: "Beschäftigt",
			offline: "Offline",
			XXXS: "Extrem extra klein",
			XXXL: "Extrem extra groß",
			standard: "Standard",
			quiet: "Leise",
			white: "Statisch weiß",
			black: "Statisch schwarz",
			default: "Standard",
			current: "Textfarbe",
			XXS: "Extra extra klein",
			XS: "Extra klein",
			S: "Klein",
			M: "Mittel",
			L: "Groß",
			XL: "Extra groß",
			XXL: "Extra extra groß",
			accent: "Akzent",
			primary: "Primär",
			secondary: "Sekundär",
			success: "Erfolg",
			danger: "Gefahr",
			warning: "Warnung",
			info: "Info",
			light: "Hell",
			dark: "Dunkel",
			fill: "Gefüllt",
			outline: "Umriss",
			top: "Oben",
			bottom: "Unten",
			fullscreen: "Vollbild",
			fullscreenTakeover: "Randlos",
			verticalRight: "Rechte Seite",
			step: "Einzeln",
			continuous: "Hört nie auf",
		},
	},
	components: {
		"app-frame": {
			name: "App-Rahmen",
			description:
				"Das Gerüst einer App: Kopf, Navigation an der Seite, die Seite selbst und bei Bedarf Seitenleiste und Fußzeile – jeweils als Landmarke, die ein Screenreader erwartet. Wird der Rahmen – nicht das Fenster – schmal, wird die Navigation zu einem Panel hinter einer Menüschaltfläche.",
			props: {
				stickyHeader: { description: "Der Kopf bleibt beim Scrollen oben, die Navigation daneben." },
				navWidth: { description: "Wie breit die Navigation neben der Seite ist: eine CSS-Länge oder Pixel." },
				asideWidth: { description: "Wie breit die Seitenleiste ist, falls es eine gibt." },
				narrowAt: {
					description:
						"Unter dieser Breite – der des Rahmens – wird die Navigation zu einem Panel hinter einer Menüschaltfläche. Leer: nie.",
				},
				navOpen: { description: "Das Panel ist offen (nur schmal)." },
				contained: {
					description:
						"Füllt den umgebenden Bereich statt des Fensters – für eine App innerhalb einer Seite; das Panel gleitet nur über den Rahmen.",
				},
				navLabel: { description: "Wie die Navigation heißt; wird als Name der Landmarke vorgelesen." },
				menuLabel: { description: "Wie die Menüschaltfläche heißt, die sie öffnet." },
			},
			presets: {
				default: "Breit",
				narrow: "Schmal",
				narrowOpen: "Schmal, Menü offen",
			},
			slots: {
				header: "Was oben quer steht: die Marke, Steuerelemente für die ganze App.",
				nav: "Die Navigation an der Seite, meist eine SideNav.",
				default: "Die Seite.",
				aside: "Etwas neben der Seite: Details, Hilfe, Aktivität.",
				footer: "Was unten steht.",
			},
			demo: {
				aside: "Details zur geöffneten Nachricht",
				brand: "Simba Mail",
				sections: "Ordner",
				inbox: "Posteingang",
				sent: "Gesendet",
				drafts: "Entwürfe",
				page: "Hier steht die Seite.",
				footer: "Eine Fußzeile",
			},
		},
		"scroll-area": {
			name: "Scrollbereich",
			description:
				"Ein Bereich, der für sich scrollt und das Scrollen bei sich behält. Benannt ist er eine Region mit eigenem Tab-Stopp, damit auch die Tastatur scrollen kann.",
			props: {
				direction: { description: "In welche Richtung er scrollt." },
				maxHeight: { description: "Wie hoch er höchstens wird, bevor er scrollt: eine CSS-Länge oder Pixel." },
				label: {
					description: "Was er enthält; wird als Name einer Region vorgelesen. Benannt bekommt er einen Tab-Stopp.",
				},
				contain: { description: "Ein Wischen, das das Ende erreicht, scrollt nicht die Seite dahinter weiter." },
			},
			presets: {
				default: "Nach unten",
				horizontal: "Quer",
			},
			slots: {
				default: "Was gescrollt wird.",
			},
			demo: {
				row: "Zeile %{n}",
			},
		},
		toolbar: {
			name: "Werkzeugleiste",
			description:
				"Eine Reihe von Bedienelementen, die die Tastatur als einen Stopp behandelt: Tab führt zum zuletzt benutzten, die Pfeiltasten wechseln zwischen ihnen, Tab verlässt die Leiste. Textfelder behalten ihre Pfeiltasten.",
			props: {
				size: {
					description:
						"Eine Größe für die Bedienelemente darin: Jedes ohne eigene Größe übernimmt sie. Auto lässt sie, wie sie sind.",
				},
				overflow: {
					description:
						"Schaltflächen, die nicht passen, kommen in ein Mehr-Menü am Ende statt in eine neue Zeile. Nur Schaltflächen wandern; Auswahl und Suche bleiben.",
				},
				moreLabel: { description: "Wie die Schaltfläche des Mehr-Menüs heißt." },
				label: { description: "Wofür die Bedienelemente sind; wird als Name vorgelesen. Nötig, wenn es mehrere gibt." },
				wrap: {
					description: "Bedienelemente, die nicht passen, kommen in eine neue Zeile, statt abgeschnitten zu werden.",
				},
				gap: {
					description: "Der Abstand zwischen den Bedienelementen: eine Spectrum-Abstandsstufe oder ein CSS-Wert.",
				},
				plainTabbing: { description: "Schaltet die Pfeiltasten ab; jedes Bedienelement bleibt ein eigener Tab-Stopp." },
			},
			presets: {
				small: "Kleine Elemente",
				overflow: "Mehr-Menü",
				default: "Pfeiltasten",
				plainTabbing: "Jedes Element ein Tab-Stopp",
			},
			slots: {
				default: "Die Bedienelemente, der Reihe nach.",
			},
			demo: {
				bold: "Fett",
				italic: "Kursiv",
				underline: "Unterstrichen",
				style: "Stil",
				body: "Fließtext",
				heading: "Überschrift",
				find: "Suchen",
			},
		},
		container: {
			name: "Container",
			description:
				"Hält Inhalte auf lesbarer Breite, mit Abstand zu beiden Seiten. S ist eine Lesespalte, M eine Seite mit Formularen, L eine Seite mit Tabellen – oder eine eigene Breite.",
			props: {
				size: { description: "Wie breit der Inhalt werden darf." },
				maxWidth: { description: "Eine eigene Breite statt der Größe: eine CSS-Länge oder Pixel." },
				padding: { description: "Abstand zu beiden Seiten – alles, was ein schmales Fenster bekommt." },
				centered: { description: "In der Mitte statt am Anfang." },
			},
			presets: {
				default: "Breite Seite",
				reading: "Lesespalte",
				own: "Eigene Breite",
			},
			slots: {
				default: "Der Seiteninhalt.",
			},
			demo: {
				content: "Inhalt",
			},
		},
		"page-header": {
			name: "Seitenkopf",
			description:
				"Der Titel einer Seite, eine Zeile, wozu sie dient, und ihre Aktionen in derselben Zeile. Die Aktionen rutschen unter den Titel, wenn der Kopf – nicht das Fenster – zu schmal wird.",
			props: {
				heading: { description: "Der Titel der Seite." },
				description: { description: "Ein, zwei Sätze unter dem Titel." },
				level: { description: "Welche Überschriftenebene sie in der Gliederung ist; der Titel der Seite ist ihre h1." },
				size: { description: "Wie groß der Titel ist, in der Überschriftenskala von Spectrum." },
				divider: { description: "Eine Linie unter dem ganzen Kopf, zwischen ihm und der Seite." },
			},
			presets: {
				default: "Mit Aktion",
				divider: "Mit Trennlinie",
				small: "Abschnittsgröße",
			},
			slots: {
				actions: "Schaltflächen für das, was auf der Seite möglich ist, am Ende der Titelzeile.",
				default: "Alles unter dem ganzen Kopf: Brotkrumen, Tabs.",
			},
			demo: {
				action: "Verfassen",
			},
		},
		"visually-hidden": {
			name: "Visuell verborgen",
			description:
				"Text, den ein Screenreader vorliest und die Seite nicht zeigt: der Name einer Spalte über Kästchen, was ein Symbol tut. Mit focusable erscheint er, sobald Tab ihn erreicht – wie ein Sprunglink.",
			props: {
				focusable: {
					description: "Sichtbar, solange etwas darin den Tastaturfokus hat: ein Link „Zum Inhalt springen“.",
				},
			},
			slots: { default: "Der zu verbergende Text oder Link." },
			presets: {
				default: "Verborgener Text",
				skipLink: "Sprunglink",
			},
			demo: {
				note: "Hier ist nichts zu sehen, aber ein Screenreader liest „Drei neue Nachrichten“.",
				hidden: "Drei neue Nachrichten",
				tab: "Drücke Tab: Der Link darunter erscheint, solange er den Fokus hat.",
				skip: "Zum Inhalt springen",
			},
		},
		box: {
			name: "Box",
			description:
				"Eine Fläche für Inhalte: eine der Hintergrundebenen von Spectrum, mit Innenabstand und meist einem Rand. Card bringt Überschrift und Aktionen mit; Well ist der vertiefte Rahmen.",
			props: {
				layer: {
					description:
						"Welcher Spectrum-Hintergrund sie füllt: die Seite (Basis), ein Panel darauf (1), etwas darauf (2) oder keiner.",
				},
				padding: { description: "Innenabstand: eine Spectrum-Abstandsstufe oder ein CSS-Abstandswert." },
				bordered: { description: "Eine Linie um den Rand, im Grau einer Spectrum-Karte." },
				radius: { description: "Wie rund die Ecken sind." },
				label: {
					description:
						"Was die Box enthält; wird als Name eines Bereichs vorgelesen, zu dem ein Screenreader springen kann.",
				},
			},
			slots: { default: "Was die Box enthält." },
			presets: {
				default: "Panel",
				layer2: "Auf einem Panel",
				elevated: "Erhöht",
				region: "Benannter Bereich",
			},
			demo: {
				text: "Auf einer Box kann alles Mögliche liegen.",
			},
		},
		spacer: {
			name: "Spacer",
			description:
				"Platz in einem Flex: der ganze Rest, der Folgendes ans andere Ende schiebt, oder eine feste Menge. Ein Screenreader überspringt ihn.",
			props: {
				size: {
					description:
						"Leer: der ganze restliche Platz. Gesetzt: genau so viel, als Spectrum-Abstandsstufe oder CSS-Wert.",
				},
			},
			presets: {
				default: "Der ganze Rest",
				fixed: "Eine feste Menge",
			},
		},
		grid: {
			name: "Grid",
			description:
				"Legt seine Kinder in Spalten: eine feste Anzahl, so viele wie passen, oder selbst bemessene. Es kann zu einer Spalte werden, wenn es selbst – nicht das Fenster – zu schmal wird.",
			props: {
				columns: {
					description:
						"Wie viele Spalten ('3'), 'auto' für so viele, wie bei minItemWidth passen, oder die Spalten selbst ('2fr 1fr').",
				},
				minItemWidth: { description: "Die kleinste Spaltenbreite bei columns 'auto': eine CSS-Länge oder Pixel." },
				gap: { description: "Der Abstand zwischen den Zellen, wie bei Flex." },
				rowGap: { description: "Der Abstand zwischen Zeilen, wenn er von gap abweicht." },
				align: { description: "Wie die Zellen in ihren Zeilen ausgerichtet sind." },
				stackBelow: {
					description:
						"Unter dieser Breite – der eigenen, nicht der des Fensters – wird es einspaltig. Eine CSS-Länge oder Pixel.",
				},
				list: { description: "Die Kinder sind die Einträge einer Liste, die ein Screenreader mitzählt." },
				label: { description: "Wie das Grid oder die Liste heißt; wird als Name vorgelesen." },
			},
			slots: { default: "Die in Spalten anzuordnenden Kinder." },
			presets: {
				default: "So viele wie passen",
				three: "Drei Spalten",
				split: "Teilung, die stapelt",
				sidebar: "Fest und flexibel",
			},
		},
		flex: {
			name: "Flex",
			description:
				"Legt seine Kinder in eine Zeile oder Spalte, mit Abstand dazwischen. Es hat keinen eigenen Store und kostet daher etwa so viel wie ein div.",
			props: {
				direction: { description: "Ob die Kinder in einer Zeile oder einer Spalte stehen." },
				gap: {
					description:
						"Der Abstand zwischen den Kindern: eine Spectrum-Abstandsstufe ('300') oder ein beliebiger CSS-Abstandswert ('1rem', 'clamp(…)').",
				},
				align: { description: "Wie die Kinder quer zur Richtung ausgerichtet sind." },
				justify: { description: "Wie die Kinder den Platz entlang der Richtung aufteilen." },
				wrap: { description: "Kinder, die nicht passen, kommen in eine neue Zeile." },
				inline: { description: "Steht im Textfluss, so breit wie seine Kinder, statt eine eigene Zeile einzunehmen." },
				padding: { description: "Abstand zum Rand, wie bei gap; bis zu vier Werte wie bei CSS-padding." },
				list: { description: "Die Kinder sind die Einträge einer Liste, die ein Screenreader mitzählt." },
				label: { description: "Wie die Gruppe oder Liste heißt; wird als Name vorgelesen." },
			},
			slots: { default: "Die anzuordnenden Kinder." },
			presets: {
				default: "Standard",
				column: "Spalte",
				toolbar: "Enden auseinander",
				wrapping: "Umbrechend",
				css: "CSS-Werte",
			},
		},
		"time-field": {
			name: "Zeitfeld",
			description:
				"Eine Uhrzeit, getippt oder gewählt. Es nimmt eine Uhrzeit so, wie man sie schreibt — 14:30, 2pm, 9h30 —, zeigt sie in der Schreibweise der Lesenden und sendet HH:MM im 24-Stunden-Format.",
			props: {
				value: { description: "Die Uhrzeit, die ein Formular sendet: HH:MM im 24-Stunden-Format, oder leer." },
				text: { description: "Was im Feld steht, während getippt wird. Von der Komponente geschrieben." },
				label: { description: "Die Worte über dem Feld." },
				placeholder: { description: "Wird angezeigt, solange das Feld leer ist." },
				locale: { description: "Die Sprache, in der die Uhrzeit geschrieben wird. Leer ist die der Lesenden." },
				min: {
					description:
						"Die früheste Uhrzeit, als HH:MM. Die Liste beginnt dort, und eine frühere Uhrzeit ist ungültig.",
				},
				max: {
					description: "Die späteste Uhrzeit, als HH:MM. Liegt sie vor min, reicht der Bereich über Mitternacht.",
				},
				step: {
					description:
						"Minuten zwischen den Uhrzeiten der Liste, und wie weit die Pfeiltasten die Uhrzeit verschieben.",
				},
				size: { description: "Größe des Feldes und seiner Bedienelemente." },
				quiet: { description: "Lässt den Rahmen weg, bis das Feld benutzt wird." },
				sideLabel: { description: "Die Beschriftung neben statt über dem Feld." },
				fullWidth: { description: "Das Feld füllt seinen Container." },
				clearable: { description: "Ein Kreuz am Ende des Feldes, das es leert." },
				validation: {
					description:
						"Gültig, ungültig oder keines von beidem. Text, der keine Uhrzeit ist, oder eine Uhrzeit außerhalb von min und max ist in jedem Fall ungültig.",
				},
				helpText: { description: "Eine Zeile unter dem Feld." },
				errorText: { description: "Ersetzt den Hilfetext, solange das Feld ungültig ist." },
				required: { description: "Das Formular wird ohne diesen Wert nicht gesendet." },
				readOnly: { description: "Wird angezeigt und vorgelesen, aber nicht geändert." },
				disabled: { description: "Das Feld kann nicht benutzt werden." },
				name: { description: "Der Name, unter dem ein Formular die Uhrzeit als HH:MM sendet." },
				open: { description: "Ob die Liste offen ist." },
			},
			presets: {
				default: "Standard",
				officeHours: "Bürozeiten, alle 15 Minuten",
				german: "Auf Deutsch",
				open: "Offen",
				sideLabel: "Beschriftung daneben",
				invalid: "Ungültig",
				disabled: "Deaktiviert",
			},
			events: {
				change:
					"Eine Uhrzeit steht fest: gewählt, per Pfeiltaste erreicht oder getippt und verlassen. Das Detail trägt den Wert und den Text.",
				input: "Die Uhrzeit wird gerade getippt.",
				open: "Die Liste ging auf oder zu.",
			},
		},
		"tree-view": {
			name: "Baumansicht",
			description:
				"Ordner und ihr Inhalt, eine Zeile je Eintrag, die sich an Ort und Stelle öffnen und schließen: die Seitenleiste eines Dateibrowsers, ein Ebenenbereich, ein Inhaltsverzeichnis. Ein Tabstopp; die Pfeiltasten gehen durch die Zeilen, rechts und links öffnen und schließen.",
			props: {
				items: {
					description:
						"Die Zeilen, jede mit label und vielleicht value, icon, thumbnail, disabled und children. Eine oberste Zeile mit heading ist ein Abschnittstitel.",
				},
				size: { description: "Größe der Zeilen." },
				variant: {
					description: "Zeilen von Rand zu Rand, als einzelne Kacheln oder mit Miniatur vor der Beschriftung.",
				},
				quiet: { description: "Kein Hintergrund auf den Zeilen, bis sie überfahren oder ausgewählt werden." },
				selection: { description: "Keine, eine Zeile auf einmal oder mehrere." },
				selected: { description: "Die Schlüssel der ausgewählten Zeilen." },
				expanded: { description: "Die Schlüssel der offenen Ordner." },
				label: { description: "Wie der Baum für Screenreader heißt." },
			},
			presets: {
				default: "Standard",
				quiet: "Dezent",
				detached: "Abgesetzt",
				thumbnail: "Miniaturen",
				multiple: "Mehrere ausgewählt",
				small: "Klein",
				large: "Groß",
			},
			events: {
				select: "Eine Zeile wurde ausgewählt; detail enthält ihren Schlüssel und die nun ausgewählten.",
				toggle: "Ein Ordner ging auf oder zu; detail enthält seinen Schlüssel und open.",
			},
			demo: {
				projects: "Projekte",
				archive: "Archiv",
				music: "Musik",
			},
		},
		form: {
			name: "Formular",
			description:
				"Felder mit ihren Beschriftungen, darüber oder in einer eigenen Spalte daneben, und die Schaltflächen zum Absenden. Jedes Feld steht mit seiner Beschriftung in einem FormItem. Es ist ein echtes Formular: Enter sendet es ab, der Browser prüft Pflichtfelder, und submit enthält die Werte.",
			props: {
				labelPosition: { description: "Beschriftungen über den Feldern oder in einer eigenen Spalte daneben." },
				labelAlignment: { description: "Wie Beschriftungen neben den Feldern in ihrer Spalte ausgerichtet sind." },
				disabled: { description: "Schaltet alle Felder darin auf einmal ab." },
				name: { description: "Der Name des Formulars, für die Skripte der Seite." },
				action: {
					description:
						"Wohin der Browser es sendet. Leer behält es in der Seite: submit enthält die Werte, und die Seite sendet sie.",
				},
				method: { description: "Wie der Browser es sendet, wenn es eine action hat." },
				noValidate: { description: "Überspringt die Prüfungen des Browsers, für eine Seite mit eigenen." },
				label: { description: "Wie das Formular für Screenreader heißt; damit wird es zu einer Landmarke." },
			},
			presets: {
				default: "Beschriftungen darüber",
				side: "Beschriftungen daneben",
				sideEnd: "Beschriftungen daneben, am Ende",
				disabled: "Deaktiviert",
			},
			events: {
				submit: "Es wurde abgesendet; detail enthält values, einen je Feldname, und das Formularelement.",
				reset: "Alle Felder wurden zurückgesetzt.",
			},
			slots: {
				default: "Die FormItems, jeweils Beschriftung und Feld.",
			},
			demo: {
				name: "Name",
				email: "E-Mail",
				updates: "Neuigkeiten erhalten",
				reset: "Leeren",
				send: "Senden",
			},
		},
		tray: {
			name: "Ablage",
			description:
				"Ein Bereich, der vom unteren Fensterrand über die abgedunkelte Seite gleitet, für das, was auf großen Bildschirmen ein Popover oder Dialog enthielte: ein Menü, eine Auswahl, ein kurzes Formular. Im Hochformat so breit wie das Fenster, im Querformat 375 px.",
			props: {
				label: { description: "Wie die Ablage für Screenreader heißt. Eine Überschrift im Inhalt benennt sie besser." },
				dismissable: { description: "Ein Klick auf die abgedunkelte Seite schließt sie." },
				dismissOnEscape: { description: "Escape schließt sie." },
				open: { description: "Ob sie angezeigt wird." },
			},
			presets: {
				default: "Standard",
				mustAnswer: "Muss beantwortet werden",
			},
			events: {
				close: "Sie ging zu, durch Escape, einen Klick auf die Seite oder weil die Seite open setzte.",
			},
			slots: {
				default: "Was die Ablage enthält.",
			},
			demo: {
				open: "Ablage öffnen",
				heading: "Sortieren nach",
				name: "Name",
				date: "Änderungsdatum",
				size: "Größe",
			},
		},
		"alert-dialog": {
			name: "Warndialog",
			description:
				"Eine Frage oder Warnung, auf die die Seite wartet, etwa „3 Dateien löschen?“, mit ein paar Worten dazu und bis zu drei Schaltflächen. Escape bricht ab; ein Klick auf die abgedunkelte Seite bewirkt nichts. Im Code fragt confirm() und wartet auf die Antwort.",
			props: {
				variant: {
					description:
						"Spectrums Art: Bestätigung (eine Akzent-Schaltfläche), Information, Warnung und Fehler (eine Kontur-Schaltfläche; Warnung und Fehler mit Zeichen) oder destruktiv (eine rote Schaltfläche, und der Fokus beginnt auf Abbrechen).",
				},
				heading: { description: "Die Frage, die den Dialog für Screenreader benennt." },
				content: {
					description: "Der Text unter der Überschrift, der ihn für Screenreader beschreibt. Kinder ersetzen ihn.",
				},
				primaryLabel: { description: "Die Antwort, um die der Dialog bittet: zuletzt und am deutlichsten." },
				secondaryLabel: { description: "Eine zweite Antwort vor der Hauptantwort. Leer heißt keine." },
				cancelLabel: { description: "Der Ausweg ohne Antwort, zuerst. Leer heißt keiner." },
				dismissOnEscape: {
					description: "Escape bricht ab. Aus für einen, der mit einer Schaltfläche beantwortet werden muss.",
				},
				open: { description: "Ob er angezeigt wird. Jede Schaltfläche schließt ihn." },
			},
			presets: {
				default: "Bestätigung",
				information: "Information",
				warning: "Warnung",
				error: "Fehler",
				destructive: "Destruktiv",
			},
			events: {
				primary: "Die Hauptschaltfläche wurde gedrückt.",
				secondary: "Die zweite Schaltfläche wurde gedrückt.",
				cancel: "Abbrechen oder Escape wurde gedrückt.",
				close: "Er ging zu; answer im detail ist primary, secondary oder cancel.",
			},
			slots: {
				default: "Der Text unter der Überschrift, anstelle von content.",
			},
			demo: {
				open: "Dialog öffnen",
				ask: "Mit confirm() fragen",
				answer: "Die Antwort:",
			},
		},
		"alert-banner": {
			name: "Warnbanner",
			description:
				"Eine Leiste oben über einer Seite oder einem Bereich mit etwas, das die ganze App betrifft, etwa eine verlorene Verbindung oder eine ablaufende Sitzung, und vielleicht eine Sache, die man dagegen tun kann. Eine Meldung zu einem Teil der Seite ist ein Inline-Hinweis, eine, die kommt und geht, ein Toast.",
			props: {
				variant: {
					description:
						"Neutral, Info, Positiv, Warnung oder Negativ. Positiv und Warnung kommen von simba, auf Spectrums eigenen Positiv- und Hinweisfarben; Warnung ist dunkler Text auf Orange.",
				},
				text: { description: "Die Meldung. Kinder ersetzen sie." },
				actionLabel: {
					description: "Die eine Sache, die man tun kann, als Kontur-Schaltfläche am Ende. Leer heißt keine.",
				},
				dismissable: {
					description:
						"Eine Schließen-Schaltfläche hinter einem Trenner. Aus für ein Banner, das bleiben muss, bis seine Ursache behoben ist.",
				},
				closeLabel: { description: "Wie die Schließen-Schaltfläche für Screenreader heißt." },
				open: { description: "Ob es angezeigt wird. Die Schließen-Schaltfläche schließt es." },
			},
			presets: {
				default: "Standard",
				info: "Info",
				positive: "Positiv",
				warning: "Warnung",
				negative: "Negativ",
				fixed: "Nicht schließbar",
			},
			events: {
				action: "Seine Schaltfläche wurde gedrückt.",
				close: "Seine Schließen-Schaltfläche wurde gedrückt, und es ging zu.",
			},
			slots: {
				default: "Die Meldung, anstelle von text.",
			},
		},
		"contextual-help": {
			name: "Kontexthilfe",
			description:
				"Eine kleine, dezente Schaltfläche neben einem Feld oder einer Überschrift, die ein paar Worte dazu öffnet und vielleicht einen Link zum Rest. Für ein, zwei Sätze: Ein Formular oder etwas zum Ausfüllen braucht ein eigenes Popover.",
			props: {
				icon: { description: "Info für Wissenswertes zum Element daneben, oder Hilfe für seine Bedienung." },
				heading: { description: "Der Titel oben auf der Karte, der sie auch für Screenreader benennt." },
				body: { description: "Der Text unter der Überschrift. Kinder ersetzen ihn, für mehr als ein, zwei Sätze." },
				linkLabel: { description: "Der Text eines Links am Ende, dorthin, wo alles steht." },
				linkHref: { description: "Wohin dieser Link führt. Der Link erscheint nur mit beidem." },
				placement: { description: "Auf welcher Seite der Schaltfläche die Karte aufgeht." },
				alignment: { description: "Wo die Karte entlang dieser Seite ausgerichtet ist." },
				label: {
					description:
						"Wie die Schaltfläche für Screenreader heißt. Leer ist „Information“ oder „Hilfe“, je nach Symbol.",
				},
				open: { description: "Ob die Karte angezeigt wird. Escape oder ein Klick außerhalb schließt sie." },
			},
			presets: {
				default: "Standard",
				open: "Offen",
				withLink: "Mit Link",
				above: "Darüber",
			},
			events: {
				open: "Die Karte ging auf oder zu; detail ist true, wenn sie aufging.",
			},
			slots: {
				default: "Der Text unter der Überschrift, anstelle von body.",
			},
			demo: {
				label: "Berechtigungen",
			},
		},
		toast: {
			name: "Toast",
			description:
				"Eine kurze Meldung, die nach einem Ereignis über der Seite erscheint, etwa „Gespeichert“ oder „Hochladen fehlgeschlagen“, und von selbst verschwindet. Eine ToastRegion in die Seite setzen und toast() aufrufen; die Zeit steht still, solange der Zeiger oder der Fokus darauf ist. Was die Aktion tut, kann eine Funktion sein: onAction am Tag oder in toast(). Er blendet sich wie ein Popover ein und aus.",
			props: {
				variant: { description: "Neutral, Info, Positiv oder Negativ." },
				message: { description: "Die Meldung. Kinder ersetzen sie." },
				actionLabel: {
					description: "Eine Sache, die man tun kann, als Kontur-Schaltfläche. Ein Toast mit einer läuft nicht ab.",
				},
				dismissable: { description: "Seine Schließen-Schaltfläche." },
				timeout: {
					description:
						"Wie lange er bleibt, in Millisekunden, mindestens 5000. 0 hält ihn, bis er geschlossen wird. Der Playground beginnt bei 0, damit er stehen bleibt.",
				},
				closeLabel: { description: "Wie die Schließen-Schaltfläche für Screenreader heißt." },
				open: { description: "Ob er angezeigt wird. Er geht zu, wenn seine Zeit um ist oder er geschlossen wird." },
				id: { description: "Welcher Toast in einer Warteschlange das ist. Dieselbe ID zweimal ersetzt den ersten." },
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
		},
		tooltip: {
			name: "Tooltip",
			description:
				"Eine kurze Beschriftung, die neben einem Bedienelement erscheint, solange der Zeiger darauf ruht oder es den Tastaturfokus hat. Sie benennt oder erklärt das Element: Längeres zum Lesen oder etwas zum Drücken gehört in ein Popover.",
			props: {
				color: {
					description:
						"Ein eigener Hintergrund in einer beliebigen CSS-Farbe statt dem der Variante (ihr Zeichen bleibt). Der Text wird schwarz oder weiß, je nachdem, was darauf lesbar ist.",
				},
				label: { description: "Der angezeigte Text. Kurz halten: ein Name oder eine Zeile." },
				variant: {
					description:
						"Alle Farben, die ein Badge hat: Neutral und Akzent; Info, Positiv, Hinweis und Negativ mit einem Zeichen vor dem Text; die vierzehn benannten Farben von Grau bis Magenta; oder transparent, nur der Text auf dem, was dahinter liegt.",
				},
				placement: {
					description: "Auf welcher Seite des Elements er erscheint. Anfang und Ende folgen der Leserichtung.",
				},
				alignment: { description: "Wo er entlang dieser Seite ausgerichtet ist." },
				tip: { description: "Das kleine Dreieck, das auf das Element zeigt." },
				delay: {
					description:
						"Wie lange der Zeiger ruht, bevor er erscheint, in Millisekunden. Tastaturfokus öffnet ihn sofort.",
				},
				disabled: { description: "Erscheint nie." },
				open: {
					description:
						"Ob er angezeigt wird. Setzen, um einen Tooltip für eine Tour oder einen Screenshot offen zu halten.",
				},
			},
			presets: {
				notice: "Hinweis",
				purple: "Lila",
				yellow: "Gelb",
				accent: "Akzent",
				clear: "Transparent",
				custom: "Eigene Farbe",
				default: "Standard",
				open: "Offen",
				below: "Darunter",
				beside: "Daneben",
				info: "Info",
				positive: "Positiv",
				negative: "Negativ",
			},
			slots: {
				default: "Das Element, zu dem er gehört: sein erstes Kind, das er mit aria-describedby beschreibt.",
			},
			demo: {
				button: "Link kopieren",
			},
		},
		code: {
			name: "Code",
			description: "Ein Name, ein Wert oder eine Codezeile, in Spectrums Codeschrift.",
			props: {
				color: {
					description:
						"Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-code-font-color.",
				},
				inline: { description: "In der Zeile des umgebenden Texts statt als eigener Block." },
				noMargin: {
					description: "Ohne den Abstand, den Spectrum in einem Typography-Block darüber und darunter setzt.",
				},
				pre: { description: "Ein Codeblock, der Zeilenumbrüche und Leerzeichen behält, in einem <pre>." },
				text: { description: "Die Worte, wenn das Tag keine eigenen Kinder hat." },
				size: { description: "Größe auf Spectrums Codeskala, XS bis XL." },
				strong: { description: "Kräftiger, wie Spectrums Variante „strong“." },
				emphasized: {
					description: "Betont: kursiv in lateinischen Schriften, kräftiger in Chinesisch, Japanisch und Koreanisch.",
				},
			},
			presets: {
				block: "Codeblock",
				default: "Standard",
				large: "Groß",
				strong: "Kräftig",
			},
			slots: {
				default: "Der Code.",
			},
		},
		detail: {
			name: "Detail",
			description: "Spectrums kleine Großbuchstaben: die Beschriftung über einer Gruppe, oder wann etwas geschah.",
			props: {
				color: {
					description:
						"Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-detail-font-color.",
				},
				inline: { description: "In der Zeile des umgebenden Texts statt als eigener Block." },
				noMargin: {
					description: "Ohne den Abstand, den Spectrum in einem Typography-Block darüber und darunter setzt.",
				},
				text: { description: "Die Worte, wenn das Tag keine eigenen Kinder hat." },
				size: { description: "Größe auf Spectrums Detailskala, S bis XL." },
				light: { description: "Spectrums leichteres Gewicht für ein Detail." },
				serif: { description: "In Spectrums Serifenschrift statt der serifenlosen gesetzt." },
				strong: { description: "Kräftiger, wie Spectrums Variante „strong“." },
				emphasized: {
					description: "Betont: kursiv in lateinischen Schriften, kräftiger in Chinesisch, Japanisch und Koreanisch.",
				},
			},
			presets: {
				default: "Standard",
				large: "Groß",
				light: "Leicht",
				serif: "Serifen",
			},
			slots: {
				default: "Die Worte des Details.",
			},
		},
		body: {
			name: "Fließtext",
			description: "Fließtext in Spectrums Schriftskala: ein Absatz, eine Beschreibung, eine Nachricht.",
			props: {
				color: {
					description:
						"Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-body-font-color.",
				},
				inline: { description: "In der Zeile des umgebenden Texts statt als eigener Block." },
				noMargin: {
					description: "Ohne den Abstand, den Spectrum in einem Typography-Block darüber und darunter setzt.",
				},
				text: { description: "Die Worte, wenn das Tag keine eigenen Kinder hat." },
				size: { description: "Größe auf Spectrums Fließtextskala, XS bis XXXL." },
				serif: { description: "In Spectrums Serifenschrift statt der serifenlosen gesetzt." },
				strong: { description: "Kräftiger, wie Spectrums Variante „strong“." },
				emphasized: {
					description: "Betont: kursiv in lateinischen Schriften, kräftiger in Chinesisch, Japanisch und Koreanisch.",
				},
			},
			presets: {
				default: "Standard",
				large: "Groß",
				serif: "Serifen",
				strong: "Kräftig",
				emphasized: "Betont",
			},
			slots: {
				default: "Die Worte des Absatzes.",
			},
		},
		heading: {
			name: "Überschrift",
			description:
				"Der Titel einer Seite oder eines Abschnitts, in Spectrums Schriftskala. Die Gliederungsebene folgt der Größe, wenn sie nicht angegeben ist.",
			props: {
				color: {
					description:
						"Eine eigene Textfarbe in einer beliebigen CSS-Farbe, über Spectrums Hook --mod-heading-font-color.",
				},
				inline: { description: "In der Zeile des umgebenden Texts statt als eigener Block." },
				noMargin: {
					description: "Ohne den Abstand, den Spectrum in einem Typography-Block darüber und darunter setzt.",
				},
				text: { description: "Die Worte, wenn das Tag keine eigenen Kinder hat." },
				size: { description: "Größe auf Spectrums Überschriftenskala, XXS bis XXXL." },
				weight: { description: "Spectrums kräftiges oder leichtes Gewicht; Standard ist sein eigenes." },
				serif: { description: "In Spectrums Serifenschrift statt der serifenlosen gesetzt." },
				strong: { description: "Kräftiger, wie Spectrums Variante „strong“." },
				emphasized: {
					description: "Betont: kursiv in lateinischen Schriften, kräftiger in Chinesisch, Japanisch und Koreanisch.",
				},
				level: {
					description:
						"Welche Überschrift es in der Gliederung der Seite ist, 1 bis 6. 0 leitet sie aus der Größe ab: ab XL ist es 1, L ist 2, M ist 3 und so weiter.",
				},
			},
			presets: {
				default: "Standard",
				large: "Groß",
				heavy: "Kräftig",
				light: "Leicht",
				serif: "Serifen",
				emphasized: "Betont",
			},
			slots: {
				default: "Die Worte der Überschrift.",
			},
		},
		"opacity-checkerboard": {
			name: "Transparenz-Schachbrett",
			description:
				"Spectrums graue Quadrate hinter allem, was transparent ist, damit sich transparent von Weiß unterscheiden lässt.",
			props: {
				position: {
					description:
						"Wo die Quadrate beginnen, als CSS-Hintergrundposition. Zwei Schachbretter nebeneinander passen zusammen, wenn sie sie teilen. Leer ist links oben.",
				},
				size: { description: "Die Seitenlänge eines Quadrats, als CSS-Länge. Leer ist die von Spectrum." },
			},
			presets: {
				default: "Standard",
				small: "Kleine Quadrate",
				shifted: "Verschoben",
			},
			slots: {
				default: "Was über dem Muster liegt.",
			},
			demo: {
				leaf: "Ein freigestelltes Blatt",
			},
		},
		underlay: {
			name: "Unterlage",
			description:
				"Die abgedunkelte Schicht hinter einem Overlay, das eine Seite selbst baut. Modal, Dialog und Drawer nutzen stattdessen den Hintergrund des Browsers.",
			props: {
				open: { description: "Ob sie angezeigt wird. Sie blendet ein und aus und nimmt nur offen Klicks an." },
				contained: { description: "Dunkelt das positionierte Elternelement ab statt des ganzen Fensters." },
			},
			presets: {
				default: "Offen",
				shut: "Geschlossen",
			},
			events: {
				press: "Sie wurde gedrückt – so schließt eine Seite das Overlay darüber.",
			},
			demo: {
				text: "Das Feld unter der Unterlage. Drücken Sie auf den abgedunkelten Bereich, um sie zu schließen.",
			},
		},
		typography: {
			name: "Typografie",
			description:
				"Ein Block aus Überschriften, Absätzen, Details und Code mit Spectrums Abständen dazwischen. Die Einstellungen hier gelten für alle vier Tags zugleich; jedes übernimmt, was es kennt, und der Code zeigt jedes einzeln.",
			props: {
				lang: {
					description:
						"Die Sprache des Textes darin. Spectrum setzt Chinesisch, Japanisch und Koreanisch in seinen CJK-Schriften und -Größen, Arabisch und Hebräisch in deren. Leer überlässt es der Seite. Das Feld schlägt die Sprachen dieser Dokumentation vor; jeder Sprachcode lässt sich eintippen.",
				},
				parts: {
					description:
						"Welche der vier gezeigt werden: Detail, Überschrift, Fließtext und Code lassen sich einzeln ein- und ausschalten, zu Beginn alle vier.",
				},
				text: { description: "Der Text, den jedes Tag zeigt. Leer zeigt jedes seinen eigenen." },
				size: { description: "Die Größe für alle vier. Ein Tag ohne diese Größe nimmt die nächstliegende." },
				color: { description: "Eine Textfarbe für alle vier, über den font-color-Hook jedes Tags." },
				serif: { description: "Spectrums Serifenschrift, für alle außer Code." },
				emphasized: { description: "Betont: kursiv in lateinischen Schriften." },
				strong: { description: "Kräftig: ein schwererer Schnitt." },
				light: {
					description: "Der leichte Schnitt einer Überschrift und eines Details. Fließtext und Code haben keinen.",
				},
				inline: { description: "Jedes in der Zeile des umgebenden Texts." },
				pre: { description: "Code als Block, der seine Zeilenumbrüche behält." },
				noMargin: { description: "Ohne die Abstände des Blocks zwischen ihnen." },
			},
			presets: {
				default: "Standard",
				large: "Sehr groß",
				serif: "Serifen",
				colored: "Akzentfarbe, kräftig",
				inline: "Inline, ohne Abstände",
				japanese: "Japanisch",
			},
			slots: {
				default: "Überschriften, Fließtexte, Details und Code.",
			},
			demo: {
				detail: "Konto",
				heading: "Abrechnung und Rechnungen",
				body: "Ihr Tarif verlängert sich am Ersten jedes Monats. Sie können ihn jederzeit ändern oder beenden.",
				code: "plan.renew()  # am Ersten jedes Monats",
			},
		},
		well: {
			name: "Mulde",
			description:
				"Ein ruhiger Rahmen, der etwas von der Seite drumherum absetzt: ein Codebeispiel, eine Vorschau, einen Player.",
			props: {
				padding: {
					description:
						"Wie viel Platz der Rahmen um seinen Inhalt lässt. Keiner ist für Inhalt, der seinen eigenen mitbringt.",
				},
				label: {
					description:
						"Was der gerahmte Inhalt ist, vorgelesen als benannter Bereich. Leer lässt den Rahmen Dekoration sein.",
				},
			},
			presets: {
				default: "Standard",
				noPadding: "Ohne Innenabstand",
				region: "Ein benannter Bereich",
			},
			slots: {
				default: "Was die Mulde einrahmt.",
			},
			demo: {
				text: "In eine Mulde passt alles: ein Codebeispiel, eine Vorschau, ein Player.",
			},
		},
		thumbnail: {
			name: "Miniatur",
			description:
				"Eine kleine quadratische Vorschau eines Bildes, einer Ebene oder einer Farbe. Durch ein Bild mit Transparenz scheint ein Schachbrett, damit sich transparent von Weiß unterscheiden lässt.",
			props: {
				src: { description: "Adresse des Bildes." },
				alt: {
					description:
						"Was das Bild zeigt, für Lesende, die es nicht sehen. Leer kennzeichnet es als Dekoration – richtig, wenn eine Beschriftung daneben dasselbe sagt.",
				},
				size: {
					description: "Spectrums Miniaturgröße, 50 bis 1000. Jede Zahl wird in der nächstliegenden gezeichnet.",
				},
				cover: { description: "Das Bild füllt das Quadrat und wird beschnitten, statt hineinzupassen." },
				layer: { description: "Als Ebene in einem Ebenenbedienfeld gezeichnet, mit Rahmen und Auswahlzustand." },
				background: { description: "Eine Farbe hinter dem Bild anstelle des Schachbretts." },
				selected: { description: "Als die gewählte markiert, für eine Ebene." },
				disabled: { description: "Abgeblendet: sichtbar, aber nicht verfügbar." },
			},
			presets: {
				selected: "Ausgewählt",
				default: "Standard",
				transparent: "Mit Transparenz",
				cover: "Zum Füllen beschnitten",
				background: "Auf einer Farbe",
				layer: "Eine gewählte Ebene",
				large: "Groß",
				disabled: "Deaktiviert",
			},
		},
		"spacing-field": {
			name: "Abstandsfeld",
			description:
				"Eine Länge, die eine Variable enthalten kann. Ein Stepper kann nur eine Zahl halten, und die meisten Längen einer thematisierten Seite sind keine Zahlen, sondern Namen — also ein Textfeld mit der Abstandsskala dahinter, und was getippt wird, bleibt erhalten.",
			props: {
				clearable: { description: "Zeichnet das Kreuz, das das Feld leert." },
				value: {
					description:
						"Die Länge, genau wie getippt oder gewählt: `12px`, `0`, `auto`, `var(--spectrum-spacing-200)`. Wird nie in ihren Ergebniswert umgeschrieben.",
				},
				label: { description: "Die Worte über dem Feld." },
				placeholder: { description: "Wird angezeigt, solange das Feld leer ist." },
				scale: {
					description:
						"Die Tokens der Liste, eines pro Zeile oder per Komma getrennt. Leer bedeutet Spectrums eigene Abstandsskala.",
				},
				variables: {
					description: "Auch die Variablen der Seite anbieten, beschränkt auf jene, die als Länge herauskommen.",
				},
				size: { description: "Größe des Feldes und seiner Bedienelemente." },
				quiet: { description: "Lässt den Rahmen weg, bis das Feld benutzt wird." },
				sideLabel: { description: "Die Beschriftung neben statt über dem Feld." },
				fullWidth: { description: "Das Feld füllt seinen Container." },
				validation: { description: "Gültig, ungültig oder keines von beidem." },
				helpText: { description: "Eine Zeile unter dem Feld." },
				errorText: { description: "Ersetzt den Hilfetext, solange das Feld ungültig ist." },
				required: { description: "Das Formular wird ohne diesen Wert nicht gesendet." },
				readOnly: { description: "Wird angezeigt und vorgelesen, aber nicht geändert." },
				disabled: { description: "Das Feld kann nicht benutzt werden." },
				name: { description: "Der Name, unter dem ein Formular den Wert sendet." },
				resolved: { description: "Was die Variable im Feld hier ergibt. Von der Komponente geschrieben." },
				chain: {
					description: "Die Namen, die eine Variable bis zu ihrem Wert durchläuft. Von der Komponente geschrieben.",
				},
				open: { description: "Ob die Liste offen ist." },
			},
			presets: {
				default: "Standard",
				aPlainLength: "Eine einfache Länge",
				pageVariables: "Variablen der Seite",
				sideLabel: "Beschriftung daneben",
				invalid: "Ungültig",
				disabled: "Deaktiviert",
			},
			events: {
				change: "Die Länge hat sich geändert.",
				input: "Die Länge wird gerade getippt.",
				open: "Die Liste ging auf oder zu.",
			},
		},
		"color-field-group": {
			name: "Farbfeldgruppe",
			description:
				"Eine Liste von Farben, je ein Feld pro Zeile, die ergänzt, gekürzt und umsortiert werden kann. Der Wert ist dieselbe kommagetrennte Liste, die auch eine Farbfeldergruppe nimmt.",
			props: {
				colors: { description: "Die Farben, eine pro Zeile oder durch Kommas getrennt." },
				label: { description: "Die Worte über der ganzen Gruppe." },
				addLabel: { description: "Was auf der Schaltfläche am Ende steht." },
				helpText: { description: "Was die Seite darunter sagt." },
				size: { description: "Wie groß die Zeilen sind." },
				compact: { description: "Eine Zeile mit nur Farbfleck und Text, für lange Listen." },
				colorSpace: { description: "Der Farbraum, in dem die Zeilen arbeiten." },
				format: { description: "Wie jede Farbe zurückgeschrieben wird." },
				alpha: { description: "Lässt die Farben durchscheinend sein." },
				spacePicker: { description: "Lässt den Farbraum in jedem Wähler ändern." },
				variables: { description: "Lässt eine Zeile eine CSS-Variable statt einer eigenen Farbe halten." },
				maxColors: { description: "Wie viele Zeilen es geben darf. Null heißt unbegrenzt." },
				disabled: { description: "Legt die ganze Gruppe still." },
				readOnly: { description: "Zeigt die Farben, ohne Änderungen zuzulassen." },
				dragging: { description: "Welche Zeile gezogen wird. Wird ermittelt, nicht gesetzt." },
				dropAt: { description: "Wo diese Zeile landen würde. Wird ermittelt, nicht gesetzt." },
			},
			events: {
				change:
					"Eine Farbe hat sich geändert, eine Zeile kam hinzu oder fiel weg, oder die Reihenfolge hat sich geändert.",
			},
			presets: {
				default: "Standard",
				compact: "Kompakt",
				empty: "Leer",
				max: "Bis zu einem Limit",
				variables: "Aus dem Thema",
				helpText: "Mit Hilfetext",
				readOnly: "Nur lesen",
				disabled: "Deaktiviert",
			},
		},
		"color-field": {
			name: "Farbfeld",
			description:
				"Ein Textfeld mit einer Farbe darin und einem Farbfeld am Ende, das einen Wähler öffnet. Alles, was der Browser liest, wird angenommen — Hex, Name, rgb — und einheitlich zurückgegeben.",
			props: {
				clearable: { description: "Zeichnet das Kreuz, das das Feld leert." },
				value: {
					description:
						"Die Farbe. Wird im gewählten Format geschrieben, sobald sie als Farbe gelesen wird und das Feld verlassen ist.",
				},
				label: { description: "Die Worte über dem Feld." },
				placeholder: { description: "Der Platzhalter im Feld, bevor etwas getippt wurde." },
				size: { description: "Wie groß das Feld ist." },
				quiet: { description: "Zeichnet es mit einer Linie darunter statt mit einem Rahmen." },
				sideLabel: { description: "Stellt die Beschriftung neben das Feld statt darüber." },
				fullWidth: { description: "Lässt das Feld die ganze verfügbare Breite nehmen." },
				disabled: { description: "Das Feld nimmt nichts an und wird von der Tastatur übersprungen." },
				readOnly: { description: "Die Farbe lässt sich lesen und kopieren, aber nicht ändern." },
				required: { description: "Muss ausgefüllt sein, bevor ein Formular gesendet wird." },
				validation: { description: "Was die Seite zur Farbe sagt. Was keine Farbe ist, ist ohnehin falsch." },
				helpText: { description: "Die Zeile unter dem Feld." },
				errorText: { description: "Die Zeile unter dem Feld, wenn die Farbe falsch ist — anstelle der Hilfe." },
				name: { description: "Wie das Feld heißt, wenn es mit einem Formular gesendet wird." },
				colorSpace: { description: "In welchem Raum der Wähler arbeitet und der Wert geschrieben wird." },
				format: { description: "Die Schreibweise der Farbe: hex, rgb, hsl oder oklch." },
				alpha: { description: "Lässt die Farbe durchscheinend sein und gibt dem Wähler einen Alpha-Regler." },
				spacePicker: { description: "Lässt den Farbraum im Wähler ändern." },
				mode: { description: "Wofür das Feld da ist: eine ganze Farbe, nur ein Farbton oder nur eine Deckkraft." },
				variables: {
					description:
						"Lässt eine CSS-Variable als Farbe zu: so belassen, wie sie geschrieben ist, und so gezeigt, wie sie sich auflöst.",
				},
				placeholderColor: {
					description: "Eine Farbe, die im Farbfleck erscheint, solange das Feld leer ist. Wird nie zurückgeschrieben.",
				},
				resolved: { description: "Was die Variable im Feld auf dieser Seite ergibt. Wird ermittelt, nicht gesetzt." },
				chain: {
					description:
						"Die Variablen, über die die Variable im Feld aufgelöst wird, der Reihe nach. Wird ermittelt, nicht gesetzt.",
				},
				palette: {
					description: "Farben, die vor der Fläche angeboten werden — eine pro Zeile oder durch Kommas getrennt.",
				},
				open: { description: "Ob der Wähler offen ist." },
			},
			events: {
				change: "Die Farbe steht fest: fertig getippt oder ausgewählt.",
				input: "Die Farbe, während ein Regler noch bewegt oder noch getippt wird.",
				open: "Der Wähler ging auf oder zu.",
			},
			presets: {
				hue: "Nur Farbton",
				opacity: "Nur Deckkraft",
				default: "Standard",
				named: "Farbe als Name",
				palette: "Mit Farben zur Hand",
				alpha: "Durchscheinend",
				oklch: "In OKLCH",
				invalid: "Keine Farbe",
				sideLabel: "Beschriftung daneben",
				disabled: "Deaktiviert",
			},
		},
		table: {
			name: "Tabelle",
			description:
				"Spalten mit Werten, mit einem sortierbaren Kopf, Zeilen zum Abhaken und Zeilen, die sich für mehr darunter öffnen. Eine Spalte sortiert so, wie Menschen lesen, oder nach einer Funktion, die die Seite ihr gibt.",
			props: {
				columns: { description: "Die Spalten, nacheinander als 'schlüssel=Name' geschrieben." },
				rows: {
					description:
						"Die Zeilen, eine pro Zeile, Zellen durch einen Strich getrennt. Eine Zeile, die mit > beginnt, ist das Detail der Zeile darüber.",
				},
				label: { description: "Worum es in der Tabelle geht; wird mit vorgelesen." },
				size: { description: "Schriftgröße in der Tabelle." },
				density: {
					description: "Wie hoch die Zeilen sind. Kompakt zeigt mehr auf einmal, weit ist leichter zu lesen.",
				},
				quiet: { description: "Keine Umrandung um die ganze Tabelle, für eine, die in einem eigenen Bereich sitzt." },
				emphasized: { description: "Stellt angekreuzte Zeilen in der Akzentfarbe statt in Grau dar." },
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
						"Erlaubt das Sortieren der Spalten: Ein Druck auf den Kopf einer Spalte sortiert die Zeilen danach, ein weiterer kehrt die Reihenfolge um.",
				},
				sortRows: {
					description:
						"Ob die Tabelle ihre Zeilen beim Sortieren selbst umordnet. Ausschalten für eine Seite, die selbst sortiert, etwa auf einem Server, und nur wissen will, welche Spalte und in welche Richtung.",
				},
				sortColumn: { description: "Welche Spalte sortiert ist, über ihren Schlüssel." },
				sortDirection: { description: "In welche Richtung diese Spalte sortiert ist." },
				selection: { description: "Ob Zeilen angekreuzt werden können und wie viele auf einmal." },
				selected: { description: "Welche Zeilen angekreuzt sind, über ihre Schlüssel." },
				expandable: { description: "Lässt Zeilen sich darunter für ihr Detail öffnen." },
				expanded: { description: "Welche Zeilen offen sind, über ihre Schlüssel." },
				stickyHeader: {
					description:
						"Hält den Kopf fest, während der Rumpf darunter scrollt. Dafür braucht es eine Höhe zum Scrollen.",
				},
				maxHeight: { description: "Wie hoch die Tabelle werden darf, bevor sie scrollt. 0 heißt so hoch sie mag." },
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
		},
		"swatch-group": {
			name: "Farbfeldgruppe",
			description:
				"Mehrere Farbfelder in einem Raster, die bei Platzmangel in die nächste Zeile umbrechen. Die Gruppe ist ein Tabstopp, und die Pfeiltasten wechseln zwischen den Farbfeldern darin.",
			props: {
				colors: {
					description: "Die Farben, eine pro Zeile oder durch Kommas getrennt, in jeder Form, die CSS annimmt.",
				},
				label: { description: "Worum es in der Gruppe geht; wird mit vorgelesen." },
				size: { description: "Größe aller Farbfelder in der Gruppe." },
				density: {
					description:
						"Wie viel Platz dazwischen liegt. Ein enges Raster wirkt wie eine Farbfläche, ein weites wie einzelne Dinge zur Auswahl.",
				},
				selection: { description: "Ob Farben ausgewählt werden können und wie viele auf einmal." },
				selected: { description: "Welche Farben ausgewählt sind, mit denselben Namen wie in colors." },
				border: { description: "Die Umrandung aller Farbfelder der Gruppe." },
				rounding: { description: "Wie rund die Ecken aller Farbfelder sind." },
				disabled: { description: "Graut die ganze Gruppe aus." },
				active: { description: "Auf welchem Farbfeld die Pfeiltasten stehen." },
			},
			presets: {
				default: "Standard",
				picked: "Eine ausgewählt",
				compact: "Eng gepackt",
				multiple: "Mehrere",
				round: "Ganz rund",
				disabled: "Deaktiviert",
			},
			slots: {
				default: "`<Swatch>`-Kinder anstelle der Farben in colors.",
			},
			events: {
				change: "Wenn eine Farbe aus- oder abgewählt wird, mit allem, was jetzt ausgewählt ist.",
			},
		},
		swatch: {
			name: "Farbfeld",
			description:
				"Eine Farbe oder ein Bild als kleiner Block zum Auswählen. Es ist eine Schaltfläche, denn eine Farbe zu wählen heißt etwas zu tun, und es nennt den Namen der Farbe, statt einem Screenreader ein namenloses Quadrat zu überlassen.",
			props: {
				color: { description: "Die gezeigte Farbe, in jeder Form, die CSS annimmt." },
				image: {
					description:
						"Ein Bild statt einer Farbe, für ein Muster oder ein Foto. Ein Farbfeld zeigt das eine oder das andere.",
				},
				label: { description: "Wie die Farbe heißt; wird anstelle des Wertes vorgelesen." },
				size: { description: "Größe des Farbfelds." },
				shape: { description: "Ein Quadrat, oder ein Rechteck, wenn es als Zeile neben einem Namen steht." },
				rounding: { description: "Wie rund die Ecken sind." },
				border: {
					description:
						"Die Umrandung. Eine helle ist für dunkle Hintergründe, gar keine für ein Raster, in dem jede Kante ein weiteres Farbfeld ist.",
				},
				selected: { description: "Stellt es als ausgewählt dar." },
				nothing: { description: "Gar keine Farbe; wird als Schrägstrich dargestellt." },
				mixed: {
					description:
						"Mehrere Dinge sind ausgewählt und nicht alle haben dieselbe Farbe; wird als Strich dargestellt.",
				},
				disabled: { description: "Graut es aus und reagiert nicht auf Klicks." },
				value: { description: "Wofür es steht, wenn die gezeigte Farbe nicht die Sache selbst ist." },
			},
			presets: {
				default: "Standard",
				selected: "Ausgewählt",
				rectangle: "Rechteck",
				round: "Ganz rund",
				lightBorder: "Helle Umrandung",
				nothing: "Keine Farbe",
				mixed: "Mehrere Farben",
				disabled: "Deaktiviert",
			},
			events: {
				click: "Wenn es gedrückt wird, mit dem, wofür es steht.",
			},
		},
		"tag-group": {
			name: "Tag-Gruppe",
			description:
				"Mehrere Tags in einer Reihe, die bei Platzmangel in die nächste Zeile umbrechen. Die Gruppe ist ein Tabstopp, die Pfeiltasten wechseln zwischen den Tags darin, und die Rücktaste entfernt eines, wo die Gruppe das erlaubt.",
			props: {
				invalid: {
					description:
						"Jedes Tag im ungültigen Stil von Spectrum, für eine Liste, die das Formular als Ganzes abgelehnt hat. Als Kinder geschriebene Tags entscheiden selbst.",
				},
				tags: { description: "Die Tags, eines pro Zeile oder durch Kommas getrennt." },
				label: { description: "Worum es in der Gruppe geht; wird mit vorgelesen." },
				size: { description: "Größe aller Tags in der Gruppe." },
				removable: { description: "Gibt jedem Tag ein Kreuz." },
				selection: { description: "Ob Tags ausgewählt werden können und wie viele auf einmal." },
				selected: { description: "Welche Tags ausgewählt sind, mit denselben Namen wie in tags." },
				emphasized: { description: "Stellt ausgewählte Tags in der Akzentfarbe statt in Grau dar." },
				disabled: { description: "Graut die ganze Gruppe aus." },
				active: { description: "Auf welchem Tag die Pfeiltasten stehen." },
			},
			presets: {
				invalid: "Ungültig",
				default: "Standard",
				removable: "Mit Kreuzen",
				picking: "Mehrere",
				oneAtATime: "Eines auf einmal",
				small: "Klein",
				disabled: "Deaktiviert",
			},
			slots: {
				default: "`<Tag>`-Kinder anstelle der Wörter in tags.",
			},
			events: {
				change: "Wenn ein Tag aus- oder abgewählt wird, mit allem, was jetzt ausgewählt ist.",
				remove: "Wenn das Kreuz eines Tags gedrückt wird, mit dem, was übrig bleibt.",
			},
		},
		tag: {
			name: "Tag",
			description:
				"Eine ausgewählte oder angewendete Sache, als Chip dargestellt, wahlweise mit einem Zeichen davor und einem Kreuz zum Entfernen. Ein Tag mit Kreuz ist eine Wahl, die zurückgenommen werden kann; eines ohne ist eine Beschriftung.",
			props: {
				label: { description: "Die Wörter des Tags." },
				size: { description: "Größe des Tags." },
				icon: { description: "Ein Workflow-Symbol vor den Wörtern." },
				avatar: {
					description:
						"Ein Gesicht vor den Wörtern, wenn das Tag für eine Person steht. Ein Tag zeigt Gesicht oder Symbol, nicht beides.",
				},
				removable: {
					description: "Setzt ein Kreuz ans Ende. Es meldet nur, dass das Tag weg soll, und entfernt selbst nichts.",
				},
				selected: { description: "Stellt es als ausgewählt dar." },
				emphasized: { description: "Stellt ein ausgewähltes Tag in der Akzentfarbe statt in Grau dar." },
				invalid: { description: "Mit diesem stimmt etwas nicht — zu viele, nicht erlaubt, nicht gefunden." },
				disabled: { description: "Graut es aus und reagiert nicht auf Klicks." },
				value: {
					description:
						"Wofür es steht, wenn die gezeigten Wörter nicht die Sache selbst sind. Das geht mit dem remove-Ereignis hinaus.",
				},
				listRole: {
					description:
						"Was dieses Tag in der Liste um es herum ist. Ein einzelnes Tag hat keine Rolle: 'listitem' außerhalb einer Liste ist eine Lüge, die ein Prüfer bemerkt.",
				},
				color: {
					description: "Welche der Badge-Farben dieses Tag trägt. `none` ist das gewöhnliche graue.",
				},
				soft: {
					description: "Dieselbe Farbe zurückgenommen: ein Hauch dahinter statt darunter.",
				},
				ownColor: {
					description:
						"Eine eigene Farbe der Seite, als beliebige CSS-Farbe. Sie schlägt `color` und auch `--mod-tag-color` aus einem Stylesheet.",
				},
			},
			presets: {
				default: "Standard",
				removable: "Mit Kreuz",
				icon: "Mit Symbol",
				avatar: "Mit Gesicht",
				selected: "Ausgewählt",
				invalid: "Etwas stimmt nicht",
				disabled: "Deaktiviert",
			},
			slots: {
				default: "Die Wörter des Tags, wenn sie kein einfacher Text sind.",
			},
			events: {
				remove: "Wenn das Kreuz gedrückt wird, mit dem, wofür das Tag steht.",
			},
		},
		"text-field": {
			name: "Textfeld",
			description:
				"Eine Zeile Text, mit dem Namen darüber oder daneben und der Hilfe darunter. Das Feld sagt, welche Art von Text es annimmt, und das bestimmt die Tastatur auf dem Handy und was der Browser ausfüllen darf.",
			props: {
				clearable: { description: "Zeichnet am Ende des Feldes ein Kreuz, das es leert." },
				clearLabel: {
					description: 'Wie dieses Kreuz heißt, für Lesende, die es nicht sehen. Leer heißt es "Clear the writing".',
				},
				label: { description: "Der Name des Feldes, der mit vorgelesen wird." },
				ariaLabel: {
					description:
						"Wie das Feld heißt, wenn es keine Beschriftung zeigt: wird vorgelesen, nie angezeigt. Ohne sie hört ein Screenreader „Textfeld“.",
				},
				placeholder: {
					description:
						"Graue Wörter im leeren Feld. Sie verschwinden, sobald getippt wird; was weiter gebraucht wird, gehört in den Namen oder die Hilfe.",
				},
				value: { description: "Was im Feld steht." },
				type: { description: "Welche Art von Text es annimmt." },
				size: { description: "Größe des Feldes." },
				quiet: { description: "Zeichnet es als einzelne Linie statt als Kasten." },
				sideLabel: { description: "Setzt den Namen neben das Feld statt darüber." },
				fullWidth: { description: "Nimmt die ganze verfügbare Breite ein." },
				validation: { description: "Ob der Inhalt geprüft wurde und wie es ausging." },
				helpText: { description: "Worte unter dem Feld, die sagen, was erwartet wird." },
				errorText: { description: "Worte unter dem Feld, solange der Inhalt falsch ist, anstelle der Hilfe." },
				maxLength: { description: "Die meisten Zeichen, die es annimmt. 0 heißt kein Limit." },
				showCount: { description: "Zeigt am Ende der Namenszeile, wie viel vom Limit übrig ist." },
				required: { description: "Kennzeichnet es als Pflichtfeld." },
				readOnly: { description: "Zeigt den Inhalt, nimmt aber keine Eingabe an." },
				disabled: { description: "Graut es aus und nimmt keine Eingabe an." },
				name: { description: "Unter welchem Namen ein Formular es sendet." },
				autoComplete: { description: "Was der Browser hier ausfüllen darf." },
				pattern: { description: "Das Muster, gegen das ein Formular die Eingabe prüft." },
			},
			presets: {
				default: "Standard",
				help: "Mit Zähler und Hilfe",
				invalid: "Geprüft und falsch",
				valid: "Geprüft und richtig",
				quiet: "Leise",
				sideLabel: "Name daneben",
				readOnly: "Nur lesen",
				disabled: "Deaktiviert",
			},
			events: {
				input: "Bei jedem Tastendruck, mit dem jetzigen Inhalt.",
				change: "Wenn das Tippen endet, mit dem Inhalt des Feldes.",
			},
		},
		"text-area": {
			name: "Textbereich",
			description:
				"Mehrere Zeilen Text, mit dem Namen darüber oder daneben und der Hilfe darunter. Er lässt sich größer ziehen oder wächst mit dem Text mit, wobei er sich nach jedem Tastendruck selbst vermisst.",
			props: {
				clearable: { description: "Zeichnet in der oberen Ecke ein Kreuz, das das Feld leert. Standardmäßig aus." },
				label: { description: "Der Name des Bereichs, der mit vorgelesen wird." },
				placeholder: { description: "Graue Wörter im leeren Bereich. Sie verschwinden, sobald getippt wird." },
				value: { description: "Was im Bereich steht." },
				size: { description: "Größe des Bereichs." },
				rows: {
					description: "Mit wie vielen Zeilen er anfangs gezeichnet wird. 0 überlässt es Spectrums kleinster Höhe.",
				},
				grows: { description: "Er wächst mit dem Text, statt in fester Höhe zu scrollen." },
				resize: {
					description:
						"In welche Richtung er größer gezogen werden darf. Ein mitwachsender und ein leiser Bereich werden nie gezogen.",
				},
				quiet: { description: "Zeichnet ihn als einzelne Linie statt als Kasten." },
				sideLabel: { description: "Setzt den Namen neben den Bereich statt darüber." },
				fullWidth: { description: "Nimmt die ganze verfügbare Breite ein." },
				validation: { description: "Ob der Inhalt geprüft wurde und wie es ausging." },
				helpText: { description: "Worte unter dem Bereich, die sagen, was erwartet wird." },
				errorText: { description: "Worte unter dem Bereich, solange der Inhalt falsch ist, anstelle der Hilfe." },
				maxLength: { description: "Die meisten Zeichen, die er annimmt. 0 heißt kein Limit." },
				showCount: { description: "Zeigt am Ende der Namenszeile, wie viel vom Limit übrig ist." },
				required: { description: "Kennzeichnet ihn als Pflichtfeld." },
				readOnly: { description: "Zeigt den Inhalt, nimmt aber keine Eingabe an." },
				disabled: { description: "Graut ihn aus und nimmt keine Eingabe an." },
				name: { description: "Unter welchem Namen ein Formular ihn sendet." },
			},
			presets: {
				default: "Standard",
				counted: "Mit Zähler",
				grows: "Wächst mit dem Text",
				invalid: "Geprüft und falsch",
				quiet: "Leise",
				fixed: "Feste Höhe",
				readOnly: "Nur lesen",
				disabled: "Deaktiviert",
			},
			events: {
				input: "Bei jedem Tastendruck, mit dem jetzigen Inhalt.",
				change: "Wenn das Tippen endet, mit dem Inhalt des Bereichs.",
			},
		},
		switch: {
			name: "Schalter",
			description:
				"Eine Einstellung, die sofort greift. Für Fälle ohne Bestätigung; ein Kontrollkästchen ist für eine Wahl, die ein Formular später sendet.",
			props: {
				label: { description: "Die Worte neben dem Schalter: was er einschaltet." },
				size: { description: "Größe des Schalters und seiner Worte." },
				checked: { description: "Ob er an ist." },
				emphasized: { description: "Der akzentuierte Schalter, für eine Einstellung mit Gewicht." },
				readOnly: {
					description: "Lesbar und erreichbar, aber nicht umlegbar; der Zeiger zeigt es, und Screenreader erfahren es.",
				},
				disabled: { description: "Weder lesbar noch umlegbar." },
				labelFirst: { description: "Die Worte zuerst, der Schalter am Ende — für eine Spalte von Einstellungen." },
				name: { description: "Unter welchem Namen ein Formular ihn sendet." },
				value: { description: "Was ein Formular sendet, wenn er an ist." },
				fullWidth: { description: "Er füllt seine Spalte statt nur die Breite seiner Worte." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
			},
			presets: {
				default: "Standard",
				on: "An",
				settingsRow: "Eine Reihe Einstellungen",
				readOnly: "Schreibgeschützt",
				disabled: "Deaktiviert",
			},
			events: {
				change: "Er wurde umgelegt — mit dem neuen Zustand und dem Wert, den er trägt.",
			},
		},
		search: {
			name: "Suche",
			description:
				"Ein Feld mit Lupe und einem Kreuz zum Leeren. Es kann beim Tippen Vorschläge anbieten und bereits Gesuchtes als Chips behalten.",
			props: {
				ariaLabel: {
					description:
						"Wie das Feld heißt, wenn kein sichtbares Label da ist; wird als Name vorgelesen – etwa in einer Werkzeugleiste.",
				},
				clearable: { description: "Zeichnet das Kreuz, das die Suche leert." },
				value: { description: "Was im Feld steht." },
				placeholder: { description: "Die grauen Worte im leeren Feld." },
				defaultValue: {
					description:
						"Worauf eine Suche ohne Eingabe zurückfällt; steht an der Stelle des Platzhalters, wenn es keinen gibt.",
				},
				label: { description: "Wofür das Feld da ist, darüber geschrieben." },
				size: { description: "Größe des Feldes, seiner Lupe und seines Kreuzes." },
				quiet: { description: "Kein Rahmen, bis überfahren oder fokussiert." },
				disabled: { description: "Das Feld lässt sich weder lesen noch beschreiben." },
				readOnly: { description: "Das Feld lässt sich lesen, aber nicht beschreiben." },
				loading: { description: "Eine Suche läuft bereits: Das Kreuz ist bis zur Antwort ein Ladekreis." },
				fullWidth: { description: "Das Feld nimmt die ganze verfügbare Breite ein." },
				fullHeight: { description: "Höheres Feld mit größerer Lupe — für eine Suche, um die es auf der Seite geht." },
				name: { description: "Unter welchem Namen ein Formular den Text sendet." },
				inputType: {
					description:
						"Was das Feld annimmt: Ein Datumsfeld öffnet einen Kalender, ein Zahlenfeld eine Zifferntastatur.",
				},
				validation: { description: "Ob der Inhalt gültig, ungültig oder noch nicht bewertet ist." },
				helpText: { description: "Die Worte unter dem Feld: was erwartet wird." },
				errorText: { description: "Die Worte unter dem Feld, solange es ungültig ist — anstelle des Hilfetexts." },
				tags: { description: "Bereits Gesuchtes als Chips im Feld: eines pro Zeile oder durch Kommas getrennt." },
				tagsRemovable: { description: "Jeder Chip trägt ein Kreuz, das ihn entfernt." },
				tagsReorderable: {
					description: "Die Chips lassen sich umsortieren — für Suchen, bei denen die Reihenfolge die Abfrage ist.",
				},
				collects: { description: "Eine gewählte Zeile wird zum Chip, statt das Feld zu füllen." },
				suggestions: {
					description:
						"Wonach gesucht werden kann: eines pro Zeile oder durch Kommas getrennt. Tippen schränkt ein — gefunden wird überall im Wort, nicht nur am Anfang.",
				},
				external: {
					description:
						"Die Seite schränkt die Vorschläge selbst ein; sie kommen bereits gefiltert an und werden so gezeigt, wie sie kamen.",
				},
				suggestionsLoading: {
					description: "Die Vorschläge sind unterwegs: Die Liste sagt, dass sie wartet, statt dass es nichts gibt.",
				},
				open: { description: "Die Liste unter dem Feld ist offen." },
				highlighted: { description: "Auf welcher Zeile der Liste die Tastatur steht." },
				limit: { description: "Wie viele Zeilen höchstens auf einmal angeboten werden." },
			},
			presets: {
				default: "Standard",
				suggestions: "Mit Vorschlägen",
				collecting: "Chips sammeln",
				loading: "Suche läuft",
				waiting: "Warten auf Vorschläge",
				quiet: "Dezent",
				fullHeight: "Volle Höhe",
				invalid: "Ungültig",
				disabled: "Deaktiviert",
			},
			events: {
				input: "Es wurde getippt, mit dem jetzigen Inhalt.",
				search: "Die Eingabetaste wurde ohne wählbare Zeile gedrückt: Der Text ist die Suche.",
				select: "Eine Zeile wurde aus der Liste übernommen.",
				clear: "Das Kreuz hat das Feld geleert.",
				tags: "Ein Chip kam hinzu, fiel weg oder wurde verschoben — mit der ganzen Reihe, wie sie jetzt ist.",
				open: "Die Liste ging auf oder zu.",
			},
		},
		"side-nav": {
			demo: {
				overview: "Übersicht",
				reports: "Berichte",
				settings: "Einstellungen",
				recent: "Zuletzt",
				all: "Alles",
				daily: "Täglich",
				weekly: "Wöchentlich",
			},
			name: "Seitennavigation",
			description:
				"Die Liste der Seiten am Rand einer App. Die Zeilen werden als Kinder geschrieben: je ein Link auf eine Seite oder eine Überschrift über einer Gruppe.",
			props: {
				multiLevel: { description: "Zeilen können eigene Zeilen enthalten, die eingerückt darunter erscheinen." },
				hasIcon: { description: "Jede Zeile hält Platz für ein Symbol frei, damit die Worte bündig stehen." },
				label: { description: "Wofür die ganze Liste steht; wird als ihr Name vorgelesen." },
				value: { description: "Welche Zeile die aktuelle Seite ist — verglichen mit dem Wert oder Link jeder Zeile." },
				disabled: { description: "Keine Zeile lässt sich drücken." },
			},
			presets: {
				default: "Standard",
				icons: "Mit Symbolen",
				multiLevel: "Gruppen und Überschriften",
				disabled: "Deaktiviert",
			},
			slots: {
				default:
					"Die Zeilen: je ein SideNavItem mit Beschriftung und Link oder Wert — oder eine Überschrift mit Zeilen darin.",
			},
			events: {
				select: "Eine Zeile wurde gedrückt, mit Wert, Worten und Link.",
			},
		},
		"split-view": {
			demo: {
				pane1: "Navigation",
				pane2: "Inhalt",
				pane3: "Details",
				pane4: "Notizen",
			},
			name: "Geteilte Ansicht",
			description:
				"Zwei bis vier Bereiche mit einer Leiste zwischen je zweien, die den Platz aufteilt. Eine Leiste wird gezogen, um der Seite mehr Raum zu geben, an der gerade gearbeitet wird.",
			props: {
				split: { description: "Wie viel Platz der erste Bereich bekommt, in Prozent." },
				min: { description: "Das Mindestmaß für den ersten Bereich." },
				max: { description: "Das Höchstmaß für den ersten Bereich." },
				vertical: { description: "Ein Bereich über dem anderen statt nebeneinander." },
				resizable: { description: "Die Leiste lässt sich ziehen. Aus ist sie nur eine Linie zwischen den Bereichen." },
				collapsible: {
					description:
						"Der Bereich auf beiden Seiten der Leiste lässt sich ganz einklappen — durch Ziehen über sein Mindestmaß hinaus oder mit der Eingabetaste. Einklappen gilt für zwei Bereiche: drei oder vier ändern ihre Größe, klappen aber nicht ein.",
				},
				collapsed: { description: "Ein Bereich ist eingeklappt." },
				collapsedSide: { description: "Welcher Bereich eingeklappt ist: der vor der Leiste oder der dahinter." },
				sizes: {
					description:
						"Ein Prozentwert je Bereich, für drei oder vier davon. Leer teilen sie den Platz gleichmäßig; bei zwei Bereichen gilt stattdessen die Aufteilung.",
				},
				gripper: { description: "Die Leiste bekommt einen Griff, damit sie als greifbar erkennbar ist." },
				panes: {
					description: "Wie viele Bereiche diese Vorschau zeigt. Die Ansicht selbst zählt die Kinder, die sie bekommt.",
				},
				label: { description: "Wie die Leiste für Screenreader heißt." },
				step: { description: "Wie weit eine Pfeiltaste die Leiste bewegt." },
				disabled: { description: "Die Leiste lässt sich nicht bewegen." },
			},
			presets: {
				default: "Standard",
				plain: "Nur eine Leiste",
				vertical: "Übereinander",
				collapsible: "Einklappbarer erster Bereich",
				fixed: "Fest",
				three: "Drei Bereiche",
				four: "Vier Bereiche",
			},
			slots: {
				default: "Die Bereiche, der Reihe nach. Zwischen je zweien erscheint eine Leiste, bis zu vier Bereiche.",
			},
			events: {
				input: "Die Leiste bewegt sich, mit ihrer Position.",
				change: "Die Leiste wurde losgelassen — mit ihrer Position und ob ein Bereich eingeklappt ist.",
			},
		},
		slider: {
			name: "Schieberegler",
			description:
				"Eine Zahl, die durch Schieben eines Griffs auf einer Schiene gewählt wird. Für Werte, bei denen das Gefühl mehr zählt als die Ziffern — Lautstärke, Preisgrenze, Weichheit eines Pinsels.",
			props: {
				fillColor: {
					description:
						"Die Farbe des gefüllten Teils der Spur oder des Bereichs zwischen den Griffen eines Intervalls, als beliebige CSS-Farbe. Leer ist die von Spectrum.",
				},
				value: { description: "Die Zahl des Griffs. Bei einem Bereich die des ersten Griffs." },
				secondValue: {
					description:
						"Die Zahl des zweiten Griffs bei einem Bereich. Die Reihenfolge ist frei: Jeder Griff darf am anderen vorbei.",
				},
				min: { description: "Der niedrigste Wert." },
				max: { description: "Der höchste Wert." },
				step: { description: "Wie weit eine Pfeiltaste oder eine Raste beim Ziehen den Griff bewegt." },
				range: { description: "Zwei Griffe mit gefülltem Bereich dazwischen: von und bis." },
				ramp: {
					description:
						"Die Schiene wird als Keil gezeichnet, von nichts bis zur vollen Stärke — für Werte ohne natürliche Einheit.",
				},
				filled: { description: "Die Schiene ist von einem Ende bis zum Griff eingefärbt." },
				fillFrom: {
					description: "Wo die Füllung beginnt — für einen Regler beiderseits einer Mitte, etwa eine Balance.",
				},
				label: { description: "Wofür die Zahl steht, über der Schiene." },
				showValue: { description: "Die Zahl selbst, am Ende der Beschriftungszeile." },
				sideLabel: { description: "Die Beschriftung neben der Schiene statt darüber." },
				ticks: { description: "Wie viele Markierungen gleichmäßig auf der Schiene liegen." },
				tickLabels: {
					description:
						"Worte unter den Markierungen: eines pro Zeile oder durch Kommas getrennt. Leere Einträge bleiben unbeschriftet.",
				},
				size: { description: "Größe von Griff und Schiene." },
				disabled: { description: "Die Griffe lassen sich nicht bewegen." },
				name: { description: "Unter welchem Namen ein Formular die Zahl bzw. die beiden Zahlen sendet." },
			},
			presets: {
				fillColor: "Eigene Füllfarbe",
				default: "Standard",
				filled: "Gefüllte Schiene",
				fromMiddle: "Aus der Mitte gefüllt",
				range: "Bereich",
				ramp: "Keil",
				ticks: "Markierungen und Worte",
				sideLabel: "Beschriftung daneben",
				disabled: "Deaktiviert",
			},
			events: {
				input: "Ein Griff bewegt sich, mit der Zahl, die er gerade durchläuft.",
				change: "Ein Griff wurde losgelassen, mit der Zahl, auf der er liegt.",
			},
		},
		"split-button": {
			demo: {
				acted: "Gespeichert",
				copy: "Kopie speichern",
				template: "Als Vorlage speichern",
				export: "Als PDF exportieren",
			},
			name: "Geteilte Schaltfläche",
			description:
				"Eine Schaltfläche für das Übliche, verbunden mit einer kleineren, die den Rest öffnet. Zwei Schaltflächen statt einer mit zwei Aufgaben: Die Hauptseite soll handeln, nicht eine Liste öffnen.",
			props: {
				label: { description: "Was die Hauptseite sagt — und tut." },
				icon: { description: "Name eines Workflow-Symbols, vor den Worten der Hauptseite." },
				variant: { description: "Farbe und Bedeutung, wie bei der Schaltfläche." },
				treatment: { description: "Gefüllt oder umrandet, wie bei der Schaltfläche." },
				size: { description: "Größe beider Hälften." },
				side: { description: "An welchem Ende der Chevron sitzt." },
				open: { description: "Ob die Liste zu sehen ist." },
				disabled: { description: "Keine der beiden Hälften lässt sich drücken." },
				actionDisabled: {
					description:
						"Die Hauptseite ist aus, die Liste bleibt offen — für Seiten, auf denen es standardmäßig nichts zu tun, aber viel zu wählen gibt.",
				},
				menuLabel: { description: "Wie die Chevron-Hälfte für Screenreader heißt." },
			},
			presets: {
				default: "Standard",
				secondary: "Sekundär, umrandet",
				left: "Chevron links",
				actionOff: "Hauptseite aus",
				disabled: "Deaktiviert",
			},
			slots: {
				default: "Was der Chevron öffnet: ein Menü oder beliebiger Inhalt.",
			},
			events: {
				action: "Die Hauptseite wurde gedrückt.",
				select: "Eine Zeile der Liste wurde gewählt; die Liste schließt sich.",
				open: "Die Liste ging auf oder zu.",
			},
		},
		stepper: {
			name: "Zahlenfeld",
			description:
				"Eine Zahl mit zwei kleinen Schaltflächen, die sie weiterzählen. Für Werte, die angetippt statt eingetippt werden — Kopien, Plätze, eine Zoomstufe.",
			props: {
				value: {
					description: "Die Zahl selbst. Woher sie auch kommt, sie landet auf einem Schritt und innerhalb der Grenzen.",
				},
				min: { description: "Der niedrigste Wert." },
				max: { description: "Der höchste Wert." },
				step: { description: "Wie weit ein Druck oder eine Pfeiltaste zählt. Auch Brüche: `0.25` zählt in Vierteln." },
				label: { description: "Wofür die Zahl steht, über dem Feld." },
				size: { description: "Größe des Feldes und seiner Schaltflächen." },
				quiet: { description: "Kein Rahmen, bis überfahren oder fokussiert." },
				autoWidth: { description: "Das Feld ist nur so breit wie seine Zahl statt fest breit." },
				typable: { description: "Die Zahl kann auch getippt werden. Aus bleiben nur die Schaltflächen." },
				disabled: { description: "Die Zahl kann weder gelesen noch geändert werden." },
				readOnly: { description: "Die Zahl kann gelesen, aber nicht geändert werden." },
				validation: { description: "Ob der Inhalt gültig, ungültig oder noch nicht bewertet ist." },
				helpText: { description: "Die Worte unter dem Feld: was erwartet wird." },
				errorText: { description: "Die Worte unter dem Feld, solange es ungültig ist — anstelle des Hilfetexts." },
				name: { description: "Unter welchem Namen ein Formular die Zahl sendet." },
			},
			presets: {
				default: "Standard",
				quiet: "Dezent",
				fractions: "In Vierteln",
				buttonsOnly: "Nur Schaltflächen",
				invalid: "Ungültig",
				disabled: "Deaktiviert",
			},
			events: {
				change: "Die Zahl hat sich geändert — durch Druck, Taste oder Tippen.",
			},
		},
		steplist: {
			name: "Schrittliste",
			description:
				"Wie weit jemand durch etwas ist — eine Kasse, einen Assistenten, ein geteiltes Formular. Alles vor dem aktuellen Schritt gilt als erledigt, alles danach als noch offen.",
			props: {
				steps: {
					description:
						"Die Schritte: einer pro Zeile oder durch Kommas getrennt, mit `!` am Ende für einen Schritt, zu dem nicht gesprungen werden kann.",
				},
				at: { description: "Auf welchem Schritt der Nutzer ist, ab null gezählt." },
				showLabels: {
					description: "Die Worte unter jeder Markierung. Aus bleiben sie für Screenreader und Tooltip erhalten.",
				},
				interactive: { description: "Zu den Schritten kann gesprungen werden; jede Markierung wird zur Schaltfläche." },
				small: {
					description: "Kleinere Markierungen und engere Abstände, für eine Liste innerhalb von etwas anderem.",
				},
				tooltip: { description: "Die Worte des Schritts beim Überfahren, für eine Liste ohne Beschriftungen." },
				label: { description: "Wofür die ganze Liste steht; wird als ihr Name vorgelesen." },
			},
			presets: {
				default: "Standard",
				interactive: "Schritte zum Anspringen",
				markersOnly: "Nur Markierungen",
				small: "Klein",
			},
			events: {
				change: "Der Nutzer ist zu einem anderen Schritt gewechselt, mit Nummer und Worten.",
			},
		},
		"status-light": {
			name: "Statusanzeige",
			description:
				"Ein farbiger Punkt mit Worten daneben, für den Zustand von etwas — einem Build, einem Dienst, einem Dokument. Die Worte sind der Status; die Farbe wiederholt ihn.",
			props: {
				ownColor: {
					description:
						"Eine eigene Farbe der Seite für den Punkt statt der der Variante. Den Status tragen weiterhin die Worte.",
				},
				label: {
					description:
						"Der Status in Worten. Ohne sie sagt die Anzeige jemandem, der Grün nicht von Rot unterscheidet, gar nichts.",
				},
				variant: {
					description:
						"Farbe und Bedeutung. Die ersten sechs werden als Bedeutung gelesen; die übrigen sind Farben, um Dinge zu unterscheiden.",
				},
				size: { description: "Größe des Punktes und seiner Worte." },
				disabled: { description: "Die beschriebene Sache ist nicht im Spiel." },
				live: {
					description: "Den Status ansagen, wenn er sich ändert. Aus für eine Anzeige, die einfach Teil der Seite ist.",
				},
			},
			presets: {
				ownColor: "Eine eigene Farbe",
				default: "Standard",
				positive: "Positiv",
				notice: "Hinweis",
				negative: "Negativ",
				color: "Eine der Farben",
				disabled: "Deaktiviert",
			},
			slots: {
				default: "Die Worte, anstelle der Eigenschaft `label`.",
			},
		},
		"quick-actions": {
			name: "Schnellaktionen",
			description:
				"Die kleine Schaltflächenleiste, die über einem Objekt erscheint — einer Karte, einem Bild, einer Zeile — mit den zwei, drei Dingen, die man damit tut.",
			props: {
				open: { description: "Ob die Leiste zu sehen ist. Üblicherweise überlässt die Seite das onHover." },
				onHover: {
					description:
						"Die Leiste zeigen, solange der Zeiger über dem zugehörigen Objekt ist oder etwas darin die Tastatur hat.",
				},
				placement: { description: "In welcher Ecke dieses Objekts sie sitzt." },
				label: { description: "Wofür der Satz Schaltflächen da ist; wird als Name der Gruppe vorgelesen." },
				overlay: {
					description:
						"Ein Schleier hinter den Schaltflächen — für eine Leiste über einem Bild, auf dem sie sonst keinen Halt hätten.",
				},
				disabled: {
					description: "Gar keine Leiste. Nicht ausgegraut — eine deaktivierte Leiste wird schlicht nicht gezeichnet.",
				},
			},
			presets: {
				default: "Standard",
				bottomStart: "Unten links",
				overlay: "Über einem Bild",
				always: "Immer sichtbar",
			},
			slots: {
				default: "Die Schaltflächen: ActionButton, meist nur mit Symbol und leise.",
			},
			demo: {
				edit: "Bearbeiten",
				delete: "Löschen",
				hover: "Zeiger darüber oder hineintabben",
			},
		},
		rating: {
			name: "Bewertung",
			description:
				'Eine Reihe Sterne, teils gefüllt. Es ist ein Schieberegler und kein Satz Schaltflächen: Screenreader hören "3 von 5", und die Pfeiltasten verhalten sich wie überall sonst.',
			props: {
				value: { description: "Wie viele Sterne gefüllt sind." },
				max: { description: "Wie viele Sterne es gibt." },
				label: { description: "Was bewertet wird. Ohne Beschriftung ist es eine Sternenreihe ohne Bezug." },
				emphasized: { description: "Der betonte Stern, den Spectrum bei gewichtigen Bewertungen verwendet." },
				readOnly: {
					description:
						"Sichtbar, vorgelesen und nicht änderbar. Anders als deaktiviert bleibt es in der Tabulatorreihenfolge.",
				},
				disabled: { description: "Kann nicht bewertet werden." },
				name: { description: "Der Name, unter dem ein Formular den Wert sendet." },
			},
			presets: {
				default: "Standard",
				emphasized: "Betont",
				readOnly: "Schreibgeschützt",
				outOfTen: "Von zehn",
				disabled: "Deaktiviert",
			},
			events: {
				change: "Die Bewertung hat sich geändert, mit dem neuen Wert.",
			},
		},
		radio: {
			name: "Optionsfeldgruppe",
			description:
				"Ein Satz Optionsfelder: eine Frage, eine Antwort. Die Gruppe hält den Wert und gibt jedem Feld dieselbe Größe und Darstellung.",
			props: {
				label: { description: "Was der Satz als Ganzes fragt. Wird als Name der Gruppe vorgelesen." },
				value: { description: "Der Wert des gewählten Feldes." },
				horizontal: { description: "Die Felder nebeneinander statt untereinander." },
				size: { description: "Größe der Felder und ihrer Worte." },
				emphasized: { description: "Der betonte Punkt, den Spectrum bei gewichtigen Entscheidungen verwendet." },
				validation: {
					description:
						"Ob die Seite die Antwort für gut oder schlecht erklärt. Zeichnet den Ring und sagt es dem Screenreader.",
				},
				readOnly: {
					description:
						"Sichtbar, vorgelesen und nicht änderbar. Anders als deaktiviert bleibt es in der Tabulatorreihenfolge.",
				},
				disabled: { description: "Kann nicht beantwortet werden." },
				required: { description: "Kennzeichnet die Frage als zu beantwortende." },
				name: {
					description:
						"Der Name, unter dem jedes Feld in einem Formular gesendet wird. Leer gelassen, erfindet die Gruppe einen.",
				},
				sideLabel: { description: "Die Beschriftung neben den Feldern statt darüber." },
				helpText: { description: "Die Worte unter dem Satz: was erwartet wird." },
				errorText: { description: "Die Worte unter dem Satz, solange er ungültig ist, anstelle des Hilfetexts." },
			},
			presets: {
				default: "Standard",
				horizontal: "Nebeneinander",
				emphasized: "Betont",
				invalid: "Ungültig",
				readOnly: "Schreibgeschützt",
			},
			slots: {
				default: "Die Felder: Radio, jedes mit eigener Beschriftung und eigenem Wert.",
			},
			events: {
				change: "Ein Feld wurde gewählt, mit seinem Wert.",
			},
			demo: {
				email: "Per E-Mail",
				text: "Per SMS",
				none: "Gar nicht",
			},
		},
		"progress-bar": {
			name: "Fortschrittsbalken",
			description:
				"Wie weit eine Aufgabe fortgeschritten ist. Ohne Wert ist es der gleitende Balken, für eine Aufgabe unbekannter Länge.",
			props: {
				ownColor: {
					description: "Eine eigene Farbe der Seite für die Füllung statt des voreingestellten Blaus.",
				},
				value: {
					description:
						"Wie weit die Aufgabe ist, zwischen min und max. Ohne Angabe gleitet der Balken, statt sich zu füllen.",
				},
				min: { description: "Die Zahl, bei der die Leiste beginnt." },
				max: { description: "Die Zahl, bei der die Leiste endet." },
				label: { description: "Worum es geht. Ein Balken ohne Beschriftung ist nicht lesbar." },
				size: { description: "Höhe der Leiste und Größe der Worte." },
				indeterminate: { description: "Der gleitende Balken, auch wenn ein Wert angegeben ist." },
				showValue: { description: "Zeichnet den Fortschritt am Ende der Beschriftungszeile." },
				valueLabel: { description: "Die Worte für den Wert, wenn ein Prozentsatz nicht das Gemeinte ist." },
				sideLabel: { description: "Die Beschriftung neben dem Balken statt darüber." },
				staticWhite: { description: "Weiß, was das Thema auch sagt — für einen Balken auf Bild oder farbiger Fläche." },
			},
			presets: {
				ownColor: "Eine eigene Farbe",
				default: "Standard",
				indeterminate: "Noch kein Wert",
				sideLabel: "Beschriftung daneben",
				ownWords: "Eigene Worte",
				large: "Groß",
			},
			slots: {
				default: "Worte für die Beschriftung, anstelle der Eigenschaft `label`.",
			},
		},
		picker: {
			name: "Auswahl",
			description:
				"Eine Schaltfläche, die zeigt, was gewählt ist, und eine Liste des Übrigen öffnet — ein Select mit Spectrums Zeilen und Zeichen. Als Feld oder als Auswahlschaltfläche, mit einer Antwort oder mehreren.",
			props: {
				options: {
					description:
						"Die Zeilen zur Auswahl: eine pro Zeile oder durch Kommas getrennt, `value=Label`, wenn der Wert von den Worten abweicht, mit `!` am Ende für eine nicht wählbare Zeile.",
				},
				value: { description: "Der Wert der gewählten Zeile, in der einfachen Form." },
				values: {
					description:
						"Die Werte der gewählten Zeilen, durch Kommas getrennt, in der Mehrfachform. `value` bleibt unberührt, sodass eine Seite zwischen beiden Formen wechseln kann.",
				},
				multiple: { description: "Mehrere Zeilen können gewählt werden. Die Liste bleibt dabei offen." },
				selectedWord: {
					description:
						'Das Wort nach der Anzahl, sobald mehr als eine Zeile gewählt ist: "3 ausgewählt", "3 Gerichte". Eine einzelne Zeile zeigt stattdessen ihre eigenen Worte.',
				},
				allSelector: {
					description:
						'Eine Zeile über den anderen, die alle meint — das "kein Filter" eines Filters. Sie zu wählen, hebt die anderen auf.',
				},
				allSelectorText: {
					description: "Was diese Zeile sagt, und was die Schaltfläche zeigt, solange nichts anderes gewählt ist.",
				},
				label: { description: "Wie die Auswahl heißt, über der Schaltfläche oder daneben." },
				placeholder: {
					description: "Was die Schaltfläche zeigt, wenn nichts gewählt ist und es keine Alle-Zeile gibt.",
				},
				size: { description: "Größe der Schaltfläche und ihrer Zeilen." },
				asButton: {
					description:
						"Als Spectrums Auswahlschaltfläche mit dieser Liste darunter gezeichnet, statt als eigenes Feld — die Form für eine Symbolleiste oder das Ende eines fremden Feldes.",
				},
				buttonRounded: { description: "Die Schaltflächenform mit Rundungen ringsum, an nichts angesetzt." },
				direction: { description: "An welcher Kante eines Feldes die Schaltflächenform sitzt." },
				iconOnly: { description: "Die Schaltflächenform ganz ohne Worte, nur mit dem Zeichen." },
				icon: {
					description:
						"Das Zeichen in der Schaltfläche. Leer ist der Chevron jeder Auswahl; jeder andere Wert ist der Name eines Workflow-Symbols.",
				},
				fullWidth: { description: "So breit wie das, was sie umgibt." },
				sideLabel: { description: "Die Beschriftung neben der Schaltfläche statt darüber." },
				quiet: { description: "Kein Rahmen und kein Hintergrund, bis der Zeiger darauf liegt." },
				loading: {
					description:
						"Die Zeilen sind unterwegs: ein Spinner statt des Chevrons, und die Liste öffnet erst, wenn sie da sind.",
				},
				open: { description: "Ob die Liste zu sehen ist." },
				disabled: { description: "Kann nicht geöffnet oder gewählt werden." },
				readOnly: { description: "Zeigt das Gewählte und öffnet nicht." },
				validation: {
					description:
						"Ob die Seite die Antwort für gut oder schlecht erklärt. Zeichnet Spectrums Zeichen und sagt es dem Screenreader.",
				},
				helpText: { description: "Die Worte unter dem Feld: was erwartet wird." },
				errorText: { description: "Die Worte unter dem Feld, solange es ungültig ist, anstelle des Hilfetexts." },
			},
			presets: {
				default: "Standard",
				picked: "Etwas gewählt",
				multiple: "Mehrere zugleich",
				allSelector: "Mit Alle-Zeile",
				asButton: "Als Auswahlschaltfläche",
				iconOnly: "Nur das Zeichen",
				loading: "Zeilen unterwegs",
				quiet: "Leise",
				invalid: "Ungültig",
			},
			events: {
				change:
					"Eine Zeile wurde gewählt, mit dem Wert, allen gewählten Werten und den Worten, die die Schaltfläche nun zeigt.",
				open: "Die Liste ging auf oder zu.",
			},
		},
		"picker-button": {
			name: "Auswahlschaltfläche",
			description:
				"Die kleine Schaltfläche am Ende eines Feldes, die öffnet, woraus das Feld wählt — die Liste einer Combobox, der Kalender einer Datumsauswahl, das Menü einer Auswahl.",
			props: {
				size: { description: "Größe der Schaltfläche, passend zum Feld, an dem sie sitzt." },
				position: {
					description:
						"An welcher Kante eines Feldes sie sitzt. Eigenständig ist die Schaltfläche allein, mit Rundungen ringsum.",
				},
				icon: {
					description:
						"Das Zeichen darin: chevron oder calendar, beide von der Komponente gezeichnet, oder der Name eines zu ladenden Workflow-Symbols.",
				},
				label: {
					description:
						"Worte neben dem Zeichen, für eine Schaltfläche, die selbst eine Auswahl ist und nicht das Ende eines Feldes.",
				},
				quiet: { description: "Kein Rahmen und kein Hintergrund, bis der Zeiger darauf liegt." },
				rounded: { description: "Rundungen ringsum, für eine Schaltfläche ohne Feld daneben." },
				open: { description: "Ob das Geöffnete zu sehen ist. Zeichnet den gedrückten Zustand." },
				invalid: { description: "Mit dem zugehörigen Feld stimmt etwas nicht." },
				disabled: { description: "Kann nicht gedrückt werden." },
				focusable: {
					description:
						"Die Schaltfläche nimmt die Tastatur. Aus in einem Feld, wo das Feld sie nimmt und die Pfeiltasten die Liste öffnen.",
				},
			},
			presets: {
				default: "Standard",
				calendar: "Kalenderzeichen",
				withLabel: "Mit Worten",
				quietOpen: "Leise, offen",
			},
			events: {
				click: "Die Schaltfläche wurde gedrückt.",
			},
		},
		popover: {
			name: "Popover",
			description:
				"Eine Karte, die an etwas hängt und über allem anderen auf der Seite liegt. Die Menüs, Listen und Kalender der Bibliothek sind alle dies mit anderem Inhalt.",
			props: {
				open: { description: "Ob das Popover zu sehen ist." },
				placement: {
					description: "An welcher Seite des Ankers es hängt. Ist dort kein Platz, klappt es auf die andere Seite.",
				},
				alignment: { description: "An welcher Kante des Ankers es auf der anderen Achse ausgerichtet wird." },
				tip: { description: "Spectrums kleines Dreieck zeichnen, das zurück auf den Anker zeigt." },
				card: {
					description:
						"Eine Karte um den Inhalt zeichnen. Aus für Inhalt, der seine eigene zeichnet — dann ist das Popover nur Position.",
				},
				gap: { description: "Abstand zwischen Anker und Popover, in Pixeln." },
				matchWidth: { description: "Genau die Breite des Ankers annehmen, wie eine Liste unter ihrem Feld." },
				minWidth: { description: "Nie schmaler als der Anker sein, wie ein Menü unter seiner Schaltfläche." },
				dismissable: {
					description:
						"Escape und ein Klick außerhalb schließen es. Aus für ein Popover, das die Seite selbst schließt.",
				},
				label: {
					description:
						"Wie das Popover heißt, für Screenreader, wenn es für sich steht und nicht die Liste eines Feldes ist.",
				},
			},
			presets: {
				default: "Standard",
				withTip: "Mit Spitze",
				beside: "Neben dem Anker",
				above: "Über dem Anker",
			},
			slots: {
				default: "Was immer im Popover steht.",
			},
			events: {
				open: "Das Popover ging auf oder zu, auf welchem Weg auch immer.",
				dismiss: "Der Nutzer hat es geschlossen: Escape, Klick außerhalb oder Tab.",
			},
			demo: {
				open: "Popover zeigen",
				text: "Ein Popover fasst alles, was eine Seite neben etwas stellen möchte: ein paar Worte, ein Formular, eine Liste.",
			},
		},
		"miller-columns": {
			name: "Miller-Spalten",
			description:
				"Ein Baum, seitwärts begangen: Jede Spalte zeigt, was die in der Spalte davor gewählte Zeile enthält, sodass der ganze Weg sichtbar bleibt.",
			props: {
				items: {
					description: "Der Baum: Zeilen mit Zeilen darunter.",
				},
				path: {
					description: "Welche Zeile in jeder Spalte gewählt ist, von links. Wird beim Gehen geschrieben.",
				},
				selected: {
					description:
						"Die angehakten Zeilen, wenn auswählbar. Ein Ordner hakt alles an, was er enthält, und ist selbst nur angehakt, wenn alles darin es ist.",
				},
				label: {
					description: "Wie das Ganze heißt, für Screenreader.",
				},
				selectable: {
					description: "Ein Kreuzchen an jeder Zeile, um mehreres zu wählen statt zu einem zu gehen.",
				},
				columnWidth: {
					description: "Wie breit jede Spalte ist.",
				},
				height: {
					description: "Wie hoch die Spalten sind.",
				},
			},
			presets: {
				default: "Standard",
				selectable: "Mit Kreuzchen",
				narrowColumns: "Schmale Spalten",
				tall: "Hoch",
			},
			events: {
				choose: "Eine Zeile wurde gewählt, mit Spalte, Wert und Pfad.",
				select: "Eine Zeile wurde an- oder abgekreuzt.",
			},
			demo: {
				projects: "Projekte",
				twentySix: "2026",
				twentyFive: "2025",
				music: "Musik",
			},
		},

		pagination: {
			name: "Seitennavigation",
			description:
				"Der Weg durch eine Liste, die nicht auf einen Bildschirm passt, in den drei Formen von Spectrum: Zurück und Weiter, ein Feld für die Seitenzahl oder eine Schaltfläche je Seite.",
			props: {
				variant: {
					description: "Welche der drei Formen gezeichnet wird.",
				},
				page: {
					description: "Die Seite, die gerade zu sehen ist, ab 1 gezählt.",
				},
				total: {
					description: "Wie viele Seiten es gibt.",
				},
				size: {
					description: "Größe der Schaltflächen.",
				},
				label: {
					description: "Wie das Ganze heißt, für Screenreader.",
				},
				siblings: {
					description:
						"Wie viele nummerierte Schaltflächen beidseits der aktuellen Seite gezeichnet werden, bevor eine Lücke kommt.",
				},
				previousLabel: {
					description: "Wie die Schaltfläche zur vorherigen Seite heißt.",
				},
				nextLabel: {
					description: "Wie die Schaltfläche zur nächsten Seite heißt.",
				},
				pageLabel: {
					description: "Wie das Seitenfeld heißt, für Screenreader.",
				},
				ofLabel: {
					description: "Das Wort zwischen Seitenzahl und Gesamtzahl.",
				},
				disabled: {
					description: "Abgeschaltet: nichts lässt sich drücken oder tippen.",
				},
			},
			presets: {
				default: "Standard",
				explicit: "Seitenzahl eingeben",
				numbered: "Eine Schaltfläche je Seite",
				fewPages: "Wenige Seiten",
				disabled: "Abgeschaltet",
			},
			events: {
				change: "Die Seite hat gewechselt.",
			},
		},

		modal: {
			name: "Modal",
			description:
				"Der Kasten, der über der abgedunkelten Seite erscheint, mit beliebigem Inhalt. Ein Dialog ist der Kasten mit Überschrift und Schaltflächen; dies ist der Rahmen für eigenen Inhalt.",
			props: {
				open: {
					description: "Ob der Kasten offen ist.",
				},
				size: {
					description: "Wie viel vom Fenster er einnimmt. Die letzten beiden füllen es.",
				},
				label: {
					description: "Wie der Kasten heißt, für Screenreader.",
				},
				dismissable: {
					description: "Ein Druck auf die abgedunkelte Seite schließt ihn.",
				},
				dismissOnEscape: {
					description: "Escape schließt ihn. Aus, wenn etwas beantwortet werden muss.",
				},
				responsive: {
					description: "Auf Telefongröße den Bildschirm füllen statt in der Mitte zu schweben.",
				},
			},
			presets: {
				cannotEscape: "Escape schließt nicht",
				default: "Standard",
				large: "Groß, schließbar",
				fullscreen: "Fensterfüllend",
			},
			slots: {
				default: "Was in den Kasten kommt.",
			},
			events: {
				close: "Der Kasten ist weg — per Escape, per Druck daneben oder auf Befehl.",
			},
			demo: {
				open: "Öffnen",
				close: "Schließen",
				heading: "Tarif wählen",
				text: "Alles aus Standard, plus das, worum Sie gebeten haben.",
			},
		},

		meter: {
			name: "Messanzeige",
			description:
				"Ein Balken, der zeigt, wie viel von etwas übrig oder verbraucht ist — Speicher, Kontingent, Akku — in einer Farbe, die sagt, ob das in Ordnung ist.",
			props: {
				ownColor: {
					description:
						"Eine eigene Farbe der Seite für die Füllung statt der der Variante. Sagt die Farbe etwas aus, nimm besser eine Variante.",
				},
				label: {
					description: "Was gemessen wird. Ohne das ist es ein Balken, den niemand lesen kann.",
				},
				value: {
					description: "Wie weit der Balken gefüllt ist, zwischen Minimum und Maximum.",
				},
				min: {
					description: "Der Wert, bei dem der Balken leer ist.",
				},
				max: {
					description: "Der Wert, bei dem der Balken voll ist.",
				},
				variant: {
					description: "Was die Zahl bedeutet: nichts Bestimmtes, reichlich, knapp oder aufgebraucht.",
				},
				size: {
					description: "Wie dick der Balken ist.",
				},
				showValue: {
					description: "Den Stand am Ende der Beschriftungszeile anzeigen.",
				},
				valueLabel: {
					description: "Der Text für den Wert, wenn Prozent nicht das Richtige ist.",
				},
				sideLabel: {
					description: "Die Beschriftung neben den Balken statt darüber.",
				},
				fullWidth: {
					description: "Streckt den Balken über die gegebene Breite statt über Spectrums feste.",
				},
				staticWhite: {
					description: "Weiß, unabhängig vom Thema — für Bilder oder farbige Flächen.",
				},
			},
			presets: {
				ownColor: "Eine eigene Farbe",
				default: "Standard",
				gettingTight: "Wird knapp",
				full: "Aufgebraucht",
				plenty: "Reichlich",
				small: "Klein, Text daneben",
				acrossTheRow: "Über die ganze Breite",
			},
			slots: {
				default: "Der Text der Beschriftung, wenn nicht als `label` übergeben.",
			},
		},

		"logic-button": {
			name: "Logik-Schaltfläche",
			description:
				"Das UND oder ODER zwischen zwei Regeln in einem Abfrage-Builder: Ein Druck sagt, ob beide zutreffen müssen oder nur eine.",
			props: {
				operator: {
					description: "Wie die Regeln ringsum verknüpft sind.",
				},
				label: {
					description: "Was darauf steht. Leer heißt: der Name des Operators in der eingestellten Sprache.",
				},
				readOnly: {
					description: "Zeigt die Verknüpfung an, ohne sie ändern zu können.",
				},
				disabled: {
					description: "Abgeschaltet: kein Zeiger, keine Tastatur, kein Druck.",
				},
			},
			presets: {
				default: "Standard",
				or: "Eine davon",
				readOnly: "Nur lesen",
				disabled: "Abgeschaltet",
			},
			events: {
				change: "Der Operator wurde umgeschaltet.",
			},
		},

		menu: {
			name: "Menü",
			description:
				"Die Liste, die sich aus einer Schaltfläche, einem Picker oder einem Feld öffnet — Dinge zum Tun oder zur Auswahl. Nur die Liste: Öffnen und Platzieren gehören dem, was sie hält.",
			props: {
				label: {
					description: "Wie das Menü insgesamt heißt, für Screenreader.",
				},
				size: {
					description: "Größe der Zeilen und ihrer Schrift.",
				},
				role: {
					description: "Wofür das Menü da ist: Dinge zum Tun, zur Auswahl, oder eine Gruppe innerhalb eines solchen.",
				},
				selection: {
					description: "Wie viele Zeilen gleichzeitig gewählt sein können. „none“ ist ein Aktionsmenü.",
				},
				roving: {
					description: "Die Pfeiltasten bewegen den Fokus von Zeile zu Zeile. Aus, wenn der Fokus woanders hingehört.",
				},
			},
			presets: {
				default: "Standard",
				settings: "Einstellungen zum Ankreuzen",
				options: "Optionen zur Auswahl",
				large: "Groß",
			},
			slots: {
				default: "Die Zeilen: MenuItem, MenuSection und MenuDivider.",
			},
			events: {
				select: "Eine Zeile wurde gewählt, mit Wert und Text.",
			},
			demo: {
				rename: "Umbenennen",
				duplicate: "Duplizieren",
				export: "Exportieren",
				exportKinds: "PNG, JPG oder PDF",
				delete: "Löschen",
			},
		},

		loading: {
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
			},
			presets: {
				partWayThrough: "Teilweise erledigt",
				unknownLength: "Warten unbekannter Dauer",
				default: "Standard",
				inAPanel: "In einem Bereich",
				overAPanel: "Über einem Bereich",
				anIcon: "Eigenes Symbol",
				delayed: "Mit Verzögerung",
			},
			demo: { panel: "Wofür der Bereich da ist" },
		},

		"highlight-text": {
			name: "Textmarker",
			description:
				"Ein Marker: Wörter mit einem Farbstreifen dahinter. Die Farbe ist Schmuck und wird nicht vorgelesen.",
			props: {
				label: {
					description: "Die Wörter, die markiert werden.",
				},
				color: {
					description: "Welche Spectrum-Farbe der Marker hat.",
				},
				ownColor: {
					description: "Eine beliebige CSS-Farbe, die Vorrang hat.",
				},
				treatment: {
					description: "Ein Streifen über den Wörtern, die ganze Zeile gefüllt oder ein dicker Strich darunter.",
				},
				weight: {
					description: "Wie hoch der Streifen ist, als Anteil der Zeile. 1 ist die ganze Zeile.",
				},
			},
			presets: {
				default: "Standard",
				underline: "Unterstrichen",
				full: "Ganze Zeile",
				thin: "Schmaler Streifen",
				aColorOfYourOwn: "Eigene Farbe",
			},
			demo: { fromTheSlot: "aus dem Slot", fromTheStore: "aus dem Store" },
			slots: {
				default: "Die Wörter, wenn sie nicht als `label` übergeben werden.",
			},
		},

		link: {
			name: "Link",
			description:
				"Ein paar Wörter im laufenden Text, die irgendwohin führen. Ein Link in diese App übernimmt der Router, die Seite lädt also nicht neu; alles andere ist ein gewöhnlicher Anker.",
			props: {
				label: {
					description: "Die Wörter, die der Link sind.",
				},
				href: {
					description: "Wohin er führt.",
				},
				target: {
					description:
						"In welchem Fenster er öffnet. _blank öffnet einen neuen Tab, der Link bekommt dann rel=noopener.",
				},
				download: {
					description: "Die Datei unter diesem Namen speichern statt öffnen.",
				},
				variant: {
					description: "Blau oder in der Farbe des umgebenden Textes.",
				},
				treatment: {
					description: "Weiß oder schwarz, unabhängig vom Thema — für einen Link auf einem Bild.",
				},
				quiet: {
					description: "Keine Unterstreichung, bis der Zeiger darauf liegt. Nicht für einen Link mitten im Text.",
				},
				active: {
					description: "Das ist die Seite, auf der man gerade ist.",
				},
				disabled: {
					description: "Abgeschaltet: der richtige Text, aber kein Tabstopp und keine Wirkung bei Enter.",
				},
			},
			presets: {
				default: "Standard",
				inText: "Im Fließtext",
				quiet: "Leise",
				external: "Andere Seite",
				current: "Aktuelle Seite",
				disabled: "Abgeschaltet",
			},
			slots: {
				default: "Die Wörter, wenn sie nicht als `label` übergeben werden.",
			},
		},

		"in-line-alert": {
			name: "Inline-Meldung",
			description:
				"Eine umrandete Meldung in der Seite selbst, dort, wo es um sie geht — nicht über der Seite wie ein Dialog und nicht in einer Ecke wie ein Toast.",
			props: {
				ownColor: {
					description: "Eine eigene Farbe der Seite für Rahmen und Symbol statt der der Variante.",
				},
				footerButtons: {
					description: "Zwei eigene Schaltflächen unter den Text setzen, anstelle der Entfernen-Schaltfläche.",
				},
				header: {
					description: "Die fette Zeile oben.",
				},
				content: {
					description: "Was sie zu sagen hat.",
				},
				variant: {
					description: "Worum es geht: eine Nachricht, etwas Gelungenes, etwas zu Beachtendes oder ein Fehler.",
				},
				live: {
					description:
						"Wie ein Screenreader davon erfährt. Bei einer Meldung, die von Anfang an da ist, bleibt es bei „none“.",
				},
				dismissible: {
					description: "Unter dem Text eine Schaltfläche zeichnen, die die Meldung entfernt.",
				},
				dismissLabel: {
					description: "Wie diese Schaltfläche heißt.",
				},
				dismissed: {
					description: "Die Meldung wurde entfernt und zeichnet nichts mehr.",
				},
			},
			presets: {
				ownColor: "Eine eigene Farbe",
				buttonsOfYourOwn: "Eigene Schaltflächen",
				default: "Standard",
				positive: "Hat geklappt",
				negative: "Ist schiefgegangen",
				notice: "Gut zu wissen",
				dismissible: "Entfernbar",
			},
			demo: { later: "Später", plans: "Tarife ansehen" },
			slots: {
				default: "Was sie zu sagen hat, wenn es nicht als `content` übergeben wird.",
				header: "Die Zeile oben, wenn sie nicht als `header` übergeben wird.",
				footer: "Eigene Schaltflächen unter dem Text anstelle der Entfernen-Schaltfläche.",
			},
			events: {
				dismiss: "Die Meldung wurde über ihre Schaltfläche entfernt.",
			},
		},

		"infield-button": {
			name: "Feldschaltfläche",
			description:
				"Die Schaltfläche am Ende eines Feldes: der Pfeil, der eine Liste öffnet, die beiden Hälften eines Zählers, das Auge, das ein Passwort zeigt.",
			props: {
				icon: {
					description: "Welches Workflow-Symbol gezeichnet wird.",
				},
				label: {
					description: "Was sie tut, für alle, die das Symbol nicht sehen.",
				},
				position: {
					description:
						"An welcher Kante des Feldes sie sitzt — diese Kante bleibt eckig. Oben und unten sind die beiden Hälften eines Zählers; allein stehend bleiben alle vier Ecken rund.",
				},
				size: {
					description: "Größe der Schaltfläche, passend zum Feld.",
				},
				quiet: {
					description: "Hintergrund und Naht weglassen, nur das Symbol auf dem Feld.",
				},
				controls: {
					description: "Die id des zugehörigen Feldes, für Screenreader.",
					placeholder: "die id des Feldes, auf dem sie sitzt",
				},
				disabled: {
					description: "Abgeschaltet: kein Zeiger, keine Tastatur, kein Druck.",
				},
			},
			presets: {
				standalone: "Für sich allein",
				onTheLeft: "Links",
				default: "Standard",
				stepperUp: "Halber Zähler",
				quiet: "Leise",
				large: "Groß",
				disabled: "Abgeschaltet",
			},
			events: {
				click: "Die Schaltfläche wurde gedrückt.",
			},
		},

		"illustrated-message": {
			name: "Illustrierte Meldung",
			description:
				"Eine Zeichnung, eine Zeile mit dem, was passiert ist, und eine Zeile mit dem, was nun zu tun ist. Für eine leere Liste, eine Suche ohne Treffer oder eine Seite, die es nicht gibt.",
			props: {
				heading: {
					description: "Die Zeile mit dem, was passiert ist.",
				},
				description: {
					description: "Die Zeile mit dem, was nun zu tun ist.",
				},
				illustration: {
					description: "Welche Zeichnung gezeigt wird. Mit „none“ kommt eine eigene in den Illustrations-Slot.",
				},
				cta: {
					description: "Unter dem Text Platz für eine Schaltfläche lassen.",
				},
			},
			presets: {
				default: "Standard",
				noResults: "Nichts gefunden",
				error: "Verschwunden",
				wordsOnly: "Nur Text",
			},
			slots: {
				default: "Die Zeile mit dem, was zu tun ist, wenn sie nicht als `description` übergeben wird.",
				illustration: "Eine eigene Zeichnung anstelle der mitgelieferten.",
				heading: "Die Zeile mit dem, was passiert ist, wenn sie nicht als `heading` übergeben wird.",
				cta: "Die Schaltfläche unter dem Text. Braucht `cta`.",
			},
		},

		"help-text": {
			name: "Hilfetext",
			description: "Die Zeile unter einem Feld: was erwartet wird — oder was an der Eingabe nicht stimmt.",
			props: {
				label: {
					description: "Was dort steht.",
				},
				variant: {
					description: "Grau für einen Hinweis, rot für einen Fehler.",
				},
				size: {
					description: "Schriftgröße, passend zum Feld darüber.",
				},
				icon: {
					description: "Das Warnzeichen vor den Text setzen. Nur beim roten.",
				},
				disabled: {
					description: "Ausgegraut, für ein abgeschaltetes Feld.",
				},
			},
			presets: {
				default: "Standard",
				error: "Fehler",
				large: "Groß",
				disabled: "Abgeschaltet",
			},
			slots: {
				default: "Der Text, wenn er nicht als `label` übergeben wird.",
			},
		},

		tour: {
			name: "Rundgang",
			description:
				"Ein geführter Gang über die Seite: eine Karte, die an einer Sache nach der anderen hält und sagt, wofür sie da ist.",
			props: {
				steps: {
					description:
						"Die Halte: worauf jeder zeigt, als CSS-Selektor, und was er dort sagt. Ein Halt ohne Ziel erscheint in der Mitte des Fensters.",
				},
				index: { description: "Welcher Halt zu sehen ist, ab 0 gezählt." },
				open: { description: "Der Rundgang läuft." },
				overlay: { description: "Den Rest der Seite abdunkeln und um das Gezeigte ein Loch lassen." },
				spotlightPadding: { description: "Wie weit das Loch über das Ziel hinausreicht, in Pixeln." },
				dismissOnEscape: { description: "Escape beendet den Rundgang." },
				backLabel: { description: "Wie die Schaltfläche einen Halt zurück heißt." },
				nextLabel: { description: "Wie die Schaltfläche einen Halt weiter heißt." },
				doneLabel: { description: "Was dieselbe Schaltfläche am letzten Halt sagt." },
				skipLabel: { description: "Wie die Schaltfläche zum vorzeitigen Verlassen heißt." },
				skippable: { description: "Die Schaltfläche zum vorzeitigen Verlassen zeichnen." },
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
		},
		"scroll-menu": {
			name: "Scroll-Menü",
			description: "Eine lange Seite neben einem Menü ihrer Abschnitte, mit dem gerade gelesenen markiert.",
			props: {
				sections: {
					description:
						"Die Abschnitte: ein Schlüssel, der die id des gemeinten Seitenteils ist, und wie er im Menü heißt.",
				},
				current: { description: "Welcher Abschnitt markiert ist, über den Schlüssel. Leer markiert den ersten." },
				side: {
					description: "Auf welcher Seite des Inhalts das Menü steht. Ein schmales Fenster stellt es ohnehin darüber.",
				},
				menuWidth: { description: "Wie breit die Menüspalte ist." },
				label: { description: "Wofür das Menü da ist, für wen ihm allein begegnet." },
				offset: {
					description:
						"Wie weit unter dem oberen Rand des Inhalts ein Abschnitt als der gelesene gilt. Eine Seite mit eigener Kopfzeile will etwa deren Höhe.",
				},
			},
			presets: {
				default: "Standard",
				end: "Menü auf der anderen Seite",
				wide: "Breiteres Menü",
			},
			slots: {
				default: "Der Inhalt, in Abschnitten mit ids, die zu den Schlüsseln passen.",
			},
			events: {
				change: "Der gelesene Abschnitt hat gewechselt. Das Detail trägt seinen Schlüssel.",
				select: "Ein Abschnitt wurde im Menü gewählt.",
			},
			demo: {
				section1: "Einführung",
				section2: "Was Sie zusagen",
				section3: "Was wir mit Ihren Daten tun",
				section4: "Kontakt",
			},
		},
		carousel: {
			name: "Karussell",
			description: "Ein Streifen von Folien, von denen eine zu sehen ist, bewegt per Druck, Wischen oder Zeitgeber.",
			props: {
				index: { description: "Welche Folie zu sehen ist, ab 0 gezählt." },
				count: { description: "Wie viele Folien es gibt. Das Karussell zählt seine eigenen Kinder." },
				perView: {
					description:
						"Wie viele Folien gleichzeitig zu sehen sind. Mehr als eine macht daraus ein Regal, das sich um je eine Folie weiterschiebt.",
				},
				autoplay: {
					description:
						"Läuft von selbst weiter. Der Zeitgeber hält an, solange der Zeiger darüber ist, die Tastatur darin, oder der Tab im Hintergrund — und startet nie für wen weniger Bewegung erbeten hat.",
				},
				interval: { description: "Wie lange jede Folie stehen bleibt, in Millisekunden." },
				motion: {
					description:
						"Wie sich das Karussell bewegt, wenn es sich selbst bewegt. Schrittweise hält jede Folie an und geht dann zur nächsten; fortlaufend hört nie auf und lässt den Streifen gleichmäßig vorbeiziehen, wie eine Reihe von Logos.",
				},
				speed: {
					description:
						"Wie lange eine Folienbreite Bewegung dauert. 0 überlässt den Schritt dem sanften Scrollen des Browsers; jede andere Zahl ist die Dauer der Bewegung — größer heißt also langsamer.",
				},
				loop: { description: "Über das Ende hinaus geht es wieder von vorne los." },
				arrows: { description: "Die Pfeile an beiden Seiten." },
				dots: { description: "Die Punktreihe darunter." },
				label: { description: "Wofür das Karussell da ist, für wen ihm allein begegnet." },
				previousLabel: { description: "Wie der Pfeil zurück heißt." },
				nextLabel: { description: "Wie der Pfeil vorwärts heißt." },
			},
			presets: {
				default: "Standard",
				shelf: "Drei auf einmal",
				autoplay: "Läuft von selbst",
				drifting: "Zieht vorbei",
				slowStep: "Langsamerer Schritt",
				bare: "Ohne Pfeile",
			},
			slots: {
				default: "Die Folien.",
			},
			events: {
				change: "Eine andere Folie kam ins Bild, per Druck, Wischen oder Zeitgeber. Das Detail trägt welche.",
			},
			demo: {
				slide: "Folie",
			},
		},
		calendar: {
			name: "Kalender",
			description: "Ein Monat zum Auswählen: ein Tag, eine Strecke davon oder mehrere einzelne.",
			props: {
				value: { description: "Der gewählte Tag oder das nahe Ende einer Strecke, als YYYY-MM-DD." },
				end: { description: "Das ferne Ende einer Strecke." },
				range: { description: "Eine Strecke von Tagen wählen: der erste Druck beginnt sie, der zweite schließt sie." },
				multiple: {
					description: "Mehrere einzelne Tage wählen; ein Druck auf einen gewählten nimmt ihn wieder heraus.",
				},
				month: { description: "Welcher Monat zu sehen ist. Leer folgt dem gewählten Tag oder heute." },
				values: { description: "Alle gewählten Tage, wenn mehrere möglich sind." },
				disabledDays: {
					description:
						"Tage innerhalb der Grenzen, die trotzdem nicht gewählt werden können — die schon belegten, die Tage, an denen geschlossen ist.",
				},
				cursor: { description: "Der Tag, auf dem die Tastatur im Raster steht." },
				hovered: { description: "Der Tag unter dem Zeiger, solange eine Strecke auf ihr fernes Ende wartet." },
				pickingEnd: { description: "Ob der nächste Druck das ferne Ende setzt statt eine neue Strecke zu beginnen." },
				today: { description: "Welcher Tag als heute gezeichnet wird. Leer liest die Uhr." },
				min: { description: "Der früheste wählbare Tag." },
				max: { description: "Der späteste wählbare Tag." },
				locale: {
					description:
						"Die Sprache für Monat und Wochentage und der Tag, an dem die Woche beginnt. Leer ist die des Lesers.",
				},
				size: { description: "Größe des Rasters und seiner Schrift." },
				label: { description: "Wofür der Kalender da ist, für wen dem Raster allein begegnet." },
				years: { description: "Ein zweites Paar Pfeile, das um ein Jahr springt." },
				buttons: { description: "Die Schaltflächenreihe unter dem Raster." },
				todayLabel: { description: "Wie die Schaltfläche zurück zu heute heißt." },
				clearLabel: { description: "Wie die Schaltfläche heißt, die die Auswahl wieder herausnimmt." },
				selectionLabel: { description: "Wie die Schaltfläche zurück zum gewählten Tag heißt." },
				disabled: { description: "Der Kalender wird gelesen, nicht beantwortet." },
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
		},
		tabs: {
			name: "Reiter",
			description:
				"Eine Leiste mit den Namen der Bereiche einer Sache, von denen einer offen ist und eine Linie darunter hat.",
			props: {
				selected: {
					description:
						"Welcher Reiter offen ist, über seinen Schlüssel. Leer öffnet den ersten, der sich öffnen lässt.",
				},
				orientation: {
					description:
						"In welche Richtung die Leiste läuft und auf welcher Seite die Linie sitzt. Überlauf legt die Reiter in eine Auswahl, für wenig Platz.",
				},
				size: { description: "Größe der Namen in der Leiste." },
				quiet: { description: "Ohne Hintergrund und ohne Trennlinie, für Reiter in etwas, das schon Kanten hat." },
				compact: { description: "Enger, für eine Leiste in einem Bereich oder einer Werkzeugleiste." },
				emphasized: {
					description: "Die Akzentfarbe auf der Linie und dem offenen Reiter, für die Hauptnavigation einer Seite.",
				},
				label: { description: "Wofür die Leiste da ist, für wen ihr allein begegnet." },
				followFocus: {
					description:
						"Mit dem Pfeil auf einen Reiter zu gehen, öffnet ihn. Aus bewegt sich nur der Fokus, was richtig ist, wenn das Öffnen eines Bereichs etwas kostet.",
				},
			},
			presets: {
				overflow: "Überlauf",
				default: "Standard",
				emphasized: "Betont",
				quiet: "Ruhig",
				vertical: "An der Seite",
				compact: "Kompakt",
			},
			slots: {
				default: "Die Reiter.",
			},
			events: {
				change: "Ein anderer Reiter wurde geöffnet. Das Detail trägt seinen Schlüssel.",
			},
			demo: {
				overview: "Überblick",
				usage: "Nutzung",
				billing: "Abrechnung",
			},
		},
		drawer: {
			name: "Schublade",
			description:
				"Ein Feld, das von einem Fensterrand hereinfährt, für die Einstellungen oder Einzelheiten, die neben die Seite gehören statt darüber.",
			props: {
				open: { description: "Die Schublade ist zu sehen." },
				side: { description: "Von welchem Rand sie hereinfährt. Anfang und Ende folgen der Leserichtung." },
				size: { description: "Wie weit sie von ihrem Rand hereinreicht." },
				heading: { description: "Die Zeile oben, die benennt, was darin steht." },
				content: { description: "Was die Schublade sagt." },
				dismissable: { description: "Fügt das Schließkreuz hinzu und lässt einen Druck außerhalb schließen." },
				modal: { description: "Dunkelt die Seite ab und hält die Tastatur in der Schublade, bis sie geschlossen ist." },
				dismissOnEscape: { description: "Escape schließt die Schublade." },
				label: { description: "Wofür die Schublade da ist, für wen die Überschrift nicht sehen kann." },
				closeLabel: { description: "Wie das Schließkreuz heißt." },
			},
			presets: { default: "Standard", start: "Vom Anfangsrand", bottom: "Von unten", large: "Groß" },
			slots: {
				default: "Was die Schublade enthält.",
				footer: "Die Zeile unten, für die Schaltflächen.",
			},
			events: {
				close: "Die Schublade wurde geschlossen. Das Detail sagt, wodurch.",
			},
			demo: {
				open: "Schublade zeigen",
				done: "Fertig",
			},
		},
		"field-group": {
			name: "Feldgruppe",
			description:
				"Die Felder, die zusammen eine Frage beantworten, mit einem Namen darüber und den Worten darunter, die sagen, was erwartet wird oder was schiefging.",
			props: {
				label: { description: "Wofür die ganze Gruppe da ist." },
				size: { description: "Größe der Beschriftung und der Worte darunter." },
				horizontal: { description: "Die Felder nebeneinander statt untereinander." },
				sideLabel: { description: "Der Name neben den Feldern statt darüber." },
				helpText: { description: "Die Worte unter der Gruppe, die sagen, was von ihr erwartet wird." },
				errorText: { description: "Die Worte unter der Gruppe, solange sie falsch ist, anstelle der Hilfe." },
				validation: { description: "Ob geprüft wurde, was die Gruppe enthält, und wie es ausging." },
				required: { description: "Kennzeichnet die Gruppe als eine, die beantwortet werden muss." },
				disabled: { description: "Die ganze Gruppe ist außer Betrieb." },
			},
			presets: {
				default: "Standard",
				horizontal: "Nebeneinander",
				sideLabel: "Name neben den Feldern",
				invalid: "Geprüft und falsch",
				required: "Pflicht",
			},
			slots: {
				default: "Die Felder der Gruppe.",
			},
			demo: { email: "Per E-Mail", text: "Per SMS" },
		},
		"drop-zone": {
			name: "Ablegefeld",
			description:
				"Die gestrichelte Fläche, auf die eine Datei gezogen wird, mit einem Link dahinter für alle, die lieber eine aussuchen.",
			props: {
				illustration: {
					description: "Welche Zeichnung über dem Text steht. Mit „none“ kommt eine eigene in den Illustrations-Slot.",
				},
				heading: { description: "Die Zeile in der Mitte, die sagt, was abgelegt werden kann." },
				description: { description: "Die Zeile darunter, in der der Link zum Aussuchen steht." },
				accept: { description: "Welche Dateien die Auswahl anbietet, so wie das Dateifeld es nimmt." },
				multiple: { description: "Mehr als eine Datei kann abgelegt oder ausgesucht werden." },
				disabled: { description: "Das Feld nimmt nichts an und wird von der Tastatur übersprungen." },
				dragged: { description: "Etwas ist über dem Feld. Das Tag setzt dies, wenn ein Zug ankommt und geht." },
				files: { description: "Die Dateien im Bereich. Eine Seite kann ihn damit schon gefüllt starten lassen." },
				maxFiles: { description: "Wie viele Dateien er gleichzeitig hält, wenn er mehrere nimmt. 0 heißt unbegrenzt." },
				demo: { description: "Welche Dateien diese Vorschau hineinlegt. Der Bereich selbst hält das Abgelegte." },
				preview: {
					description:
						"Ein Bild, das statt der Meldung erscheint: ein gerade abgelegtes Foto oder eines, das die Seite schon hat.",
				},
				previewLabel: {
					description:
						"Was jemandem gesagt wird, der das Bild nicht sehen kann. Leer ist das Bild Schmuck, und der Dateiname spricht für es.",
				},
				clearable: { description: "Zeigt eine Schaltfläche, mit der die abgelegte Datei wieder herauskommt." },
				clearLabel: { description: "Wie diese Schaltfläche heißt, für wen sie nicht sehen kann." },
				moreLabel: {
					description: "Wie der Link zum Hinzufügen weiterer Dateien heißt, bei einem Bereich für mehrere.",
				},
				refusedCount: {
					description:
						"Wie viele des letzten Ablegens abgewiesen wurden, weil sie nicht zu den erlaubten Arten passten.",
				},
				refusedText: { description: "Was das Feld sagt, wenn etwas abgelegt wurde, das es nicht nimmt." },
				refusedFull: { description: "Das Abgewiesene wurde nur abgewiesen, weil der Bereich voll ist." },
				fullText: { description: "Was er sagt, wenn er voll ist, statt dass die Datei die falsche Art hat." },
			},
			presets: {
				default: "Standard",
				dragged: "Während eine Datei darüber ist",
				images: "Nur Bilder",
				disabled: "Deaktiviert",
				picture: "Ein abgelegtes Foto",
				filled: "Dateien angenommen",
				gallery: "Mehrere Bilder",
				mixed: "Bilder und Dokumente",
				refused: "Etwas, das es nicht nimmt",
			},
			slots: {
				default: "Die Worte auf dem Link, der eine Datei aussucht.",
				illustration: "Das Bild über den Worten.",
			},
			events: {
				change:
					"Dateien sind angekommen, abgelegt oder ausgesucht. Das Detail trägt sie, ihre Anzahl und den Namen der ersten.",
				refuse:
					"Es wurden Dateien abgelegt, die die erlaubten Arten nicht abdecken. Das Detail trägt sie und ihre Anzahl.",
				clear: "Die abgelegte Datei wurde wieder herausgenommen.",
			},
		},
		"data-picker": {
			name: "Datenauswahl",
			description:
				"Ein Kombinationsfeld mit bereits vorhandener Liste – Länder, US-Bundesstaaten, Zeitzonen – über eigene Props eingegrenzt und sortiert, statt die Optionen auszuschreiben.",
			props: {
				kind: { description: "Woher die Zeilen kommen." },
				only: { description: 'Nur diese behalten, nach Wert: "US,CA,MX". Leer bedeutet alle.' },
				except: { description: "Diese entfernen, nach Wert. Wird nach `only` angewendet und gewinnt daher immer." },
				first: { description: "Diese nach oben heften, in der angegebenen Reihenfolge, über jede Überschrift." },
				sections: { description: "Die eigenen Überschriften der Liste zeichnen, sofern vorhanden." },
				locale: { description: "In welcher Sprache benannt wird. Leer bedeutet die der Seite." },
			},
			presets: {
				default: "Alle Länder",
				pinned: "Die üblichen zuerst",
				narrowed: "Nur einige Länder",
				states: "Bundesstaaten, gruppiert",
				zones: "Zeitzonen, gruppiert",
				multiple: "Mehrere Länder",
			},
			events: {
				input: "Während im Feld getippt wird.",
				change: "Sobald eine Zeile gewählt wurde.",
			},
		},
		dialog: {
			name: "Dialog",
			description:
				"Ein Fenster über der Seite, das auf eine Antwort wartet: eine Bestätigung, ein Formular, eine Warnung, die zuerst gelesen werden muss.",
			props: {
				open: { description: "Der Dialog ist zu sehen." },
				size: { description: "Wie breit der Dialog ist, bis hin zum ganzen Fenster." },
				heading: { description: "Die Zeile oben, die benennt, worum es geht." },
				header: { description: "Eine zweite Zeile neben der Überschrift, für einen Schritt oder ein Datum." },
				content: { description: "Was der Dialog sagt." },
				footer: { description: "Die Zeile unten, neben den Schaltflächen." },
				dismissable: {
					description: "Fügt das Schließkreuz hinzu und lässt einen Druck außerhalb des Dialogs schließen.",
				},
				divider: { description: "Zeichnet die Linie unter der Überschrift." },
				modal: { description: "Dunkelt die Seite ab und hält die Tastatur im Dialog, bis er beantwortet ist." },
				dismissOnEscape: { description: "Escape schließt den Dialog." },
				label: { description: "Wofür der Dialog da ist, für wen die Überschrift nicht sehen kann." },
				closeLabel: { description: "Wie das Schließkreuz heißt." },
			},
			presets: { default: "Standard", dismissable: "Mit Schließkreuz", small: "Klein", takeover: "Füllt das Fenster" },
			slots: {
				default: "Was der Dialog sagt.",
				hero: "Ein Bild über die ganze Breite, über der Überschrift.",
				buttons: "Die Schaltflächen unten rechts.",
			},
			events: {
				close: "Der Dialog wurde geschlossen. Das Detail sagt, wodurch.",
			},
			demo: {
				open: "Dialog zeigen",
				cancel: "Abbrechen",
				confirm: "Bestätigen",
			},
		},
		"font-field": {
			name: "Schriftfeld",
			description:
				"Eine Schrift, ganz oder in einzelnen Teilen gesetzt. Familie, Stärke, Größe, Schnitt und Zeilenhöhe ergeben nur zusammen einen Sinn, deshalb werden alle fünf mit einer Schriftprobe darunter gezeigt; mit `facet` bleibt nur ein Teil übrig, für eine Zeile, die nur einen hergibt.",
			props: {
				clearable: { description: "Bietet oben in der Liste jedes Teils eine Zeile an, die es leert." },
				family: {
					description:
						"Die Schriftfamilie, genau wie eingegeben oder gewählt — ein Stapel oder `var(--spectrum-serif-font-family-stack)`.",
				},
				weight: {
					description:
						"Die Schriftstärke, unverändert gehalten. In einer Theme-Seite steht dort meist ein Name statt einer Zahl.",
				},
				fontSize: { description: "Die Schriftgröße. Heißt `fontSize`, weil `size` die Größe des Felds selbst ist." },
				fontStyle: {
					description: "Der Schriftschnitt. Heißt `fontStyle`, weil `style` das Inline-Style-Attribut ist.",
				},
				lineHeight: { description: "Die Zeilenhöhe, eine Zahl oder eine Länge." },
				facet: { description: "Welcher einzelne Teil das Feld ist. Leer zeigt alle fünf." },
				label: { description: "Die Worte über dem Feld oder über den fünf Zeilen." },
				sample: { description: "Die Worte, die in dem gezeigt werden, was das Feld gerade hält." },
				showSample: { description: "Die Schriftprobe unter den Zeilen zeigen." },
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
				size: { description: "Größe der Felder und ihrer Bedienelemente." },
				quiet: { description: "Nimmt dem Feld den Rahmen, bis es benutzt wird." },
				sideLabel: { description: "Die Beschriftungen neben den Feldern statt darüber." },
				fullWidth: { description: "Das Feld füllt seinen Platz aus." },
				validation: { description: "Gültig, ungültig oder keines von beidem." },
				helpText: { description: "Eine Zeile unter dem Feld." },
				errorText: { description: "Ersetzt den Hilfetext, solange das Feld ungültig ist." },
				required: { description: "Das Formular wird ohne Eingabe nicht abgeschickt." },
				readOnly: { description: "Wird gezeigt und vorgelesen, aber nicht geändert." },
				disabled: { description: "Das Feld lässt sich nicht benutzen." },
				name: { description: "Der Name, unter dem ein Formular die Teile sendet; jede Zeile hängt ihren eigenen an." },
				resolved: {
					description: "Was jeder Teil hier ergibt, als `facet=wert`-Paare. Wird von der Komponente geschrieben.",
				},
				query: {
					description:
						"Was in das Feld der offenen Liste getippt wurde und die Zeilen darunter einschränkt. Wird von der Komponente geschrieben.",
				},
				openFacet: { description: "Welche Liste gerade offen ist, falls eine." },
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
		},
		"floating-action-button": {
			name: "Schwebende Aktionsschaltfläche",
			description:
				"Die runde Schaltfläche über der Seite, für das eine, wofür sie meist da ist: eine Nachricht schreiben, einen Eintrag anlegen, einen Anruf beginnen.",
			props: {
				variant: { description: "Wie laut die Schaltfläche ist." },
				icon: { description: "Welches Symbol sie trägt." },
				label: { description: "Was die Schaltfläche tut, für wen das Symbol nicht sehen kann." },
				disabled: { description: "Die Schaltfläche lässt sich nicht drücken und wird von der Tastatur übersprungen." },
				size: { description: "Größe der Schaltfläche und des Symbols darin." },
			},
			presets: {
				default: "Standard",
				secondary: "Zweitrangig",
				disabled: "Deaktiviert",
				danger: "Gefahr",
				light: "Über einem Bild",
				large: "Groß",
				small: "Klein",
			},
			events: {
				click: "Die Schaltfläche wurde gedrückt.",
			},
		},
		"drop-indicator": {
			name: "Ablegemarke",
			description:
				"Die Linie, die zeigt, wo das Gezogene landen würde, zwischen zwei Zeilen oder zwischen zwei Spalten.",
			props: {
				vertical: { description: "Steht aufrecht, für ein Ablegen zwischen zwei Spalten." },
				label: {
					description:
						"Was die Linie bedeutet, für wen sie nicht sehen kann. Ohne Beschriftung bleibt sie ihnen verborgen, denn eine Linie zwischen zwei Zeilen sagt nichts.",
				},
			},
			presets: { default: "Standard", vertical: "Aufrecht", labelled: "Für Screenreader benannt" },
		},
		divider: {
			name: "Trennlinie",
			description:
				"Die Linie, die einen Teil der Seite vom nächsten trennt, mit Worten in der Mitte, wenn sie welche braucht.",
			props: {
				size: { description: "Wie kräftig die Linie ist." },
				vertical: { description: "Steht aufrecht, zwischen zwei Dingen nebeneinander." },
				static: {
					description: "Hält ihre Farbe über einem Bild oder einer Farbfläche, wo die der Seite verloren ginge.",
				},
				label: {
					description:
						"Worte in der Mitte der Linie. Ohne sie bleibt die Linie Screenreadern verborgen, denn eine Linie liest man nicht vor.",
				},
			},
			presets: {
				default: "Standard",
				large: "Groß",
				small: "Klein",
				labelled: "Mit Worten in der Mitte",
				vertical: "Aufrecht",
			},
		},
		"date-picker": {
			name: "Datumsauswahl",
			description:
				"Ein Feld mit einem Kalender darunter, für einen Tag oder einen Zeitraum. Tage gehen als schlichtes Datum hinein und heraus – ohne Uhrzeit und ohne Zeitzone.",
			props: {
				withTime: {
					description:
						"Fragt neben dem Tag auch eine Uhrzeit ab, in einem Zeitfeld unter dem Kalender. Das Feld zeigt dann beides.",
				},
				time: {
					description:
						"Die Uhrzeit als HH:MM im 24-Stunden-Format. Angezeigt wird sie so, wie die Lesenden es gewohnt sind.",
				},
				endTime: { description: "Die Uhrzeit am Ende eines Zeitraums, als HH:MM." },
				required: {
					description:
						"Ein Tag muss gewählt werden. Die Beschriftung bekommt das Sternchen von Spectrum, und das Feld wird als Pflichtfeld vorgelesen.",
				},
				value: { placeholder: "2027-03-10", description: "Der gewählte Tag." },
				end: { placeholder: "2027-03-17", description: "Das andere Ende, wenn ein Zeitraum gewählt wird." },
				range: { description: "Zwei Tage wählen statt einen." },
				month: { description: "Welchen Monat der Kalender zeigt." },
				cursor: { description: "Der Tag, auf dem die Pfeiltasten stehen." },
				today: { description: "Welcher Tag heute ist. Das Tag setzt es beim Einhängen." },
				min: { placeholder: "2027-01-01", description: "Der früheste wählbare Tag." },
				max: { placeholder: "2027-12-31", description: "Der späteste wählbare Tag." },
				locale: {
					placeholder: "de-AT",
					description: "Die Sprache von Monat, Wochentagen und Feld. Leer ist die des Lesers.",
				},
				label: { placeholder: "Beginnt", description: "Wofür das Feld da ist." },
				placeholder: { placeholder: "Tag wählen", description: "Was im leeren Feld steht." },
				size: { description: "Größe des Feldes." },
				quiet: { description: "Lässt den Rahmen bis auf eine Linie darunter weg." },
				disabled: { description: "Das Feld lässt sich nicht benutzen und wird von der Tastatur übersprungen." },
				readOnly: { description: "Der Tag lässt sich lesen, aber nicht ändern." },
				open: { description: "Der Kalender ist offen." },
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				fullWidth: { description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite." },
				pickingEnd: { description: "Ob der nächste gewählte Tag das andere Ende des Zeitraums ist statt sein Anfang." },
				hovered: {
					description:
						"Der Tag unter dem Zeiger, solange einem Bereich das andere Ende fehlt – zeigt vorab, was ein Druck nähme.",
				},
				disabledDays: {
					description: "Tage innerhalb der Grenzen, die trotzdem nicht gewählt werden können — die schon belegten.",
				},
				multiple: { description: "Nichts für ein Feld: mehrere einzelne Tage zu wählen ist Sache des Kalenders." },
				values: { description: "Alle gewählten Tage, was nur ein Kalender mit Mehrfachauswahl nutzt." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				dateTime: "Tage und Uhrzeiten",
				required: "Pflichtfeld",
				default: "Standard",
				range: "Ein Zeitraum",
				bounded: "Innerhalb eines Monats",
				german: "Auf Deutsch",
				quiet: "Leise",
				invalid: "Geprüft und falsch",
			},
			events: {
				change:
					"Ein Tag wurde gewählt. Das Detail trägt den Tag und bei einem Zeitraum sein Ende. Mit Uhrzeit enthält das Detail auch die Uhrzeiten, und die Zeitfelder lösen es ebenfalls aus.",
				open: "Der Kalender hat sich geöffnet oder geschlossen.",
			},
		},
		"combo-box": {
			name: "Kombinationsfeld",
			description:
				"Ein Textfeld mit einer Liste darunter – zum Auswählen aus vielen, wenn Tippen schneller ist als Blättern.",
			props: {
				name: { description: "Der Feldname im Formular, damit ein einfaches Absenden den Wert mitschickt." },
				autoComplete: { description: "Das Autofill-Token, damit der Browser einen gespeicherten Wert einsetzen kann." },
				sideLabel: { description: "Die Beschriftung neben dem Feld statt darüber." },
				options: {
					placeholder: "gb=Vereinigtes Königreich, fr=Frankreich, de=Deutschland!",
					description:
						"Die Zeilen, durch Kommas getrennt oder je eine pro Zeile. Eine Zeile kann einen eigenen Wert tragen und endet auf !, wenn sie nicht wählbar ist.",
				},
				value: { description: "Der ausgewählte Wert." },
				text: { description: "Was im Feld steht – und erst mit der Auswahl auch das Gewählte ist." },
				label: { placeholder: "Land", description: "Wofür das Feld da ist." },
				placeholder: { placeholder: "Zum Suchen tippen", description: "Was im leeren Feld steht." },
				filter: { description: "Wie sich die Liste beim Tippen verengt." },
				size: { description: "Größe des Feldes." },
				quiet: { description: "Lässt den Rahmen bis auf eine Linie darunter weg." },
				loading: { description: "Zeigt, dass die Zeilen unterwegs sind." },
				disabled: { description: "Das Feld lässt sich nicht benutzen und wird von der Tastatur übersprungen." },
				readOnly: { description: "Das Feld lässt sich lesen und kopieren, aber nicht ändern." },
				open: { description: "Die Liste ist offen." },
				active: { description: "Auf welcher Zeile die Pfeiltasten stehen." },
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				fullWidth: { description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite." },
				multiple: {
					description:
						"Mehreres auswählen. Die Liste bleibt offen, während Zeilen angehakt werden, und das Feld sagt, wie viele es sind.",
				},
				values: { placeholder: "fr,jp", description: "Alles Ausgewählte, als Liste von Werten mit Kommas." },
				selectedWord: { description: "Das Wort hinter der Zahl, sobald mehrere Zeilen gewählt sind („3 ausgewählt“)." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				sideLabel: "Beschriftung daneben",
				default: "Standard",
				starts: "Nach Wortanfang",
				quiet: "Leise",
				loading: "Lädt",
				invalid: "Falsch",
				valid: "Geprüft und richtig",
				multiple: "Mehrere auf einmal",
			},
			events: {
				input: "Im Feld wurde getippt. Das Detail trägt den Text.",
				change: "Eine Zeile wurde gewählt. Das Detail trägt Wert, Beschriftung und Text.",
				open: "Die Liste hat sich geöffnet oder geschlossen.",
			},
		},
		dial: {
			name: "Drehregler",
			description:
				"Ein Knopf, der sich über drei Viertel eines Kreises dreht – für einen Wert, für den eine Seite wenig Platz hat: Lautstärke, Mischung, Tempo.",
			props: {
				value: { description: "Worauf der Regler gedreht ist." },
				min: { description: "Der Wert am unteren Ende." },
				max: { description: "Der Wert am oberen Ende." },
				step: { description: "Wie weit ein Schritt ihn bewegt. Null lässt ihn stufenlos drehen." },
				label: { placeholder: "Lautstärke", description: "Wofür der Regler da ist." },
				showValue: { description: "Die Zahl neben der Beschriftung zeigen." },
				size: { description: "Größe des Reglers." },
				disabled: { description: "Der Regler lässt sich nicht drehen und wird von der Tastatur übersprungen." },
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				default: "Standard",
				withValue: "Mit Wert",
				steps: "In Fünferschritten",
				small: "Klein",
				disabled: "Deaktiviert",
				invalid: "Geprüft und falsch",
			},
			events: {
				input: "Der Regler wird gedreht. Das Detail trägt Wert, Anteil und beide Enden.",
				change: "Der Regler wurde losgelassen. Das Detail ist dasselbe wie bei input.",
			},
		},
		"device-mockup": {
			name: "Gerätemodell",
			description:
				"Ein Bildschirmfoto in einem Gerät: ein Browserfenster, ein Telefon oder beides, um eine Arbeit auf einer Seite darüber zu zeigen.",
			props: {
				kind: { description: "In welchem Gerät der Bildschirm gezeigt wird." },
				screen: { placeholder: "/images/screen.svg", description: "Das Bild im Browserfenster." },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "Das Bild im Telefon." },
				url: { placeholder: "simba.dev", description: "Was in der Adresszeile steht." },
				alt: {
					description: "Was ein Screenreader über die Bilder erfährt. Ohne das sind sie Zierde und werden übergangen.",
				},
				shadow: { description: "Hebt die Geräte mit einem Schatten von der Seite ab." },
				wide: { description: "Ein breiteres Browserfenster für ein Bild, das Platz braucht." },
			},
			presets: {
				default: "Standard",
				phone: "Telefon",
				both: "Beides",
				flat: "Ohne Schatten",
			},
			demo: { page: "Hier steht deine Seite", app: "Hier steht deine App" },
			slots: {
				browser: "Was das Browserfenster zeigt, anstelle eines Bildes.",
				phone: "Was das Telefon zeigt, anstelle eines Bildes.",
			},
		},
		"cycle-button": {
			name: "Wechselschalter",
			description:
				"Ein Knopf, der mit jedem Druck einen Schritt durch eine kurze Liste von Zuständen geht: Abspielen und Pause, Raster und Liste, an und aus.",
			props: {
				states: { placeholder: "play,pause", description: "Die Zustände, durch Kommas getrennt." },
				icons: { placeholder: "Play,Pause", description: "Das Symbol für jeden Zustand, in derselben Reihenfolge." },
				labels: {
					placeholder: "Play,Pause",
					description: "Wie die Zustände heißen. Ohne sie stehen ihre eigenen Namen dort.",
				},
				index: { description: "In welchem Zustand er gerade ist." },
				size: { description: "Größe des Knopfs." },
				quiet: { description: "Lässt den Hintergrund weg, bis die Schaltfläche überfahren wird. Standardmäßig an." },
				emphasized: { description: "Zeichnet ihn in der Akzentfarbe statt in Grau." },
				hideLabel: { description: "Nur das Symbol zeigen; der Name bleibt für Screenreader." },
				disabled: { description: "Der Knopf lässt sich nicht drücken und wird von der Tastatur übersprungen." },
				indeterminate: {
					description:
						"Kein Zustand: der Strich, den ein Knopf trägt, wenn das Geschaltete halb an ist. Der nächste Druck legt ihn fest.",
				},
				variant: {
					description:
						"Gefärbt liest die Zustände als Aussage: grün im ersten, rot im letzten, gelb solange halb an. Ein leiser Knopf trägt die Farbe auf Symbol und Text.",
				},
			},
			presets: {
				default: "Standard",
				play: "Abspielen und Pause",
				views: "Drei Ansichten",
				emphasized: "Betont",
				colored: "Nach Zustand gefärbt",
				coloredQuiet: "Gefärbt, leise, mit Beschriftung",
				mixed: "Halb an",
			},
			events: {
				change: "Der Knopf ist weitergegangen. Das Detail trägt Zustand, Index und Namen.",
			},
		},
		countdown: {
			name: "Countdown",
			description:
				"Wie lange es bis zu einem Zeitpunkt ist, Einheit für Einheit: die Tage bis zum Start, die Minuten bis zum Anpfiff – oder wie lange etwas her ist.",
			props: {
				to: {
					placeholder: "2027-01-01T00:00:00Z",
					description: "Der Zeitpunkt, auf den gezählt wird, als Datum und Uhrzeit.",
				},
				units: {
					placeholder: "days,hours,minutes,seconds",
					description:
						"Welche Einheiten gezeigt werden, durch Kommas getrennt. Was oberhalb der größten übrig bleibt, wird in sie eingerechnet.",
				},
				now: { description: "Die Uhr. Das Tag schreibt bei jedem Takt die Zeit hierher." },
				interval: { description: "Wie oft es tickt, in Millisekunden." },
				countUp: { description: "Nach dem Zeitpunkt weiterzählen, wie lange er her ist." },
				agoWord: { description: "Das Wort hinter den Zahlen, sobald der Zeitpunkt vorbei ist („3 Tage her“)." },
				pad: { description: "Jede Zahl auf zwei Stellen auffüllen." },
				labels: { description: "Die Einheit unter jeder Zahl zeigen." },
				locale: { placeholder: "de-AT", description: "Die Sprache der Einheitennamen. Leer ist die des Lesers." },
				running: { description: "Die Uhr läuft. Ausschalten hält die Zahlen an." },
			},
			presets: {
				default: "Standard",
				short: "Stunden, Minuten, Sekunden",
				long: "Jahre und Monate",
				bare: "Nur Zahlen",
			},
			events: {
				finish: "Der Zeitpunkt ist da. Das Detail trägt den Zeitpunkt.",
			},
		},
		counter: {
			name: "Zähler",
			description:
				"Eine Zahl, die zu ihrem Wert hochzählt, statt einfach dazustehen – für die Kennzahlen eines Dashboards oder die eine Zahl, um die eine Seite gebaut ist.",
			props: {
				value: {
					description:
						"Die Zahl, zu der gezählt wird. Wird sie erneut gesetzt, zählt es von dort weiter, wo es gerade steht.",
				},
				from: { description: "Die Zahl, bei der es beginnt und zu der es beim Neustart zurückkehrt." },
				shown: { description: "Wo das Zählen gerade steht. Das Tag schreibt es in jedem Frame." },
				duration: { description: "Wie lange das Zählen dauert, in Millisekunden. Null setzt die Zahl sofort." },
				decimals: { description: "Wie viele Nachkommastellen gezählt und gezeigt werden." },
				format: { description: "Wie die Zahl geschrieben wird: schlicht, als Geld, als Prozent oder gekürzt." },
				currency: { description: "Welche Währung, als dreistelliger Code, wenn die Zahl Geld ist." },
				locale: {
					placeholder: "de-AT",
					description: "Die Sprache, in der die Zahl geschrieben wird. Leer ist die des Lesers.",
				},
				prefix: { description: "Steht vor der Zahl." },
				suffix: { description: "Steht nach der Zahl." },
				counting: { description: "Wird vom Zähler gesetzt, solange er zählt." },
			},
			presets: {
				default: "Standard",
				money: "Geld",
				compact: "Gekürzt",
				slow: "Langsam, mit Wort",
			},
			events: {
				complete: "Das Zählen hat seinen Wert erreicht. Das Detail trägt den Wert.",
			},
		},
		"color-wheel": {
			name: "Farbrad",
			description:
				"Der Ring, der einen Farbton wählt, mit Platz in der Mitte für eine Farbfläche, die den Rest wählt. Zusammen ergeben sie eine ganze Farbauswahl.",
			props: {
				color: {
					description:
						"Die Farbe, in beide Richtungen: Gesetzt bewegt sie das Element; wird das Element bewegt, wird sie neu geschrieben.",
				},
				hue: { description: "Wo der Griff auf dem Ring sitzt, 0 bis 360." },
				size: { description: "Wie breit das ganze Rad gezeichnet wird, wie CSS es schreibt." },
				thickness: { description: "Wie dick der Ring ist. Was in der Mitte bleibt, ist für eine Farbfläche." },
				disabled: { description: "Der Ring lässt sich nicht ziehen und wird von der Tastatur übersprungen." },
				withArea: {
					description:
						"Setzt eine Farbfläche in das Loch in der Mitte. Eine Einstellung dieser Vorschau, keine der Komponente: Eine App verschachtelt sie selbst.",
				},
				colorSpace: {
					description:
						"In welchem Raum der Ring gezeichnet wird. Beide wahrnehmungsnahen Räume halten eine Helligkeit.",
				},
				format: { description: "Wie die gewählte Farbe geschrieben wird: hex, rgb(), hsl() oder oklch()." },
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				default: "Standard",
				withArea: "Mit Farbfläche",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				thick: "Dickerer Ring",
				disabled: "Deaktiviert",
			},
			slots: { default: "Was im Loch in der Mitte sitzt, meist eine Farbfläche." },
		},
		"color-slider": {
			name: "Farbregler",
			description:
				"Ein Teil einer Farbe auf einer Bahn: der Farbton, in dem eine Farbfläche gezeichnet wird, oder wie viel Farbe, wie hell oder wie deckend sie ist.",
			props: {
				channel: { description: "Welchen Teil der Farbe die Bahn durchläuft." },
				color: {
					description:
						"Die Farbe, in beide Richtungen: Gesetzt bewegt sie das Element; wird das Element bewegt, wird sie neu geschrieben.",
				},
				hue: { description: "Der Farbton, auf dem die anderen Kanäle stehen. Die Farbtonbahn beachtet ihn nicht." },
				vertical: { description: "Eine Spalte statt einer Zeile, wie ein Regler neben einer Farbfläche steht." },
				length: { description: "Wie lang die Bahn gezeichnet wird, wie CSS es schreibt." },
				disabled: { description: "Die Bahn lässt sich nicht ziehen und wird von der Tastatur übersprungen." },
				x: { description: "Die erste Achse, auf der die Farbe gehalten wird: Sättigung in HSV, Chroma in OKLCH." },
				y: { description: "Die zweite Achse: Hellwert in HSV, Helligkeit in OKLCH." },
				alpha: { description: "Wie deckend die Farbe ist. Die Alpha-Bahn führt diese Achse von klar bis voll." },
				colorSpace: {
					description:
						"In welchem Raum die Bahn arbeitet. Beide wahrnehmungsnahen Räume halten eine Zeile auf einer Helligkeit; OKHSV bleibt im Farbraum.",
				},
				format: { description: "Wie die gewählte Farbe geschrieben wird: hex, rgb(), hsl() oder oklch()." },
				colors: {
					placeholder: "#fee8d2, #cfa87a, #658bb2",
					description:
						"Eine Bahn aus den eigenen Farben der Seite statt einer Achse der Farbe: CSS-Farben durch Kommas getrennt, der Reihe nach durchlaufen.",
				},
				position: {
					description:
						"Wo der Griff auf einer eigenen Bahn sitzt, 0 bis 1. Die Kanäle halten ihre Stelle in der Farbe selbst.",
				},
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				fullWidth: { description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				default: "Farbton",
				saturation: "Wie viel Farbe",
				alpha: "Wie deckend",
				oklch: "OKLCH-Helligkeit",
				okhsv: "OKHSV",
				vertical: "Stehend",
				disabled: "Deaktiviert",
				range: "Eine eigene Bahn",
				rangeOklch: "Eine Bahn, in OKLCH gemischt",
			},
		},
		"color-area": {
			name: "Farbfläche",
			description:
				"Das Quadrat, das wählt, wie viel Farbe da ist und wie hell sie ist; der Farbton kommt von einem Regler oder einem Rad daneben.",
			props: {
				color: {
					description:
						"Die Farbe, in beide Richtungen: Gesetzt bewegt sie das Element; wird das Element bewegt, wird sie neu geschrieben.",
				},
				hue: {
					description: "Der Farbton, in dem das Quadrat gezeichnet wird, 0 bis 360. Ein Regler oder Rad setzt ihn.",
				},
				size: { description: "Wie breit und hoch das Quadrat gezeichnet wird, wie CSS es schreibt." },
				disabled: { description: "Das Quadrat lässt sich nicht ziehen und wird von der Tastatur übersprungen." },
				x: { description: "Quer über das Quadrat: wie viel Farbe. Sättigung in HSV, Chroma in OKLCH." },
				y: { description: "Nach oben: wie hell. Hellwert in HSV, Helligkeit in OKLCH." },
				alpha: { description: "Wie deckend die gewählte Farbe ist. Sie zeigt sich über dem Schachbrett des Griffs." },
				colorSpace: {
					description:
						"In welchem Raum das Quadrat arbeitet. OKLCH hält eine Zeile auf einer Helligkeit; OKHSV ebenso, ohne Ecke außerhalb des Farbraums.",
				},
				format: { description: "Wie die gewählte Farbe geschrieben wird: hex, rgb(), hsl() oder oklch()." },
				mode: {
					description:
						"Welche zwei Dinge das Quadrat wählt. Die Regenbogen-Modi führen alle Farbtöne quer hindurch, sodass es den Farbton ohne Rad daneben wählt.",
				},
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				default: "Standard",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				muted: "Eine gedämpfte Farbe",
				disabled: "Deaktiviert",
				rainbow: "Regenbogen",
				rainbowSaturation: "Regenbogen nach Stärke",
				rainbowOklch: "Regenbogen in OKLCH",
			},
		},
		"color-loupe": {
			name: "Farblupe",
			description:
				"Die Blase, die über einem gezogenen Griff aufsteigt und die Farbe unter dem Finger zeigt, der sonst genau das verdeckt, was gewählt wird.",
			props: {
				color: { description: "Die Farbe, mit der die Blase gefüllt ist." },
				open: { description: "Die Blase ist oben. Die Farbkomponenten heben sie, solange gezogen wird." },
				disabled: { description: "Das Bedienelement dazu lässt sich nicht benutzen." },
				flipped: {
					description:
						"Umgedreht, unter dem Griff hängend. Nahe am oberen Fensterrand würde eine Lupe sonst über die Kante hinaus gezeichnet.",
				},
			},
			presets: { default: "Oben", closed: "Unten", flipped: "Umgedreht" },
		},
		"color-handle": {
			name: "Farbgriff",
			description:
				"Der Ring, der die gewählte Farbe auf einer Fläche, einem Regler oder einem Rad markiert. Die Farbkomponenten setzen ihren eigenen, selbst zu schreiben lohnt selten.",
			props: {
				color: { description: "Die Farbe im Ring: worauf der Griff gerade sitzt." },
				focused: { description: "Das Bedienelement dazu hat die Aufmerksamkeit der Tastatur." },
				disabled: { description: "Das Bedienelement dazu lässt sich nicht benutzen." },
			},
			presets: {
				default: "Standard",
				focused: "Fokussiert",
				translucent: "Halb durchsichtig",
				disabled: "Deaktiviert",
			},
		},
		"coach-mark": {
			name: "Einführungshinweis",
			description:
				"Die Karte, an der eine Produkttour haltmacht: eine Überschrift, ein Bild, ein paar Worte zu einer Sache auf der Seite und die Schaltflächen, die weiterführen.",
			props: {
				title: { description: "Die Überschrift: die eine Sache, um die es an dieser Station geht." },
				step: { description: "Die wievielte Station das ist. Wird nur zusammen mit der Gesamtzahl gezeigt." },
				steps: { description: "Wie viele Stationen die Tour hat. Wird nur zusammen mit der aktuellen gezeigt." },
				image: { description: "Ein Bild oder kurzes Video über den Worten, als URL." },
				imageAlt: { description: "Was das Bild zeigt, für alle, die es nicht sehen können." },
				mobile: {
					description:
						"Schmales Layout: Die Schaltflächen dehnen sich, das Menü rückt um — so zeichnet Spectrum es auf dem Telefon.",
				},
				open: {
					description:
						"Ob die Karte oben ist. Eine Tour-Station erscheint, wenn die Tour sie erreicht, und verschwindet wieder.",
				},
			},
			presets: { default: "Standard", withImage: "Mit Bild", alone: "Für sich allein", mobile: "Schmal", shut: "Zu" },
			slots: {
				menu: "Ein Menü neben der Überschrift, um die Tour zu verlassen oder zu überspringen.",
				footer: "Die Schaltflächen, die die Tour weiterführen.",
				default: "Was diese Station der Tour sagt.",
			},
			demo: {
				body: "Eine lange Liste auf das eingrenzen, was Sie gesucht haben.",
				previous: "Zurück",
				next: "Weiter",
				show: "Hinweis zeigen",
				hide: "Hinweis ausblenden",
			},
		},
		clickout: {
			name: "Klick-daneben",
			description:
				"Meldet einer Seite, wenn ein Druck außerhalb dessen landete, was der Tag umschließt — das Stück, das jedes schließbare Ding braucht.",
			props: {
				enabled: { description: "Nicht mehr beobachten, ohne die Umhüllung aus der Seite zu nehmen." },
				on: { description: "Auf welchen Druck er antwortet: sobald er beginnt, oder erst beim Loslassen." },
				includeBlur: {
					description: "Auch einen Druck in einem anderen Rahmen oder einen Tabwechsel als Druck außerhalb zählen.",
				},
			},
			presets: { default: "Standard", onClick: "Beim Klick", withBlur: "Mit Fokusverlust", off: "Aus" },
			slots: { default: "Woran die Drücke gemessen werden." },
			demo: {
				panel: "Drücke neben mich",
				inside: "Letzter Druck: innen",
				outside: "Letzter Druck: außen",
				waiting: "Noch kein Druck",
				off: "Beobachtet nicht",
			},
		},
		"card-container": {
			name: "Kartenraster",
			description:
				"Das Raster, in dem ein Satz Karten sitzt. Es setzt so viele nebeneinander, wie der Platz zulässt, und zeichnet keine zu schmal.",
			props: {
				gap: { description: "Wie viel Luft zwischen den Karten." },
				minCardWidth: { description: "Wie schmal eine Karte höchstens wird, bevor das Raster eine Spalte streicht." },
				scrolls: { description: "Eine Reihe, die seitlich scrollt, statt eines umbrechenden Rasters." },
				padded: { description: "Platz um den ganzen Satz, so groß wie der Abstand." },
				label: { description: "Was der Satz ist, wird vor ihm vorgelesen." },
			},
			presets: { default: "Standard", wide: "Breite Karten", scrolls: "Scrollende Reihe", padded: "Mit Rand" },
			slots: { default: "Die Karten." },
			demo: { report: "Quartalsbericht", photos: "Fotos", notes: "Besprechungsnotizen", budget: "Budget" },
		},
		"gallery-card": {
			name: "Galeriekarte",
			description: "Eine Karte, die vor allem aus ihrem Bild besteht, für eine Wand davon: Fotos, Vorlagen, Cover.",
			props: {
				title: { description: "Der Name der Karte, unter dem Bild." },
				subtitle: { description: "Eine zweite Zeile unter dem Namen." },
				description: { description: "Ein, zwei Zeilen darüber, was das Bild zeigt." },
				coverPhoto: { description: "Das Bild, aus dem die Karte vor allem besteht." },
				ratio: { description: "Wie hoch das Bild gegenüber seiner Breite steht, als CSS-Verhältnis." },
				selection: {
					description:
						"Wie die Auswahl gezeigt wird: Haken in der Ecke, Nummer für die Reihenfolge, Tönung oder nichts.",
				},
				selected: { description: "Die Karte ist ausgewählt." },
				order: {
					description:
						"Welche Position die Karte in der Auswahlreihenfolge hat, bei nummerierter Auswahl. 0 lässt den Ring leer.",
				},
			},
			presets: { default: "Standard", wide: "Breit", ordered: "Nummeriert", checkbox: "Ausgewählt, mit Haken" },
			slots: {
				preview: "Das Bild, anstelle eines Titelbilds.",
				actions: "Schaltflächen neben dem Titel.",
				default: "Alles Weitere, unter dem Inhalt.",
			},
		},
		"coach-indicator": {
			name: "Hinweisring",
			description: "Die pulsierenden Ringe, die auf das zeigen, wovon ein Hinweis spricht.",
			props: {
				ownColor: {
					description: "Eine eigene Farbe der Seite für die Ringe statt der der Variante.",
				},
				variant: {
					description: "Mit dem Thema gefärbt, oder fest hell bzw. dunkel für eine Fläche, die ihm nicht folgt.",
				},
				quiet: { description: "Ein einzelner ruhiger Ring statt dreier, die pulsieren." },
				label: { description: "Worauf die Ringe zeigen. Leer gelassen gelten sie als Dekoration." },
			},
			presets: { ownColor: "Eine eigene Farbe", default: "Standard", quiet: "Leise", danger: "Gefahr", light: "Hell" },
		},
		"clear-button": {
			name: "Löschschaltfläche",
			description:
				"Das kleine runde Kreuz, das ein Feld leert, ein Tag entfernt oder ein Bild wieder aus einem Upload nimmt.",
			props: {
				label: { description: "Was sie löscht. Die Schaltfläche ist ein Kreuz ohne Worte, ohne das sagt sie nichts." },
				size: { description: "Größe der Schaltfläche und ihres Kreuzes." },
				treatment: {
					description:
						"Standard für die Seite, über Hintergrund für Farbe oder Bild, statisch weiß für eine dunkle Fläche.",
				},
				quiet: { description: "Lässt den runden Hintergrund weg, bis der Zeiger darauf liegt." },
				disabled: { description: "Die Schaltfläche lässt sich nicht drücken." },
			},
			presets: { default: "Standard", quiet: "Leise", overBackground: "Über Hintergrund", disabled: "Deaktiviert" },
		},
		checkbox: {
			name: "Kontrollkästchen",
			description:
				"Ein Kästchen, das an, aus oder weder noch ist. Die Worte daneben gehören dazu: ein Klick darauf setzt das Häkchen.",
			props: {
				label: { description: "Die Worte neben dem Kästchen." },
				hideLabel: {
					description:
						"Die Beschriftung wird vorgelesen, aber nicht gezeichnet — für ein Kästchen, dessen Sinn sich aus seinem Platz ergibt, etwa am Kopf einer Tabellenspalte.",
				},
				size: { description: "Größe des Kästchens und seiner Worte." },
				checked: { description: "Das Kästchen ist angehakt." },
				indeterminate: {
					description:
						"Weder an noch aus: der Strich, den ein übergeordnetes Kästchen trägt, wenn nur einige darunter angehakt sind.",
				},
				emphasized: { description: "Das akzentuierte Häkchen, wenn die Wahl Gewicht hat." },
				readOnly: {
					description:
						"Sichtbar und vorgelesen, aber nicht zu ändern. Anders als deaktiviert bleibt es in der Tabulatorreihenfolge.",
				},
				disabled: { description: "Das Kästchen lässt sich nicht anhaken und wird von der Tastatur übersprungen." },
				name: { description: "Der Name, unter dem ein Formular es senden würde." },
				value: { description: "Der Wert, den ein Formular senden würde, wenn es angehakt ist." },
				validation: { description: "Ob der Inhalt geprüft wurde – und wie es ausging." },
				fullWidth: { description: "Füllt die Spalte, in der das Feld steht, statt seiner eigenen Breite." },
				helpText: {
					description: "Der Text darunter, für das, was die Beschriftung allein nicht sagt.",
				},
				errorText: {
					description: "Was dort stattdessen steht, solange der Wert ungültig ist.",
				},
			},
			presets: {
				default: "Standard",
				checked: "Angehakt",
				indeterminate: "Halb angehakt",
				disabled: "Deaktiviert",
				valid: "Geprüft und richtig",
				invalid: "Geprüft und falsch",
			},
		},
		card: {
			name: "Karte",
			description:
				"Eine Sache auf einer Seite — eine Datei, ein Projekt, eine Person — mit Bild, Namen und ein, zwei Zeilen dazu.",
			props: {
				title: { description: "Der Name der Karte, die erste Zeile." },
				subtitle: { description: "Eine zweite Zeile darunter: eine Art, eine Größe, ein Datum." },
				description: { description: "Ein, zwei Zeilen über die Sache, für die die Karte steht." },
				coverPhoto: { description: "Das Bild oben quer, oder seitlich, wenn die Karte liegt." },
				footer: { description: "Das Kleingedruckte unter dem Inhalt. Bei liegender Karte lässt Spectrum es weg." },
				quiet: { description: "Ohne Rahmen, für ein Raster von Karten auf einer Seite, die schon eine Fläche ist." },
				orientation: { description: "Stehend mit dem Bild über den Worten, oder liegend mit dem Bild daneben." },
				selectable: {
					description: "Die Karte lässt sich auswählen: sie reagiert auf Klick und Eingabetaste und sagt, was sie ist.",
				},
				selected: { description: "Die Karte ist ausgewählt." },
				dropTarget: { description: "Etwas wird über die Karte gezogen." },
			},
			presets: { default: "Standard", quiet: "Leise", horizontal: "Liegend", selectable: "Ausgewählt" },
			slots: {
				preview: "Das Bild, anstelle eines Titelbilds.",
				actions: "Schaltflächen neben dem Titel.",
				default: "Alles Weitere, unter dem Inhalt.",
			},
		},
		"button-group": {
			name: "Schaltflächengruppe",
			description:
				"Die Schaltflächen, mit denen ein Dialog, ein Formular oder eine Karte endet — die, die zusammengehören und als Satz gelesen werden.",
			props: {
				size: {
					description:
						"Größe der Schaltflächen in der Gruppe. S verkleinert auch die Abstände zwischen ihnen; M lässt jeder Schaltfläche ihre eigene Größe.",
				},
				vertical: { description: "Stapelt die Schaltflächen in einer Spalte, jede so breit wie die breiteste." },
				alignment: { description: "Wo die Schaltflächen sitzen, wenn die Gruppe mehr Platz hat als sie braucht." },
				label: { description: "Wofür die Schaltflächen da sind, wird vor ihnen vorgelesen." },
			},
			presets: {
				default: "Standard",
				vertical: "Vertikal",
				end: "Am Ende ausgerichtet",
				compact: "Kompakt",
				large: "Groß",
			},
			slots: { default: "Die Schaltflächen." },
			demo: { save: "Speichern", cancel: "Abbrechen" },
		},
		"audio-player": {
			name: "Audio-Player",
			description:
				"Spielt einen Ton ab, mit den Bedienelementen dazu: Wiedergabe und Pause, Fortschrittsregler, Uhr, Lautstärke und Tempo.",
			props: {
				src: {
					description:
						"Der abzuspielende Ton. Alles, was ein Audio-Element laden kann: eine Datei, ein Stream, eine Daten-URI.",
				},
				label: { description: "Was gerade läuft, über den Bedienelementen. Entfällt, wenn es nichts zu sagen gibt." },
				size: { description: "Größe des Players und seiner Schrift." },
				download: { description: "Bietet den Ton neben den übrigen Bedienelementen zum Download an." },
				loop: { description: "Beginnt am Ende von vorn." },
				autoplay: {
					description: "Startet, sobald der Ton abspielbar ist. Ein Browser erlaubt das nur stummgeschaltet.",
				},
				disabled: { description: "Die Bedienelemente sind da, lassen sich aber nicht bedienen." },
				playing: { description: "Ob der Ton läuft. Die Wiedergabetaste meldet sich hier zurück." },
				muted: { description: "Ob der Ton stummgeschaltet ist. Die eingestellte Lautstärke bleibt erhalten." },
				volume: { description: "Wie laut, von 0 bis 1." },
				rate: { description: "Wie schnell abgespielt wird. 1 ist wie aufgenommen." },
			},
			presets: { default: "Standard", labelled: "Mit Beschriftung", large: "Groß", disabled: "Deaktiviert" },
		},
		"action-menu": {
			name: "Aktionsmenü",
			description:
				"Eine Schaltfläche, die ein kurzes Menü mit möglichen Aktionen öffnet. Die Zeilen sind ihre Kinder; eine Auswahl meldet, was gewählt wurde, und schließt das Menü.",
			props: {
				placement: {
					description:
						"Auf welcher Seite der Schaltfläche das Menü aufgeht. Ist dort kein Platz, wechselt es auf die andere Seite.",
				},
				tip: { description: "Gibt dem Menü ein kleines Dreieck, das auf die Schaltfläche zurückzeigt." },
				size: { description: "Größe der Schaltfläche und der Zeilen." },
				label: {
					description:
						"Was die Schaltfläche tut. Sie trägt ein Symbol und keine Worte, sagt also ohne Beschriftung nichts.",
				},
				icon: { description: "Das Symbol auf der Schaltfläche. Die drei Punkte trägt ein Aktionsmenü fast überall." },
				alignment: { description: "An welcher Kante der Schaltfläche das Menü ausgerichtet wird." },
				quiet: { description: "Lässt den Hintergrund der Schaltfläche weg, bis der Zeiger darauf liegt." },
				disabled: { description: "Die Schaltfläche lässt sich nicht drücken und das Menü nicht öffnen." },
				open: { description: "Ob das Menü zu sehen ist. Jedes andere Schließen kommt hier an." },
			},
			presets: { default: "Standard", open: "Offen", quiet: "Leise", disabled: "Deaktiviert", tip: "Mit Spitze" },
			demo: {
				rename: "Umbenennen",
				duplicate: "Duplizieren",
				sortName: "Nach Name sortieren",
				sortDate: "Nach Datum sortieren",
				rulers: "Lineale zeigen",
				delete: "Löschen",
			},
			slots: { default: "Die Zeilen, als `<ActionMenuItem>`-Kinder." },
		},
		accordion: {
			name: "Akkordeon",
			description:
				"Ein Stapel von Abschnitten: je eine Überschrift zum Drücken und das, was sie verbirgt. Die Abschnitte sind seine Kinder und merken sich selbst, ob sie offen sind.",
			props: {
				size: { description: "Größe der Überschriften und des Platzes, den sie einnehmen." },
				density: { description: "Wie viel Platz jede Überschrift einnimmt. Regular ist Spectrums eigenes Maß." },
				single: {
					description:
						"Das Öffnen eines Abschnitts schließt die anderen — für Listen, in denen man eins nach dem anderen liest.",
				},
				disabled: {
					description: "Nimmt alle Abschnitte außer Betrieb. Ein Abschnitt kann auch allein deaktiviert werden.",
				},
			},
			presets: {
				default: "Standard",
				single: "Eins nach dem anderen",
				compact: "Kompakt",
				spacious: "Großzügig",
				disabled: "Deaktiviert",
			},
			demo: {
				shippingLabel: "Versand",
				shipping: "Kommt in drei Tagen an, auf Wunsch an der Kasse auch schon am nächsten Tag.",
				returnsLabel: "Rückgabe",
				returns: "Dreißig Tage, ohne Nachfragen, solange es im Karton zurückkommt.",
				warrantyLabel: "Garantie",
				warranty: "Zwei Jahre ab Versand, auf Teile und Arbeit.",
			},
			slots: { default: "Die Abschnitte als `<AccordionItem>`-Kinder." },
		},
		"asset-list": {
			name: "Medienliste",
			description:
				"Eine Liste von Objekten — Dateien, Ordner, Töne, Bilder — jeweils mit Namen und Art. Sie ist ein Baum: eine Ordnerzeile enthält die Zeilen darunter. Die Zeilen sind ihre Kinder.",
			props: {
				label: {
					description: "Wovon dies eine Liste ist. Ein Baum ohne Namen gibt dem Screenreader nichts anzusagen.",
				},
				selectable: { description: "Setzt ein Häkchen in jede Zeile, für eine Liste zum Auswählen." },
			},
			presets: { default: "Standard", selectable: "Auswählbar" },
			demo: { report: "Bericht.pdf", photos: "Fotos", picture: "boot.jpg", track: "Thema.wav" },
			slots: {
				default: "Die Zeilen als `<AssetListItem>`-Kinder. Die Zeilen eines Ordners sind wiederum dessen Kinder.",
			},
		},
		"asset-card": {
			name: "Medienkarte",
			description:
				"Ein Objekt in einer Galerie: sein Bild, sein Name und was sonst dazu zu sagen ist. Eine Karte, die ausgewählt werden kann, ist ein Bedienelement — sie meldet die Auswahl und überlässt die Bedeutung der App.",
			props: {
				title: { description: "Der Name des Objekts." },
				detail: { description: "Der kleine Text neben dem Namen: Dateityp, Größe, Datum." },
				content: { description: "Ein bis zwei Zeilen unter der Kopfzeile. Kinder ersetzen sie." },
				kind: { description: "Wofür das Objekt steht, wenn es kein Bild gibt: Datei oder Ordner." },
				src: { description: "Das Bild." },
				selection: {
					description:
						"Wie die Auswahl gezeigt wird: eine Marke in der Ecke, eine Nummer in der Reihenfolge der Auswahl, oder nur eine Tönung mit etwas kleiner gezeichnetem Bild.",
				},
				selected: { description: "Ob diese Karte ausgewählt ist." },
				order: { description: "Die Position in der Auswahlreihenfolge, für die nummerierte Art. 0 heißt ohne Nummer." },
				dropTarget: { description: "Etwas wird auf die Karte gezogen." },
			},
			presets: {
				default: "Standard",
				checkbox: "Ausgewählt, mit Marke",
				ordered: "Ausgewählt, nummeriert",
				highlight: "Ausgewählt, hervorgehoben",
				folder: "Ordner",
			},
			slots: { default: "Was über das Objekt gesagt wird, anstelle des Textes." },
			events: { select: "Die Karte wurde aus- oder abgewählt. Das Detail ist der neue Zustand." },
		},
		asset: {
			name: "Medienobjekt",
			description:
				"Wie etwas aussieht, bevor man es öffnet: ein Bild davon oder die Zeichnung einer Datei oder eines Ordners, wenn es kein Bild gibt. Es füllt den Kasten, den es bekommt — der Kasten bestimmt die Größe.",
			props: {
				kind: {
					description: "Wofür das Objekt steht. Ein Bild zeigt sich selbst; Datei und Ordner werden gezeichnet.",
				},
				src: { description: "Das Bild, für ein Bildobjekt. Ohne etwas zu zeigen wird die Dateizeichnung verwendet." },
				label: {
					description:
						"Was das Bild zeigt. Datei oder Ordner neben dem eigenen Namen sind Dekoration und bleiben beim Vorlesen außen vor, sofern hier nichts steht.",
				},
			},
			presets: { image: "Bild", file: "Datei", folder: "Ordner", empty: "Bild ohne Inhalt" },
		},
		"address-form": {
			name: "Adressformular",
			description:
				"Ein Formular, das nach einer Adresse so fragt, wie es das Land tut: dessen Felder, in dessen Reihenfolge, mit dessen Wörtern – und ohne Postleitzahl, wo das Land keine hat.",
			props: {
				countries: {
					description:
						"Welche Länder wählbar sind: Gruppennamen, Ländercodes oder beides. `eu`, `europe,GB,CH`, `US,CA,MX`. Ein einziges Land legt es fest und blendet die Zeile aus.",
				},
				exceptCountries: {
					description: "Länder, die aus dieser Menge entfernt werden. Gruppen und Codes, genau wie bei `countries`.",
				},
				onlyCountries: {
					description:
						"Die Menge auf diese Länder eingrenzen. Weder dies noch `exceptCountries` kann ein Land hinzufügen, das nie dabei war.",
				},
				countryNote: {
					description:
						"Wo steht, welche Länder das Formular annimmt: `field` unter der Länderauswahl, `form` unter dem ganzen Formular, leer für nirgends.",
				},
				except: { description: "Auszulassende Felder, kommagetrennt." },
				only: {
					description:
						"Nur diese Felder behalten. Weder dies noch `except` kann ein Feld hinzufügen, das es im Land nicht gibt.",
				},
				errors: {
					description:
						"Meldungen je Feld als `field=message`-Paare. Ein hier genanntes Feld ist ungültig, und die Meldung wird zu dessen Hilfetext.",
				},
				fieldHelp: {
					description: "Hinweise je Feld, gleiche Form. Erscheinen unter einem Feld, wenn es keinen Fehler hat.",
				},
				labels: { description: "Beschriftungen je Feld überschreiben, gleiche Form: `postalCode=PLZ`." },
				autocompleteSection: { description: "Der Autofill-Abschnitt, für Seiten mit Liefer- und Rechnungsadresse." },
				submitted: {
					description:
						"Gesetzt, sobald ein Absenden versucht wurde: ab dann erscheint jeder Fehler, auch ohne Besuch des Feldes.",
				},
				touched: { description: "Welche Felder verlassen wurden, damit ein Fehler so lange wartet." },
				country: { description: "Welches Länderlayout gilt, als ISO-Code. Eine Änderung zeichnet das Formular neu." },
				helpText: { description: "Ein Hinweis unter dem ganzen Formular." },
				errorText: {
					description:
						"Was gesagt wird, wenn das Formular fehlerhaft ist. Ersetzt den Hinweis, statt sich darunter zu stapeln.",
				},
				label: { description: "Die Überschrift über dem Formular." },
				short: { description: "Nur was eine Lieferung braucht: die Firmenzeile entfällt." },
				hideCountry: { description: "Blendet die Länderzeile aus, wenn das Ziel schon feststeht." },
				size: { description: "Wie groß die Felder sind." },
				required: { description: "Markiert jedes gezeichnete Feld als Pflichtfeld." },
				disabled: { description: "Graut das Formular aus; es nimmt keine Eingaben mehr an." },
				readOnly: { description: "Zeigt den Inhalt, ohne ihn änderbar zu machen." },
				validation: { description: "Ob die Felder neutral, gültig oder ungültig gezeichnet werden." },
				givenName: { description: "Vorname." },
				familyName: { description: "Nachname." },
				firstFamilyName: { description: "Erster Nachname, in Ländern mit zweien." },
				secondFamilyName: { description: "Zweiter Nachname, in Ländern mit zweien." },
				companyName: { description: "Firma, wo das Layout des Landes eine Zeile dafür hat." },
				address1: { description: "Straße und Hausnummer." },
				address2: { description: "Wohnung, Etage oder Zusatz." },
				addressNum: { description: "Hausnummer, wo sie getrennt erfragt wird." },
				city: { description: "Ort oder Stadt." },
				postalCode: { description: "Postleitzahl. Wird in Ländern ohne gar nicht gezeichnet." },
				state: { description: "Bundesstaat, wo das Land es so nennt." },
				region: { description: "Region, wo das Land es so nennt." },
				province: { description: "Provinz, wo das Land es so nennt." },
				prefecture: { description: "Präfektur, wie Japan es nennt." },
				republic: { description: "Republik, wie Russland es nennt." },
				do: { description: "Provinz, wie Korea es nennt." },
				si: { description: "Stadt, wie Korea es nennt." },
				gu: { description: "Bezirk, wie Korea es nennt." },
				dong: { description: "Viertel, wie Korea es nennt." },
			},
			presets: {
				narrowed: "EU, ohne die Inseln",
				noteOnForm: "Hinweis unter dem Formular",
				euOnly: "Nur EU",
				fixed: "Ein Land",
				invalid: "Mit Fehler",
				default: "Standard",
				japan: "Japan",
				britain: "Großbritannien",
				noPostalCode: "Ohne Postleitzahl",
				short: "Kurz",
				known: "Land bekannt",
			},
			events: {
				input: "Wenn sich ein Feld ändert. Das Detail enthält das Feld, seinen Wert und die ganze Adresse.",
			},
		},
		"action-bar": {
			name: "Aktionsleiste",
			description:
				"Die Leiste, die erscheint, sobald etwas ausgewählt ist: Sie nennt die Anzahl und bietet an, was damit geschehen kann. Die Aktionen sind ihre Kinder, meist eine Aktionsgruppe.",
			props: {
				open: { description: "Fährt die Leiste ein. Geschlossen hat sie keine Höhe und nichts darin ist erreichbar." },
				selection: { description: "Was ausgewählt ist, in Worten: „2 ausgewählt“. Die App zählt, die Leiste zeigt." },
				label: {
					description:
						"Der zugängliche Name der Leiste. Ohne ihn wird der Auswahltext verwendet, der sich mit der Anzahl ändert.",
				},
				closeLabel: { description: "Der zugängliche Name der Schließen-Schaltfläche." },
				emphasized: { description: "Eine dunklere Leiste, wenn sie über dem Inhalt liegt statt darunter." },
				sticky: { description: "Haftet beim Scrollen am unteren Rand ihres Behälters." },
				fixed: { description: "Fixiert die Leiste am Ansichtsfenster statt am Behälter." },
				flexible: { description: "Füllt die verfügbare Breite, statt die eigene Höchstbreite zu halten." },
			},
			presets: { default: "Standard", emphasized: "Hervorgehoben", flexible: "Flexibel", closed: "Geschlossen" },
			demo: { edit: "Bearbeiten", copy: "Duplizieren", delete: "Löschen" },
			slots: { default: "Was mit der Auswahl geschehen kann, meist eine `<ActionGroup>`." },
			events: {
				close: "Die Schließen-Schaltfläche wurde gedrückt. Heben Sie die Auswahl auf — die Leiste tut es nicht.",
			},
		},
		breadcrumbs: {
			name: "Brotkrumen",
			description:
				"Der Pfad, wo eine Seite liegt: jede Stufe darüber und dann die Seite selbst. Er ist ein Navigationsbereich mit einer Liste von Krumen, und die Krumen sind seine Kinder.",
			props: {
				label: {
					description:
						"Der Name des Navigationsbereichs. Auf einer Seite mit mehreren Navigationen kann ein Screenreader sie sonst nicht auseinanderhalten.",
				},
				compact: {
					description: "Kleinere Schrift und engere Abstände, für einen Pfad in einem Bereich statt über der Seite.",
				},
				multiline: { description: "Lässt den Pfad umbrechen, mit der aktuellen Seite in einer eigenen Zeile." },
				size: { description: "Größe des Textes im Pfad. Simbas eigene Ergänzung: Spectrum kennt nur eine Größe." },
				separator: {
					description: "Was zwischen zwei Krumen steht. Simbas eigene Ergänzung; Spectrum zeichnet ein Winkelzeichen.",
				},
			},
			presets: {
				default: "Standard",
				compact: "Kompakt",
				multiline: "Mehrzeilig",
				large: "Groß",
				slash: "Schrägstriche",
			},
			demo: { home: "Start", reports: "Berichte", year: "2026", quarter: "Q3" },
			slots: { default: "Die Krumen als `<BreadcrumbItem>`-Kinder. Die letzte mit `current` markieren." },
		},
		"action-group": {
			name: "Aktionsgruppe",
			description:
				"Eine Reihe — oder Spalte — von Aktionsschaltflächen, die zusammengehören: eine Symbolleiste. Die Schaltflächen sind ihre Kinder und behalten ihren eigenen Zustand; die Gruppe ordnet sie an, benennt das Ganze und lässt die Pfeiltasten zwischen ihnen wechseln.",
			props: {
				emphasized: {
					description:
						"Jeder Button der Gruppe zeigt seinen ausgewählten Zustand in der Akzentfarbe, als hätte jeder `emphasized`.",
				},
				static: {
					description:
						"Jeder Button der Gruppe in Spectrums statischem Weiß oder Schwarz, für eine Werkzeugleiste auf einem Foto oder einem farbigen Banner. Ein Button mit eigenem `static` behält es.",
				},
				iconOnly: {
					description: "Jeder Button zeigt nur sein Symbol; seine Beschriftung bleibt sein zugänglicher Name.",
				},
				disabled: { description: "Deaktiviert alle Buttons der Gruppe auf einmal." },
				label: {
					description:
						"Der zugängliche Name der Gruppe. Eine Symbolleiste aus Symbolschaltflächen sagt ohne ihn nichts über sich aus.",
				},
				size: { description: "Größe der Abstände in der Gruppe. Geben Sie den Schaltflächen dieselbe Größe." },
				role: {
					description:
						"Eine Symbolleiste ist ein Satz von Bedienelementen und reagiert auf die Pfeiltasten; eine Gruppe ist ein einfacher Behälter.",
				},
				vertical: { description: "Stapelt die Schaltflächen als Spalte statt als Reihe." },
				compact: { description: "Fügt die Schaltflächen zu einer gemeinsamen Kontur ohne Lücken zusammen." },
				quiet: { description: "Lässt den Hintergrund der Schaltflächen weg, bis der Zeiger darauf liegt." },
				justified: { description: "Dehnt die Schaltflächen auf die volle Breite." },
				showLabels: {
					description:
						"Zeigt neben den Symbolen auch den Text der Schaltflächen. Ein Regler für diese Vorschau, keine Eigenschaft der Gruppe — jede Schaltfläche entscheidet das mit `hideLabel` selbst.",
				},
			},
			presets: {
				default: "Standard",
				compact: "Kompakt",
				quiet: "Zurückhaltend",
				vertical: "Vertikal",
				justified: "Gestreckt",
				withText: "Mit Text",
				withTextCompact: "Mit Text, kompakt",
			},
			demo: { bold: "Fett", italic: "Kursiv", underline: "Unterstrichen" },
			slots: { default: "Die Schaltflächen der Gruppe, jede mit gesetztem `item`." },
		},
		"field-label": {
			name: "Feldbeschriftung",
			description:
				"Der kleine Text, der ein Feld benennt, mit dem Sternchen für Pflichtfelder. Mit einem Feld zum Beschriften wird ein <label> gerendert, ohne eines ein <span> — etwa für die Anzahl in einer Aktionsleiste.",
			props: {
				label: {
					description: "Der Text. Kinder ersetzen ihn, wenn die Beschriftung mehr als eine Zeichenkette braucht.",
				},
				forId: {
					description:
						"Die id des Formularelements, das hier beschriftet wird. Mit ihr ein `<label for>`, ohne sie ein `<span>`.",
				},
				size: { description: "Größe des Textes, passend zum benannten Feld." },
				side: { description: "Setzt die Beschriftung neben das Feld statt darüber, links oder rechts ausgerichtet." },
				required: {
					description:
						"Zeigt das Sternchen. Markieren Sie auch das Feld selbst als Pflichtfeld — dies ist nur das Zeichen dafür.",
				},
				disabled: { description: "Dimmt die Beschriftung, für ein Feld außer Betrieb." },
			},
			presets: {
				default: "Standard",
				required: "Pflichtfeld",
				beside: "Neben dem Feld",
				standing: "Reiner Text",
				disabled: "Deaktiviert",
			},
			slots: { default: "Der Inhalt der Beschriftung anstelle des Textes." },
		},
		"close-button": {
			name: "Schließen-Schaltfläche",
			description:
				"Das Kreuz, das etwas schließt: einen Dialog, eine Meldung, eine Aktionsleiste. Sie trägt keinen Text, daher wird stattdessen ihre Beschriftung vorgelesen.",
			props: {
				size: { description: "Größe der Schaltfläche, passend zu ihrer Umgebung." },
				static: {
					description:
						"Legt die Farben für einen farbigen Hintergrund oder ein Foto fest, wo die Farben des Themes unlesbar wären.",
				},
				disabled: { description: "Nimmt die Schaltfläche außer Betrieb, für Maus und Tastatur." },
				label: {
					description:
						"Der zugängliche Name. Die Schaltfläche zeigt keinen Text, das hier ist alles, was ein Screenreader hat.",
				},
			},
			presets: {
				default: "Standard",
				small: "Klein",
				staticWhite: "Auf dunklem Hintergrund",
				staticBlack: "Auf hellem Hintergrund",
				disabled: "Deaktiviert",
			},
			events: { click: "Die Schaltfläche wurde gedrückt." },
		},
		"action-button": {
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
				quiet: { description: "Lässt den Hintergrund weg, bis die Schaltfläche überfahren wird." },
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
		},
		avatar: {
			name: "Avatar",
			description:
				"Ein Avatar zeigt, wer jemand ist: das Bild oder die Initialen, wenn es kein Bild gibt. Ein Statuspunkt kann zeigen, ob die Person da ist – und der Status wird auch vorgelesen.",
			props: {
				name: {
					description: "Die Person. Dient als Initialen, wenn kein Bild da ist, und als zugänglicher Name des Avatars.",
				},
				src: {
					description:
						"Das Bild. Ohne Bild werden die Initialen von `name` gezeichnet, in einer aus dem Namen abgeleiteten Farbe – dieselbe Person bekommt überall dieselbe Farbe.",
					placeholder: "z. B. /people/ada.jpg",
				},
				size: {
					description: "Größe des Avatars.",
				},
				status: {
					description:
						"Ein Anwesenheitspunkt. Er steht auch im zugänglichen Namen, denn ein farbiger Punkt allein sagt niemandem etwas, der ihn nicht sieht.",
				},
				href: {
					description: "Macht den Avatar zu einem Link auf diese Adresse.",
					placeholder: "z. B. /people/ada",
				},
				disabled: {
					description: "Dimmt den Avatar und entfernt den Link.",
				},
			},
			presets: {
				initials: "Initialen",
				picture: "Bild",
				online: "Online",
				busy: "Beschäftigt",
				link: "Als Link",
				pictureLink: "Bild als Link",
				small: "Klein",
				disabled: "Deaktiviert",
			},
		},
		badge: {
			name: "Badge",
			description:
				"Badges kennzeichnen kompakt einen Status oder eine Kategorie – ein Status neben einem Titel, eine Zahl auf einer Karte. Die sechs semantischen Varianten tragen Bedeutung, die Farben nicht: Farbe allein darf nie die Aussage sein.",
			props: {
				ownColor: {
					description:
						"Eine eigene Farbe der Seite statt der der Variante. Die Beschriftung bleibt, wie sie ist — wähle also etwas, auf dem eine weiße Beschriftung lesbar ist.",
				},
				label: {
					description:
						'Text des Badges. Als Inhalt des Tags (`<Badge> "Entwurf"`) oder als `label=`. Mit Icon und ohne Text wird er zum zugänglichen Namen.',
				},
				variant: {
					description:
						"Bedeutung oder Farbe. `accent`, `informative`, `neutral`, `positive`, `notice` und `negative` werden als Bedeutung gelesen, der Rest sind Farben zum Unterscheiden von Kategorien.",
				},
				size: {
					description: "Größe des Badges.",
				},
				icon: {
					description: "Name eines Spectrum-Workflow-Icons vor dem Text. Ohne Text zeigt das Badge nur das Icon.",
					placeholder: "z. B. Checkmark",
				},
				hideLabel: { description: "Badge nur mit Icon. Ein `label` behalten, damit Screenreader es benennen können." },
				fixed: {
					description:
						"Heftet das Badge an eine Kante des umgebenden Elements – für ein Badge über einer Karte oder einem Bild.",
				},
			},
			presets: {
				ownColor: "Eine eigene Farbe",
				default: "Standard",
				shipped: "Versendet",
				failed: "Fehlgeschlagen",
				notice: "Prüfung nötig",
				category: "Kategorie",
				large: "Groß, Akzent",
				iconOnly: "Nur Icon",
			},
		},
		button: {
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
		},
		icon: {
			name: "Symbol",
			description:
				"Ein Spectrum-Workflow-Symbol nach Namen, gezeichnet in der aktuellen Textfarbe. Geben Sie ein Label an, wenn es allein eine Bedeutung trägt; lassen Sie das Label leer, wenn der danebenstehende Text bereits dasselbe sagt.",
			props: {
				iconSet: {
					description:
						"Welche Art Symbol der Name meint: ein Workflow-Symbol aus einem Symbolpaket oder eines der UI-Symbole von Spectrum (etwa Chevron100), deren Größe im Namen steckt.",
				},
				fill: {
					description:
						"Die Farbe, in der das Symbol gezeichnet wird, als beliebige CSS-Farbe. Leer übernimmt die Farbe des umgebenden Texts.",
				},
				name: {
					description:
						"Workflow-Symbolname (`Edit`, `Delete`, `Star` …). Das Symbole-Feld schlägt jeden verfügbaren Namen vor — die UI-Symbole von Spectrum (`ChevronDown100`, `Cross100` …), wenn `iconSet` UI ist.",
					placeholder: "z. B. Edit",
				},
				size: {
					description: "Spectrum-Symbolgröße.",
				},
				label: {
					description: "Zugänglicher Name. Leer: Das Symbol ist dekorativ und für Screenreader verborgen.",
					placeholder: "z. B. Favorite",
				},
				flipRtl: {
					description:
						"Symbol auf Seiten von rechts nach links spiegeln (für Pfeile und andere richtungsabhängige Symbole). Von links nach rechts bewirkt es nichts: Stellen Sie oben auf der Seite die Richtung auf RTL, um es zu sehen.",
				},
			},
			presets: {
				filled: "Eigene Farbe",
				uiIcon: "Ein UI-Symbol",
				default: "Standard",
				largeLabelled: "Groß, mit Label",
				directionAware: "Richtungsbewusst",
				small: "Klein",
			},
		},
		"progress-circle": {
			name: "Fortschrittskreis",
			description:
				"Zeigt an, dass etwas lädt oder wie weit ein Vorgang fortgeschritten ist. Unbestimmt, wenn die Dauer unbekannt ist; mit einem Wert (0–100), wenn sie es ist.",
			props: {
				staticWhite: { description: "Weiß, was das Thema auch sagt — für einen Kreis auf Bild oder farbiger Fläche." },
				ownColor: {
					description: "Eine eigene Farbe der Seite für den gefüllten Teil des Rings.",
				},
				size: {
					description: "Größe des Kreises.",
				},
				color: {
					description:
						"Farbe: Spectrums Blau auf Grau oder `current` für die umgebende Textfarbe (über einem Bild, auf farbigem Hintergrund, in einem Button).",
				},
				indeterminate: {
					description: "Dreht sich, ohne einen Wert anzuzeigen. Auch der Fall, wenn `value` nicht gesetzt ist.",
				},
				value: {
					description:
						"Fortschritt von 0 bis 100. Weglassen (oder `indeterminate` setzen), wenn die Dauer unbekannt ist.",
				},
				label: {
					description: "Zugänglicher Name der Fortschrittsleiste.",
				},
			},
			presets: {
				ownColor: "Eine eigene Farbe",
				default: "Standard",
				loadingIndeterminate: "Lädt (unbestimmt)",
				almostDone: "Fast fertig",
				overAnImage: "Über einem Bild",
			},
		},
	},
	themePage: {
		moveHeading: "Vorhandenen Wert ersetzen?",
		moveConfirm: "Ersetzen",
		moveCancel: "Unverändert lassen",
		moveBody: "%{name} ist für %{applies} bereits gesetzt. Dieser Eintrag überschreibt dort den vorhandenen Wert.",
		changedHeading: "Was dieses Theme ändert",
		usedByComponent: "Verwendet von Komponente",
		anyComponent: "Beliebige Komponente",
		onlyRoots: "Nur Basisvariablen",
		showUsedBy: "Zeigen, welche Komponenten jede Variable verwenden",
		scopes: {
			all: "beide Schemata",
			light: "nur hell",
			dark: "nur dunkel",
		},
		history: "Verlauf",
		historyHelp:
			"Jede Änderung an diesem Theme, älteste zuerst. Rückgängig und Wiederholen bewegen sich darin; eine ausgegraute Zeile liegt hinter dir.",
		historyEmpty: "Noch keine Änderungen. Setze eine Variable, und sie erscheint hier.",
		historyLabel: "Rückgängig und Wiederholen",
		historySet: "%{name} → %{value}",
		historyRemoved: "%{name} entfernt",
		historyCleared: "%{count} Variablen geleert",
		historyLoaded: "%{count} Variablen geladen",
		savedAt: "gespeichert %{when}",
		undo: "Rückgängig",
		redo: "Wiederholen",
		switchHeading: "Theme wechseln?",
		switchConfirm: "Wechseln, Verlauf verwerfen",
		switchCancel: "Hier bleiben",
		switchBody:
			"Der Wechsel zu „%{name}“ verwirft die %{count} Schritte im Verlauf dieses Themes. Das Theme selbst bleibt erhalten.",
		title: "Theme-Studio",
		description:
			"Bau ein Theme für deine App: Überschreibe jede Spectrum-Variable, sieh sie an echten Komponenten in beiden Farbschemata und nimm das Ganze als eine Datei mit.",
		themes: "Themes",
		newTheme: "Neues Theme",
		newName: "Neues Theme",
		deleteTheme: "Löschen",
		drop: "Theme-Datei hierher ziehen oder klicken",
		imported: "%{count} Überschreibungen in „%{name}“ gelesen.",
		importEmpty: "In dieser Datei sind keine Überschreibungen.",
		preview: "So sieht es aus",
		previewHelp:
			"Dieselben Komponenten in beiden Farbschemata. Eine begrenzte Überschreibung zeigt sich nur in einer Hälfte.",
		variables: "Alle Variablen",
		variablesHelp:
			"Alles, was diese Seite deklariert. Öffne eine, um zu sehen, woraus sie besteht, welche Komponenten sie erreicht, und um sie je Schema zu setzen.",
		onlyOverridden: "Nur Geändertes",
		found: "%{count} Variablen",
		overridden: "Geändert",
		default: "Standard",
		affects: "Betrifft",
		affectsNone: "Keine Komponente liest sie.",
		contrast: "Kontrast",
		revert: "Zurück zum Standard",
		scheme: {
			light: "Hell",
			dark: "Dunkel",
		},
		sample: {
			title: "Teammitglied einladen",
			text: "Sie bekommen eine E-Mail mit einem Link. Die Rolle lässt sich später ändern.",
			field: "E-Mail",
			fieldValue: "sam@example.com",
			save: "Einladung senden",
			cancel: "Abbrechen",
			primary: "Primär",
			done: "Fertig",
			careful: "Achtung",
			star: "Markiert",
			progress: "Zu zwei Dritteln fertig",
			edit: "Bearbeiten",
			copy: "Kopieren",
			delete: "Löschen",
			working: "Läuft",
		},
	},

	themeStudio: {
		formatImba: "Imba",
		formatCss: "CSS",
		title: "Theme",
		help: "Gib einer Spectrum-Variablen einen neuen Wert. Die ganze Seite zeigt dein Theme, während du es baust, und es geht als eine Datei heraus, die du in eine App legen kannst.",
		variable: "Variable",
		value: "Wert",
		scope: "Gilt für",
		useCurrent: "Aktuelle Farbe nehmen",
		add: "Zum Theme",
		empty: "Noch nichts überschrieben. Nenne oben eine Variable, gib ihr einen Wert – die ganze Seite folgt.",
		remove: "%{name} entfernen",
		name: "Theme-Name",
		format: "Dateiformat",
		download: "Herunterladen",
		clear: "Theme leeren",
		setToken: "%{name} auf die aktuelle Farbe setzen",
		scopes: {
			all: "Beide Schemata",
			light: "Nur hell",
			dark: "Nur dunkel",
		},
	},

	preview: {
		default: "Standard",
		view: "Ansicht",
		viewCards: "Interaktiv",
		viewPresets: "Alle Presets",
		hideCode: "Code ausblenden",
		code: "Code",
		presets: "%{name}-Voreinstellungen",
		description:
			"Jede Komponente in simba. Wechseln Sie Voreinstellungen, um ihre Varianten zu sehen, öffnen Sie den Code, um ihn zu kopieren, oder gehen Sie zur Seite einer Komponente für alle Optionen. Der Theme-Umschalter oben gilt auch hier.",
	},
	codeBlock: {
		copied: "Kopiert",
		copy: "Kopieren",
	},
	mods: {
		expandAll: "Alle öffnen",
		collapseAll: "Alle schließen",
		groupCount: "%{rows} von %{hooks}",
		help: "Spectrum liest diese benutzerdefinierten Eigenschaften vor seinen eigenen Tokens. Setzen Sie sie auf dem Tag (wie unten) oder auf einem beliebigen Vorfahren, um ohne Überschreiben der Spectrum-Selektoren neu zu stylen.",
		filter: "Filtern, z. B. radius",
		property: "Benutzerdefinierte Eigenschaft",
		current: "Aktueller Wert",
		override: "Überschreiben",
		value: "Wert",
		overrideName: "%{name} überschreiben",
		none: "Keine benutzerdefinierten Eigenschaften stimmen überein.",
		sectionOwn: "Eigene",
		sectionOther: "Über diese gelesen",
		sectionGlobal: "Global",
		kindColor: "Farbe",
		kindSize: "Größe",
		kindSpacing: "Abstand",
		kindCorner: "Ecke",
		kindType: "Schrift",
		kindMotion: "Bewegung",
		kindLayout: "Layout",
		kindOther: "Ohne Kategorie",
		states: "%{count} Zustände",
		collapse: "Zustände ausblenden",
	},
	editor: {
		notBuilt: "Der Code-Editor ist noch nicht gebaut: `bun run build` ausführen",
		failed: "Der Editor konnte nicht geladen werden: %{error}",
		loading: "Editor wird geladen…",
	},
	getStarted: {
		description:
			"Imba-Komponenten im Stil von Adobe Spectrum. Jede Komponente besteht aus drei Imba-Dateien: dem Tag, Spectrums in Imba kopiertem CSS (.styles.imba) und einem mobx-state-tree-Store mit allen seinen Daten (.store.imba). Diese Schritte dauern etwa 10 Minuten in einem bestehenden Imba-+-Bun-Projekt.",
		toc: "Auf dieser Seite",
		terminal: "Terminal",
		sections: {
			install: "1. Installieren",
			compile: "2. Imba aus node_modules kompilieren",
			theme: "3. Theme anwenden",
			icons: "4. Symbole bereitstellen",
			button: "5. Einen Button hinzufügen",
			store: "6. Von einem Store aus steuern",
			restyle: "7. Neu stylen",
		},
		install: {
			registry:
				"Das Paket ist auf GitHub Packages als `@illogikal/simba` verfügbar. Richten Sie den `@illogikal`-Scope auf GitHubs Registry aus, mit einem GitHub-Token, das Pakete lesen kann (`read:packages`), in `GITHUB_TOKEN`:",
			manager: "Paketmanager",
			alias: "Installieren Sie es dann unter seinem einfachen Namen, sodass jeder Import `simba/…` lautet:",
		},
		compile: {
			browser:
				"Das Paket liefert Imba-Quellcode, kein kompiliertes JavaScript, also kompiliert Ihr Build auch die .imba-Dateien in `node_modules/simba`. Das Paket bringt das Bun-Plugin mit, das dies erledigt (`simba/bun-plugin`); verwenden Sie es für den Browser-Build:",
			preload:
				"Code, den Bun direkt ausführt (ein Server, Tests), benötigt das Plugin ebenfalls, aus einer Preload-Datei, die in `bunfig.toml` aufgeführt ist (`preload = ['./preload.ts']`):",
		},
		theme: {
			apply:
				"Das Importieren des Pakets bringt die Spectrum-Tokens mit. `theme.apply!` setzt die Farb-, Skalierungs- und Richtungsklassen auf <html> und hält sie mit dem Theme-Store synchron (gespeichert in localStorage).",
			manual: "Ohne `theme.apply!` setzen Sie die Klassen selbst auf <html>:",
			strings:
				"Komponenten haben ein paar eigene Wörter: die Beschriftung eines ProgressCircle und das Wort, das ein wartender Button seinem Namen anhängt („Speichern läuft“). Sie sind englisch; setze sie einmal für die Sprache deiner App, bevor du Stores erzeugst:",
		},
		icons: {
			serve:
				"Symbole kommen aus Paketen. Eines ist von Haus aus da — `spectrum` —, das Spectrums Workflow-Symbole nach Namen von `/icons/<Name>.svg` lädt; das Paket liefert sie mit, also stellen Sie sie daraus bereit oder verweisen Sie dieses Symbolpaket mit `setIconBaseUrl(url)` anderswohin.",
			packs:
				"Ein Paket ist jede benannte Sammlung von Zeichnungen: Ihre eigene Bibliothek ist damit eine Zeile Einrichtung statt einer Abspaltung. Symbole einzeln zu laden ist der günstigste Weg für eine große Bibliothek — jede Datei ist ein paar hundert Byte groß, wird einzeln zwischengespeichert, und eine Seite zahlt nur für das, was sie zeichnet. Ein kleiner Satz, den eine App immer braucht, lässt sich stattdessen fest einbauen, ganz ohne Abruf.",
			sprite:
				"Schon ein Sprite vorhanden? `spriteIconPack` lädt eine Datei mit `<symbol>`-Elementen oder eine JSON-Zuordnung, und `symbolIconPack` liest die Symbole, die eine App in ihr eigenes HTML eingebettet hat. `bun run icons:split <sprite> <out>` macht aus einem Sprite eine Datei je Symbol, bereit zum Hosten.",
		},
		button: {
			attributes:
				"Attribute funktionieren wie bei jedem Imba-Tag. Jede Komponentenseite hat einen Editor: Ändern Sie dort die Optionen und kopieren Sie den Code.",
			next: "[Button-Seite öffnen](/components/button) · [Jede Komponente in der Vorschau ansehen](/preview)",
		},
		store: {
			intro:
				"Alle Daten einer Komponente leben in einem mobx-state-tree-Store. Übergeben Sie Ihren eigenen und ändern Sie ihn von überall: Der Button rendert neu. Ungültige Werte werden ignoriert, sodass der Store immer etwas enthält, das Spectrum zeichnen kann.",
		},
		restyle: {
			mods: "Setzen Sie Spectrums --mod-*-benutzerdefinierte-Eigenschaften auf einer Komponente oder einem beliebigen Vorfahren. Jede Komponentenseite listet sie mit ihren aktuellen Werten unter Mods auf. Für app-weite Änderungen überschreiben Sie die Tokens; die [CSS-Variablen](/variables)-Seite listet sie alle auf.",
		},
	},
	usedBy: {
		label: "Verwendet von",
		count: {
			one: "Von %{count} Komponente verwendet",
			other: "Von %{count} Komponenten verwendet",
		},
		help: "Eine Komponente steht hier, wenn sie die Variable liest – oder eine, die auf sie hinausläuft. Es ist also das, was die Komponente nutzt, solange nichts Spezifischeres gesetzt ist.",
	},

	variables: {
		details: "Details zu %{name}",
		description:
			"Jedes Spectrum-Token auf dieser Seite, mit seinem Wert im aktuellen Theme. Klicken Sie auf einen Namen, um var(--name) zu kopieren. Überschreiben Sie sie in globalem CSS, um die ganze App neu zu stylen; die Komponentenseiten listen die eigenen --mod-*-Eigenschaften jeder Komponente auf.",
		search: "Namen und Werte durchsuchen, z. B. „gray 800“ oder „button“",
		searchLabel: "Variablen durchsuchen",
		definedIn: "Definiert in",
		all: "Alle",
		groups: {
			global: "Global",
			light: "Hell",
			dark: "Dunkel",
			medium: "Mittlere Skalierung",
			large: "Große Skalierung",
		},
		kindsLabel: "Arten",
		kinds: {
			color: "Farben",
			size: "Größen",
			duration: "Dauern",
			opacity: "Deckkräfte",
			font: "Schriften",
			other: "Andere",
		},
		onlyReferences: "Nur Referenzen",
		showChain: "var()-Kette anzeigen",
		count: {
			one: "%{count} von %{total} Variablen",
			other: "%{count} von %{total} Variablen",
		},
		clear: "Filter zurücksetzen",
		section: "%{name} (%{count})",
		copyTitle: "var(…) kopieren",
		copied: "var() kopiert",
		more: "Mehr anzeigen (%{count} übrig)",
		none: "Keine Variable entspricht diesen Filtern.",
	},
	colorReadout: {
		hue: "Farbton",
		saturation: "Sättigung",
		value: "Hellwert",
		chroma: "Chroma",
		lightness: "Helligkeit",
		alpha: "Alpha",
	},
	colorStudio: {
		description:
			"Wählen Sie eine Farbe, erkunden Sie ihre Harmonien, entnehmen Sie Farben aus einem Bild und sammeln Sie eine Palette. Klicken Sie auf eine Farbfläche, um sie zur Palette hinzuzufügen; klicken Sie auf eine Palettenfarbe, um sie zu bearbeiten. Die Palette wird in diesem Browser gespeichert.",
		addColor: "%{color} zur Palette hinzufügen",
		area: "Sättigung und Helligkeit",
		areaValue: "Sättigung %{saturation}%, Helligkeit %{brightness}%",
		picker: "Auswahl",
		pick: "Wählen",
		hue: "Farbton %{value}°",
		opacity: "Deckkraft %{value}%",
		value: "Farbwert",
		invalid: "Keine Farbe",
		format: "Format",
		add: "Zur Palette hinzufügen",
		copied: "Kopiert",
		copy: "Kopieren",
		harmoniesTitle: "Harmonien",
		harmonies: {
			analogous: "Analog",
			monochrome: "Monochrom",
			splitComplement: "Split-Komplementär",
			triad: "Triade",
			tetrad: "Tetrade",
			complement: "Komplementär",
		},
		counts: {
			analogousResults: "Farben",
			analogousSlices: "Streuung",
			monochromeResults: "Farben",
		},
		tokensAndImage: "Spectrum-Tokens und Bild",
		nearest: "Nächstgelegene Spectrum-Farben",
		nearestHelp:
			"Spectrum-Farbskala-Tokens, die der aktuellen Farbe in diesem Theme am nächsten sind. Klicken Sie auf eines, um var(…) zu kopieren.",
		copiedVar: "var() kopiert",
		fromImage: "Farben aus einem Bild",
		imageAlt: "Bild, aus dem Farben entnommen werden",
		drop: "Ein Bild hier ablegen oder klicken, um eines auszuwählen",
		removeImage: "Bild entfernen",
		addAllFromImage: "Alle zur Palette hinzufügen (%{count})",
		allInPalette: "Alle in der Palette",
		paletteTitle: "Palette",
		palette: "Palette (%{count})",
		copyList: "Liste kopieren",
		copyCss: "Als CSS-Variablen kopieren",
		clear: "Leeren",
		editTitle: "Diese Farbe bearbeiten",
		edit: "%{color} bearbeiten",
		remove: "%{color} entfernen",
		empty: "Leer. Klicken Sie auf eine Farbfläche oder Zur Palette hinzufügen.",
	},
	parse: {
		unclosedString: "nicht geschlossene Zeichenkette",
		literalOnly: "hier können nur literale Werte bearbeitet werden",
		unknown: 'Unbekannter Wert "%{name}" wird ignoriert',
		twice: '"%{name}" ist doppelt gesetzt; der letzte Wert gewinnt',
		unclosedCall: "Nicht geschlossene ( nach create%{tag}Store",
		unclosedValues: "Nicht geschlossene { in den Werten des Stores",
		unexpectedInValues: 'Unerwartetes "%{char}" in den Werten des Stores',
		expectedPair: '%{name}: "name: Wert" erwartet',
		noTag: "Kein <%{tag}>-Tag gefunden",
		unclosedStyle: "Nicht geschlossener [ Style-Block",
		unclosedHandler: "Nicht geschlossene ( in einem Ereignis-Handler",
		unexpected: 'Unerwartetes "%{char}"',
		unclosedTag: "<%{tag}> fehlt die schließende >",
		noContent: "<%{tag}> akzeptiert keinen Textinhalt",
		unclosedContent: "Nicht geschlossene Zeichenkette nach >",
		contentString: "Inhalt nach > muss eine zitierte Zeichenkette sein",
	},
	formSubmit: {
		description:
			"Ein Formular, dessen Absende-Button jeden Zustand zeigt, den ein echter erlebt: ausstehend beim Senden, dann gesendet, teilweise gesendet oder fehlgeschlagen, und was bei Feldfehlern, Wiederholungen, Zeitüberschreitungen, doppeltem Senden, fehlender Verbindung, Ratenbegrenzungen, abgelaufenen Sitzungen, Abbrechen und Verlassen der Seite zu tun ist. Alles läuft über `run` am Button.",
		sections: {
			demo: "Ausprobieren",
			how: "So funktioniert es",
			validation: "Feldfehler",
			errors: "Fehler und Wiederholungen",
			timeout: "Langsame Server, Zeitüberschreitung und Abbrechen",
			duplicates: "Doppelt senden",
			offline: "Offline",
			limits: "Ratenbegrenzung und abgelaufene Sitzungen",
			partial: "Teilweise gesendet",
			leaving: "Die Seite verlassen",
			code: "Der Code",
		},
		demo: {
			intro:
				"Wähle, was der gespielte Server tut, fülle das Formular aus und drücke Senden (oder Enter). Das Protokoll darunter zeigt jede Anfrage, die beim Server ankam.",
			server: "Der Server",
			pretendOffline: "Offline spielen",
			modes: {
				ok: "Antwortet",
				partial: "Klappt nur teilweise",
				rejects: "Lehnt die E-Mail ab",
				flaky: "Scheitert einmal, dann antwortet er",
				fails: "Scheitert immer wieder",
				slow: "Ist zu langsam",
				limited: "Meldet: zu viele Anfragen",
				expired: "Meldet: Sitzung abgelaufen",
			},
			name: "Name",
			email: "E-Mail",
			send: "Senden",
			sent: "Gesendet",
			partlySent: "Teilweise gesendet",
			failed: "Fehlgeschlagen",
			pending: "wird gesendet",
			stillSending: "Wird noch gesendet …",
			wait: "Erneut in {seconds} s",
			cancel: "Abbrechen",
			errors: {
				nameRequired: "Gib deinen Namen ein.",
				emailRequired: "Gib deine E-Mail-Adresse ein.",
				emailInvalid: "Gib eine E-Mail-Adresse wie name@example.com ein.",
				emailTaken: "Diese E-Mail-Adresse steht schon auf der Liste.",
			},
			thanks: "Danke, %{name}! Deine Nachricht wurde gesendet.",
			partialWhy: "die Bestätigungs-E-Mail konnte nicht verschickt werden",
			partial: "Danke, %{name}! Deine Nachricht wurde gesendet, aber %{why}.",
			cancelled: "Senden abgebrochen. Drücke Senden, um es erneut zu versuchen.",
			offline: "Du bist offline. Deine Nachricht wird von selbst gesendet, sobald du wieder online bist.",
			timedOut:
				"Der Server hat länger als %{seconds} Sekunden gebraucht. Drücke erneut Senden: Falls der erste Versuch doch angekommen ist, wird er nicht doppelt gespeichert.",
			limited: "Zu viele Versuche. Der Button zählt herunter, bis du wieder senden kannst.",
			expired: "Deine Sitzung ist abgelaufen. Deine Nachricht ist noch da.",
			logIn: "Erneut anmelden",
			loggedIn: "Du bist wieder angemeldet. Drücke Senden.",
			failedAll:
				"Senden nach %{tries} Versuchen fehlgeschlagen: Der Server hatte einen Fehler. Deine Eingaben sind noch da; versuche es später erneut.",
			logTitle: "Was beim Server ankam",
			logEmpty: "Noch nichts.",
			log: {
				stored: "%{name}: gespeichert (Versuch %{attempt})",
				repeat: "%{name}: Wiederholung einer gespeicherten Nachricht, ignoriert (Versuch %{attempt})",
				rejected: "%{name}: abgelehnt, die E-Mail ist vergeben (422)",
				error: "%{name}: Serverfehler, nichts gespeichert (503, Versuch %{attempt})",
				limited: "%{name}: zu viele Anfragen (429)",
				expired: "%{name}: nicht angemeldet (401)",
			},
		},
		how: {
			store:
				"Ein Button-Store für den Absende-Button: `type: 'submit'`, damit Enter in einem Feld absendet, und Labels für jeden Zustand (`successLabel`, `errorLabel` …).",
			submit:
				"Der `@submit.prevent`-Handler des Formulars prüft die Felder und ruft dann `send.run(task)` auf; `task` sendet und gibt ein Promise zurück.",
			pending:
				"Solange `task` läuft, ist der Button ausstehend: Spinner, Label bleibt sichtbar, Klicks und Enter werden ignoriert. Sperre die Felder mit `<fieldset disabled=send.pending>`; der Button steht außerhalb, damit er den Fokus behält.",
			success:
				"Wenn `task` erfüllt ist, zeigt der Button Erfolg (grün, Häkchen, `successLabel`) für `successDuration` ms, standardmäßig 2000, und wird dann wieder normal.",
		},
		validation: {
			body: "Prüfe die Felder vor dem Senden, mit `noValidate=yes` am Formular, damit deine Meldungen die des Browsers ersetzen: Setze jede Meldung unter ihr Feld, markiere das Feld mit `aria-invalid` und `aria-describedby`, setze den Fokus auf das erste fehlerhafte Feld und rufe `run` nicht auf. Der Server kann ein Feld trotzdem ablehnen („Lehnt die E-Mail ab“): Wirf einen Fehler mit `fields` (oder namens `ValidationError`), dann setzt `run` den Button zurück, statt „Fehlgeschlagen“ zu zeigen, und die Meldung erscheint am richtigen Feld. Lösche die Meldung eines Felds, sobald es bearbeitet wird.",
		},
		errors: {
			body: "Wirft `task` einen Fehler oder wird sein Promise abgelehnt, zeigt der Button den Fehler für `errorDuration` ms: rot, ein Warnsymbol und `errorLabel`, und `run` gibt den Fehler weiter, damit du sagen kannst, was schiefging (behalte die Eingaben). Mit `retries` versucht er es vorher erneut, nach `retryDelay` ms und danach jeweils doppelt so lange, aber nur bei Fehlern, bei denen sich ein neuer Versuch lohnt: Netzwerkfehler und 5xx-Antworten oder jeder Fehler mit `retryable: true`. Eine abgelehnte Anfrage (4xx) scheitert sofort, denn sie würde wieder genauso scheitern. „Scheitert einmal, dann antwortet er“ zeigt eine Wiederholung, die klappt; „Scheitert immer wieder“ eine, die aufgibt.",
		},
		timeout: {
			body: "`timeout` (ms) gibt jedem Versuch eine Frist: Danach wartet `run` nicht mehr und der Button zeigt den Fehler (ein Error namens `TimeoutError`). Vorher sagen `slowAfter` und `slowLabel` „Wird noch gesendet …“, damit niemand die Seite neu lädt. `send.cancel()` stoppt den Lauf von Hand, für einen Abbrechen-Button: Der Button wird wieder normal und `run` wird mit einem `AbortError` abgelehnt. Beides bricht das `signal` ab, das `task` bekommt; gib es an `fetch` weiter, damit auch die Anfrage stoppt.",
		},
		duplicates: {
			body: "Eine Anfrage mit Zeitüberschreitung kann trotzdem angekommen sein: In der Demo speichert „Ist zu langsam“ die Nachricht nach 10 Sekunden, obwohl der Button nach 6 aufgegeben hat. Drückt man dann erneut Senden, würde der Server sie doppelt speichern. Gib jeder Nachricht einen Idempotenzschlüssel und sende ihn mit jeder Anfrage (Header `Idempotency-Key`); `run` übergibt `task` einen (bei jeder Wiederholung denselben) oder nimmt deinen mit `run(task, key: key)`. Behalte den Schlüssel, bis die Nachricht gespeichert ist, und erzeuge einen neuen, wenn sich die Nachricht ändert; der Server ignoriert einen Schlüssel, den er schon gespeichert hat. Sieh ins Protokoll: Das zweite Senden zeigt eine Wiederholung, keine zweite Nachricht.",
		},
		offline: {
			body: "Weiß der Browser, dass er offline ist (`navigator.onLine` ist false), scheitert `run` sofort mit einem `OfflineError`, statt auf eine Zeitüberschreitung zu warten, und der Button wird wieder normal: Kaputt ist nichts. Sag das, behalte die Nachricht und sende sie von selbst, wenn das `online`-Event kommt. „Offline spielen“ in der Demo macht dasselbe: Nimm den Haken weg, und die wartende Nachricht geht raus.",
		},
		limits: {
			body: "Eine 429-Antwort (zu viele Anfragen) sagt meist, wie lange man warten soll (`Retry-After`). Wirf einen Fehler mit `retryAfter` (Sekunden), dann sperrt sich der Button und zählt in `waitLabel` herunter („Erneut in {seconds} s“). Ein 401 (Sitzung abgelaufen) ist kein Fehler der Nachricht: Gib dem Fehler `quiet: true`, damit der Button nicht rot wird, behalte die Eingaben, lass die Person sich erneut anmelden (hier: „Erneut anmelden“) und sende dann.",
		},
		partial: {
			body: "Manchmal hat das Wichtigste geklappt und etwas anderes nicht: Die Nachricht wurde gespeichert, die Bestätigungs-E-Mail nicht. Erfülle `task` mit `{ warning: … }`, dann zeigt der Button die Warnung (gelb, Warnsymbol, `warningLabel`); `run` liefert dein Ergebnis zurück, also sag, was nicht geklappt hat.",
		},
		leaving: {
			body: "Wird die Seite mit Eingaben oder während des Sendens geschlossen, frag vorher nach: Ein `beforeunload`-Listener, der `preventDefault()` aufruft, lässt den Browser seine Frage „Seite verlassen?“ zeigen. Verschwindet das Formular selbst (eine andere Seite der App), ruf `send.cancel()` in `unmount` auf, damit die Anfrage stoppt; ein Button mit `action=` macht das selbst.",
		},
		code: {
			action:
				"Für einen Button außerhalb eines Formulars macht `action=` dasselbe in einer Zeile: `<Button action=(do(signal) await save(signal)) successLabel='Saved'> \"Save\"`. Setze `action=` nicht auf einen Button mit `type='submit'`: Der Klick würde zusätzlich das Formular absenden, die Arbeit liefe also doppelt. Im Formular nimm `type: 'submit'` und ruf `run` in `@submit` auf, wie oben; der Button warnt in der Entwicklung, wenn beides gesetzt ist.",
		},
	},
	library: {
		loading: "Wird geladen …",
		pending: "läuft",
		selected: "ausgewählt",
		ago: "her",
		close: "Schließen",
		clear: "Entfernen",
		rejected: "Diese Art Datei gehört hier nicht hin",
		today: "Heute",
		goToSelection: "Zur Auswahl springen",
		previousMonth: "Voriger Monat",
		nextMonth: "Nächster Monat",
		previousYear: "Voriges Jahr",
		nextYear: "Nächstes Jahr",
		skip: "Überspringen",
	},
	why: {
		kb: "%{size} kB",
		toc: "Auf dieser Seite",
		hero: {
			eyebrow: "Warum simba + Imba",
			title: "Apps in Spectrum-Qualität mit einem Bruchteil des Codes.",
			sub: "simba liefert Adobe Spectrums Design und Barrierefreiheit als Imba-Komponenten, jede mit eigenem Store. Du schreibst weniger als in React, lieferst weniger aus als React + React Spectrum, und die schwierigen Teile eines Buttons (Warten, Timeouts, Wiederholungen, Ansagen für Screenreader) sind schon erledigt.",
			start: "Erste Schritte",
			components: "Zu den Komponenten",
			note: "Jede Zahl auf dieser Seite wurde am %{date} mit `bun run why:numbers` gemessen; die Quellen stehen am Ende.",
		},
		sections: {
			reasons: "Drei Gründe, Teil des Rudels zu werden",
			compare: "Direkt verglichen",
			demo: "Ausprobieren",
			included: "Im Lieferumfang",
			table: "Im Vergleich",
			tradeoffs: "Ehrliche Nachteile",
			start: "Erste Schritte",
			sources: "Quellen",
			setup: "Von null zur laufenden App",
		},
		reasons: {
			less: {
				title: "Weniger Code",
				body: "Imba wird zu normalem JavaScript kompiliert, mit Markup, Logik und Styles in einer eingerückten Syntax: kein JSX, keine Hooks, keine Dependency-Arrays. Diese Flexibilität macht neue Logik und Komponenten schnell angelegt: Ein Tag mit Zustand, Events und Styles sind ein paar Zeilen in einer Datei, also weniger Zeilen, die die nächste Person lesen und verstehen muss. Jede simba-Komponente hält ihre Daten in einem typisierten Store, den du von überall ändern kannst, und die Komponente folgt.",
				proof:
					"Eine komplette Zähler-App mit Express-Server: %{imbaFiles} Dateien und %{imbaLines} Zeilen in Imba, %{reactFiles} Dateien und %{reactLines} Zeilen in React. Ein Senden-Button, der von „wartet“ zu „fertig“ wechselt: %{simba} Zeilen mit simba, %{rs} mit React + React Spectrum.",
			},
			spectrum: {
				title: "Spectrum eingebaut",
				body: "Die Komponenten verwenden Adobe Spectrums eigenes CSS und seine Design-Tokens, nach Imba übertragen, und sehen deshalb in Hell, Dunkel und hohem Kontrast wie Spectrum aus und verhalten sich so. Fokusringe, Live-Regionen und reduzierte Bewegung sind dabei, und axe prüft jede Seite der Doku.",
				proof:
					"Diese Seite besteht aus simbas Button und Spectrum-Tokens. Wechsle das Theme oben oder in der Demo unten, und alles folgt.",
			},
			light: {
				title: "Leicht, wo es zählt",
				body: "Imba hat kein virtuelles DOM: Es kompiliert Tag-Bäume zu einem memoisierten DOM und ändert nur, was sich geändert hat. Sein eigener Bundler behält nur die Laufzeit, die du nutzt: In der Zähler-App ist das etwa so viel wie bei Svelte, halb so viel wie bei Vue und ein Fünftel von React; nur Solid liefert weniger aus. simba bringt Spectrums CSS pro Komponente mit, nicht die ganze Bibliothek.",
				proof:
					"Die Zähler-App liefert mit Imba %{imbaSize} JS aus und mit React %{reactSize} (gzip). Die Senden-Button-App lädt mit simba %{simbaSize} (JS + CSS) und mit React + React Spectrum %{rsSize}: %{saved} % weniger.",
			},
		},
		compare: {
			intro:
				"Dieselbe Funktion auf beide Arten: ein Spectrum-Button, der beim Senden einen Spinner zeigt, dann „Gesendet“ mit Häkchen oder „Fehlgeschlagen“ mit Warnsymbol, nach %{seconds} Sekunden aufgibt und Screenreadern das Ergebnis ansagt. Beide Dateien kompilieren und laufen; es sind die, die auf dieser Seite gemessen wurden.",
			simba: "Imba + simba",
			react: "React + React Spectrum",
			lines: "%{count} Zeilen",
			note: "Fairerweise: Die React-Datei ist eine Komponente, die man einmal schreibt und dann wiederverwendet. simbas Button hat das eingebaut, dazu Wiederholungen, ein „Wird noch gesendet …“, Rate-Limits, Offline-Verhalten und Abbrechen, und jedes davon wäre mehr React-Code.",
		},
		demo: {
			intro:
				"Der echte Button, kein Bild davon. Wähle, was der Schein-Server tut, drück den Button und probier ihn im dunklen Modus.",
			outcome: "Der Server",
			outcomes: {
				success: "Antwortet",
				error: "Schlägt fehl",
				timeout: "Antwortet nie (gibt nach %{seconds} s auf)",
			},
			variant: "Variante",
			treatment: "Ausführung",
			theme: "Theme",
			send: "Senden",
			sending: "Wird gesendet …",
			sent: "Gesendet",
			failed: "Fehlgeschlagen",
			code: "Dieser Button als Code",
		},
		included: {
			stores: {
				title: "Ein Store pro Komponente",
				body: "Die Daten jeder Komponente liegen in einem mobx-state-tree-Store. Setze sie über Attribute, aus Code oder aus einer anderen Komponente, und die Komponente folgt.",
			},
			states: {
				title: "Warten, Erfolg, Fehler",
				body: "`action=` führt deine Funktion aus, während der Button wartet, und zeigt dann das Ergebnis. Wiederholungen, Timeouts, „Wird noch gesendet …“, Rate-Limits und Abbrechen sind Optionen, kein Code, den du schreibst.",
			},
			a11y: {
				title: "Barrierefreiheit",
				body: "Ergebnisse werden über Live-Regionen angesagt, hoher Kontrast und reduzierte Bewegung sind berücksichtigt, und axe prüft jede Doku-Seite und jeden Tab.",
			},
			i18n: {
				title: "Doku in 5 Sprachen",
				body: "Diese Doku gibt es auf Englisch, Deutsch, Spanisch, Japanisch und Chinesisch, mit Schrifteinstellungen für Chinesisch, Japanisch und Koreanisch. Wähle oben eine aus.",
			},
			playground: {
				title: "Der Spielplatz",
				body: "Jede Komponentenseite hat eine Live-Vorschau, ihre Optionen, einen Code-Editor in beide Richtungen und Spectrums `--mod-*`-Overrides.",
			},
			types: {
				title: "Typisierte Stores",
				body: "`bun run types` schreibt TypeScript-Typen für jeden Store, damit Editoren die Optionen ergänzen und Tippfehler finden.",
			},
			tests: {
				title: "Tests",
				body: "Unit-Tests, End-to-End-Tests in Chromium, axe und Farb-Snapshots in Hell, Dunkel und Express fangen Regressionen ab, bevor sie live gehen.",
			},
		},
		table: {
			caption:
				"Die ersten drei Zeilen sind unsere Messungen derselben Zähler-App mit Express-Server, jeweils mit dem Werkzeug des Frameworks gebaut (`tools/why/setup`); der Rest stammt aus der Dokumentation des jeweiligen Projekts, verlinkt unter Quellen.",
			what: "Was",
			frameworks: {
				imba: "Imba + simba",
				react: "React",
				vue: "Vue",
				svelte: "Svelte",
				solid: "Solid",
			},
			rows: {
				files: "Zähler-App, Dateien",
				lines: "Zähler-App, Zeilen",
				size: "Zähler-App, JS (gzip)",
				rendering: "Wie die Seite aktualisiert wird",
				styling: "Styling",
				state: "Zustand",
				learning: "Lernkurve",
				ecosystem: "Ökosystem",
			},
			cells: {
				imba: {
					rendering: "Memoisiertes DOM, kompiliert; kein virtuelles DOM",
					styling: "`css` in Tags, auf Datei oder Tag begrenzt, mit Kurzformen",
					state: "Einfache Felder; ein typisierter Store pro simba-Komponente",
					learning: "Neue Syntax, die Semantik von JavaScript",
					ecosystem: "Klein; normale JavaScript-Pakete funktionieren",
				},
				react: {
					rendering: "Rendert Komponenten neu und überträgt dann die Änderungen ins DOM",
					styling: "Freie Wahl: CSS-Module, CSS-in-JS, Tailwind …",
					state: "Hooks; Redux, Zustand … für mehr",
					learning: "JSX geht schnell; Hooks, Effects und Memoisieren dauern länger",
					ecosystem: "Das größte",
				},
				vue: {
					rendering: "Virtuelles DOM, optimiert durch den Template-Compiler",
					styling: "Begrenztes `<style>` in Single-File-Komponenten",
					state: "Reaktive Refs; Pinia",
					learning: "Sanft; Templates sind HTML",
					ecosystem: "Groß",
				},
				svelte: {
					rendering: "Zu direkten DOM-Updates kompiliert",
					styling: "Begrenztes `<style>` in Komponenten",
					state: "Runes (`$state`) und Stores",
					learning: "Sanft; nah an HTML",
					ecosystem: "Mittel und wachsend",
				},
				solid: {
					rendering: "Feingranulare Signale; kein virtuelles DOM",
					styling: "Freie Wahl",
					state: "Signale und Stores",
					learning: "JSX wie React, aber Komponenten laufen nur einmal",
					ecosystem: "Klein",
				},
			},
		},
		tradeoffs: {
			intro: "simba ist jung, und Imba ist nicht React. Das kostet es dich, und das kannst du dagegen tun.",
			ecosystem: {
				title: "Ein kleineres Ökosystem und eine kleinere Community",
				body: "Weniger Tutorials, weniger Antworten im Netz, weniger Leute, die deinen Fehler schon hatten.",
				fix: "Was hilft: Imba kompiliert zu JavaScript und importiert jedes npm-Paket, das kein React braucht (Datum, Diagramme, Validierung). Halte `COMPONENT_NOTES.md` und diese Doku griffbereit und frag Imbas Community auf Discord.",
			},
			alpha: {
				title: "Imba 2 ist noch eine Alpha",
				body: "Imba 2 erscheint seit 2019 als 2.0.0-alpha-Versionen; dieses Repo nutzt %{version}. Ein Release kann Dinge ändern.",
				fix: "Was hilft: die genaue Version festschreiben, wie dieses Repo es tut, und bewusst aktualisieren. Unit-, End-to-End-, axe- und Farb-Snapshot-Tests zeigen, was sich geändert hat.",
			},
			hiring: {
				title: "Einstellungen",
				body: "Wenige Entwickler haben Imba im Lebenslauf.",
				fix: "Was hilft: JavaScript-Entwickler einstellen. Imba behält die Semantik von JavaScript, neu sind die Syntax und die Tags. Arbeitet die erste Komponente zu zweit; das Rezept in `COMPONENT_NOTES.md` hält jede neue einheitlich.",
			},
			libraries: {
				title: "Weniger fertige Komponenten",
				body: "simba hat heute %{count} Komponenten (Button, Icon, ProgressCircle). Für React gibt es ganze Bibliotheken mit Datentabellen, Datumswählern und Rich-Text-Editoren.",
				fix: "Was hilft: eine normale JavaScript-Bibliothek oder eine Web Component in einen Tag verpacken, oder mit `bun run new <name>` eine Komponente anlegen, das Tag, Store, Styles, Doku und Vorschau schreibt.",
			},
			react: {
				title: "Wann React weiterhin die bessere Wahl ist",
				body: "Nimm React, wenn du Code mit React Native teilst, schon eine große React-Codebasis hast, eine Bibliothek nur für React im Kern deiner App brauchst oder ein Framework wie Next.js für Server-Rendering willst. simba passt zu neuen Web-Apps, in denen ein kleines Team weniger Code und Spectrums Design schätzt.",
			},
		},
		start: {
			intro:
				"simba liegt in GitHub Packages. Richte den Scope @illogikal darauf (die Anleitung zeigt, wie), installiere es unter seinem einfachen Namen und rendere deinen ersten Button:",
			more: "Die Anleitung [Erste Schritte](/get-started) behandelt das Registry-Token, das Bun-Plugin, das Theme und die Icons.",
		},
		sources: {
			measured:
				"Unsere Zahlen: `bun run why:numbers` installiert und baut jedes Setup in `tools/why/setup` mit dem Werkzeug seines Frameworks und bündelt die Senden-Buttons mit Bun (minifiziert, Produktions-Build); Größen mit gzip Stufe 9; zuletzt am %{date}. Der Senden-Button mit simba wird mit Bun gebündelt, das noch Imbas ganze Laufzeit mitnimmt; Imbas eigener Build wäre kleiner. simbas Icons laden als kleine SVG-Dateien, wenn sie angezeigt werden, und sind nicht mitgezählt. Die Beispieldateien sind kompakt geschrieben und nicht formatiert; Prettier würde die React-Dateien länger machen.",
			docs: "Diese Doku selbst, mit allen fünf Sprachen, umfasst %{js} JS und %{css} CSS (gzip); der Code-Editor lädt nur auf den Seiten, die ihn nutzen.",
			links: {
				imbaRendering: "Imba: Rendering und das memoisierte DOM",
				imbaCss: "Imba: Styling",
				imbaVersions: "Imbas Releases auf npm",
				react: "React: Render und Commit",
				vue: "Vue: Rendering-Mechanismus",
				svelte: "Svelte: Überblick",
				solid: "Solid: Einführung in Reaktivität",
				spectrum: "Adobe Spectrum Designsystem",
				npmtrends: "npm-Downloads im Vergleich, live (npm trends)",
				imbaFullStack: "Imba: Full-Stack-Apps mit Express",
				vite: "Vite: Erste Schritte",
				express: "Express",
			},
		},
		setup: {
			intro:
				"Die ganze App, samt Server: ein Klickzähler, den Express ausliefert, so eingerichtet, wie es jedes Framework empfiehlt. Imba baut Server und Client mit einem Werkzeug; die anderen nutzen Vite mit dem Plugin des Frameworks. Das sind alle Dateien, die du schreibst, und alle bauen und laufen.",
			compareWith: "Vergleichen mit",
			summary: "%{files} Dateien · %{lines} Zeilen · %{size} JS",
			dev: "In der Entwicklung startet `imba -w server.imba` Express und baut den Client in einem Prozess neu. Mit Vite läuft dessen Dev-Server neben Express, oder du baust Vites Middleware-Modus in den Server ein, was mehr Code ist.",
		},
	},
	showcase: {
		title: "Showcase",
		description:
			"Ganze Bildschirme aus simba-Komponenten: eine Anmeldeseite, ein Mailprogramm, ein Dashboard, ein Checkout und mehr. Jede Vorlage ist ein eigener Ordner unter src/showcase mit eigenem Store – man kann sie einzeln lesen und kopieren.",
		lines: {
			one: "Umgesetzt in %{count} Zeile Code",
			other: "Umgesetzt in %{count} Zeilen Code",
		},
		view: "Ansicht",
		views: {
			preview: "Vorschau",
			code: "Code",
		},
		sourceFiles: "Dateien",
		copy: "Kopieren",
		copied: "Kopiert",
		loading: "Code wird geladen …",
		tabs: {
			login: "Anmeldung",
			mail: "Mail",
			dashboard: "Dashboard",
			cards: "Karten",
			playground: "Playground",
			forms: "Formulare",
			music: "Musik",
			checkout: "Checkout",
			files: "Dateien",
			admin: "Benutzertabelle",
			settings: "Einstellungen",
		},
		login: {
			brandTitle: "Acme Studio",
			brandQuote:
				"„Diese Bibliothek hat mir unzählige Arbeitsstunden erspart und mir geholfen, meinen Kunden schneller als je zuvor großartige Designs zu liefern.“",
			brandAuthor: "Sofia Davis",
			title: "Anmelden",
			subtitle: "Gib deine E-Mail-Adresse und dein Passwort ein, um dich anzumelden.",
			email: "E-Mail",
			emailPlaceholder: "name@example.com",
			password: "Passwort",
			passwordHelp: "Mindestens 8 Zeichen.",
			remember: "Angemeldet bleiben",
			forgot: "Passwort vergessen?",
			signIn: "Anmelden",
			signedIn: "Angemeldet",
			noAccount: "Noch kein Konto?",
			signUp: "Registrieren",
			welcomeTitle: "Willkommen zurück",
			welcome: "Du bist als %{email} angemeldet.",
			signOut: "Abmelden",
			errors: {
				emailEmpty: "Gib deine E-Mail-Adresse ein.",
				emailInvalid: "Das sieht nicht nach einer E-Mail-Adresse aus.",
				passwordShort: "Das Passwort braucht mindestens 8 Zeichen.",
			},
		},
		mail: {
			panes: "Ordner, Nachrichten und die geöffnete Nachricht",
			account: "Konto",
			accounts: {
				work: "alicia@example.com",
				personal: "alicia.koch@example.net",
			},
			folders: {
				label: "Ordner",
				inbox: "Posteingang",
				drafts: "Entwürfe",
				sent: "Gesendet",
				junk: "Spam",
				trash: "Papierkorb",
				archive: "Archiv",
			},
			categories: {
				label: "Kategorien",
				social: "Soziales",
				updates: "Neuigkeiten",
				forums: "Foren",
				shopping: "Einkäufe",
				promotions: "Werbung",
			},
			show: "Anzeigen",
			all: "Alle",
			unread: "Ungelesen",
			unreadCount: {
				one: "%{count} ungelesen",
				other: "%{count} ungelesen",
			},
			search: "Mails durchsuchen",
			empty: "Hier sind keine Nachrichten.",
			noneOpen: "Keine Nachricht geöffnet",
			noneOpenHint: "Wähle eine Nachricht aus der Liste, um sie zu lesen.",
			replyTo: "Antwort an: %{address}",
			replyLabel: "Antwort an %{name}",
			mute: "Diese Unterhaltung stummschalten",
			send: "Senden",
			sent: "Gesendet",
			actions: {
				label: "Nachricht",
				respond: "Antworten",
				archive: "Archivieren",
				junk: "Als Spam markieren",
				trash: "In den Papierkorb",
				snooze: "Später erinnern",
				reply: "Antworten",
				forward: "Weiterleiten",
				unread: "Als ungelesen markieren",
			},
			tags: {
				meeting: "Termin",
				work: "Arbeit",
				important: "wichtig",
				personal: "privat",
				budget: "Budget",
			},
			messages: {
				m1: {
					from: "William Smith",
					address: "williamsmith@example.com",
					subject: "Besprechung morgen",
					body: "Hallo, lass uns morgen über das Projekt sprechen. Ich habe mir die Details angesehen und ein paar Ideen, die ich teilen möchte.",
					full: "Hallo, lass uns morgen über das Projekt sprechen. Ich habe mir die Details angesehen und ein paar Ideen, die ich teilen möchte. Es ist wichtig, dass wir uns über die nächsten Schritte einig sind, damit das Projekt gelingt.\n\nBring gern alle Fragen und Gedanken mit, die du hast. Ich freue mich auf unser Treffen!\n\nViele Grüße, William",
				},
				m2: {
					from: "Alice Smith",
					address: "alicesmith@example.com",
					subject: "Re: Projektstand",
					body: "Danke für das Update zum Projekt. Sieht großartig aus! Ich habe den Bericht gelesen, und die Fortschritte sind beeindruckend.",
					full: "Danke für das Update zum Projekt. Sieht großartig aus! Ich habe den Bericht gelesen, und die Fortschritte sind beeindruckend. Das Team hat hervorragende Arbeit geleistet, und ich weiß den Einsatz aller zu schätzen.\n\nEin paar kleine Vorschläge habe ich in das angehängte Dokument geschrieben. Lass uns beim nächsten Treffen darüber reden.\n\nWeiter so!\n\nViele Grüße, Alice",
				},
				m3: {
					from: "Bob Johnson",
					address: "bobjohnson@example.com",
					subject: "Pläne fürs Wochenende",
					body: "Schon Pläne fürs Wochenende? Ich dachte an eine Wanderung in den Bergen in der Nähe. Wir waren lange nicht mehr draußen unterwegs.",
					full: "Schon Pläne fürs Wochenende? Ich dachte an eine Wanderung in den Bergen in der Nähe. Wir waren lange nicht mehr draußen unterwegs.\n\nWenn du Lust hast, sag Bescheid, dann planen wir die Einzelheiten. Das wäre eine schöne Gelegenheit, abzuschalten und die Natur zu genießen.\n\nIch freue mich auf deine Antwort!\n\nBis dann, Bob",
				},
				m4: {
					from: "Emily Davis",
					address: "emilydavis@example.com",
					subject: "Re: Frage zum Budget",
					body: "Ich habe eine Frage zum Budget für das kommende Projekt. Bei der Verteilung der Mittel scheint etwas nicht zu stimmen.",
					full: "Ich habe eine Frage zum Budget für das kommende Projekt. Bei der Verteilung der Mittel scheint etwas nicht zu stimmen.\n\nIch habe den Budgetbericht durchgesehen und ein paar Stellen gefunden, an denen wir sparen könnten, ohne an der Qualität des Projekts zu rütteln.\n\nEine ausführliche Auswertung hängt an. Lass uns beim nächsten Treffen weiter darüber sprechen.\n\nDanke, Emily",
				},
				m5: {
					from: "Michael Wilson",
					address: "michaelwilson@example.com",
					subject: "Wichtige Ankündigung",
					body: "Bei unserem Teamtreffen habe ich eine wichtige Ankündigung. Es geht um eine strategische Änderung beim bevorstehenden Produktstart.",
					full: "Bei unserem Teamtreffen habe ich eine wichtige Ankündigung. Es geht um eine strategische Änderung beim bevorstehenden Produktstart. Wir haben wertvolle Rückmeldungen von unseren Betatestern bekommen, und ich finde, es ist Zeit für ein paar Anpassungen.\n\nEure Meinung und Unterstützung sind für den Erfolg des Starts entscheidend. Bitte plant ein, zum Treffen zu kommen.\n\nViele Grüße, Michael",
				},
				m6: {
					from: "Sarah Brown",
					address: "sarahbrown@example.com",
					subject: "Re: Rückmeldung zum Angebot",
					body: "Danke für deine Rückmeldung zum Angebot. Sieht großartig aus! Es freut mich, dass du es vielversprechend findest.",
					full: "Danke für deine Rückmeldung zum Angebot. Sieht großartig aus! Es freut mich, dass du es vielversprechend findest.\n\nDas Team hat gründlich an allen Punkten gearbeitet, die du angesprochen hast, und ich glaube, wir haben jetzt eine solide Grundlage für das Projekt.\n\nDas überarbeitete Angebot hängt an. Sag mir bitte, wenn du noch Anmerkungen oder Vorschläge hast.\n\nViele Grüße, Sarah",
				},
				m7: {
					from: "David Lee",
					address: "davidlee@example.com",
					subject: "Neue Projektidee",
					body: "Ich habe eine spannende neue Projektidee, über die ich mit dir sprechen möchte. Es geht darum, unser Angebot auf einen Nischenmarkt auszuweiten.",
					full: "Ich habe eine spannende neue Projektidee, über die ich mit dir sprechen möchte. Es geht darum, unser Angebot auf einen Nischenmarkt auszuweiten, der in den letzten Monaten deutlich gewachsen ist.\n\nIch habe einen ausführlichen Vorschlag mit den möglichen Vorteilen und der Umsetzung vorbereitet. Lass uns einen Termin finden, um ihn durchzugehen.\n\nBis bald, David",
				},
				m8: {
					from: "Olivia Wilson",
					address: "oliviawilson@example.com",
					subject: "Urlaubspläne",
					body: "Lass uns unseren Urlaub für nächsten Monat planen. Was meinst du? Ich dachte an ein tropisches Paradies.",
					full: "Lass uns unseren Urlaub für nächsten Monat planen. Was meinst du? Ich dachte an ein tropisches Paradies und habe schon ein paar Reiseziele herausgesucht.\n\nIch finde, es ist Zeit, dass wir abschalten und Kraft tanken. Schau dir die Vorschläge an und sag mir, was dir gefällt. Sobald wir uns entschieden haben, können wir buchen.\n\nLiebe Grüße, Olivia",
				},
			},
		},
		dashboard: {
			title: "Dashboard",
			team: "Team",
			teams: {
				acme: "Acme Inc.",
				monsters: "Monsters Ltd.",
			},
			nav: "Bereiche",
			sections: {
				overview: "Übersicht",
				customers: "Kunden",
				products: "Produkte",
				settings: "Einstellungen",
			},
			search: "Suchen",
			range: "Zeitraum",
			download: "Herunterladen",
			tabs: {
				overview: "Übersicht",
				analytics: "Analysen",
				reports: "Berichte",
				notifications: "Mitteilungen",
			},
			kpi: {
				revenue: "Umsatz gesamt",
				revenueChange: "+20,1 % gegenüber dem Vorzeitraum",
				subscriptions: "Abonnements",
				subscriptionsChange: "+180,1 % gegenüber dem Vorzeitraum",
				sales: "Verkäufe",
				salesChange: "+19 % gegenüber dem Vorzeitraum",
				active: "Gerade aktiv",
				activeChange: "+201 seit der letzten Stunde",
			},
			chart: {
				title: "Umsatz im Zeitverlauf",
				soon: "Hier kommt ein Diagramm hin.",
				todo: "simba hat noch keine Diagramm-Komponente; sie steht auf der To-do-Liste.",
			},
			recent: {
				title: "Letzte Verkäufe",
				subtitle: {
					one: "Du hast diesen Monat %{count} Verkauf gemacht.",
					other: "Du hast diesen Monat %{count} Verkäufe gemacht.",
				},
			},
			people: {
				you: "Alicia Koch",
				olivia: "Olivia Martin",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				william: "William Kim",
				sofia: "Sofia Davis",
			},
			emails: {
				olivia: "olivia.martin@email.com",
				jackson: "jackson.lee@email.com",
				isabella: "isabella.nguyen@email.com",
				william: "will@email.com",
				sofia: "sofia.davis@email.com",
			},
			sources: {
				title: "Woher die Besucher kamen",
				search: "Suchmaschinen",
				direct: "Direkt",
				social: "Soziale Medien",
				email: "E-Mail",
			},
			reports: {
				title: "Berichte",
				name: "Bericht",
				period: "Zeitraum",
				size: "Größe",
				items: {
					monthly: "Monatsumsatz",
					quarterly: "Quartalsübersicht",
					churn: "Kundenabwanderung",
					tax: "Umsatzsteuer",
				},
				periods: {
					monthly: "November",
					quarterly: "Q3",
					churn: "Letzte 90 Tage",
					tax: "Dieses Jahr",
				},
			},
			notes: {
				markRead: "Als gelesen markieren",
				done: "Gelesen",
				payout: {
					title: "Auszahlung gesendet",
					text: "12.340,00 $ sind auf dem Weg zu deinem Bankkonto.",
				},
				refund: {
					title: "Erstattung angefragt",
					text: "Jackson Lee bittet um eine Erstattung für Bestellung #3021.",
				},
				failed: {
					title: "Zahlung fehlgeschlagen",
					text: "Eine Karte wurde bei der Verlängerung des Pro-Tarifs abgelehnt.",
				},
				signup: {
					title: "Neue Registrierung",
					text: "Isabella Nguyen hat eine kostenlose Testphase begonnen.",
				},
			},
		},
		cards: {
			email: "E-Mail",
			emailPlaceholder: "m@example.com",
			password: "Passwort",
			continue: "Weiter",
			cancel: "Abbrechen",
			signup: {
				title: "Konto erstellen",
				subtitle: "Gib unten deine E-Mail-Adresse ein, um ein Konto zu erstellen.",
				github: "GitHub",
				google: "Google",
				or: "Oder weiter mit",
				create: "Konto erstellen",
			},
			payment: {
				title: "Zahlungsmethode",
				subtitle: "Füge deinem Konto eine neue Zahlungsmethode hinzu.",
				method: "Bezahlen mit",
				card: "Karte",
				paypal: "PayPal",
				apple: "Apple Pay",
				name: "Name auf der Karte",
				number: "Kartennummer",
				month: "Monat",
				year: "Jahr",
				cvc: "Prüfziffer",
			},
			team: {
				title: "Teammitglieder",
				subtitle: "Lade dein Team zur Zusammenarbeit ein.",
				role: "Rolle",
			},
			roles: {
				owner: "Inhaber",
				member: "Mitglied",
				billing: "Abrechnung",
				viewer: "Betrachter",
			},
			share: {
				title: "Dokument teilen",
				subtitle: "Alle mit dem Link können dieses Dokument ansehen.",
				link: "Link",
				copy: "Link kopieren",
				copied: "Kopiert",
				people: "Personen mit Zugriff",
				access: "Zugriff",
			},
			access: {
				edit: "Darf bearbeiten",
				view: "Darf ansehen",
			},
			people: {
				sofia: "Sofia Davis",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				olivia: "Olivia Martin",
			},
			emails: {
				sofia: "m@example.com",
				jackson: "p@example.com",
				isabella: "i@example.com",
				olivia: "o@example.com",
			},
			issue: {
				title: "Problem melden",
				subtitle: "In welchem Bereich gibt es Probleme?",
				area: "Bereich",
				level: "Schweregrad",
				subject: "Betreff",
				subjectPlaceholder: "Ich brauche Hilfe bei …",
				description: "Beschreibung",
				descriptionPlaceholder: "Bitte gib so viele Informationen wie möglich an.",
				submit: "Absenden",
				sent: "Gesendet",
			},
			areas: {
				team: "Team",
				billing: "Abrechnung",
				account: "Konto",
				deployments: "Deployments",
				support: "Support",
			},
			levels: {
				"1": "Schweregrad 1 (höchster)",
				"2": "Schweregrad 2",
				"3": "Schweregrad 3",
				"4": "Schweregrad 4 (niedrigster)",
			},
			cookies: {
				title: "Cookie-Einstellungen",
				subtitle: "Verwalte hier deine Cookie-Einstellungen.",
				save: "Einstellungen speichern",
				necessary: {
					title: "Unbedingt erforderlich",
					text: "Diese Cookies sind nötig, um die Website und ihre Funktionen zu nutzen.",
				},
				functional: {
					title: "Funktionale Cookies",
					text: "Mit diesen Cookies kann die Website persönliche Funktionen bieten.",
				},
				performance: {
					title: "Leistungs-Cookies",
					text: "Diese Cookies helfen, die Leistung der Website zu verbessern.",
				},
			},
			notify: {
				title: "Benachrichtigungen",
				subtitle: "Wähle, worüber du benachrichtigt werden möchtest.",
				everything: {
					title: "Alles",
					text: "E-Mail-Zusammenfassung, Erwähnungen und alle Aktivitäten.",
				},
				available: {
					title: "Erreichbar",
					text: "Nur Erwähnungen und Kommentare.",
				},
				ignoring: {
					title: "Nicht stören",
					text: "Alle Benachrichtigungen ausschalten.",
				},
			},
			repo: {
				title: "simba",
				subtitle: "Spectrum-Komponenten für Imba, jede mit einem Store, den man von überall steuern kann.",
				language: "Imba",
				stars: "Sterne",
				updated: "Aktualisiert im Dezember 2026",
				star: "Stern geben",
				starred: "Mit Stern",
			},
		},
		playground: {
			title: "Playground",
			preset: "Vorlage",
			presetPlaceholder: "Vorlage laden …",
			save: "Speichern",
			viewCode: "Code ansehen",
			share: "Teilen",
			more: "Mehr",
			menu: {
				filters: "Einstellungen für Inhaltsfilter",
				delete: "Vorlage löschen",
			},
			instruction: "Anweisung",
			instructionPlaceholder: {
				insert: "Was soll in die Mitte?",
				edit: "Korrigiere die Grammatik.",
			},
			text: "Dein Text",
			textPlaceholder: "Schreib einen Slogan für eine Eisdiele.",
			submit: "Absenden",
			done: "Fertig",
			undo: "Letzten Durchlauf rückgängig machen",
			mode: "Modus",
			modes: {
				complete: "Vervollständigen",
				insert: "Einfügen",
				edit: "Bearbeiten",
			},
			model: "Modell",
			models: {
				large: "Groß",
				medium: "Mittel",
				small: "Klein",
				code: "Code",
			},
			settings: {
				temperature: {
					label: "Temperatur",
					help: "Niedrige Werte machen die Ausgabe gezielter und wiederholbar, hohe Werte abwechslungsreicher.",
				},
				maxLength: {
					label: "Maximale Länge",
					help: "Wie viele Token ein Durchlauf höchstens hinzufügt. Ein Token ist etwa drei Viertel eines Wortes.",
				},
				topP: {
					label: "Top P",
					help: "Für das nächste Wort kommen nur die wahrscheinlichsten infrage, deren Wahrscheinlichkeiten zusammen diesen Anteil ergeben.",
				},
			},
			presetNames: {
				grammar: "Korrektes Hochdeutsch",
				tweet: "Tweet-Stimmung",
				summary: "Für ein Grundschulkind zusammenfassen",
				translate: "Ins Französische übersetzen",
			},
			presets: {
				grammar: {
					text: "Sie ist gestern nicht zum Markt gegeht.",
					instruction: "Korrigiere das in korrektes Deutsch.",
				},
				tweet: {
					text: "Entscheide, ob die Stimmung eines Tweets positiv, neutral oder negativ ist.\n\nTweet: Ich fand den neuen Batman-Film großartig!\nStimmung:",
					instruction: "Bestimme die Stimmung.",
				},
				summary: {
					text: "Jupiter ist der fünfte Planet von der Sonne aus und der größte im Sonnensystem.",
					instruction: "Fasse das für ein Grundschulkind zusammen.",
				},
				translate: {
					text: "Welche Zimmer haben Sie frei?",
					instruction: "Übersetze das ins Französische.",
				},
			},
			reply: {
				default:
					"Glück in der Waffel, jeden Tag frisch. Jede Kugel ist handgemacht, mit Obst vom Hof um die Ecke und nichts, was man nicht aussprechen kann.",
				grammar: "Sie ist gestern nicht zum Markt gegangen.",
				tweet: "Positiv",
				summary:
					"Jupiter ist der größte Planet in unserer Nähe. Er ist so groß, dass mehr als tausend Erden in ihn hineinpassen würden!",
				translate: "Quelles chambres avez-vous de disponibles ?",
			},
		},
		forms: {
			title: "Einstellungen",
			subtitle: "Verwalte deine Kontoeinstellungen und E-Mail-Vorlieben.",
			saved: "Gespeichert",
			profile: {
				title: "Profil",
				subtitle: "So sehen andere dich auf der Website.",
				username: "Benutzername",
				usernameHelp: "Dein öffentlicher Anzeigename. Du kannst ihn alle 30 Tage einmal ändern.",
				email: "E-Mail",
				emailPlaceholder: "Bestätigte Adresse wählen",
				emailHelp: "Bestätigte Adressen verwaltest du in den E-Mail-Einstellungen.",
				bio: "Über mich",
				bioPlaceholder: "Erzähl uns ein wenig über dich",
				urls: "URLs",
				urlNumber: "URL %{number}",
				addUrl: "URL hinzufügen",
				save: "Profil aktualisieren",
			},
			addresses: {
				m: "m@example.com",
				google: "m@google.com",
				support: "m@support.com",
			},
			account: {
				title: "Konto",
				subtitle: "Aktualisiere deine Kontoeinstellungen. Lege Sprache und Zeitzone fest.",
				name: "Name",
				birthday: "Geburtsdatum",
				birthdayHelp: "Aus deinem Geburtsdatum wird dein Alter berechnet.",
				language: "Sprache",
				save: "Konto aktualisieren",
			},
			languages: {
				en: "English",
				de: "Deutsch",
				es: "Español",
				ja: "日本語",
				zh: "中文",
			},
			appearance: {
				title: "Darstellung",
				subtitle: "Passe das Aussehen der App an. Wechsle zwischen hellem und dunklem Design.",
				font: "Schrift",
				fontHelp: "Die Schrift, die im Dashboard verwendet wird.",
				theme: "Design",
				light: "Hell",
				dark: "Dunkel",
				save: "Einstellungen aktualisieren",
			},
			fonts: {
				inter: "Inter",
				manrope: "Manrope",
				system: "System",
			},
			notifications: {
				title: "Benachrichtigungen",
				subtitle: "Lege fest, wie du Benachrichtigungen erhältst.",
				notifyAbout: "Benachrichtige mich über …",
				notify: {
					all: "Alle neuen Nachrichten",
					mentions: "Direktnachrichten und Erwähnungen",
					nothing: "Nichts",
				},
				emails: "E-Mail-Benachrichtigungen",
				topics: {
					communication: {
						title: "Kommunikation",
						text: "E-Mails über Aktivitäten in deinem Konto.",
					},
					marketing: {
						title: "Marketing",
						text: "E-Mails über neue Produkte, Funktionen und mehr.",
					},
					social: {
						title: "Soziales",
						text: "E-Mails zu Freundschaftsanfragen, neuen Followern und mehr.",
					},
					security: {
						title: "Sicherheit",
						text: "E-Mails über Kontoaktivität und Sicherheit.",
					},
				},
				mobile: "Andere Einstellungen für meine Mobilgeräte verwenden",
				save: "Benachrichtigungen aktualisieren",
			},
			display: {
				title: "Anzeige",
				subtitle: "Schalte Einträge ein oder aus, um festzulegen, was die App zeigt.",
				sidebar: "Wähle die Einträge, die in der Seitenleiste erscheinen sollen.",
				items: {
					recents: "Zuletzt verwendet",
					home: "Start",
					applications: "Programme",
					desktop: "Schreibtisch",
					downloads: "Downloads",
					documents: "Dokumente",
				},
				save: "Anzeige aktualisieren",
			},
			errors: {
				usernameShort: "Der Benutzername braucht mindestens 2 Zeichen.",
				usernameLong: "Der Benutzername darf höchstens 30 Zeichen haben.",
				emailMissing: "Wähle eine E-Mail-Adresse, die angezeigt werden soll.",
				nameMissing: "Gib deinen Namen ein.",
				urlInvalid: "Gib eine gültige URL ein.",
			},
		},
		music: {
			library: "Mediathek",
			discover: "Entdecken",
			playlists: "Playlists",
			pages: {
				listenNow: "Jetzt hören",
				browse: "Stöbern",
				radio: "Radio",
				playlists: "Playlists",
				songs: "Titel",
				madeForYou: "Für dich",
				artists: "Künstler",
				albums: "Alben",
			},
			lists: {
				recentlyAdded: "Zuletzt hinzugefügt",
				recentlyPlayed: "Zuletzt gespielt",
				topSongs: "Top-Titel",
				topAlbums: "Top-Alben",
				topArtists: "Top-Künstler",
				discography: "Logic-Diskografie",
				bedtime: "Zum Einschlafen",
				happy: "Gute Laune",
			},
			tabsLabel: "Was soll laufen",
			tabs: {
				music: "Musik",
				podcasts: "Podcasts",
				live: "Live",
			},
			add: "Musik hinzufügen",
			listenNow: "Jetzt hören",
			topPicks: "Unsere Empfehlungen für dich. Täglich neu.",
			madeForYou: "Für dich",
			personal: "Deine persönlichen Playlists. Täglich neu.",
			like: "Gefällt mir",
			player: "Läuft gerade",
			albums: {
				moonlit: {
					title: "Moonlit Serenade",
					artist: "Luna Melody",
				},
				echoes: {
					title: "Echoes of the Future",
					artist: "The Harmonic Shift",
				},
				neon: {
					title: "Neon Dreamscape",
					artist: "DJ Pulsewave",
				},
				rhythms: {
					title: "Rhythms of the Heart",
					artist: "Sylvia Keys",
				},
				whispers: {
					title: "Whispers in the Wind",
					artist: "Crimson Strings",
				},
				timeless: {
					title: "Timeless Journey",
					artist: "Echoes & Keys",
				},
			},
			mixes: {
				thinking: {
					title: "Thinking Components",
					artist: "Lofi Lounge",
				},
				focus: {
					title: "Functional Fury",
					artist: "The Stateful Band",
				},
				reading: {
					title: "React Rendezvous",
					artist: "Async Ensemble",
				},
				travel: {
					title: "Stateful Symphony",
					artist: "The Hooks Collective",
				},
				sleep: {
					title: "Async Awakenings",
					artist: "Promise Trio",
				},
				workout: {
					title: "The Art of Reusability",
					artist: "Modular Melodies",
				},
			},
		},
		checkout: {
			title: "Checkout",
			steps: {
				cart: "Warenkorb",
				shipping: "Lieferung",
				payment: "Zahlung",
				review: "Prüfen",
			},
			back: "Zurück",
			continue: "Weiter",
			products: {
				vinyl: {
					name: "Moonlit Serenade auf Vinyl",
					detail: "Luna Melody · 180-g-Pressung",
				},
				headphones: {
					name: "Studiokopfhörer",
					detail: "Geschlossen · Kabel inklusive",
				},
				poster: {
					name: "Tourplakat",
					detail: "A2 · von der Band signiert",
				},
			},
			cart: {
				title: "Dein Warenkorb",
				quantity: "Menge",
				remove: "Aus dem Warenkorb entfernen",
				empty: "Dein Warenkorb ist leer",
				emptyHint: "Was du hinzufügst, wartet hier auf dich.",
			},
			shipping: {
				title: "Wohin soll es gehen?",
				address: "Lieferadresse",
				delivery: "Lieferung",
				standard: "Standard, 3–5 Werktage",
				express: "Express, nächster Werktag",
			},
			payment: {
				title: "Wie möchtest du bezahlen?",
				with: "Bezahlen mit",
				iban: "Überweisung (IBAN)",
				card: "Karte",
				holder: "Kontoinhaber",
				ibanLabel: "IBAN",
				ibanPlaceholder: "DE89 3704 0044 0532 0130 00",
				ibanHelp: "Wird beim Tippen geprüft; Leerzeichen sind egal.",
				ibanErrors: {
					empty: "Gib deine IBAN ein.",
					country: "Die IBAN beginnt mit einem Ländercode, den dieses Formular nicht kennt.",
					length: "Für eine IBAN aus diesem Land ist die Länge nicht richtig.",
					shape: "Ein Teil dieser IBAN hat nicht die Form, die das Land verwendet.",
					checksum: "Die Prüfziffern passen nicht: Vermutlich ist ein Zeichen vertippt.",
				},
				cardTitle: "Die Kartendaten kommen als Nächstes",
				cardText: "Du gibst sie nach der Bestellung auf der Seite deiner Bank ein.",
			},
			review: {
				title: "Bestellung prüfen",
				shipTo: "Lieferung an",
				delivery: "Lieferung",
				payment: "Zahlung",
				place: "Bestellen · %{total}",
				placed: "Bestellt",
			},
			summary: {
				title: "Bestellübersicht",
				items: {
					one: "%{count} Artikel",
					other: "%{count} Artikel",
				},
				shipping: "Lieferung",
				free: "Kostenlos",
				tax: "Steuer",
				total: "Gesamt",
				freeShipping: "Kostenlose Lieferung",
				toGo: "noch %{amount}",
				freeShippingDone: "Deine Lieferung ist kostenlos.",
			},
			done: {
				title: "Danke für deine Bestellung",
				text: "Bestellung %{number} ist bestätigt. Wir schreiben dir, sobald sie verschickt wird.",
				again: "Von vorn beginnen",
			},
		},
		files: {
			where: "Wo du bist",
			root: "Dateien",
			search: "In diesem Ordner suchen",
			view: "Ansicht",
			views: {
				list: "Liste",
				grid: "Raster",
				columns: "Spalten",
			},
			contents: "Inhalt dieses Ordners",
			folders: {
				label: "Ordner",
				projects: "Projekte",
				brand: "Marke",
				website: "Website",
				photos: "Fotos",
				music: "Musik",
				documents: "Dokumente",
			},
			items: {
				one: "%{count} Objekt",
				other: "%{count} Objekte",
			},
			kind: "Art",
			kinds: {
				folder: "Ordner",
				file: "Dokument",
				image: "Bild",
				sound: "Audio",
			},
			size: "Größe",
			changed: "Geändert",
			download: "Herunterladen",
			share: "Teilen",
			nothingPicked: "Nichts ausgewählt",
			nothingPickedHint: "Wähle eine Datei, um mehr über sie zu sehen.",
			empty: "Hier ist nichts",
			emptyHint: "Der Ordner ist leer, oder nichts darin passt zur Suche.",
			drop: "Dateien hier ablegen",
			dropHint: "Oder klicken, um sie auszuwählen. Sie landen im Ordner, in dem du bist.",
		},
		admin: {
			title: "Benutzer",
			subtitle: {
				one: "%{count} Person hat Zugriff auf diesen Arbeitsbereich.",
				other: "%{count} Personen haben Zugriff auf diesen Arbeitsbereich.",
			},
			invite: "Personen einladen",
			search: "Suchen",
			searchPlaceholder: "Name oder E-Mail",
			filterRoles: "Rolle",
			filterStatus: "Status",
			columns: {
				email: "E-Mail",
				name: "Name",
				role: "Rolle",
				status: "Status",
				seen: "Zuletzt gesehen",
			},
			roles: {
				admin: "Admin",
				editor: "Bearbeiter",
				viewer: "Betrachter",
			},
			statuses: {
				active: "Aktiv",
				invited: "Eingeladen",
				suspended: "Gesperrt",
			},
			online: "Gerade online",
			showing: "%{from}–%{to} von %{count}",
			pages: "Seiten",
			empty: "Niemand passt",
			emptyHint: "Versuch einen anderen Namen oder setz die Filter zurück.",
			bulk: "Mit den markierten Personen",
			selected: {
				one: "%{count} ausgewählt",
				other: "%{count} ausgewählt",
			},
			setRole: "Rolle ändern",
			suspend: "Sperren",
			activate: "Aktivieren",
			remove: "Entfernen",
			people: {
				"olivia-martin": "Olivia Martin",
				"jackson-lee": "Jackson Lee",
				"isabella-nguyen": "Isabella Nguyen",
				"william-kim": "William Kim",
				"sofia-davis": "Sofia Davis",
				"liam-chen": "Liam Chen",
				"emma-garcia": "Emma Garcia",
				"noah-patel": "Noah Patel",
				"ava-rossi": "Ava Rossi",
				"lucas-muller": "Lucas Müller",
				"mia-tanaka": "Mia Tanaka",
				"ethan-novak": "Ethan Novak",
				"amelia-silva": "Amelia Silva",
				"james-okafor": "James Okafor",
				"harper-jensen": "Harper Jensen",
				"henry-dubois": "Henry Dubois",
				"ella-kowalski": "Ella Kowalski",
				"leo-moreau": "Léo Moreau",
			},
		},
		settings: {
			title: "Arbeitsbereich",
			save: "Änderungen speichern",
			saved: "Gespeichert",
			general: {
				title: "Allgemein",
				subtitle: "Der Name des Arbeitsbereichs und die Zeitzone, in der Daten angezeigt werden.",
				name: "Name des Arbeitsbereichs",
				namePlaceholder: "Acme Studio",
				timezone: "Zeitzone",
			},
			appearance: {
				title: "Darstellung",
				subtitle: "Wie der Arbeitsbereich für alle darin aussieht. Die Vorschau folgt deinen Änderungen.",
				accent: "Akzentfarbe",
				accentHelp: "Schaltflächen, Links und der ausgewählte Eintrag einer Liste erscheinen in dieser Farbe.",
				font: "Schrift",
				fontHelp:
					"Die Schriftfamilie für den Text im Arbeitsbereich. Wähle ein Design-Token oder gib einen beliebigen CSS-Font-Stack ein.",
				spacing: "Abstände",
				spacingHelp:
					"Der Platz zwischen den Dingen auf einer Seite. Mehr wirkt ruhiger, weniger zeigt mehr auf einmal.",
				radius: "Eckenradius",
				radiusHelp: "Wie rund die Ecken von Karten und Schaltflächen sind, in Pixeln.",
				compact: "Kompaktes Layout",
				motion: "Bewegung reduzieren",
				preview: "Vorschau",
				reset: "Auf Standard zurücksetzen",
				sampleName: "Sofia Davis",
				sampleRole: "Leitung Design",
				sampleText: "Die Frühjahrskampagne ist bereit zur Durchsicht. Schaust du sie dir vor Freitag an?",
				sampleAction: "Ansehen",
				sampleSecondary: "Später",
			},
			notifications: {
				title: "Benachrichtigungen",
				subtitle: "Worüber dich der Arbeitsbereich informiert, und wann.",
				channels: {
					email: "Per E-Mail über Aktivitäten informieren",
					push: "Push-Mitteilungen auf diesem Gerät",
					digest: "Eine wöchentliche Zusammenfassung",
					mentions: "Mitteilen, wenn mich jemand erwähnt",
				},
				quiet: "Ruhezeiten",
				hours: "Benachrichtigungen senden zwischen",
				hoursText: "Außerhalb von %{from}:00–%{to}:00 warten sie bis zum Morgen.",
			},
		},
	},
};

export default de;
