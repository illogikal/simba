// <swatch-group> in es. Keys follow swatch-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de muestras",
	description:
		"Varias muestras en una cuadrícula, que pasan a la línea siguiente cuando se quedan sin sitio. El grupo es una sola parada de tabulación y las flechas se mueven entre las muestras.",
	props: {
		colors: {
			description: "Los colores, uno por línea o separados por comas, en cualquier forma que acepte CSS.",
		},
		label: {
			description: "De qué es el grupo; se lee junto a él.",
		},
		size: {
			description: "Tamaño de todas las muestras del grupo.",
		},
		density: {
			description:
				"Cuánto sitio hay entre ellas. Una cuadrícula apretada se lee como una superficie de color; una suelta, como cosas distintas que elegir.",
		},
		selection: {
			description: "Si los colores se pueden elegir, y cuántos a la vez.",
		},
		selected: {
			description: "Qué colores están elegidos, con los mismos nombres que en colors.",
		},
		border: {
			description: "El contorno con el que se dibuja cada muestra del grupo.",
		},
		rounding: {
			description: "Cuánto se redondean las esquinas de cada muestra.",
		},
		disabled: {
			description: "Atenúa todo el grupo.",
		},
		active: {
			description: "En qué muestra están las flechas.",
		},
	},
	presets: {
		default: "Predeterminado",
		picked: "Una elegida",
		compact: "Muy juntas",
		multiple: "Varios",
		round: "Totalmente redondas",
		disabled: "Desactivado",
	},
	slots: {
		default: "Hijos `<Swatch>`, en lugar de los colores de colors.",
	},
	events: {
		change: "Al elegir o desmarcar un color, con todo lo elegido ahora.",
	},
};
