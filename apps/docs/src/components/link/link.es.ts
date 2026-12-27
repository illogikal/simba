// <link> in es. Keys follow link.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Enlace",
	description:
		"Una o dos palabras dentro del texto que llevan a algún sitio. Un enlace dentro de esta app lo lleva el enrutador, así que abre sin recargar la página; lo demás es un ancla normal.",
	props: {
		label: {
			description: "Las palabras que son el enlace.",
		},
		href: {
			description: "Adónde lleva.",
		},
		target: {
			description: "En qué ventana abre. _blank abre una pestaña nueva y el enlace recibe rel=noopener.",
		},
		download: {
			description: "Guardar el archivo con este nombre en lugar de abrirlo.",
		},
		variant: {
			description: "Azul, o del color del texto que lo rodea.",
		},
		treatment: {
			description: "Blanco o negro diga lo que diga el tema, para un enlace sobre una imagen.",
		},
		quiet: {
			description: "Sin subrayado hasta que el puntero esté encima. No para un enlace dentro de un párrafo.",
		},
		active: {
			description: "Esta es la página en la que se está.",
		},
		disabled: {
			description: "Apagado: las palabras correctas, pero fuera del tabulador y sin efecto al pulsar Intro.",
		},
	},
	presets: {
		default: "Por defecto",
		inText: "Dentro de un párrafo",
		quiet: "Discreto",
		external: "Otro sitio",
		current: "La página actual",
		disabled: "Desactivado",
	},
	slots: {
		default: "Las palabras, cuando no se pasan como `label`.",
	},
};
