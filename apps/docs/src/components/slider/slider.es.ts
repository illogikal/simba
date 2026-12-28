// <slider> in es. Keys follow slider.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Control deslizante",
	description:
		"Un número elegido arrastrando un tirador por una pista. Para cifras donde importa más la sensación que los dígitos: un volumen, un tope de precio, la suavidad de un pincel.",
	props: {
		fillColor: {
			description:
				"El color de la parte rellena de la pista, o del tramo entre los tiradores de un intervalo, cualquier color CSS. Vacío es el de Spectrum.",
		},
		value: {
			description: "El número del tirador. En un rango, el del primero.",
		},
		secondValue: {
			description:
				"El número del segundo tirador, en un rango. No se mantienen en orden: cualquiera puede pasar al otro.",
		},
		min: {
			description: "Lo más bajo que llega.",
		},
		max: {
			description: "Lo más alto que llega.",
		},
		step: {
			description: "Cuánto mueve un tirador una tecla de flecha o un tope del arrastre.",
		},
		range: {
			description: "Dos tiradores, con el tramo entre ellos relleno: un desde y un hasta.",
		},
		ramp: {
			description:
				"La pista se dibuja como una cuña, creciendo de la nada a su grosor completo, para algo sin unidades naturales.",
		},
		filled: {
			description: "La pista se colorea desde un extremo hasta el tirador.",
		},
		fillFrom: {
			description: "Dónde empieza el relleno, para un control que va a ambos lados de un centro, como un balance.",
		},
		label: {
			description: "Para qué es el número, escrito sobre la pista.",
		},
		showValue: {
			description: "El número en sí, al final de la fila de la etiqueta.",
		},
		sideLabel: {
			description: "La etiqueta junto a la pista en vez de encima.",
		},
		ticks: {
			description: "Cuántas marcas hay a lo largo de la pista, repartidas por igual.",
		},
		tickLabels: {
			description:
				"Palabras bajo las marcas: una por línea o separadas por comas. Deja alguna vacía para etiquetar solo algunas.",
		},
		size: {
			description: "Tamaño del tirador y de la pista.",
		},
		disabled: {
			description: "Los tiradores no se pueden mover.",
		},
		name: {
			description: "Con qué nombre enviaría un formulario el número, o los dos números.",
		},
		hideLabel: {
			description:
				"La etiqueta da nombre al control para un lector de pantalla, pero no se muestra, como en la barra de un reproductor.",
		},
		valueText: {
			description:
				"Lo que dice el valor en palabras, mostrado y leído en lugar del número: 1:12 de 3:40 en vez de 33. No para un intervalo.",
		},
	},
	presets: {
		fillColor: "Un color de relleno propio",
		default: "Predeterminado",
		filled: "Pista rellena",
		fromMiddle: "Relleno desde el centro",
		range: "Rango",
		ramp: "Cuña",
		ticks: "Marcas y palabras",
		sideLabel: "Etiqueta al lado",
		disabled: "Deshabilitado",
	},
	events: {
		input: "Un tirador se está moviendo, con el número por el que pasa.",
		change: "Se soltó un tirador, con el número en el que quedó.",
	},
};
