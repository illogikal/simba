// <rating> in es. Keys follow rating.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Valoración",
	description:
		'Una fila de estrellas, algunas rellenas. Es un control deslizante y no un conjunto de botones: quien usa lector de pantalla oye "3 de 5" y las flechas funcionan como en cualquier otro sitio.',
	props: {
		value: {
			description: "Cuántas estrellas están rellenas.",
		},
		max: {
			description: "Cuántas estrellas hay.",
		},
		label: {
			description: "Qué se está valorando. Sin etiqueta es una fila de estrellas sin contexto.",
		},
		emphasized: {
			description: "La estrella acentuada que Spectrum usa cuando la valoración pesa.",
		},
		readOnly: {
			description: "Visible, leída y no modificable. A diferencia de deshabilitada, sigue en el orden de tabulación.",
		},
		disabled: {
			description: "No se puede valorar.",
		},
		name: {
			description: "El nombre con el que un formulario enviaría el valor.",
		},
	},
	presets: {
		default: "Predeterminado",
		emphasized: "Acentuado",
		readOnly: "Solo lectura",
		outOfTen: "Sobre diez",
		disabled: "Deshabilitado",
	},
	events: {
		change: "La valoración cambió, con su nuevo valor.",
	},
};
