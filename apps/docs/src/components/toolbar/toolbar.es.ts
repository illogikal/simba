// <toolbar> in es. Keys follow toolbar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Barra de herramientas",
	description:
		"Una fila de controles que el teclado trata como una sola parada: Tab entra en el último usado, las flechas se mueven entre ellos y Tab sale. Los campos de texto conservan sus flechas.",
	props: {
		size: {
			description:
				"Un tamaño para sus controles: cada uno que no tenga tamaño propio toma este. Auto los deja como están.",
		},
		overflow: {
			description:
				"Los botones que no caben van a un menú Más al final en lugar de a otra línea. Solo se mueven botones; un selector o una búsqueda se quedan.",
		},
		moreLabel: {
			description: "Cómo se llama el botón del menú Más.",
		},
		label: {
			description: "Para qué son los controles; se lee como nombre de la barra. Necesario si hay más de una.",
		},
		wrap: {
			description: "Los controles que no caben pasan a otra línea en lugar de cortarse.",
		},
		gap: {
			description: "El espacio entre controles: un número de Spectrum o un valor CSS.",
		},
		plainTabbing: {
			description: "Desactiva las flechas y deja cada control con su propia parada de Tab.",
		},
	},
	presets: {
		small: "Controles pequeños",
		overflow: "Menú Más",
		default: "Flechas",
		plainTabbing: "Cada control, una parada de Tab",
	},
	slots: {
		default: "Los controles, en orden.",
	},
	demo: {
		bold: "Negrita",
		italic: "Cursiva",
		underline: "Subrayado",
		style: "Estilo",
		body: "Cuerpo",
		heading: "Encabezado",
		find: "Buscar",
	},
};
