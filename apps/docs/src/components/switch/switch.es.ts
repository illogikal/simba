// <switch> in es. Keys follow switch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Interruptor",
	description:
		"Un ajuste que surte efecto en cuanto se acciona. Úsalo cuando no hay nada que confirmar; la casilla es para una elección que un formulario enviará después.",
	props: {
		label: {
			description: "Las palabras junto al interruptor, que dicen qué activa.",
		},
		size: {
			description: "Tamaño del interruptor y de sus palabras.",
		},
		checked: {
			description: "Si está activado.",
		},
		emphasized: {
			description: "El interruptor acentuado, para un ajuste con peso.",
		},
		readOnly: {
			description:
				"Se puede leer y alcanzar pero no accionar; el puntero lo indica y el lector de pantalla lo anuncia.",
		},
		disabled: {
			description: "No se puede leer ni accionar.",
		},
		labelFirst: {
			description: "Las palabras primero y el interruptor al final, para una columna de ajustes.",
		},
		name: {
			description: "Con qué nombre lo enviaría un formulario.",
		},
		value: {
			description: "Lo que enviaría un formulario cuando está activado.",
		},
		fullWidth: {
			description: "Ocupa toda la columna en vez del ancho de sus palabras.",
		},
		helpText: {
			description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
		},
	},
	presets: {
		default: "Predeterminado",
		on: "Activado",
		settingsRow: "Una fila de ajustes",
		readOnly: "Solo lectura",
		disabled: "Deshabilitado",
	},
	events: {
		change: "Se accionó, con si ahora está activado y el valor que lleva.",
	},
};
