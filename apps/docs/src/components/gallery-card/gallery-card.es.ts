// <gallery-card> in es. Keys follow gallery-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tarjeta de galería",
	description: "Una tarjeta hecha sobre todo de su imagen, para un muro de ellas: fotografías, plantillas, portadas.",
	props: {
		title: {
			description: "El nombre de la tarjeta, bajo la imagen.",
		},
		subtitle: {
			description: "Una segunda línea bajo el nombre.",
		},
		description: {
			description: "Una línea o dos sobre lo que muestra la imagen.",
		},
		coverPhoto: {
			description: "La imagen de la que se compone la tarjeta.",
		},
		ratio: {
			description: "Cuánto mide de alto la imagen frente a su ancho, como proporción CSS.",
		},
		selection: {
			description: "Cómo se muestra la elección: una marca en la esquina, un número de orden, un tinte o nada.",
		},
		selected: {
			description: "La tarjeta está elegida.",
		},
		order: {
			description: "Qué lugar ocupa la tarjeta en el orden de elección, con selección numerada. 0 deja el aro vacío.",
		},
	},
	presets: {
		default: "Predeterminado",
		wide: "Ancha",
		ordered: "Numerada",
		checkbox: "Elegida, con marca",
	},
	slots: {
		preview: "La imagen, en lugar de una foto de portada.",
		actions: "Botones junto al título.",
		default: "Lo demás, bajo el cuerpo.",
	},
};
