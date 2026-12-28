// <text-field> in es. Keys follow text-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Campo de texto",
	description:
		"Una línea de escritura, con su nombre encima o al lado y la ayuda debajo. El campo dice qué clase de escritura admite, y eso decide el teclado que ofrece un móvil y lo que el navegador puede rellenar.",
	props: {
		clearable: {
			description: "Dibuja al final del campo una cruz que lo vacía.",
		},
		clearLabel: {
			description: 'Cómo se llama esa cruz para quien no puede verla. Vacío, se llama "Clear the writing".',
		},
		label: {
			description: "El nombre del campo, que se lee junto a él.",
		},
		ariaLabel: {
			description:
				"Cómo se llama el campo cuando no muestra etiqueta: se lee en su lugar, nunca se dibuja. Sin ella, un lector de pantalla oye «Campo de texto».",
		},
		placeholder: {
			description:
				"Palabras grises en el campo vacío. Desaparecen al escribir, así que lo que siga haciendo falta va en el nombre o en la ayuda.",
		},
		value: {
			description: "Lo que contiene el campo.",
		},
		type: {
			description: "Qué clase de escritura admite.",
		},
		size: {
			description: "Tamaño del campo.",
		},
		quiet: {
			description: "Lo dibuja como una sola línea en vez de una caja.",
		},
		sideLabel: {
			description: "Pone el nombre al lado del campo en vez de encima.",
		},
		fullWidth: {
			description: "Ocupa todo el ancho disponible.",
		},
		validation: {
			description: "Si lo que contiene se ha comprobado y cómo salió.",
		},
		helpText: {
			description: "Palabras bajo el campo que dicen qué se espera.",
		},
		errorText: {
			description: "Palabras bajo el campo mientras lo que contiene está mal, en lugar de la ayuda.",
		},
		maxLength: {
			description: "El máximo de caracteres que admite. 0 es sin límite.",
		},
		showCount: {
			description: "Muestra cuánto queda del límite, al final de la fila del nombre.",
		},
		required: {
			description: "Lo marca como obligatorio.",
		},
		readOnly: {
			description: "Muestra lo que contiene pero no admite escritura.",
		},
		disabled: {
			description: "Lo atenúa y no admite escritura.",
		},
		name: {
			description: "Con qué nombre lo envía un formulario.",
		},
		autoComplete: {
			description: "Lo que el navegador puede rellenar aquí.",
		},
		pattern: {
			description: "El patrón con el que un formulario comprueba la escritura.",
		},
	},
	presets: {
		default: "Predeterminado",
		help: "Con recuento y ayuda",
		invalid: "Comprobado y mal",
		valid: "Comprobado y bien",
		quiet: "Discreto",
		sideLabel: "Nombre al lado",
		readOnly: "Solo lectura",
		disabled: "Desactivado",
	},
	events: {
		input: "En cada pulsación, con lo que el campo contiene ahora.",
		change: "Cuando se deja de escribir, con lo que contiene el campo.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
