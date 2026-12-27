// <color-handle> in es. Keys follow color-handle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Tirador de color",
	description:
		"El anillo que marca el color elegido en un área, un deslizante o una rueda. Los componentes de color ponen el suyo, así que rara vez hace falta escribirlo.",
	props: {
		color: {
			description: "El color dentro del anillo: aquello sobre lo que está el tirador.",
		},
		focused: {
			description: "El control al que pertenece tiene la atención del teclado.",
		},
		disabled: {
			description: "El control al que pertenece no se puede usar.",
		},
	},
	presets: {
		default: "Predeterminado",
		focused: "Enfocado",
		translucent: "Semitransparente",
		disabled: "Desactivado",
	},
};
