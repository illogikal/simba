/**
 * One-off: writes the words of batch 7 (combo box, countdown, counter, cycle button, date
 * picker, device mockup, dial) into all five locale files, replacing whatever the scaffold
 * left there. Run with `bun run tools/batch7-locales.ts`; it is kept out of the build.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

type Entry = {
	name: string;
	description: string;
	props: Record<string, string | { description: string; placeholder?: string }>;
	presets?: Record<string, string>;
	events?: Record<string, string>;
	slots?: Record<string, string>;
};

const root = resolve(import.meta.dir, "..");
const localeDir = join(root, "apps/docs/src/i18n/locales");

const quote = (text: string) => JSON.stringify(text);

function render(id: string, entry: Entry, indent = "\t\t"): string {
	const key = /^[a-z][a-zA-Z0-9]*$/.test(id) ? id : quote(id);
	const lines: string[] = [`${indent}${key}: {`];
	lines.push(`${indent}\tname: ${quote(entry.name)},`);
	lines.push(`${indent}\tdescription: ${quote(entry.description)},`);
	lines.push(`${indent}\tprops: {`);
	for (const [prop, value] of Object.entries(entry.props)) {
		const propKey = /^[a-z][a-zA-Z0-9]*$/.test(prop) ? prop : quote(prop);
		if (typeof value === "string") {
			lines.push(`${indent}\t\t${propKey}: { description: ${quote(value)} },`);
		} else {
			const parts = [`description: ${quote(value.description)}`];
			if (value.placeholder) parts.unshift(`placeholder: ${quote(value.placeholder)}`);
			lines.push(`${indent}\t\t${propKey}: { ${parts.join(", ")} },`);
		}
	}
	lines.push(`${indent}\t},`);
	for (const group of ["presets", "events", "slots"] as const) {
		const values = entry[group];
		if (!values) continue;
		lines.push(`${indent}\t${group}: {`);
		for (const [name, text] of Object.entries(values)) {
			const nameKey = /^[a-z][a-zA-Z0-9]*$/.test(name) ? name : quote(name);
			lines.push(`${indent}\t\t${nameKey}: ${quote(text)},`);
		}
		lines.push(`${indent}\t},`);
	}
	lines.push(`${indent}},`);
	return lines.join("\n");
}

/** Replace the block of `components.<id>` in a locale file with a freshly rendered one. */
function replaceEntry(text: string, id: string, rendered: string): string {
	const key = /^[a-z][a-zA-Z0-9]*$/.test(id) ? id : quote(id);
	const start = text.indexOf(`\n\t\t${key}: {`);
	if (start < 0) throw new Error(`${id}: no block to replace`);
	const end = text.indexOf("\n\t\t},\n", start);
	if (end < 0) throw new Error(`${id}: block has no end`);
	return `${text.slice(0, start + 1)}${rendered}\n${text.slice(end + "\n\t\t},\n".length)}`;
}

