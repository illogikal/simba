// <accordion> in es. Keys follow accordion.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Acordeón",
	description:
		"Una pila de secciones: cada una, un encabezado que se pulsa y lo que esconde. Las secciones son sus hijos y cada una recuerda si está abierta.",
	props: {
		size: {
			description: "Tamaño de los encabezados y del espacio que ocupan.",
		},
		density: {
			description: "Cuánto espacio ocupa cada encabezado. Regular es el de Spectrum.",
		},
		single: {
			description: "Abrir una sección cierra las demás, para una lista que se lee de una en una.",
		},
		disabled: {
			description: "Deja fuera de uso todas las secciones. Una sección también puede deshabilitarse sola.",
		},
	},
	presets: {
		default: "Predeterminado",
		single: "De una en una",
		compact: "Compacto",
		spacious: "Amplio",
		disabled: "Deshabilitado",
	},
	demo: {
		shippingLabel: "Envío",
		shipping: "Llega en tres días, o al día siguiente si lo pides en caja.",
		returnsLabel: "Devoluciones",
		returns: "Treinta días, sin preguntas, mientras vuelva en su caja.",
		warrantyLabel: "Garantía",
		warranty: "Dos años desde el envío, piezas y mano de obra.",
	},
	slots: {
		default: "Las secciones, como hijos `<AccordionItem>`.",
	},
};
