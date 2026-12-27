// <cycle-button> in es. Keys follow cycle-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón cíclico",
	description:
		"Un botón que recorre una lista corta de estados, uno por pulsación: reproducir y pausar, cuadrícula y lista, encendido y apagado.",
	props: {
		states: {
			placeholder: "play,pause",
			description: "Los estados, separados por comas.",
		},
		icons: {
			placeholder: "Play,Pause",
			description: "El icono de cada estado, en el mismo orden.",
		},
		labels: {
			placeholder: "Play,Pause",
			description: "Cómo se llama cada estado. Sin esto se usan sus propios nombres.",
		},
		index: {
			description: "En qué estado está ahora.",
		},
		size: {
			description: "Tamaño del botón.",
		},
		quiet: {
			description: "Quita el fondo hasta que se pasa por encima del botón. Activado por defecto.",
		},
		emphasized: {
			description: "Lo dibuja en el color de acento en lugar de en gris.",
		},
		hideLabel: {
			description: "Mostrar solo el icono; el nombre queda para los lectores de pantalla.",
		},
		disabled: {
			description: "El botón no se puede pulsar y el teclado lo salta.",
		},
		indeterminate: {
			description:
				"Ningún estado: la raya que lleva un botón cuando lo que cambia está a medias. La siguiente pulsación lo asienta.",
		},
		variant: {
			description:
				"Coloreado lee los estados como una opinión: verde en el primero, rojo en el último, amarillo mientras está a medias. Un botón discreto lo lleva en el icono y el texto.",
		},
	},
	presets: {
		default: "Por defecto",
		play: "Reproducir y pausar",
		views: "Tres vistas",
		emphasized: "Destacado",
		colored: "Coloreado según el estado",
		coloredQuiet: "Coloreado, discreto, con etiquetas",
		mixed: "A medias",
	},
	events: {
		change: "El botón avanzó. El detalle lleva el estado, su índice y su nombre.",
	},
};
