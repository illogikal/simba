// <card> in es. Keys follow card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tarjeta",
	description:
		"Algo de una página — un archivo, un proyecto, una persona — con su imagen, su nombre y una línea o dos sobre ello.",
	props: {
		title: {
			description: "El nombre de la tarjeta, su primera línea.",
		},
		subtitle: {
			description: "Una segunda línea debajo: un tipo, un tamaño, una fecha.",
		},
		description: {
			description: "Una línea o dos sobre lo que representa la tarjeta.",
		},
		coverPhoto: {
			description: "La imagen de arriba, o la del lado cuando la tarjeta está tumbada.",
		},
		footer: {
			description: "La letra pequeña bajo el cuerpo. Spectrum la omite en una tarjeta tumbada.",
		},
		quiet: {
			description: "Sin borde, para una cuadrícula de tarjetas en una página que ya es una superficie.",
		},
		orientation: {
			description: "De pie, con la imagen sobre las palabras, o tumbada con la imagen al lado.",
		},
		selectable: {
			description: "La tarjeta se puede elegir: responde al clic y a Intro, y dice qué es.",
		},
		selected: {
			description: "La tarjeta está elegida.",
		},
		dropTarget: {
			description: "Se está arrastrando algo sobre la tarjeta.",
		},
		href: {
			description:
				"Adónde lleva la tarjeta. Toda la tarjeta pasa a ser un enlace cuyo nombre es el título; una tarjeta seleccionable no lo usa.",
		},
		headingLevel: {
			description:
				"Convierte el título en un encabezado de este nivel, del 2 al 6, para que las tarjetas entren en el esquema de la página. 0 lo deja como texto.",
		},
	},
	presets: {
		default: "Predeterminado",
		quiet: "Discreta",
		horizontal: "Tumbada",
		selectable: "Elegida",
		link: "Un enlace",
	},
	slots: {
		preview: "La imagen, en lugar de una foto de portada.",
		actions: "Botones junto al título.",
		default: "Lo demás, bajo el cuerpo.",
	},
};
