// <breadcrumbs> in es. Keys follow breadcrumbs.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Migas de pan",
	description:
		"El rastro de dónde está una página: cada paso por encima y después la página misma. Es una región de navegación con una lista de migas, y las migas son sus hijos.",
	props: {
		label: {
			description:
				"El nombre de la región de navegación. En una página con más de una navegación, un lector de pantalla no puede distinguirlas sin él.",
		},
		compact: {
			description: "Texto más pequeño y espaciado más ajustado, para un rastro dentro de un panel.",
		},
		multiline: {
			description: "Permite que el rastro se parta, con la página actual en su propia línea.",
		},
		size: {
			description: "Tamaño del texto del rastro. Propio de simba: las migas de Spectrum tienen un solo tamaño.",
		},
		separator: {
			description: "Lo que va entre dos migas. Propio de simba; Spectrum dibuja un galón.",
		},
		overflow: {
			description:
				"Las migas que no caben se pliegan en un menú tras la primera; el inicio y la página actual se quedan, y elegir una miga plegada sigue su enlace.",
		},
		moreLabel: {
			description: "Cómo se llama el botón de las migas plegadas.",
		},
	},
	presets: {
		default: "Predeterminado",
		compact: "Compacto",
		multiline: "Varias líneas",
		large: "Grande",
		slash: "Barras",
		overflow: "Plegadas en un menú",
	},
	demo: {
		home: "Inicio",
		reports: "Informes",
		year: "2026",
		quarter: "T3",
	},
	slots: {
		default: "Las migas, como hijos `<BreadcrumbItem>`. Marca la última con `current`.",
	},
};
