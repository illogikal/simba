// <swatch> in es. Keys follow swatch.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Muestra de color",
	description:
		"Un color, o una imagen, como un bloque pequeño que se puede elegir. Es un botón, porque elegir un color es hacer algo, y dice cómo se llama el color en vez de dejar a un lector de pantalla con un cuadrado sin nombre.",
	props: {
		color: {
			description: "El color que muestra, en cualquier forma que acepte CSS.",
		},
		image: {
			description: "Una imagen en lugar de un color, para un patrón o una foto. La muestra enseña una cosa o la otra.",
		},
		label: {
			description: "Cómo se llama el color; se lee en lugar del valor.",
		},
		size: {
			description: "Tamaño de la muestra.",
		},
		shape: {
			description: "Un cuadrado, o un rectángulo cuando va junto a un nombre como fila de una lista.",
		},
		rounding: {
			description: "Cuánto se redondean sus esquinas.",
		},
		border: {
			description:
				"El contorno. Uno claro es para fondos oscuros; ninguno es para una cuadrícula donde cada borde es otra muestra.",
		},
		selected: {
			description: "La dibuja como elegida.",
		},
		nothing: {
			description: "Ningún color, dibujado como una barra.",
		},
		mixed: {
			description: "Hay varias cosas elegidas y no todas del mismo color, dibujado como un guion.",
		},
		disabled: {
			description: "La atenúa y no hace nada al pulsarla.",
		},
		value: {
			description: "Lo que representa, cuando el color mostrado no es la cosa misma.",
		},
	},
	presets: {
		default: "Predeterminado",
		selected: "Elegida",
		rectangle: "Rectángulo",
		round: "Totalmente redonda",
		lightBorder: "Contorno claro",
		nothing: "Sin color",
		mixed: "Varios colores",
		disabled: "Desactivada",
	},
	events: {
		click: "Al pulsarla, con lo que representa.",
	},
};
