// <clickout> in es. Keys follow clickout.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Clic fuera",
	description:
		"Avisa a la página cuando una pulsación cae fuera de lo que envuelve: la pieza que necesita todo lo que se cierra solo.",
	props: {
		enabled: {
			description: "Dejar de vigilar sin sacar la envoltura de la página.",
		},
		on: {
			description: "A qué pulsación responde: en cuanto empieza, o al soltarla.",
		},
		includeBlur: {
			description: "Contar también como pulsación fuera una en otro marco o un cambio de pestaña.",
		},
	},
	presets: {
		default: "Predeterminado",
		onClick: "Al hacer clic",
		withBlur: "Con pérdida de foco",
		off: "Apagado",
	},
	slots: {
		default: "Aquello contra lo que se miden las pulsaciones.",
	},
	demo: {
		panel: "Pulsa fuera de mí",
		inside: "Última pulsación: dentro",
		outside: "Última pulsación: fuera",
		waiting: "Aún sin pulsaciones",
		off: "No está vigilando",
	},
};
