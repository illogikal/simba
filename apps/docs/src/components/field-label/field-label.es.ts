// <field-label> in es. Keys follow field-label.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Etiqueta de campo",
	description:
		"El texto pequeño que nombra un campo, con el asterisco que lo marca como obligatorio. Representa un <label> cuando se le da un campo que etiquetar y un <span> cuando es texto suelto, como el recuento de una barra de acciones.",
	props: {
		label: {
			description: "El texto. Los hijos lo sustituyen, para una etiqueta que necesite más que una cadena.",
		},
		forId: {
			description: "El id del control de formulario que etiqueta. Con uno es un `<label for>`; sin él, un `<span>`.",
		},
		size: {
			description: "Tamaño del texto, acorde con el campo que nombra.",
		},
		side: {
			description: "Coloca la etiqueta junto al campo en lugar de encima, alineada a la izquierda o a la derecha.",
		},
		required: {
			description: "Muestra el asterisco. Marca también el campo como obligatorio: esto solo es la señal.",
		},
		disabled: {
			description: "Atenúa la etiqueta, para un campo fuera de uso.",
		},
	},
	presets: {
		default: "Predeterminado",
		required: "Obligatorio",
		beside: "Junto al campo",
		standing: "Texto suelto",
		disabled: "Deshabilitado",
	},
	slots: {
		default: "El contenido de la etiqueta, en lugar del texto.",
		contextualHelp:
			"Una ContextualHelp (la ⓘ) que aparece tras la etiqueta, fuera de ella, para que su botón no se lea como parte del nombre del campo.",
	},
};
