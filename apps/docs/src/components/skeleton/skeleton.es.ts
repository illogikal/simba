// <skeleton> in es. Keys follow skeleton.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Esqueleto",
	description:
		"Formas grises donde aparecerá el contenido mientras se carga, para que la página conserve su forma y nada salte cuando llegue.",
	props: {
		variant: {
			description: "Lo que representan las formas: líneas de texto, filas de una tabla o tarjetas una junto a otra.",
		},
		count: {
			description: "Cuántas líneas, filas o tarjetas.",
		},
		label: {
			description: "Lo que se está cargando, leído una vez por un lector de pantalla. Las formas no se leen.",
		},
		animated: {
			description: "Las formas laten. Quedan quietas para quien pidió menos movimiento en su sistema.",
		},
	},
	presets: {
		default: "Predeterminado",
		table: "Filas de tabla",
		cards: "Tarjetas",
		still: "Quieto",
	},
};
