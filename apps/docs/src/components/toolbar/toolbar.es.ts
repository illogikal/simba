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
		shortcuts: {
			description:
				"Teclas que pulsan sus controles desde cualquier parte de la página mientras la barra está: mod+s=Save, una por línea o separadas por comas. A la derecha va el data-action, el id o la etiqueta del control; mod es ⌘ en Mac y Ctrl en otros. Nunca mientras se escribe en un campo de texto.",
		},
	},
	presets: {
		small: "Controles pequeños",
		overflow: "Menú Más",
		default: "Flechas",
		plainTabbing: "Cada control, una parada de Tab",
		shortcuts: "Atajos de teclado",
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
		text: "Texto de ejemplo",
		sample: "Pulsa Negrita, Cursiva o Subrayado arriba y mira cómo cambian estas palabras.",
	},
};
