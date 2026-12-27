// <loading> in es. Keys follow loading.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Cargando",
	description:
		"Una espera, dibujada: el círculo de progreso —o un icono propio girando— puesto donde está la espera. En la línea, en medio de un panel, sobre un panel o sobre la página.",
	props: {
		active: {
			description: "Se está esperando algo. Enlázalo y el indicador aparece y desaparece con ello.",
		},
		placement: {
			description: "Dónde va el indicador, y si se atenúa lo que hay detrás.",
		},
		size: {
			description: "Tamaño del indicador.",
		},
		label: {
			description: "Qué se está esperando. Se lee en voz alta aunque el texto no se dibuje.",
		},
		showLabel: {
			description: "Dibujar el texto bajo el indicador, además de leerlo.",
		},
		icon: {
			description: "Un icono de flujo que gire en lugar del círculo de progreso.",
		},
		delay: {
			description: "Cuánto esperar antes de dibujar nada, en milisegundos. Una espera más corta no muestra nada.",
		},
		value: {
			description: "Cuánto lleva hecho, de 0 a 100. Déjalo vacío si no se sabe cuánto durará.",
		},
		current: {
			description: "Dibujarlo del color del texto que lo rodea, para una imagen o un panel de color.",
		},
		spinner: {
			description:
				"Uno de los indicadores animados en lugar del círculo de progreso (ring-resize, 3-dots-bounce, …): 58 de svg-spinners y SVG Loaders. Se mueve solo, y se queda quieto si se pide menos movimiento.",
		},
	},
	presets: {
		partWayThrough: "A medio camino",
		unknownLength: "Espera de duración desconocida",
		default: "Por defecto",
		inAPanel: "En un panel",
		overAPanel: "Sobre un panel",
		anIcon: "Icono propio",
		delayed: "Con retardo",
		aSpinner: "Un indicador animado",
	},
	demo: {
		panel: "Para qué sirve el panel",
	},
};
