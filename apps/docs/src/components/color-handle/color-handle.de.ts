// <color-handle> in de. Keys follow color-handle.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Farbgriff",
	description:
		"Der Ring, der die gewählte Farbe auf einer Fläche, einem Regler oder einem Rad markiert. Die Farbkomponenten setzen ihren eigenen, selbst zu schreiben lohnt selten.",
	props: {
		color: {
			description: "Die Farbe im Ring: worauf der Griff gerade sitzt.",
		},
		focused: {
			description: "Das Bedienelement dazu hat die Aufmerksamkeit der Tastatur.",
		},
		disabled: {
			description: "Das Bedienelement dazu lässt sich nicht benutzen.",
		},
	},
	presets: {
		default: "Standard",
		focused: "Fokussiert",
		translucent: "Halb durchsichtig",
		disabled: "Deaktiviert",
	},
};
