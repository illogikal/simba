// <drop-zone> in es. Keys follow drop-zone.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Zona de soltar",
	description:
		"El área de borde discontinuo donde se arrastra un archivo, con un enlace detrás para quien prefiera elegir uno.",
	props: {
		illustration: {
			description: "Qué dibujo va sobre el texto. Elige «none» para poner uno propio en el hueco de ilustración.",
		},
		heading: {
			description: "La línea del centro, que dice qué se puede soltar.",
		},
		description: {
			description: "La línea de debajo, donde está el enlace para elegir un archivo.",
		},
		accept: {
			description: "Qué archivos ofrece el selector, tal como lo toma el campo de archivo.",
		},
		multiple: {
			description: "Se puede soltar o elegir más de un archivo.",
		},
		disabled: {
			description: "La zona no acepta nada y el teclado la salta.",
		},
		dragged: {
			description: "Algo está encima de la zona. La etiqueta lo marca cuando un arrastre llega y se va.",
		},
		files: {
			description: "Los archivos que tiene la zona. Una página puede ponerlos para que empiece ya con archivos.",
		},
		maxFiles: {
			description: "Cuántos archivos admite a la vez, cuando admite varios. 0 es sin límite.",
		},
		demo: {
			description: "Qué archivos pone esta demo en la zona. La zona guarda lo que se le suelte.",
		},
		preview: {
			description:
				"Una imagen que se muestra en lugar del mensaje: una foto recién soltada, o una que la página ya tiene.",
		},
		previewLabel: {
			description:
				"Qué se le dice a quien no puede ver la imagen. Vacío, la imagen es decorativa y el nombre del archivo habla por ella.",
		},
		clearable: {
			description: "Dibuja un botón para volver a sacar el archivo soltado.",
		},
		clearLabel: {
			description: "Cómo se llama ese botón, para quien no pueda verlo.",
		},
		moreLabel: {
			description: "Cómo se llama el enlace para añadir más archivos, en una zona que admite varios.",
		},
		refusedCount: {
			description: "Cuántos del último envío se rechazaron por no coincidir con los tipos permitidos.",
		},
		refusedText: {
			description: "Qué dice la zona cuando se suelta algo que no admite.",
		},
		refusedFull: {
			description: "Lo rechazado se rechazó solo porque la zona está llena.",
		},
		fullText: {
			description: "Lo que dice cuando está llena, en vez de que el archivo no sea del tipo admitido.",
		},
	},
	presets: {
		default: "Por defecto",
		dragged: "Con un archivo encima",
		images: "Solo imágenes",
		disabled: "Desactivada",
		picture: "Una foto soltada encima",
		filled: "Archivos recibidos",
		gallery: "Varias fotos",
		mixed: "Fotos y documentos",
		refused: "Algo que no admite",
	},
	slots: {
		default: "Las palabras del enlace que elige un archivo.",
		illustration: "La imagen sobre las palabras.",
	},
	events: {
		change: "Llegaron archivos, soltados o elegidos. El detalle los lleva, cuántos son y el nombre del primero.",
		refuse: "Se soltaron archivos que los tipos permitidos no cubren. El detalle los lleva y cuántos son.",
		clear: "Se volvió a sacar el archivo soltado.",
	},
};
