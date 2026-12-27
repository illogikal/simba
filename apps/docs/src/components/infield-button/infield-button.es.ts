// <infield-button> in es. Keys follow infield-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón en el campo",
	description:
		"El botón pegado al extremo de un campo: la flecha que abre una lista, las dos mitades de un contador, el ojo que muestra una contraseña.",
	props: {
		icon: {
			description: "Qué icono de flujo dibuja.",
		},
		label: {
			description: "Qué hace, para quien no ve el icono.",
		},
		position: {
			description:
				"A qué borde del campo se une: ese borde queda recto. Arriba y abajo son las dos mitades de un contador; por su cuenta mantiene las cuatro esquinas redondeadas.",
		},
		size: {
			description: "Tamaño del botón, a juego con el campo.",
		},
		quiet: {
			description: "Quitar el fondo y la unión, dejando el icono sobre el campo.",
		},
		controls: {
			description: "El id del campo al que pertenece, para el lector de pantalla.",
			placeholder: "el id del campo sobre el que se apoya",
		},
		disabled: {
			description: "Apagado: ni puntero, ni teclado, ni pulsación.",
		},
	},
	presets: {
		standalone: "Por su cuenta",
		onTheLeft: "A la izquierda",
		default: "Por defecto",
		stepperUp: "Media mitad de contador",
		quiet: "Discreto",
		large: "Grande",
		disabled: "Desactivado",
	},
	events: {
		click: "Se ha pulsado el botón.",
	},
};
