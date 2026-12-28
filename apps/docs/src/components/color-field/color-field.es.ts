// <color-field> in es. Keys follow color-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Campo de color",
	description:
		"Un campo de texto con un color y una muestra al final que abre un selector. Se acepta todo lo que el navegador lee — hex, nombre, rgb — y se devuelve siempre de una forma.",
	props: {
		clearable: {
			description: "Dibuja la cruz que vacía el campo.",
		},
		value: {
			description: "El color. Se escribe en el formato elegido en cuanto se lee como color y se deja el campo.",
		},
		label: {
			description: "Las palabras sobre el campo.",
		},
		placeholder: {
			description: "El texto fantasma dentro del campo, antes de escribir nada.",
		},
		size: {
			description: "El tamaño del campo.",
		},
		quiet: {
			description: "Lo dibuja con una línea debajo en vez de un recuadro.",
		},
		sideLabel: {
			description: "Pone la etiqueta al lado del campo en vez de encima.",
		},
		fullWidth: {
			description: "Deja que el campo ocupe todo el ancho disponible.",
		},
		disabled: {
			description: "El campo no admite nada y el teclado lo salta.",
		},
		readOnly: {
			description: "El color se puede leer y copiar, pero no cambiar.",
		},
		required: {
			description: "Hay que rellenarlo antes de enviar un formulario.",
		},
		validation: {
			description: "Lo que la página dice del color. Lo que no es un color está mal de todos modos.",
		},
		helpText: {
			description: "La línea bajo el campo.",
		},
		errorText: {
			description: "La línea bajo el campo cuando el color está mal, en lugar de la ayuda.",
		},
		name: {
			description: "Cómo se llama el campo al enviarlo con un formulario.",
		},
		colorSpace: {
			description: "En qué espacio trabaja el selector y se escribe el valor.",
		},
		format: {
			description: "La forma en que se escribe el color: hex, rgb, hsl u oklch.",
		},
		alpha: {
			description: "Permite que el color sea translúcido y da al selector un control de alfa.",
		},
		spacePicker: {
			description: "Permite cambiar el espacio de color desde el selector.",
		},
		mode: {
			description: "Para qué sirve el campo: un color entero, solo un tono o solo una opacidad.",
		},
		variables: {
			description:
				"Permite que una variable CSS haga de color: se conserva tal como se escribió y se muestra como se resuelve.",
		},
		placeholderColor: {
			description: "Un color que se muestra en la muestra mientras el campo está vacío. Nunca se escribe.",
		},
		resolved: {
			description: "El color que da la variable del campo en esta página. Se calcula, no se establece.",
		},
		chain: {
			description: "Las variables por las que pasa la del campo, en orden. Se calcula, no se establece.",
		},
		palette: {
			description: "Colores ofrecidos antes del área, uno por línea o separados por comas.",
		},
		open: {
			description: "Si el selector está abierto.",
		},
		variant: {
			description:
				"Cómo elige el tono el selector: un control deslizante bajo el cuadrado (area) o un anillo a su alrededor (wheel).",
		},
		eyedropper: {
			description:
				"Un botón en el selector que toma un color de cualquier parte de la pantalla. Solo aparece donde el navegador lo admite (Chrome y Edge).",
		},
		recent: {
			description:
				"Recordar los colores elegidos aquí y volver a ofrecerlos, el más reciente primero. Solo en memoria.",
		},
		recentColors: {
			description: "Los colores recordados, el más reciente primero. Una página puede rellenarlo para conservarlos.",
		},
	},
	events: {
		change: "El color quedó fijado: escrito y terminado, o elegido.",
		input: "El color mientras un control sigue moviéndose o aún se está escribiendo.",
		open: "El selector se abrió o se cerró.",
	},
	presets: {
		hue: "Solo tono",
		opacity: "Solo opacidad",
		default: "Por defecto",
		named: "Un color por su nombre",
		palette: "Con colores a mano",
		alpha: "Translúcido",
		oklch: "En OKLCH",
		invalid: "No es un color",
		sideLabel: "Etiqueta al lado",
		disabled: "Desactivado",
		wheel: "Un anillo para el tono",
		recent: "Colores recientes",
	},
};
