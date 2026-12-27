// <progress-bar> in es. Keys follow progress-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Barra de progreso",
	description:
		"Cuánto se ha avanzado en una tarea. Sin valor es la barra deslizante, para una tarea de duración aún desconocida.",
	props: {
		ownColor: {
			description: "Un color propio de la página para el relleno, en lugar del azul predeterminado.",
		},
		value: {
			description: "Cuánto se lleva hecho, entre min y max. Si se omite, la barra se desliza en vez de llenarse.",
		},
		min: {
			description: "El número en el que empieza la pista.",
		},
		max: {
			description: "El número en el que termina la pista.",
		},
		label: {
			description: "De qué va la tarea. Una barra sin etiqueta no se puede leer.",
		},
		size: {
			description: "Altura de la pista y tamaño de las palabras.",
		},
		indeterminate: {
			description: "La barra deslizante, aunque se haya dado un valor.",
		},
		showValue: {
			description: "Dibuja el avance al final de la línea de la etiqueta.",
		},
		valueLabel: {
			description: "Las palabras para el valor, cuando un porcentaje no expresa lo que el número significa.",
		},
		sideLabel: {
			description: "La etiqueta al lado de la barra en vez de encima.",
		},
		staticWhite: {
			description: "Blanco diga lo que diga el tema, para una barra sobre una imagen o un panel de color.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		default: "Predeterminado",
		indeterminate: "Aún sin valor",
		sideLabel: "Etiqueta al lado",
		ownWords: "Palabras propias",
		large: "Grande",
	},
	slots: {
		default: "Palabras para la etiqueta, en lugar de la propiedad `label`.",
	},
};
