// <search> in es. Keys follow search.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Búsqueda",
	description:
		"Un campo con una lupa y una cruz para vaciarlo. Puede ofrecer sugerencias mientras se escribe y guardar lo ya buscado como fichas.",
	props: {
		ariaLabel: {
			description:
				"Cómo se llama el campo cuando no hay etiqueta visible; se lee como su nombre, por ejemplo en una barra de herramientas.",
		},
		clearable: {
			description: "Dibuja la cruz que vacía la búsqueda.",
		},
		value: {
			description: "Lo que hay en el campo.",
		},
		placeholder: {
			description: "Las palabras grises del campo vacío.",
		},
		defaultValue: {
			description: "A qué recurre una búsqueda sin texto; se muestra donde iría el marcador cuando no hay ninguno.",
		},
		label: {
			description: "Para qué es el campo, escrito encima.",
		},
		size: {
			description: "Tamaño del campo, de su lupa y de su cruz.",
		},
		quiet: {
			description: "Sin borde hasta que se pasa el puntero o recibe el teclado.",
		},
		disabled: {
			description: "El campo no se puede leer ni escribir.",
		},
		readOnly: {
			description: "El campo se puede leer pero no escribir.",
		},
		loading: {
			description: "Ya hay una búsqueda en marcha: la cruz es un indicador hasta que vuelva.",
		},
		fullWidth: {
			description: "El campo ocupa todo el ancho disponible.",
		},
		fullHeight: {
			description: "Campo más alto con una lupa más grande, para una búsqueda que es el centro de la página.",
		},
		name: {
			description: "Con qué nombre enviaría el texto un formulario.",
		},
		inputType: {
			description: "Qué admite el campo: uno de fecha abre un calendario; uno numérico, un teclado numérico.",
		},
		validation: {
			description: "Si lo que hay en el campo es válido, inválido o aún sin juzgar.",
		},
		helpText: {
			description: "Las palabras bajo el campo: lo que se espera.",
		},
		errorText: {
			description: "Las palabras bajo el campo mientras es inválido, en lugar del texto de ayuda.",
		},
		tags: {
			description: "Lo ya buscado, como fichas en el campo: una por línea o separadas por comas.",
		},
		tagsRemovable: {
			description: "Cada ficha lleva una cruz que la quita.",
		},
		tagsReorderable: {
			description: "Las fichas se pueden arrastrar a otro orden, para búsquedas donde el orden es la consulta.",
		},
		collects: {
			description: "Una fila elegida de la lista se convierte en ficha en vez de llenar el campo.",
		},
		suggestions: {
			description:
				"Lo que se puede buscar: uno por línea o separados por comas. Escribir lo reduce, buscando en cualquier parte de la palabra y no solo al principio.",
		},
		external: {
			description:
				"La página filtra las sugerencias por su cuenta: llegan ya filtradas y la lista se muestra tal cual.",
		},
		suggestionsLoading: {
			description: "Las sugerencias vienen en camino: la lista dice que espera en vez de que no hay nada.",
		},
		open: {
			description: "La lista bajo el campo está desplegada.",
		},
		highlighted: {
			description: "En qué fila de la lista está el teclado.",
		},
		limit: {
			description: "Cuántas filas se ofrecen como mucho a la vez.",
		},
	},
	presets: {
		default: "Predeterminado",
		suggestions: "Con sugerencias",
		collecting: "Reuniendo fichas",
		loading: "Buscando",
		waiting: "Esperando sugerencias",
		quiet: "Discreto",
		fullHeight: "Altura completa",
		invalid: "Inválido",
		disabled: "Deshabilitado",
	},
	events: {
		input: "Se escribió en el campo, con lo que hay ahora.",
		search: "Se pulsó Intro sin fila que tomar, así que el texto es la búsqueda.",
		select: "Se tomó una fila de la lista.",
		clear: "La cruz vació el campo.",
		tags: "Se añadió, quitó o movió una ficha, con toda la fila tal como queda.",
		open: "La lista se abrió o se cerró.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
