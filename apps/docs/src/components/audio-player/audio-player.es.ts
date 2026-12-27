// <audio-player> in es. Keys follow audio-player.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Reproductor de audio",
	description:
		"Reproduce un sonido, con los controles para manejarlo: reproducir y pausar, una barra de avance, un reloj, el volumen y la velocidad.",
	props: {
		src: {
			description:
				"El sonido que se reproduce. Cualquier cosa que un elemento de audio pueda cargar: un archivo, un flujo, una URI de datos.",
		},
		label: {
			description: "Qué suena, encima de los controles. Se omite cuando no hay nada que decir.",
		},
		size: {
			description: "Tamaño del reproductor y de su texto.",
		},
		download: {
			description: "Ofrece el sonido como descarga, junto a los demás controles.",
		},
		loop: {
			description: "Vuelve a empezar al terminar.",
		},
		autoplay: {
			description: "Empieza en cuanto el sonido se puede reproducir. Un navegador solo lo permite en silencio.",
		},
		disabled: {
			description: "Los controles están, pero no se pueden usar.",
		},
		playing: {
			description: "Si el sonido está sonando. El botón de reproducción vuelve aquí.",
		},
		muted: {
			description: "Si el sonido está silenciado. Se conserva el volumen que tendría.",
		},
		volume: {
			description: "Qué volumen, de 0 a 1.",
		},
		rate: {
			description: "A qué velocidad se reproduce. 1 es tal como se grabó.",
		},
	},
	presets: {
		default: "Predeterminado",
		labelled: "Con etiqueta",
		large: "Grande",
		disabled: "Deshabilitado",
	},
};
