// <spacer> in es. Keys follow spacer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Spacer",
	description:
		"Espacio en un Flex: todo el que queda, que empuja lo siguiente al otro extremo, o una cantidad fija. Un lector de pantalla lo omite.",
	props: {
		size: {
			description: "Vacío: todo el espacio restante. Con valor: exactamente eso, un número de Spectrum o un valor CSS.",
		},
	},
	presets: {
		default: "Todo lo que queda",
		fixed: "Una cantidad fija",
	},
};
