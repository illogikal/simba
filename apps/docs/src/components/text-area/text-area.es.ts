// <text-area> in es. Keys follow text-area.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Área de texto",
	description:
		"Varias líneas de escritura, con su nombre encima o al lado y la ayuda debajo. Se puede arrastrar para agrandarla, o puede crecer con la escritura, midiéndose a sí misma tras cada pulsación.",
	props: {
		clearable: {
			description: "Dibuja en la esquina superior una cruz que vacía el área. Desactivado por omisión.",
		},
		label: {
			description: "El nombre del área, que se lee junto a ella.",
		},
		placeholder: {
			description: "Palabras grises en el área vacía. Desaparecen al escribir.",
		},
		value: {
			description: "Lo que contiene el área.",
		},
		size: {
			description: "Tamaño del área.",
		},
		rows: {
			description: "Con cuántas líneas se dibuja antes de escribir en ella. 0 lo deja a la altura mínima de Spectrum.",
		},
		grows: {
			description: "Crece con la escritura en vez de desplazarse dentro de una altura fija.",
		},
		resize: {
			description:
				"Hacia dónde puede arrastrarse para agrandarla. Un área que crece, y una discreta, nunca se arrastran.",
		},
		quiet: {
			description: "La dibuja como una sola línea en vez de una caja.",
		},
		sideLabel: {
			description: "Pone el nombre al lado del área en vez de encima.",
		},
		fullWidth: {
			description: "Ocupa todo el ancho disponible.",
		},
		validation: {
			description: "Si lo que contiene se ha comprobado y cómo salió.",
		},
		helpText: {
			description: "Palabras bajo el área que dicen qué se espera.",
		},
		errorText: {
			description: "Palabras bajo el área mientras lo que contiene está mal, en lugar de la ayuda.",
		},
		maxLength: {
			description: "El máximo de caracteres que admite. 0 es sin límite.",
		},
		showCount: {
			description: "Muestra cuánto queda del límite, al final de la fila del nombre.",
		},
		required: {
			description: "La marca como obligatoria.",
		},
		readOnly: {
			description: "Muestra lo que contiene pero no admite escritura.",
		},
		disabled: {
			description: "La atenúa y no admite escritura.",
		},
		name: {
			description: "Con qué nombre la envía un formulario.",
		},
	},
	presets: {
		default: "Predeterminado",
		counted: "Con recuento",
		grows: "Crece con la escritura",
		invalid: "Comprobado y mal",
		quiet: "Discreta",
		fixed: "Altura fija",
		readOnly: "Solo lectura",
		disabled: "Desactivada",
	},
	events: {
		input: "En cada pulsación, con lo que el área contiene ahora.",
		change: "Cuando se deja de escribir, con lo que contiene el área.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
