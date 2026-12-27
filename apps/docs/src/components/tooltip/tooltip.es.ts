// <tooltip> in es. Keys follow tooltip.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Información sobre herramientas",
	description:
		"Una etiqueta breve que aparece junto a un control mientras el puntero descansa sobre él o tiene el foco del teclado. Nombra o explica el control: lo que haya que leer con calma, o pulsar, va en un Popover.",
	props: {
		color: {
			description:
				"Un fondo propio, de cualquier color CSS, en lugar del de la variante (su símbolo se mantiene). El texto pasa a negro o blanco, lo que se lea mejor.",
		},
		label: {
			description: "El texto que muestra. Mejor breve: un nombre o una línea.",
		},
		variant: {
			description:
				"Todos los colores de un Badge: neutra y de acento; información, positiva, aviso y negativa con un símbolo antes del texto; los catorce colores con nombre, de gris a magenta; o transparente, solo el texto sobre lo que haya detrás.",
		},
		placement: {
			description: "En qué lado del control aparece. Inicio y fin siguen la dirección de lectura.",
		},
		alignment: {
			description: "Dónde se alinea a lo largo de ese lado.",
		},
		tip: {
			description: "El pequeño triángulo que señala el control.",
		},
		delay: {
			description:
				"Cuánto descansa el puntero antes de que aparezca, en milisegundos. El foco del teclado la abre al instante.",
		},
		disabled: {
			description: "No aparece nunca.",
		},
		open: {
			description: "Si se está mostrando. Actívalo para mantenerla visible en un recorrido o una captura.",
		},
		shortcut: {
			description:
				"Las teclas que pulsan el disparador, tras la etiqueta. Una barra de herramientas con atajos lo rellena para los controles que asocia.",
		},
	},
	presets: {
		notice: "Aviso",
		purple: "Morado",
		yellow: "Amarillo",
		accent: "Acento",
		clear: "Transparente",
		custom: "Color propio",
		default: "Predeterminado",
		open: "Abierta",
		below: "Debajo",
		beside: "Al lado",
		info: "Información",
		positive: "Positiva",
		negative: "Negativa",
		shortcut: "Con atajo",
	},
	slots: {
		default: "El control al que acompaña: su primer hijo, que describe con aria-describedby.",
	},
	demo: {
		button: "Copiar el enlace",
	},
};
