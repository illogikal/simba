// <carousel> in es. Keys follow carousel.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Carrusel",
	description: "Una tira de diapositivas con una a la vista, movida al pulsar, al deslizar o por un temporizador.",
	props: {
		index: {
			description: "Qué diapositiva está a la vista, contando desde 0.",
		},
		count: {
			description: "Cuántas diapositivas hay. El carrusel cuenta sus propios hijos.",
		},
		perView: {
			description:
				"Cuántas diapositivas se ven a la vez. Más de una lo convierte en un estante que avanza de una en una.",
		},
		autoplay: {
			description:
				"Avanza solo. El temporizador se detiene mientras el puntero está encima, mientras el teclado está dentro y mientras la pestaña está en segundo plano — y no arranca nunca para quien ha pedido menos movimiento.",
		},
		interval: {
			description: "Cuánto se deja cada diapositiva, en milisegundos.",
		},
		motion: {
			description:
				"Cómo se mueve el carrusel cuando se mueve solo. A pasos deja quieta cada diapositiva y luego pasa a la siguiente; continuo no se detiene nunca y hace desfilar la tira a ritmo constante, como una fila de logotipos.",
		},
		speed: {
			description:
				"Cuánto tarda el movimiento de una diapositiva. 0 deja el paso al desplazamiento suave del navegador; cualquier otro número es lo que dura el movimiento, así que más grande es más lento.",
		},
		loop: {
			description: "Pasado el final se vuelve al principio.",
		},
		arrows: {
			description: "Las flechas de los lados.",
		},
		dots: {
			description: "La fila de puntos de abajo.",
		},
		label: {
			description: "Para qué es el carrusel, para quien se lo encuentre solo.",
		},
		previousLabel: {
			description: "Cómo se llama la flecha hacia atrás.",
		},
		nextLabel: {
			description: "Cómo se llama la flecha hacia delante.",
		},
	},
	presets: {
		default: "Por defecto",
		shelf: "Tres a la vez",
		autoplay: "Se mueve solo",
		drifting: "Desfilando",
		slowStep: "Un paso más lento",
		bare: "Sin flechas",
	},
	slots: {
		default: "Las diapositivas.",
	},
	events: {
		change: "Entró otra diapositiva, por pulsación, deslizamiento o temporizador. El detalle lleva cuál.",
	},
	demo: {
		slide: "diapositiva",
	},
};
