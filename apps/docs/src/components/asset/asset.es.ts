// <asset> in es. Keys follow asset.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Recurso",
	description:
		"El aspecto de algo antes de abrirlo: una imagen suya, o el dibujo de un archivo o una carpeta cuando no hay imagen. Ocupa la caja que se le da, así que la caja decide su tamaño.",
	props: {
		kind: {
			description: "Qué representa el recurso. Una imagen se muestra; un archivo y una carpeta se dibujan.",
		},
		src: {
			description: "La imagen, para un recurso de imagen. Sin nada que mostrar se usa el dibujo de archivo.",
		},
		label: {
			description:
				"Qué muestra la imagen. Un archivo o una carpeta junto a su propio nombre son decoración y no se leen salvo que aquí se indique.",
		},
	},
	presets: {
		image: "Imagen",
		file: "Archivo",
		folder: "Carpeta",
		empty: "Imagen sin contenido",
	},
};