export const WORDS: Record<string, Record<string, Entry>> = {
	en: {
		counter: {
			name: "Counter",
			description:
				"A number that counts up to its value instead of appearing at it, for the figures on a dashboard or the one number a page is built around.",
			props: {
				value: "The number it counts to. Setting it again counts from wherever the number has got to.",
				from: "The number it starts from, and goes back to when the count is started again.",
				shown: "Where the count has got to. The tag writes it on every frame.",
				duration: "How long the count takes, in milliseconds. Zero puts the number straight there.",
				decimals: "How many digits after the point, counted and shown.",
				format: "How the number is written: plainly, as money, as a percentage, or shortened.",
				currency: "Which currency, as its three-letter code, when the number is money.",
				locale: {
					placeholder: "de-AT",
					description: "The language the number is written in. Empty is the reader's own.",
				},
				prefix: "Put before the number.",
				suffix: "Put after the number.",
				counting: "Set by the counter while it is counting.",
			},
			presets: {
				default: "Default",
				money: "Money",
				compact: "Shortened",
				slow: "Slow, with words",
			},
			events: { complete: "The count reached its value. The detail carries the value." },
		},
		countdown: {
			name: "Countdown",
			description:
				"How long until a moment, counted down a unit at a time: the days to a launch, the minutes to a kick-off, or how long ago something was.",
			props: {
				to: {
					placeholder: "2027-01-01T00:00:00Z",
					description: "The moment it counts to, as a date and time.",
				},
				units: {
					placeholder: "days,hours,minutes,seconds",
					description:
						"Which units are shown, separated by commas. What is left over above the largest one is rolled into it.",
				},
				now: "The clock. The tag writes the time here on every tick.",
				interval: "How often it ticks, in milliseconds.",
				countUp: "Past the moment, carry on counting into how long ago it was.",
				pad: "Pad every number to two digits.",
				labels: "Show each number's unit under it.",
				locale: {
					placeholder: "de-AT",
					description: "The language the unit names are written in. Empty is the reader's own.",
				},
				running: "The clock is ticking. Turn it off to hold the numbers where they are.",
			},
			presets: {
				default: "Default",
				short: "Hours, minutes, seconds",
				long: "Years and months",
				bare: "Numbers only",
			},
			events: { finish: "The moment arrived. The detail carries the moment it was counting to." },
		},
		"cycle-button": {
			name: "Cycle button",
			description:
				"A button that steps through a short list of states, one press at a time: play then pause, grid then list, on then off.",
			props: {
				states: {
					placeholder: "play,pause",
					description: "The states it steps through, separated by commas.",
				},
				icons: {
					placeholder: "Play,Pause",
					description: "The icon for each state, in the same order.",
				},
				labels: {
					placeholder: "Play,Pause",
					description: "What each state is called. Without them, the states' own names are used.",
				},
				index: "Which state it is in now.",
				size: "Size of the button.",
				treatment: "Quiet drops the button's own background until it is hovered.",
				emphasized: "Draws it in the accent colour rather than in grey.",
				hideLabel: "Show the icon alone, with the state's name left for screen readers.",
				disabled: "The button cannot be pressed and is skipped by the keyboard.",
			},
			presets: {
				default: "Default",
				play: "Play and pause",
				views: "Three views",
				emphasized: "Emphasized",
			},
			events: { change: "The button moved on. The detail carries the new state, its index and its label." },
		},
		"device-mockup": {
			name: "Device mockup",
			description:
				"A screenshot in a device: a browser window, a phone, or the two together, for showing a piece of work on a page about it.",
			props: {
				kind: "Which device the screen is shown in.",
				screen: {
					placeholder: "/images/screen.svg",
					description: "The picture inside the browser window.",
				},
				phoneScreen: {
					placeholder: "/images/screen-small.svg",
					description: "The picture inside the phone.",
				},
				url: { placeholder: "simba.dev", description: "What the browser's address bar reads." },
				alt: "What a screen reader is told the pictures show. Without it they are decoration and are passed over.",
				shadow: "Lift the devices off the page with a shadow.",
				wide: "A wider browser window, for a screenshot that needs the room.",
			},
			presets: {
				default: "Default",
				phone: "Phone",
				both: "Both",
				flat: "No shadow",
			},
			slots: {
				browser: "What the browser window shows, in place of a picture.",
				phone: "What the phone shows, in place of a picture.",
			},
		},
		dial: {
			name: "Dial",
			description:
				"A knob that turns through three quarters of a circle, for a value a page wants in little room: a volume, a mix, a speed.",
			props: {
				value: "Where the dial is turned to.",
				min: "The value at the dial's low end.",
				max: "The value at its high end.",
				step: "How far one step moves it. Zero lets it turn smoothly.",
				label: { placeholder: "Volume", description: "What the dial is for." },
				showValue: "Show the number beside the label.",
				size: "Size of the dial.",
				disabled: "The dial cannot be turned and is skipped by the keyboard.",
			},
			presets: {
				default: "Default",
				withValue: "With its value",
				steps: "In steps of five",
				small: "Small",
				disabled: "Disabled",
			},
			events: {
				input: "The dial is being turned. The detail carries the value, its fraction and the two ends.",
				change: "The dial was let go. The detail is the same as the input's.",
			},
		},
		"combo-box": {
			name: "Combo box",
			description:
				"A text field with a list under it, for picking one of many when typing the first letters is quicker than scrolling.",
			props: {
				options: {
					placeholder: "gb=United Kingdom, fr=France, de=Germany!",
					description:
						"The rows, separated by commas or one to a line. A row can carry a value of its own, and ends in ! when it cannot be picked.",
				},
				value: "The value that has been picked.",
				text: "What is in the field, which is not what has been picked until it is.",
				label: { placeholder: "Country", description: "What the field is for." },
				placeholder: { placeholder: "Type to search", description: "What the empty field says." },
				filter: "How the list narrows as the field is typed in.",
				size: "Size of the field.",
				quiet: "Drops the field's box down to one line under it.",
				invalid: "The field is marked as wrong.",
				loading: "Shows that the rows are on their way.",
				disabled: "The field cannot be used and is skipped by the keyboard.",
				readOnly: "The field can be read and copied, but not changed.",
				open: "The list is open.",
				active: "Which row the arrow keys are on.",
			},
			presets: {
				default: "Default",
				starts: "Matching the start",
				quiet: "Quiet",
				loading: "Loading",
				invalid: "Wrong",
			},
			events: {
				input: "The field was typed in. The detail carries the text.",
				change: "A row was picked. The detail carries the value, its label and the text.",
				open: "The list opened or shut.",
			},
		},
		"date-picker": {
			name: "Date picker",
			description:
				"A field with a calendar under it, for one day or for a range. Days go in and come out as plain dates, with no time and no zone to lose.",
			props: {
				value: { placeholder: "2027-03-10", description: "The day that has been picked." },
				end: { placeholder: "2027-03-17", description: "The far end, when a range is being picked." },
				range: "Pick two days rather than one.",
				month: "Which month the calendar is showing.",
				cursor: "The day the arrow keys are on.",
				today: "Which day is today. The tag sets it when it is mounted.",
				min: { placeholder: "2027-01-01", description: "The earliest day that can be picked." },
				max: { placeholder: "2027-12-31", description: "The latest day that can be picked." },
				locale: {
					placeholder: "de-AT",
					description: "The language the month, the weekdays and the field are written in. Empty is the reader's own.",
				},
				label: { placeholder: "Starts", description: "What the field is for." },
				placeholder: { placeholder: "Pick a day", description: "What the empty field says." },
				size: "Size of the field.",
				quiet: "Drops the field's box down to one line under it.",
				invalid: "The field is marked as wrong.",
				disabled: "The field cannot be used and is skipped by the keyboard.",
				readOnly: "The day can be read, but not changed.",
				open: "The calendar is open.",
			},
			presets: {
				default: "Default",
				range: "A range",
				bounded: "Inside one month",
				german: "In German",
				quiet: "Quiet",
			},
			events: {
				change: "A day was picked. The detail carries the day and, on a range, its far end.",
				open: "The calendar opened or shut.",
			},
		},
	},
	de: {
		counter: {
			name: "Zähler",
			description:
				"Eine Zahl, die zu ihrem Wert hochzählt, statt einfach dazustehen – für die Kennzahlen eines Dashboards oder die eine Zahl, um die eine Seite gebaut ist.",
			props: {
				value: "Die Zahl, zu der gezählt wird. Wird sie erneut gesetzt, zählt es von dort weiter, wo es gerade steht.",
				from: "Die Zahl, bei der es beginnt und zu der es beim Neustart zurückkehrt.",
				shown: "Wo das Zählen gerade steht. Das Tag schreibt es in jedem Frame.",
				duration: "Wie lange das Zählen dauert, in Millisekunden. Null setzt die Zahl sofort.",
				decimals: "Wie viele Nachkommastellen gezählt und gezeigt werden.",
				format: "Wie die Zahl geschrieben wird: schlicht, als Geld, als Prozent oder gekürzt.",
				currency: "Welche Währung, als dreistelliger Code, wenn die Zahl Geld ist.",
				locale: {
					placeholder: "de-AT",
					description: "Die Sprache, in der die Zahl geschrieben wird. Leer ist die des Lesers.",
				},
				prefix: "Steht vor der Zahl.",
				suffix: "Steht nach der Zahl.",
				counting: "Wird vom Zähler gesetzt, solange er zählt.",
			},
			presets: {
				default: "Standard",
				money: "Geld",
				compact: "Gekürzt",
				slow: "Langsam, mit Wort",
			},
			events: { complete: "Das Zählen hat seinen Wert erreicht. Das Detail trägt den Wert." },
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
				now: "Die Uhr. Das Tag schreibt bei jedem Takt die Zeit hierher.",
				interval: "Wie oft es tickt, in Millisekunden.",
				countUp: "Nach dem Zeitpunkt weiterzählen, wie lange er her ist.",
				pad: "Jede Zahl auf zwei Stellen auffüllen.",
				labels: "Die Einheit unter jeder Zahl zeigen.",
				locale: {
					placeholder: "de-AT",
					description: "Die Sprache der Einheitennamen. Leer ist die des Lesers.",
				},
				running: "Die Uhr läuft. Ausschalten hält die Zahlen an.",
			},
			presets: {
				default: "Standard",
				short: "Stunden, Minuten, Sekunden",
				long: "Jahre und Monate",
				bare: "Nur Zahlen",
			},
			events: { finish: "Der Zeitpunkt ist da. Das Detail trägt den Zeitpunkt." },
		},
		"cycle-button": {
			name: "Wechselschalter",
			description:
				"Ein Knopf, der mit jedem Druck einen Schritt durch eine kurze Liste von Zuständen geht: Abspielen und Pause, Raster und Liste, an und aus.",
			props: {
				states: {
					placeholder: "play,pause",
					description: "Die Zustände, durch Kommas getrennt.",
				},
				icons: {
					placeholder: "Play,Pause",
					description: "Das Symbol für jeden Zustand, in derselben Reihenfolge.",
				},
				labels: {
					placeholder: "Play,Pause",
					description: "Wie die Zustände heißen. Ohne sie stehen ihre eigenen Namen dort.",
				},
				index: "In welchem Zustand er gerade ist.",
				size: "Größe des Knopfs.",
				treatment: "Leise lässt den Hintergrund weg, bis der Zeiger darüber steht.",
				emphasized: "Zeichnet ihn in der Akzentfarbe statt in Grau.",
				hideLabel: "Nur das Symbol zeigen; der Name bleibt für Screenreader.",
				disabled: "Der Knopf lässt sich nicht drücken und wird von der Tastatur übersprungen.",
			},
			presets: {
				default: "Standard",
				play: "Abspielen und Pause",
				views: "Drei Ansichten",
				emphasized: "Betont",
			},
			events: { change: "Der Knopf ist weitergegangen. Das Detail trägt Zustand, Index und Namen." },
		},
		"device-mockup": {
			name: "Gerätemodell",
			description:
				"Ein Bildschirmfoto in einem Gerät: ein Browserfenster, ein Telefon oder beides, um eine Arbeit auf einer Seite darüber zu zeigen.",
			props: {
				kind: "In welchem Gerät der Bildschirm gezeigt wird.",
				screen: {
					placeholder: "/images/screen.svg",
					description: "Das Bild im Browserfenster.",
				},
				phoneScreen: {
					placeholder: "/images/screen-small.svg",
					description: "Das Bild im Telefon.",
				},
				url: { placeholder: "simba.dev", description: "Was in der Adresszeile steht." },
				alt: "Was ein Screenreader über die Bilder erfährt. Ohne das sind sie Zierde und werden übergangen.",
				shadow: "Hebt die Geräte mit einem Schatten von der Seite ab.",
				wide: "Ein breiteres Browserfenster für ein Bild, das Platz braucht.",
			},
			presets: {
				default: "Standard",
				phone: "Telefon",
				both: "Beides",
				flat: "Ohne Schatten",
			},
			slots: {
				browser: "Was das Browserfenster zeigt, anstelle eines Bildes.",
				phone: "Was das Telefon zeigt, anstelle eines Bildes.",
			},
		},
		dial: {
			name: "Drehregler",
			description:
				"Ein Knopf, der sich über drei Viertel eines Kreises dreht – für einen Wert, für den eine Seite wenig Platz hat: Lautstärke, Mischung, Tempo.",
			props: {
				value: "Worauf der Regler gedreht ist.",
				min: "Der Wert am unteren Ende.",
				max: "Der Wert am oberen Ende.",
				step: "Wie weit ein Schritt ihn bewegt. Null lässt ihn stufenlos drehen.",
				label: { placeholder: "Lautstärke", description: "Wofür der Regler da ist." },
				showValue: "Die Zahl neben der Beschriftung zeigen.",
				size: "Größe des Reglers.",
				disabled: "Der Regler lässt sich nicht drehen und wird von der Tastatur übersprungen.",
			},
			presets: {
				default: "Standard",
				withValue: "Mit Wert",
				steps: "In Fünferschritten",
				small: "Klein",
				disabled: "Deaktiviert",
			},
			events: {
				input: "Der Regler wird gedreht. Das Detail trägt Wert, Anteil und beide Enden.",
				change: "Der Regler wurde losgelassen. Das Detail ist dasselbe wie bei input.",
			},
		},
		"combo-box": {
			name: "Kombinationsfeld",
			description:
				"Ein Textfeld mit einer Liste darunter – zum Auswählen aus vielen, wenn Tippen schneller ist als Blättern.",
			props: {
				options: {
					placeholder: "gb=Vereinigtes Königreich, fr=Frankreich, de=Deutschland!",
					description:
						"Die Zeilen, durch Kommas getrennt oder je eine pro Zeile. Eine Zeile kann einen eigenen Wert tragen und endet auf !, wenn sie nicht wählbar ist.",
				},
				value: "Der ausgewählte Wert.",
				text: "Was im Feld steht – und erst mit der Auswahl auch das Gewählte ist.",
				label: { placeholder: "Land", description: "Wofür das Feld da ist." },
				placeholder: { placeholder: "Zum Suchen tippen", description: "Was im leeren Feld steht." },
				filter: "Wie sich die Liste beim Tippen verengt.",
				size: "Größe des Feldes.",
				quiet: "Lässt den Rahmen bis auf eine Linie darunter weg.",
				invalid: "Das Feld ist als falsch gekennzeichnet.",
				loading: "Zeigt, dass die Zeilen unterwegs sind.",
				disabled: "Das Feld lässt sich nicht benutzen und wird von der Tastatur übersprungen.",
				readOnly: "Das Feld lässt sich lesen und kopieren, aber nicht ändern.",
				open: "Die Liste ist offen.",
				active: "Auf welcher Zeile die Pfeiltasten stehen.",
			},
			presets: {
				default: "Standard",
				starts: "Nach Wortanfang",
				quiet: "Leise",
				loading: "Lädt",
				invalid: "Falsch",
			},
			events: {
				input: "Im Feld wurde getippt. Das Detail trägt den Text.",
				change: "Eine Zeile wurde gewählt. Das Detail trägt Wert, Beschriftung und Text.",
				open: "Die Liste hat sich geöffnet oder geschlossen.",
			},
		},
		"date-picker": {
			name: "Datumsauswahl",
			description:
				"Ein Feld mit einem Kalender darunter, für einen Tag oder einen Zeitraum. Tage gehen als schlichtes Datum hinein und heraus – ohne Uhrzeit und ohne Zeitzone.",
			props: {
				value: { placeholder: "2027-03-10", description: "Der gewählte Tag." },
				end: { placeholder: "2027-03-17", description: "Das andere Ende, wenn ein Zeitraum gewählt wird." },
				range: "Zwei Tage wählen statt einen.",
				month: "Welchen Monat der Kalender zeigt.",
				cursor: "Der Tag, auf dem die Pfeiltasten stehen.",
				today: "Welcher Tag heute ist. Das Tag setzt es beim Einhängen.",
				min: { placeholder: "2027-01-01", description: "Der früheste wählbare Tag." },
				max: { placeholder: "2027-12-31", description: "Der späteste wählbare Tag." },
				locale: {
					placeholder: "de-AT",
					description: "Die Sprache von Monat, Wochentagen und Feld. Leer ist die des Lesers.",
				},
				label: { placeholder: "Beginnt", description: "Wofür das Feld da ist." },
				placeholder: { placeholder: "Tag wählen", description: "Was im leeren Feld steht." },
				size: "Größe des Feldes.",
				quiet: "Lässt den Rahmen bis auf eine Linie darunter weg.",
				invalid: "Das Feld ist als falsch gekennzeichnet.",
				disabled: "Das Feld lässt sich nicht benutzen und wird von der Tastatur übersprungen.",
				readOnly: "Der Tag lässt sich lesen, aber nicht ändern.",
				open: "Der Kalender ist offen.",
			},
			presets: {
				default: "Standard",
				range: "Ein Zeitraum",
				bounded: "Innerhalb eines Monats",
				german: "Auf Deutsch",
				quiet: "Leise",
			},
			events: {
				change: "Ein Tag wurde gewählt. Das Detail trägt den Tag und bei einem Zeitraum sein Ende.",
				open: "Der Kalender hat sich geöffnet oder geschlossen.",
			},
		},
	},
	es: {
		counter: {
			name: "Contador",
			description:
				"Un número que sube hasta su valor en lugar de aparecer ya puesto, para las cifras de un panel o para el número sobre el que gira una página.",
			props: {
				value: "El número hasta el que cuenta. Si se vuelve a fijar, cuenta desde donde iba.",
				from: "El número por el que empieza, y al que vuelve cuando se cuenta de nuevo.",
				shown: "Por dónde va la cuenta. El tag lo escribe en cada fotograma.",
				duration: "Cuánto dura la cuenta, en milisegundos. Cero pone el número de una vez.",
				decimals: "Cuántos decimales se cuentan y se muestran.",
				format: "Cómo se escribe el número: llano, como dinero, como porcentaje o abreviado.",
				currency: "Qué moneda, con su código de tres letras, cuando el número es dinero.",
				locale: {
					placeholder: "es-MX",
					description: "El idioma en que se escribe el número. Vacío es el del lector.",
				},
				prefix: "Se pone delante del número.",
				suffix: "Se pone detrás del número.",
				counting: "Lo pone el contador mientras cuenta.",
			},
			presets: {
				default: "Por defecto",
				money: "Dinero",
				compact: "Abreviado",
				slow: "Lento, con palabra",
			},
			events: { complete: "La cuenta llegó a su valor. El detalle lleva el valor." },
		},
		countdown: {
			name: "Cuenta atrás",
			description:
				"Cuánto falta para un momento, unidad a unidad: los días para un lanzamiento, los minutos para el saque — o cuánto hace que ocurrió.",
			props: {
				to: {
					placeholder: "2027-01-01T00:00:00Z",
					description: "El momento al que cuenta, como fecha y hora.",
				},
				units: {
					placeholder: "days,hours,minutes,seconds",
					description:
						"Qué unidades se muestran, separadas por comas. Lo que sobra por encima de la mayor se suma a ella.",
				},
				now: "El reloj. El tag escribe aquí la hora en cada tictac.",
				interval: "Cada cuánto hace tictac, en milisegundos.",
				countUp: "Pasado el momento, seguir contando cuánto hace que fue.",
				pad: "Rellenar cada número a dos cifras.",
				labels: "Mostrar la unidad debajo de cada número.",
				locale: {
					placeholder: "es-MX",
					description: "El idioma de los nombres de las unidades. Vacío es el del lector.",
				},
				running: "El reloj corre. Apágalo para dejar los números quietos.",
			},
			presets: {
				default: "Por defecto",
				short: "Horas, minutos, segundos",
				long: "Años y meses",
				bare: "Solo números",
			},
			events: { finish: "Llegó el momento. El detalle lleva el momento contado." },
		},
		"cycle-button": {
			name: "Botón cíclico",
			description:
				"Un botón que recorre una lista corta de estados, uno por pulsación: reproducir y pausar, cuadrícula y lista, encendido y apagado.",
			props: {
				states: { placeholder: "play,pause", description: "Los estados, separados por comas." },
				icons: { placeholder: "Play,Pause", description: "El icono de cada estado, en el mismo orden." },
				labels: {
					placeholder: "Play,Pause",
					description: "Cómo se llama cada estado. Sin esto se usan sus propios nombres.",
				},
				index: "En qué estado está ahora.",
				size: "Tamaño del botón.",
				treatment: "El discreto quita el fondo hasta que el puntero pasa por encima.",
				emphasized: "Lo dibuja en el color de acento en lugar de en gris.",
				hideLabel: "Mostrar solo el icono; el nombre queda para los lectores de pantalla.",
				disabled: "El botón no se puede pulsar y el teclado lo salta.",
			},
			presets: {
				default: "Por defecto",
				play: "Reproducir y pausar",
				views: "Tres vistas",
				emphasized: "Destacado",
			},
			events: { change: "El botón avanzó. El detalle lleva el estado, su índice y su nombre." },
		},
		"device-mockup": {
			name: "Maqueta de dispositivo",
			description:
				"Una captura dentro de un dispositivo: una ventana de navegador, un teléfono o los dos, para enseñar un trabajo en una página que habla de él.",
			props: {
				kind: "En qué dispositivo se enseña la pantalla.",
				screen: { placeholder: "/images/screen.svg", description: "La imagen dentro de la ventana." },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "La imagen dentro del teléfono." },
				url: { placeholder: "simba.dev", description: "Lo que pone la barra de direcciones." },
				alt: "Qué se le dice a un lector de pantalla sobre las imágenes. Sin esto son adorno y se pasan por alto.",
				shadow: "Levanta los dispositivos de la página con una sombra.",
				wide: "Una ventana más ancha, para una captura que necesita sitio.",
			},
			presets: {
				default: "Por defecto",
				phone: "Teléfono",
				both: "Los dos",
				flat: "Sin sombra",
			},
			slots: {
				browser: "Lo que enseña la ventana, en lugar de una imagen.",
				phone: "Lo que enseña el teléfono, en lugar de una imagen.",
			},
		},
		dial: {
			name: "Mando",
			description:
				"Una rueda que gira tres cuartos de círculo, para un valor al que una página le deja poco sitio: un volumen, una mezcla, una velocidad.",
			props: {
				value: "Hasta dónde está girado el mando.",
				min: "El valor en su extremo bajo.",
				max: "El valor en su extremo alto.",
				step: "Cuánto lo mueve un paso. Cero lo deja girar sin saltos.",
				label: { placeholder: "Volumen", description: "Para qué es el mando." },
				showValue: "Mostrar el número junto a la etiqueta.",
				size: "Tamaño del mando.",
				disabled: "El mando no se puede girar y el teclado lo salta.",
			},
			presets: {
				default: "Por defecto",
				withValue: "Con su valor",
				steps: "De cinco en cinco",
				small: "Pequeño",
				disabled: "Desactivado",
			},
			events: {
				input: "El mando se está girando. El detalle lleva el valor, su fracción y los dos extremos.",
				change: "Se soltó el mando. El detalle es el mismo que el de input.",
			},
		},
		"combo-box": {
			name: "Cuadro combinado",
			description:
				"Un campo de texto con una lista debajo, para elegir entre muchos cuando escribir las primeras letras es más rápido que desplazarse.",
			props: {
				options: {
					placeholder: "gb=Reino Unido, fr=Francia, de=Alemania!",
					description:
						"Las filas, separadas por comas o una por línea. Una fila puede llevar su propio valor, y acaba en ! cuando no se puede elegir.",
				},
				value: "El valor elegido.",
				text: "Lo que hay en el campo, que no es lo elegido hasta que se elige.",
				label: { placeholder: "País", description: "Para qué es el campo." },
				placeholder: { placeholder: "Escribe para buscar", description: "Lo que dice el campo vacío." },
				filter: "Cómo se estrecha la lista al escribir.",
				size: "Tamaño del campo.",
				quiet: "Deja el borde en una sola línea debajo.",
				invalid: "El campo está marcado como erróneo.",
				loading: "Enseña que las filas vienen de camino.",
				disabled: "El campo no se puede usar y el teclado lo salta.",
				readOnly: "El campo se puede leer y copiar, pero no cambiar.",
				open: "La lista está abierta.",
				active: "En qué fila están las flechas.",
			},
			presets: {
				default: "Por defecto",
				starts: "Por el principio",
				quiet: "Discreto",
				loading: "Cargando",
				invalid: "Erróneo",
			},
			events: {
				input: "Se escribió en el campo. El detalle lleva el texto.",
				change: "Se eligió una fila. El detalle lleva el valor, su etiqueta y el texto.",
				open: "La lista se abrió o se cerró.",
			},
		},
		"date-picker": {
			name: "Selector de fecha",
			description:
				"Un campo con un calendario debajo, para un día o para un intervalo. Los días entran y salen como fechas llanas, sin hora ni zona que perder.",
			props: {
				value: { placeholder: "2027-03-10", description: "El día elegido." },
				end: { placeholder: "2027-03-17", description: "El otro extremo, cuando se elige un intervalo." },
				range: "Elegir dos días en lugar de uno.",
				month: "Qué mes enseña el calendario.",
				cursor: "El día en que están las flechas.",
				today: "Cuál es el día de hoy. El tag lo pone al montarse.",
				min: { placeholder: "2027-01-01", description: "El primer día que se puede elegir." },
				max: { placeholder: "2027-12-31", description: "El último día que se puede elegir." },
				locale: {
					placeholder: "es-MX",
					description: "El idioma del mes, los días de la semana y el campo. Vacío es el del lector.",
				},
				label: { placeholder: "Empieza", description: "Para qué es el campo." },
				placeholder: { placeholder: "Elige un día", description: "Lo que dice el campo vacío." },
				size: "Tamaño del campo.",
				quiet: "Deja el borde en una sola línea debajo.",
				invalid: "El campo está marcado como erróneo.",
				disabled: "El campo no se puede usar y el teclado lo salta.",
				readOnly: "El día se puede leer, pero no cambiar.",
				open: "El calendario está abierto.",
			},
			presets: {
				default: "Por defecto",
				range: "Un intervalo",
				bounded: "Dentro de un mes",
				german: "En alemán",
				quiet: "Discreto",
			},
			events: {
				change: "Se eligió un día. El detalle lleva el día y, en un intervalo, su otro extremo.",
				open: "El calendario se abrió o se cerró.",
			},
		},
	},
	ja: {
		counter: {
			name: "カウンター",
			description:
				"数字をいきなり表示するのではなく、その値まで数え上げます。ダッシュボードの指標や、ページの主役になる一つの数字のために。",
			props: {
				value: "数え上げる先の数。もう一度設定すると、いまの数から続けて数えます。",
				from: "数え始める数。数え直すときもここに戻ります。",
				shown: "いま数えている途中の数。タグが毎フレーム書き込みます。",
				duration: "数え上げにかける時間（ミリ秒）。0 なら一気に値になります。",
				decimals: "小数点以下を何桁数えて見せるか。",
				format: "数字の書き方。そのまま、通貨、パーセント、短縮形。",
				currency: "数字が金額のときの通貨コード（3 文字）。",
				locale: { placeholder: "ja-JP", description: "数字を書く言語。空なら読み手の言語。" },
				prefix: "数字の前に置く文字。",
				suffix: "数字の後ろに置く文字。",
				counting: "数えている間、カウンター自身が立てます。",
			},
			presets: {
				default: "既定",
				money: "金額",
				compact: "短縮形",
				slow: "ゆっくり、語つき",
			},
			events: { complete: "数え上げが値に届きました。detail に値が入ります。" },
		},
		countdown: {
			name: "カウントダウン",
			description:
				"ある時点までの残りを単位ごとに数えます。公開までの日数、キックオフまでの分、あるいは出来事からの経過時間。",
			props: {
				to: { placeholder: "2027-01-01T00:00:00Z", description: "数える先の時点（日付と時刻）。" },
				units: {
					placeholder: "days,hours,minutes,seconds",
					description: "見せる単位をコンマ区切りで。いちばん大きい単位より上の分は、その単位に繰り入れます。",
				},
				now: "時計。タグが刻みごとに現在時刻を書き込みます。",
				interval: "刻む間隔（ミリ秒）。",
				countUp: "時点を過ぎたら、どれだけ経ったかを数え続けます。",
				pad: "どの数字も 2 桁に揃えます。",
				labels: "数字の下に単位を出します。",
				locale: { placeholder: "ja-JP", description: "単位名の言語。空なら読み手の言語。" },
				running: "時計が動いています。止めると数字はそのまま。",
			},
			presets: {
				default: "既定",
				short: "時・分・秒",
				long: "年と月",
				bare: "数字だけ",
			},
			events: { finish: "時点に達しました。detail に数えていた時点が入ります。" },
		},
		"cycle-button": {
			name: "切り替えボタン",
			description: "押すたびに短い状態の並びを一つずつ進むボタン。再生と一時停止、グリッドとリスト、オンとオフ。",
			props: {
				states: { placeholder: "play,pause", description: "進んでいく状態。コンマ区切り。" },
				icons: { placeholder: "Play,Pause", description: "各状態のアイコン。同じ順番で。" },
				labels: { placeholder: "Play,Pause", description: "各状態の呼び名。なければ状態名を使います。" },
				index: "いまどの状態か。",
				size: "ボタンの大きさ。",
				treatment: "静かにすると、ポインターが乗るまで背景を描きません。",
				emphasized: "灰色ではなくアクセント色で描きます。",
				hideLabel: "アイコンだけを見せ、名前はスクリーンリーダーに残します。",
				disabled: "押せなくなり、キーボードも飛ばします。",
			},
			presets: {
				default: "既定",
				play: "再生と一時停止",
				views: "3 つの表示",
				emphasized: "強調",
			},
			events: { change: "ボタンが次に進みました。detail に状態、その番号、呼び名が入ります。" },
		},
		"device-mockup": {
			name: "デバイスモック",
			description:
				"ブラウザーの窓、スマートフォン、あるいはその両方に収めたスクリーンショット。作ったものを紹介するページのために。",
			props: {
				kind: "画面をどの機器に収めるか。",
				screen: { placeholder: "/images/screen.svg", description: "ブラウザーの窓に入れる画像。" },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "スマートフォンに入れる画像。" },
				url: { placeholder: "simba.dev", description: "アドレスバーに出す文字。" },
				alt: "画像の説明。なければ飾りとして、スクリーンリーダーからは隠します。",
				shadow: "影をつけて機器をページから浮かせます。",
				wide: "広いブラウザーの窓。余白の要る画像に。",
			},
			presets: {
				default: "既定",
				phone: "スマートフォン",
				both: "両方",
				flat: "影なし",
			},
			slots: {
				browser: "画像の代わりにブラウザーの窓に入れるもの。",
				phone: "画像の代わりにスマートフォンに入れるもの。",
			},
		},
		dial: {
			name: "ダイヤル",
			description: "4 分の 3 回転するつまみ。音量、ミックス、速度など、狭い場所で値を決めたいときに。",
			props: {
				value: "ダイヤルの向き（値）。",
				min: "下端の値。",
				max: "上端の値。",
				step: "1 段で動く量。0 なら滑らかに回ります。",
				label: { placeholder: "音量", description: "何のダイヤルか。" },
				showValue: "ラベルの横に数値を出します。",
				size: "ダイヤルの大きさ。",
				disabled: "回せなくなり、キーボードも飛ばします。",
			},
			presets: {
				default: "既定",
				withValue: "値つき",
				steps: "5 刻み",
				small: "小",
				disabled: "無効",
			},
			events: {
				input: "回している最中。detail に値、割合、両端が入ります。",
				change: "手を離しました。detail は input と同じです。",
			},
		},
		"combo-box": {
			name: "コンボボックス",
			description: "下にリストのつく入力欄。数が多く、頭文字を打つほうが早いときの選び方です。",
			props: {
				options: {
					placeholder: "gb=イギリス, fr=フランス, de=ドイツ!",
					description:
						"行をコンマ区切り、または 1 行に 1 つ。行ごとに値を持たせられ、選べない行は末尾に ! を付けます。",
				},
				value: "選ばれた値。",
				text: "入力欄の中身。選ぶまでは選択結果ではありません。",
				label: { placeholder: "国", description: "何の欄か。" },
				placeholder: { placeholder: "入力して検索", description: "空のときに出す文字。" },
				filter: "入力に合わせてリストをどう絞るか。",
				size: "欄の大きさ。",
				quiet: "枠を消して下の 1 本線だけにします。",
				invalid: "誤りとして印をつけます。",
				loading: "行を読み込み中だと示します。",
				disabled: "使えなくなり、キーボードも飛ばします。",
				readOnly: "読めてコピーもできますが、変えられません。",
				open: "リストが開いています。",
				active: "矢印キーがどの行にあるか。",
			},
			presets: {
				default: "既定",
				starts: "先頭一致",
				quiet: "静か",
				loading: "読み込み中",
				invalid: "誤り",
			},
			events: {
				input: "入力されました。detail に文字が入ります。",
				change: "行が選ばれました。detail に値、表示名、文字が入ります。",
				open: "リストが開いた、または閉じました。",
			},
		},
		"date-picker": {
			name: "日付ピッカー",
			description:
				"下にカレンダーのつく入力欄。1 日でも期間でも選べます。日付は時刻もタイムゾーンもない素の日として出入りします。",
			props: {
				value: { placeholder: "2027-03-10", description: "選ばれた日。" },
				end: { placeholder: "2027-03-17", description: "期間を選ぶときの終わりの日。" },
				range: "1 日ではなく 2 日を選びます。",
				month: "カレンダーが見せている月。",
				cursor: "矢印キーがいる日。",
				today: "今日がどの日か。タグがマウント時に入れます。",
				min: { placeholder: "2027-01-01", description: "選べるいちばん早い日。" },
				max: { placeholder: "2027-12-31", description: "選べるいちばん遅い日。" },
				locale: {
					placeholder: "ja-JP",
					description: "月名・曜日・欄の言語。空なら読み手の言語。",
				},
				label: { placeholder: "開始", description: "何の欄か。" },
				placeholder: { placeholder: "日を選ぶ", description: "空のときに出す文字。" },
				size: "欄の大きさ。",
				quiet: "枠を消して下の 1 本線だけにします。",
				invalid: "誤りとして印をつけます。",
				disabled: "使えなくなり、キーボードも飛ばします。",
				readOnly: "日は読めますが、変えられません。",
				open: "カレンダーが開いています。",
			},
			presets: {
				default: "既定",
				range: "期間",
				bounded: "1 か月のうち",
				german: "ドイツ語で",
				quiet: "静か",
			},
			events: {
				change: "日が選ばれました。detail に日と、期間ならその終わりが入ります。",
				open: "カレンダーが開いた、または閉じました。",
			},
		},
	},
	zh: {
		counter: {
			name: "计数器",
			description: "数字不是直接出现，而是一路数到它的值：适合仪表板上的指标，或一页之中唯一的主角数字。",
			props: {
				value: "数到的目标数字。再次设置时，从当前数到的位置接着数。",
				from: "起始数字，重新数时也回到这里。",
				shown: "当前数到哪里。标签每一帧都会写入。",
				duration: "数完用多久，以毫秒计。为零则直接到位。",
				decimals: "小数点后数几位、显示几位。",
				format: "数字怎么写：普通、货币、百分比或缩写。",
				currency: "当数字是金额时的货币代码（三个字母）。",
				locale: { placeholder: "zh-CN", description: "数字所用的语言。留空则用读者自己的。" },
				prefix: "放在数字前面。",
				suffix: "放在数字后面。",
				counting: "计数时由计数器自己设置。",
			},
			presets: {
				default: "默认",
				money: "金额",
				compact: "缩写",
				slow: "慢一点，带词",
			},
			events: { complete: "数到了目标值。detail 带着这个值。" },
		},
		countdown: {
			name: "倒计时",
			description: "距某个时刻还有多久，一个单位一个单位地数：发布还有几天、开场还有几分，或者某事已经过去多久。",
			props: {
				to: { placeholder: "2027-01-01T00:00:00Z", description: "数到的那个时刻（日期和时间）。" },
				units: {
					placeholder: "days,hours,minutes,seconds",
					description: "显示哪些单位，用逗号分隔。比最大单位更高的部分会并入最大单位。",
				},
				now: "时钟。标签每次跳动都把当前时间写在这里。",
				interval: "多久跳一次，以毫秒计。",
				countUp: "过了那个时刻后，继续数已经过去多久。",
				pad: "每个数字都补足两位。",
				labels: "在每个数字下面显示单位。",
				locale: { placeholder: "zh-CN", description: "单位名称所用的语言。留空则用读者自己的。" },
				running: "时钟在走。关掉它数字就停住。",
			},
			presets: {
				default: "默认",
				short: "时、分、秒",
				long: "年和月",
				bare: "只有数字",
			},
			events: { finish: "时刻到了。detail 带着所数的那个时刻。" },
		},
		"cycle-button": {
			name: "循环按钮",
			description: "每按一次就在一小串状态之间前进一步：播放与暂停、网格与列表、开与关。",
			props: {
				states: { placeholder: "play,pause", description: "依次经过的状态，用逗号分隔。" },
				icons: { placeholder: "Play,Pause", description: "每个状态的图标，顺序相同。" },
				labels: { placeholder: "Play,Pause", description: "每个状态怎么称呼。不填就用状态本身的名字。" },
				index: "现在处在哪个状态。",
				size: "按钮大小。",
				treatment: "安静样式在指针移上来之前不画背景。",
				emphasized: "用强调色而不是灰色来画。",
				hideLabel: "只显示图标，名字留给屏幕阅读器。",
				disabled: "按不动，键盘也会跳过。",
			},
			presets: {
				default: "默认",
				play: "播放与暂停",
				views: "三种视图",
				emphasized: "强调",
			},
			events: { change: "按钮前进了一步。detail 带着新状态、序号和名字。" },
		},
		"device-mockup": {
			name: "设备外框",
			description: "把截图放进设备里：浏览器窗口、手机，或两者一起，用在介绍作品的页面上。",
			props: {
				kind: "屏幕放在哪种设备里。",
				screen: { placeholder: "/images/screen.svg", description: "浏览器窗口里的图片。" },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "手机里的图片。" },
				url: { placeholder: "simba.dev", description: "地址栏里显示的内容。" },
				alt: "告诉屏幕阅读器这些图片是什么。不填就当作装饰并略过。",
				shadow: "用阴影把设备从页面上托起来。",
				wide: "更宽的浏览器窗口，给需要地方的截图。",
			},
			presets: {
				default: "默认",
				phone: "手机",
				both: "两者",
				flat: "无阴影",
			},
			slots: {
				browser: "浏览器窗口里显示的内容，用来替代图片。",
				phone: "手机里显示的内容，用来替代图片。",
			},
		},
		dial: {
			name: "旋钮",
			description: "转过四分之三圈的旋钮，适合页面上地方不多的值：音量、混合比例、速度。",
			props: {
				value: "旋钮转到哪里。",
				min: "低端的值。",
				max: "高端的值。",
				step: "一步走多远。为零则连续转动。",
				label: { placeholder: "音量", description: "这个旋钮管什么。" },
				showValue: "在标签旁边显示数值。",
				size: "旋钮大小。",
				disabled: "转不动，键盘也会跳过。",
			},
			presets: {
				default: "默认",
				withValue: "带数值",
				steps: "以五为步长",
				small: "小",
				disabled: "禁用",
			},
			events: {
				input: "正在转动。detail 带着值、比例和两端。",
				change: "松手了。detail 与 input 相同。",
			},
		},
		"combo-box": {
			name: "组合框",
			description: "下面带一张列表的输入框：选项很多时，敲几个字母比一路滚动更快。",
			props: {
				options: {
					placeholder: "gb=英国, fr=法国, de=德国!",
					description: "每一行用逗号分隔，或一行一个。行可以自带值，末尾加 ! 表示不可选。",
				},
				value: "已经选中的值。",
				text: "框里的文字；在真正选中之前，它还不是选择结果。",
				label: { placeholder: "国家", description: "这个框是做什么的。" },
				placeholder: { placeholder: "输入以搜索", description: "空框里显示的文字。" },
				filter: "边打字边怎样收窄列表。",
				size: "框的大小。",
				quiet: "去掉边框，只留下面一条线。",
				invalid: "把这个框标记为填错了。",
				loading: "表示选项还在路上。",
				disabled: "不能使用，键盘也会跳过。",
				readOnly: "可以读、可以复制，但不能改。",
				open: "列表是打开的。",
				active: "方向键停在哪一行。",
			},
			presets: {
				default: "默认",
				starts: "按开头匹配",
				quiet: "安静",
				loading: "加载中",
				invalid: "填错了",
			},
			events: {
				input: "框里输入了内容。detail 带着文字。",
				change: "选中了一行。detail 带着值、名称和文字。",
				open: "列表打开或收起。",
			},
		},
		"date-picker": {
			name: "日期选择器",
			description: "下面带日历的输入框，可选一天或一段。日期进出都是纯粹的日子，不带时间，也不带时区。",
			props: {
				value: { placeholder: "2027-03-10", description: "选中的那一天。" },
				end: { placeholder: "2027-03-17", description: "选一段时间时的另一头。" },
				range: "选两天而不是一天。",
				month: "日历正在显示哪个月。",
				cursor: "方向键停在哪一天。",
				today: "今天是哪一天。标签挂载时写入。",
				min: { placeholder: "2027-01-01", description: "可选的最早一天。" },
				max: { placeholder: "2027-12-31", description: "可选的最晚一天。" },
				locale: { placeholder: "zh-CN", description: "月份、星期和输入框所用的语言。留空则用读者自己的。" },
				label: { placeholder: "开始", description: "这个框是做什么的。" },
				placeholder: { placeholder: "选一天", description: "空框里显示的文字。" },
				size: "框的大小。",
				quiet: "去掉边框，只留下面一条线。",
				invalid: "把这个框标记为填错了。",
				disabled: "不能使用，键盘也会跳过。",
				readOnly: "日期可以读，但不能改。",
				open: "日历是打开的。",
			},
			presets: {
				default: "默认",
				range: "一段时间",
				bounded: "限定在一个月内",
				german: "德语",
				quiet: "安静",
			},
			events: {
				change: "选中了一天。detail 带着这一天，若是一段则还带另一头。",
				open: "日历打开或收起。",
			},
		},
	},
};

if (import.meta.main) {
	for (const [language, entries] of Object.entries(WORDS)) {
		const path = join(localeDir, `${language}.ts`);
		let text = readFileSync(path, "utf8");
		for (const [id, entry] of Object.entries(entries)) text = replaceEntry(text, id, render(id, entry));
		writeFileSync(path, text);
		console.log(`${language}: ${Object.keys(entries).length} components`);
	}
}
