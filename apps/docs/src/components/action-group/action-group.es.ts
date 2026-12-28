// <action-group> in es. Keys follow action-group.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grupo de acciones",
	description:
		"Una fila —o una columna— de botones de acción que van juntos: una barra de herramientas. Los botones son sus hijos y cada uno conserva su estado; el grupo los ordena, nombra el conjunto y permite moverse entre ellos con las flechas.",
	props: {
		emphasized: {
			description:
				"Cada botón del grupo muestra su estado seleccionado en el color de acento, como si cada uno tuviera `emphasized`.",
		},
		static: {
			description:
				"Cada botón del grupo en el blanco o negro estático de Spectrum, para una barra sobre una foto o un banner de color. Un botón con su propio `static` lo conserva.",
		},
		iconOnly: {
			description: "Cada botón muestra solo su icono; su etiqueta sigue siendo su nombre accesible.",
		},
		disabled: {
			description: "Desactiva todos los botones del grupo a la vez.",
		},
		label: {
			description: "El nombre accesible del grupo. Una barra de botones con iconos no dice nada de sí misma sin él.",
		},
		size: {
			description: "Tamaño de los espacios del grupo. Da a los botones el mismo tamaño.",
		},
		role: {
			description:
				"Una barra de herramientas es un conjunto de controles y responde a las flechas; un grupo es un contenedor sin más.",
		},
		vertical: {
			description: "Apila los botones en columna en lugar de en fila.",
		},
		compact: {
			description: "Une los botones en un solo contorno, sin huecos entre ellos.",
		},
		quiet: {
			description: "Quita el fondo de los botones hasta que se pasa por encima.",
		},
		justified: {
			description: "Estira los botones hasta llenar la fila.",
		},
		showLabels: {
			description:
				"Muestra el texto de los botones además de sus iconos. Un control de esta demostración, no una propiedad del grupo: cada botón lo decide con `hideLabel`.",
		},
		tooltips: {
			description:
				"Un botón solo con icono muestra su etiqueta en un tooltip al pasar el puntero y al enfocarlo. Desactívalo si la página pone los suyos.",
		},
		overflow: {
			description:
				"Una fila demasiado estrecha pasa los botones del final a un menú Más, en vez de saltar de línea. La demostración se limita a 200 px mientras está activado.",
		},
		moreLabel: {
			description: "Cómo se llama el menú Más. Vacío es la palabra de simba, en el idioma de la página.",
		},
	},
	presets: {
		default: "Predeterminado",
		compact: "Compacto",
		quiet: "Discreto",
		vertical: "Vertical",
		justified: "Justificado",
		withText: "Con texto",
		withTextCompact: "Con texto, compacto",
		overflow: "Plegado en Más",
	},
	demo: {
		bold: "Negrita",
		italic: "Cursiva",
		underline: "Subrayado",
	},
	slots: {
		default: "Los botones del grupo, cada uno con `item`.",
	},
};
