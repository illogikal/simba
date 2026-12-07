/**
 * Deutsch. Übersetzt aus locales/en.ts; dieselben Schlüssel und `%{…}`-Platzhalter (siehe
 * dort und ../index.ts). `one`/`other` sind Pluralformen; `code` und [link](/path) werden
 * von docs/rich.imba gerendert und bleiben unverändert.
 */
import type { Messages } from "../index";

const de: Messages = {
	guides: {
		getStarted: "Erste Schritte",
		preview: "Komponenten-Vorschau",
		variables: "CSS-Variablen",
		colors: "Farbstudio",
	},
	app: {
		pageTitle: "%{name} · imba-spectrum-next",
		components: "Komponenten",
		guides: "Anleitungen",
		siteNav: "Navigation",
		home: {
			description:
				"Imba-Komponenten im Stil von Adobe Spectrum. Jede Komponente besteht aus drei Imba-Dateien: dem Tag, Spectrums in Imba kopiertem CSS (.styles.imba) und einem mobx-state-tree-Store mit allen seinen Daten (.store.imba). Die Seite hier bietet eine Live-Vorschau, Optionen, einen bidirektionalen Code-Editor, die API und Spectrums --mod-*-Overrides.",
			useComponent: "Eine Komponente verwenden",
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
	},
	docs: {
		coerce: {
			boolean: "ja oder nein erwartet",
			number: "eine Zahl erwartet",
			enum: "eines von %{values} erwartet",
			text: "Text erwartet",
		},
		groups: {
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
			negative: "Negativ",
			fill: "Gefüllt",
			outline: "Umriss",
			none: "Keine",
			white: "Weiß",
			black: "Schwarz",
		},
	},
	components: {
		button: {
			name: "Button",
			description:
				"Buttons ermöglichen eine Aktion oder eine Navigation. Verwenden Sie einen Akzent-Button für die wichtigste Aktion in einer Ansicht und primäre oder sekundäre Buttons für den Rest.",
			props: {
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
				staticColor: {
					description:
						"Feste weiße oder schwarze Farben für Buttons über Bildern oder farbigen Hintergründen, in jedem Theme. Mit der primären oder sekundären Variante verwenden (Akzent unterstützt nur gefüllt).",
				},
				noWrap: {
					description: "Label in einer Zeile halten und mit Auslassungspunkten abschneiden.",
				},
				disabled: {
					description: "Nicht interaktiv. Klicks erreichen Ihre Handler nie.",
				},
				pending: {
					description:
						"Zeigt einen Fortschrittskreis anstelle des Inhalts. Der Button bleibt fokussierbar, schluckt aber Klicks.",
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
					description: "Nativer Button-Typ, für Buttons in Formularen.",
				},
				pendingLabel: {
					description:
						"Wort, das nach dem Label während des Ladens vorgelesen wird („Save pending“). Zum Übersetzen anpassen.",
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
				saving: "Wird gespeichert…",
				overAnImage: "Über einem Bild",
				link: "Link",
			},
		},
		icon: {
			name: "Symbol",
			description:
				"Ein Spectrum-Workflow-Symbol nach Namen, gezeichnet in der aktuellen Textfarbe. Geben Sie ein Label an, wenn es allein eine Bedeutung trägt; lassen Sie das Label leer, wenn der danebenstehende Text bereits dasselbe sagt.",
			props: {
				name: {
					description:
						"Workflow-Symbolname (`Edit`, `Delete`, `Star` …). Das Symbole-Feld schlägt jeden verfügbaren Namen vor.",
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
						"Symbol auf Seiten von rechts nach links spiegeln (für Pfeile und andere richtungsabhängige Symbole).",
				},
			},
			presets: {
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
				size: {
					description: "Größe des Kreises.",
				},
				staticWhite: {
					description: "Weiß, zur Verwendung über Bildern oder farbigen Hintergründen.",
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
				default: "Standard",
				loadingIndeterminate: "Lädt (unbestimmt)",
				almostDone: "Fast fertig",
				overAnImage: "Über einem Bild",
			},
		},
	},
	preview: {
		hideCode: "Code ausblenden",
		code: "Code",
		presets: "%{name}-Voreinstellungen",
		description:
			"Jede Komponente in imba-spectrum-next. Wechseln Sie Voreinstellungen, um ihre Varianten zu sehen, öffnen Sie den Code, um ihn zu kopieren, oder gehen Sie zur Seite einer Komponente für alle Optionen. Der Theme-Umschalter oben gilt auch hier.",
	},
	codeBlock: {
		copied: "Kopiert",
		copy: "Kopieren",
	},
	mods: {
		help: "Spectrum liest diese benutzerdefinierten Eigenschaften vor seinen eigenen Tokens. Setzen Sie sie auf dem Tag (wie unten) oder auf einem beliebigen Vorfahren, um ohne Überschreiben der Spectrum-Selektoren neu zu stylen.",
		filter: "Filtern, z. B. radius",
		property: "Benutzerdefinierte Eigenschaft",
		current: "Aktueller Wert",
		override: "Überschreiben",
		value: "Wert",
		overrideName: "%{name} überschreiben",
		none: "Keine benutzerdefinierten Eigenschaften stimmen überein.",
	},
	iconPicker: {
		none: "Keine Symbole gefunden",
		loading: "Symbole werden geladen…",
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
				"Das Paket ist auf GitHub Packages als `@illogikal/imba-spectrum-next` verfügbar. Richten Sie den `@illogikal`-Scope auf GitHubs Registry aus, mit einem GitHub-Token, das Pakete lesen kann (`read:packages`), in `GITHUB_TOKEN`:",
			manager: "Paketmanager",
			alias:
				"Installieren Sie es dann unter seinem einfachen Namen, sodass jeder Import `imba-spectrum-next/…` lautet:",
		},
		compile: {
			browser:
				"Das Paket liefert Imba-Quellcode, kein kompiliertes JavaScript, also kompiliert Ihr Build auch die .imba-Dateien in `node_modules/imba-spectrum-next`. Das Paket bringt das Bun-Plugin mit, das dies erledigt (`imba-spectrum-next/bun-plugin`); verwenden Sie es für den Browser-Build:",
			preload:
				"Code, den Bun direkt ausführt (ein Server, Tests), benötigt das Plugin ebenfalls, aus einer Preload-Datei, die in `bunfig.toml` aufgeführt ist (`preload = ['./preload.ts']`):",
		},
		theme: {
			apply:
				"Das Importieren des Pakets bringt die Spectrum-Tokens mit. `theme.apply!` setzt die Farb-, Skalierungs- und Richtungsklassen auf <html> und hält sie mit dem Theme-Store synchron (gespeichert in localStorage).",
			manual: "Ohne `theme.apply!` setzen Sie die Klassen selbst auf <html>:",
		},
		icons: {
			serve:
				"Symbole sind Spectrum-Workflow-Symbole, nach Namen geladen von `/icons/<Name>.svg`. Stellen Sie sie aus dem Paket bereit (der Docs-Server macht dasselbe), oder verweisen Sie die Komponenten mit `setIconBaseUrl(url)` anderswohin.",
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
	variables: {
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
		unexpected: 'Unerwartetes "%{char}"',
		unclosedTag: "<%{tag}> fehlt die schließende >",
		noContent: "<%{tag}> akzeptiert keinen Textinhalt",
		unclosedContent: "Nicht geschlossene Zeichenkette nach >",
		contentString: "Inhalt nach > muss eine zitierte Zeichenkette sein",
	},
};

export default de;
