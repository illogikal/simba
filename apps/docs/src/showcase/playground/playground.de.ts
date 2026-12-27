// The playground Showcase template in de. Keys follow playground.en.ts.
export default {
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
};
