// <flag> in es. Keys follow flag.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Bandera",
	description:
		"La bandera de un país o región, con su forma y sus colores, y el nombre del país para un lector de pantalla. Los dibujos son flag-icons de lipis (MIT), cargados uno a uno como cualquier conjunto de iconos.",
	props: {
		country: {
			description:
				"El código ISO 3166: jp, br, gb; también algunas regiones, como gb-sct, eu y un. Mayúsculas o minúsculas.",
		},
		square: {
			description: "La versión cuadrada, para un sitio redondo o cuadrado; si no, la de 4:3.",
		},
		size: {
			description: "La altura de la bandera, como tamaño de texto: va en una línea de texto.",
		},
		label: {
			description:
				"Lo que dice un lector de pantalla. Vacío, el nombre del país en el idioma de la página: jp se oye como Japón.",
		},
		decorative: {
			description: "No dice nada a un lector de pantalla: para una bandera junto al nombre del país ya escrito.",
		},
	},
	presets: {
		default: "Japón",
		large: "Grande",
		square: "Cuadrada",
		region: "Una región (Escocia)",
		named: "Con su propio nombre",
	},
};
