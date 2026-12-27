// <card-container> in es. Keys follow card-container.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Contenedor de tarjetas",
	description:
		"La cuadrícula donde va un conjunto de tarjetas. Pone tantas en fila como permita el sitio y nunca dibuja una demasiado estrecha.",
	props: {
		gap: {
			description: "Cuánto aire entre las tarjetas.",
		},
		minCardWidth: {
			description: "Lo más estrecha que puede quedar una tarjeta antes de que la cuadrícula quite una columna.",
		},
		scrolls: {
			description: "Una fila que se desplaza de lado, en vez de una cuadrícula que salta de línea.",
		},
		padded: {
			description: "Sitio alrededor del conjunto, del mismo tamaño que el hueco.",
		},
		label: {
			description: "Qué es el conjunto, leído antes que él.",
		},
	},
	presets: {
		default: "Predeterminado",
		wide: "Tarjetas anchas",
		scrolls: "Fila desplazable",
		padded: "Con margen",
	},
	slots: {
		default: "Las tarjetas.",
	},
	demo: {
		report: "Informe trimestral",
		photos: "Fotos",
		notes: "Notas de la reunión",
		budget: "Presupuesto",
	},
};
