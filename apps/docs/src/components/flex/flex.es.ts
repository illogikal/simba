// <flex> in es. Keys follow flex.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Flex",
	description:
		"Coloca sus hijos en una fila o una columna, con espacio entre ellos. No tiene store propio, así que cuesta lo mismo que un div.",
	props: {
		direction: {
			description: "Si los hijos van en fila o en columna.",
		},
		gap: {
			description:
				"El espacio entre los hijos: un número de la escala de Spectrum ('300') o cualquier valor de espaciado CSS ('1rem', 'clamp(…)').",
		},
		align: {
			description: "Cómo se alinean los hijos en el sentido transversal.",
		},
		justify: {
			description: "Cómo reparten los hijos el espacio a lo largo de la dirección.",
		},
		wrap: {
			description: "Los hijos que no caben pasan a otra línea.",
		},
		inline: {
			description: "Se coloca en la línea de texto, tan ancho como sus hijos, en vez de ocupar una línea propia.",
		},
		padding: {
			description: "Espacio dentro del borde, como gap; hasta cuatro valores, como el padding de CSS.",
		},
		list: {
			description: "Los hijos son los elementos de una lista, que un lector de pantalla cuenta.",
		},
		label: {
			description: "Cómo se llama el grupo o la lista; se lee como su nombre.",
		},
	},
	slots: {
		default: "Los hijos que se colocan.",
	},
	presets: {
		default: "Predeterminado",
		column: "Columna",
		toolbar: "Extremos separados",
		wrapping: "Con salto de línea",
		css: "Valores CSS",
	},
};
