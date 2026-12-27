// <device-mockup> in es. Keys follow device-mockup.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Maqueta de dispositivo",
	description:
		"Una captura dentro de un dispositivo: una ventana de navegador, un teléfono o los dos, para enseñar un trabajo en una página que habla de él.",
	props: {
		kind: {
			description: "En qué dispositivo se enseña la pantalla.",
		},
		screen: {
			placeholder: "/images/screen.svg",
			description: "La imagen dentro de la ventana.",
		},
		phoneScreen: {
			placeholder: "/images/screen-small.svg",
			description: "La imagen dentro del teléfono.",
		},
		url: {
			placeholder: "simba.dev",
			description: "Lo que pone la barra de direcciones.",
		},
		alt: {
			description:
				"Qué se le dice a un lector de pantalla sobre las imágenes. Sin esto son adorno y se pasan por alto.",
		},
		shadow: {
			description: "Levanta los dispositivos de la página con una sombra.",
		},
		wide: {
			description: "Una ventana más ancha, para una captura que necesita sitio.",
		},
	},
	presets: {
		default: "Por defecto",
		phone: "Teléfono",
		both: "Los dos",
		flat: "Sin sombra",
	},
	demo: {
		page: "Aquí va tu página",
		app: "Aquí va tu app",
	},
	slots: {
		browser: "Lo que enseña la ventana, en lugar de una imagen.",
		phone: "Lo que enseña el teléfono, en lugar de una imagen.",
	},
};
