// <badge> in es. Keys follow badge.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Insignia",
	description:
		"Las insignias etiquetan un estado o una categoría de forma compacta: un estado junto a un título, un recuento en una tarjeta. Las seis variantes semánticas tienen significado; los colores no, así que el color nunca debe ser lo único que lo diga.",
	props: {
		ownColor: {
			description:
				"Un color propio de la página, en lugar del de la variante. La etiqueta no cambia, así que elige uno sobre el que se lea una etiqueta blanca.",
		},
		label: {
			description:
				'Texto de la insignia. Como contenido de la etiqueta (`<Badge> "Borrador"`) o como `label=`. Con icono y sin texto, pasa a ser el nombre accesible.',
		},
		variant: {
			description:
				"Significado o color. `accent`, `informative`, `neutral`, `positive`, `notice` y `negative` se leen como significado; el resto son colores para distinguir categorías.",
		},
		size: {
			description: "Tamaño de la insignia.",
		},
		icon: {
			description:
				"Nombre de un icono de flujo de trabajo de Spectrum mostrado antes del texto. Sin texto, la insignia es solo icono.",
			placeholder: "p. ej. Checkmark",
		},
		hideLabel: {
			description: "Insignia de solo icono. Mantén un `label` para que los lectores de pantalla puedan nombrarla.",
		},
		fixed: {
			description:
				"Fija la insignia a un borde del elemento que la contiene, para una insignia sobre una tarjeta o una imagen.",
		},
	},
	presets: {
		ownColor: "Un color propio",
		default: "Predeterminado",
		shipped: "Enviado",
		failed: "Fallido",
		notice: "Requiere revisión",
		category: "Categoría",
		large: "Grande, acento",
		iconOnly: "Solo icono",
	},
};
