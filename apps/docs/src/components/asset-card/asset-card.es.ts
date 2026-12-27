// <asset-card> in es. Keys follow asset-card.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tarjeta de recurso",
	description:
		"Una cosa dentro de una galería: su imagen, su nombre y lo que merezca decirse de ella. Una tarjeta que puede elegirse es un control: avisa de que se eligió y deja el significado a la app.",
	props: {
		title: {
			description: "El nombre de la cosa.",
		},
		detail: {
			description: "El texto pequeño junto al nombre: tipo de archivo, tamaño, fecha.",
		},
		content: {
			description: "Una o dos líneas bajo la cabecera. Los hijos la sustituyen.",
		},
		kind: {
			description: "Qué representa el recurso cuando no hay imagen: un archivo o una carpeta.",
		},
		src: {
			description: "La imagen.",
		},
		selection: {
			description:
				"Cómo se muestra la elección: una marca en la esquina, un número en el orden elegido, o solo un tinte con la imagen algo más pequeña.",
		},
		selected: {
			description: "Si esta tarjeta está elegida.",
		},
		order: {
			description: "Su posición en el orden de elección, para el tipo numerado. 0 es sin número.",
		},
		dropTarget: {
			description: "Se está arrastrando algo sobre la tarjeta.",
		},
	},
	presets: {
		default: "Predeterminado",
		checkbox: "Elegida, con marca",
		ordered: "Elegida, numerada",
		highlight: "Elegida, resaltada",
		folder: "Carpeta",
	},
	slots: {
		default: "Lo que se dice de la cosa, en lugar del texto.",
	},
	events: {
		select: "La tarjeta se eligió o se dejó de elegir. El detalle es el nuevo estado.",
	},
};
