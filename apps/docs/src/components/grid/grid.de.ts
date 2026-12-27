// <grid> in de. Keys follow grid.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Grid",
	description:
		"Legt seine Kinder in Spalten: eine feste Anzahl, so viele wie passen, oder selbst bemessene. Es kann zu einer Spalte werden, wenn es selbst – nicht das Fenster – zu schmal wird.",
	props: {
		columns: {
			description:
				"Wie viele Spalten ('3'), 'auto' für so viele, wie bei minItemWidth passen, oder die Spalten selbst ('2fr 1fr').",
		},
		minItemWidth: {
			description: "Die kleinste Spaltenbreite bei columns 'auto': eine CSS-Länge oder Pixel.",
		},
		gap: {
			description: "Der Abstand zwischen den Zellen, wie bei Flex.",
		},
		rowGap: {
			description: "Der Abstand zwischen Zeilen, wenn er von gap abweicht.",
		},
		align: {
			description: "Wie die Zellen in ihren Zeilen ausgerichtet sind.",
		},
		stackBelow: {
			description:
				"Unter dieser Breite – der eigenen, nicht der des Fensters – wird es einspaltig. Eine CSS-Länge oder Pixel.",
		},
		list: {
			description: "Die Kinder sind die Einträge einer Liste, die ein Screenreader mitzählt.",
		},
		label: {
			description: "Wie das Grid oder die Liste heißt; wird als Name vorgelesen.",
		},
	},
	slots: {
		default: "Die in Spalten anzuordnenden Kinder.",
	},
	presets: {
		default: "So viele wie passen",
		three: "Drei Spalten",
		split: "Teilung, die stapelt",
		sidebar: "Fest und flexibel",
	},
};
