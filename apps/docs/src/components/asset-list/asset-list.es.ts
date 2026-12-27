// <asset-list> in es. Keys follow asset-list.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Lista de recursos",
	description:
		"Una lista de cosas —archivos, carpetas, sonidos, imágenes— cada una con su nombre y lo que es. Es un árbol: una fila de carpeta contiene las filas de debajo. Las filas son sus hijos.",
	props: {
		label: {
			description: "De qué es esta lista. Un árbol sin nombre no le da nada que anunciar a un lector de pantalla.",
		},
		selectable: {
			description: "Pone una casilla en cada fila, para una lista de la que se elige.",
		},
	},
	presets: {
		default: "Predeterminado",
		selectable: "Seleccionable",
	},
	demo: {
		report: "Informe.pdf",
		photos: "Fotos",
		picture: "barco.jpg",
		track: "Tema.wav",
	},
	slots: {
		default: "Las filas, como hijos `<AssetListItem>`. Las filas de una carpeta son a su vez sus hijos.",
	},
};
