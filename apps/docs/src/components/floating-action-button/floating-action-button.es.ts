// <floating-action-button> in es. Keys follow floating-action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón de acción flotante",
	description:
		"El botón redondo sobre la página, para lo único a lo que suele estar: escribir un mensaje, añadir un registro, iniciar una llamada.",
	props: {
		variant: {
			description: "Lo fuerte que suena el botón.",
		},
		icon: {
			description: "Qué icono lleva.",
		},
		label: {
			description: "Qué hace el botón, para quien no pueda ver el icono.",
		},
		disabled: {
			description: "El botón no se puede pulsar y el teclado lo salta.",
		},
		size: {
			description: "Tamaño del botón y del icono que lleva.",
		},
	},
	presets: {
		default: "Por defecto",
		secondary: "Secundario",
		disabled: "Desactivado",
		danger: "Peligro",
		light: "Sobre una imagen",
		large: "Grande",
		small: "Pequeño",
	},
	events: {
		click: "Se pulsó el botón.",
	},
};
