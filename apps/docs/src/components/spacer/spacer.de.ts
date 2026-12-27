// <spacer> in de. Keys follow spacer.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Spacer",
	description:
		"Platz in einem Flex: der ganze Rest, der Folgendes ans andere Ende schiebt, oder eine feste Menge. Ein Screenreader überspringt ihn.",
	props: {
		size: {
			description: "Leer: der ganze restliche Platz. Gesetzt: genau so viel, als Spectrum-Abstandsstufe oder CSS-Wert.",
		},
	},
	presets: {
		default: "Der ganze Rest",
		fixed: "Eine feste Menge",
	},
};
