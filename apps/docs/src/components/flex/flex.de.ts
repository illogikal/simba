// <flex> in de. Keys follow flex.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Flex",
	description:
		"Legt seine Kinder in eine Zeile oder Spalte, mit Abstand dazwischen. Es hat keinen eigenen Store und kostet daher etwa so viel wie ein div.",
	props: {
		direction: {
			description: "Ob die Kinder in einer Zeile oder einer Spalte stehen.",
		},
		gap: {
			description:
				"Der Abstand zwischen den Kindern: eine Spectrum-Abstandsstufe ('300') oder ein beliebiger CSS-Abstandswert ('1rem', 'clamp(…)').",
		},
		align: {
			description: "Wie die Kinder quer zur Richtung ausgerichtet sind.",
		},
		justify: {
			description: "Wie die Kinder den Platz entlang der Richtung aufteilen.",
		},
		wrap: {
			description: "Kinder, die nicht passen, kommen in eine neue Zeile.",
		},
		inline: {
			description: "Steht im Textfluss, so breit wie seine Kinder, statt eine eigene Zeile einzunehmen.",
		},
		padding: {
			description: "Abstand zum Rand, wie bei gap; bis zu vier Werte wie bei CSS-padding.",
		},
		list: {
			description: "Die Kinder sind die Einträge einer Liste, die ein Screenreader mitzählt.",
		},
		label: {
			description: "Wie die Gruppe oder Liste heißt; wird als Name vorgelesen.",
		},
	},
	slots: {
		default: "Die anzuordnenden Kinder.",
	},
	presets: {
		default: "Standard",
		column: "Spalte",
		toolbar: "Enden auseinander",
		wrapping: "Umbrechend",
		css: "CSS-Werte",
	},
};
