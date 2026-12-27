// <coach-indicator> in es. Keys follow coach-indicator.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Indicador de guía",
	description: "Los anillos que laten señalando aquello de lo que habla un aviso guiado.",
	props: {
		ownColor: {
			description: "Un color propio de la página para los anillos, en lugar del de la variante.",
		},
		variant: {
			description: "Con el color del tema, o fijo claro u oscuro para una superficie que no lo sigue.",
		},
		quiet: {
			description: "Un solo anillo quieto en vez de tres que laten.",
		},
		label: {
			description: "A qué apuntan los anillos. Si se deja vacío se tratan como decoración.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		default: "Predeterminado",
		quiet: "Discreto",
		danger: "Peligro",
		light: "Claro",
	},
};
