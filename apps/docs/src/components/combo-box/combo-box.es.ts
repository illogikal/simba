// <combo-box> in es. Keys follow combo-box.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Cuadro combinado",
	description:
		"Un campo de texto con una lista debajo, para elegir entre muchos cuando escribir las primeras letras es más rápido que desplazarse.",
	props: {
		name: {
			description: "El nombre del campo, para que un envío de formulario normal lleve el valor.",
		},
		autoComplete: {
			description: "El token de autorrelleno, para que el navegador pueda poner un valor guardado.",
		},
		sideLabel: {
			description: "La etiqueta al lado del campo en vez de encima.",
		},
		options: {
			placeholder: "gb=Reino Unido, fr=Francia, de=Alemania!",
			description:
				"Las filas, separadas por comas o una por línea. Una fila puede llevar su propio valor, y acaba en ! cuando no se puede elegir.",
		},
		value: {
			description: "El valor elegido.",
		},
		text: {
			description: "Lo que hay en el campo, que no es lo elegido hasta que se elige.",
		},
		label: {
			placeholder: "País",
			description: "Para qué es el campo.",
		},
		placeholder: {
			placeholder: "Escribe para buscar",
			description: "Lo que dice el campo vacío.",
		},
		filter: {
			description: "Cómo se estrecha la lista al escribir.",
		},
		size: {
			description: "Tamaño del campo.",
		},
		quiet: {
			description: "Deja el borde en una sola línea debajo.",
		},
		loading: {
			description: "Enseña que las filas vienen de camino.",
		},
		disabled: {
			description: "El campo no se puede usar y el teclado lo salta.",
		},
		readOnly: {
			description: "El campo se puede leer y copiar, pero no cambiar.",
		},
		open: {
			description: "La lista está abierta.",
		},
		active: {
			description: "En qué fila están las flechas.",
		},
		validation: {
			description: "Si lo que hay en el campo se ha comprobado, y cómo salió.",
		},
		fullWidth: {
			description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho.",
		},
		multiple: {
			description: "Elegir más de uno. La lista sigue abierta mientras se marcan filas, y el campo dice cuántas van.",
		},
		values: {
			placeholder: "fr,jp",
			description: "Todo lo elegido, como lista de valores separados por comas.",
		},
		selectedWord: {
			description: "La palabra que sigue al número cuando hay varias filas elegidas («3 seleccionados»).",
		},
		helpText: {
			description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
		},
		errorText: {
			description: "Lo que se pone ahí mientras el valor no es válido.",
		},
		optionIcon: {
			description:
				"Un icono para cada fila, antes de su etiqueta: el nombre del icono, donde {value} es el valor de la fila. {value} solo cuando los valores son nombres de iconos; flags:{value} para países por código. El campo también muestra el icono de la fila elegida.",
		},
		icon: {
			description:
				"El nombre de un icono, dibujado dentro del campo antes del texto, como un campo de búsqueda dibuja su lupa: lo que contiene el campo, de un vistazo. No se anuncia.",
		},
	},
	presets: {
		sideLabel: "Etiqueta al lado",
		default: "Por defecto",
		starts: "Por el principio",
		quiet: "Discreto",
		loading: "Cargando",
		invalid: "Erróneo",
		valid: "Comprobado y correcto",
		multiple: "Varios a la vez",
		withIcon: "Con un icono dentro",
		rowIcons: "Una bandera en cada fila",
	},
	events: {
		input: "Se escribió en el campo. El detalle lleva el texto.",
		change: "Se eligió una fila. El detalle lleva el valor, su etiqueta y el texto.",
		open: "La lista se abrió o se cerró.",
	},
	slots: {
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
