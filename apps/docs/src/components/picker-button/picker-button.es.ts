// <picker-button> in es. Keys follow picker-button.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Botón de selector",
	description:
		"El botoncito al final de un campo que abre aquello entre lo que el campo elige: la lista de un combo, el calendario de un selector de fecha, el menú de un selector.",
	props: {
		size: {
			description: "Tamaño del botón, a juego con el campo al que se une.",
		},
		position: {
			description:
				"A qué borde de un campo se une. Independiente es el botón solo, con esquinas redondeadas por todos lados.",
		},
		icon: {
			description:
				"La marca que lleva: chevron o calendar, ambas dibujadas por el componente, o el nombre de un icono de flujo de trabajo que cargar.",
		},
		label: {
			description:
				"Palabras junto a la marca, para un botón que es un selector por sí mismo y no el final de un campo.",
		},
		quiet: {
			description: "Sin borde ni fondo hasta que el puntero pasa por encima.",
		},
		rounded: {
			description: "Esquinas redondeadas por todos lados, para un botón que no se une a nada.",
		},
		open: {
			description: "Si lo que abre está desplegado. Dibuja el estado pulsado.",
		},
		invalid: {
			description: "El campo al que pertenece tiene algo mal.",
		},
		disabled: {
			description: "No se puede pulsar.",
		},
		focusable: {
			description:
				"El botón recibe el teclado. Desactivado dentro de un campo, donde lo recibe el campo y las flechas abren la lista.",
		},
	},
	presets: {
		default: "Predeterminado",
		calendar: "Marca de calendario",
		withLabel: "Con palabras",
		quietOpen: "Discreto, abierto",
	},
	events: {
		click: "Se pulsó el botón.",
	},
};
