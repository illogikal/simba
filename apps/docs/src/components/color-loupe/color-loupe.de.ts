// <color-loupe> in de. Keys follow color-loupe.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farblupe",
	description:
		"Die Blase, die über einem gezogenen Griff aufsteigt und die Farbe unter dem Finger zeigt, der sonst genau das verdeckt, was gewählt wird.",
	props: {
		color: {
			description: "Die Farbe, mit der die Blase gefüllt ist.",
		},
		open: {
			description: "Die Blase ist oben. Die Farbkomponenten heben sie, solange gezogen wird.",
		},
		disabled: {
			description: "Das Bedienelement dazu lässt sich nicht benutzen.",
		},
		flipped: {
			description:
				"Umgedreht, unter dem Griff hängend. Nahe am oberen Fensterrand würde eine Lupe sonst über die Kante hinaus gezeichnet.",
		},
	},
	presets: {
		default: "Oben",
		closed: "Unten",
		flipped: "Umgedreht",
	},
};
