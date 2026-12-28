// <picker> in es. Keys follow picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Selector",
	description:
		"Un botón que indica lo elegido y abre una lista con el resto: un select con las filas y marcas de Spectrum. Como campo o como botón de selector, con una respuesta o con varias.",
	props: {
		options: {
			description:
				"Las filas entre las que elegir: una por línea o separadas por comas, `value=Label` cuando el valor difiere de las palabras, terminando en `!` para una fila que no se puede elegir.",
		},
		value: {
			description: "El valor de la fila elegida, en la forma simple.",
		},
		values: {
			description:
				"Los valores de las filas elegidas, separados por comas, en la forma múltiple. `value` se deja intacto, así una página puede pasar de una forma a otra sin perder ninguna.",
		},
		multiple: {
			description: "Se pueden elegir varias filas. La lista permanece abierta mientras tanto.",
		},
		selectedWord: {
			description:
				'La palabra tras el número cuando hay más de una fila elegida: "3 seleccionados", "3 platos". Una sola fila muestra sus propias palabras.',
		},
		allSelector: {
			description:
				'Una fila por encima del resto que significa todas: el "sin filtro" de un filtro. Elegirla anula las demás.',
		},
		allSelectorText: {
			description: "Lo que dice esa fila, y lo que dice el botón mientras no hay nada más elegido.",
		},
		label: {
			description: "Cómo se llama el selector, encima del botón o al lado.",
		},
		placeholder: {
			description: "Lo que dice el botón sin nada elegido y sin fila de todas.",
		},
		size: {
			description: "Tamaño del botón y de sus filas.",
		},
		asButton: {
			description:
				"Dibujado como el botón de selector de Spectrum con esta lista debajo, en vez de como campo propio: la forma para una barra de herramientas o el final de un campo ajeno.",
		},
		buttonRounded: {
			description: "La forma de botón con esquinas redondeadas por todos lados, sin unirse a nada.",
		},
		direction: {
			description: "A qué borde de un campo se une la forma de botón.",
		},
		iconOnly: {
			description: "La forma de botón sin palabra alguna, solo la marca.",
		},
		icon: {
			description:
				"La marca del botón. Vacío es el chevron de todo selector; cualquier otro valor es el nombre de un icono de flujo de trabajo.",
		},
		fullWidth: {
			description: "Tan ancho como aquello que lo contiene.",
		},
		sideLabel: {
			description: "La etiqueta al lado del botón en vez de encima.",
		},
		quiet: {
			description: "Sin borde ni fondo hasta que el puntero pasa por encima.",
		},
		loading: {
			description:
				"Las filas están en camino: un indicador en lugar del chevron, y la lista no se abrirá hasta que lleguen.",
		},
		open: {
			description: "Si la lista está desplegada.",
		},
		disabled: {
			description: "No se puede abrir ni elegir.",
		},
		readOnly: {
			description: "Muestra lo elegido y no se abre.",
		},
		validation: {
			description:
				"Si la página considera la respuesta buena o mala. Dibuja la marca de Spectrum y lo comunica al lector de pantalla.",
		},
		helpText: {
			description: "Las palabras bajo el campo: lo que se espera.",
		},
		errorText: {
			description: "Las palabras bajo el campo mientras no es válido, en lugar del texto de ayuda.",
		},
	},
	presets: {
		default: "Predeterminado",
		picked: "Algo elegido",
		multiple: "Varias a la vez",
		allSelector: "Con fila de todas",
		asButton: "Como botón de selector",
		iconOnly: "Solo la marca",
		loading: "Filas en camino",
		quiet: "Discreto",
		invalid: "No válido",
	},
	events: {
		change: "Se eligió una fila, con el valor, todos los valores elegidos y las palabras que ahora muestra el botón.",
		open: "La lista se abrió o se cerró.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
