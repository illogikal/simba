// The words the docs site shows for <color-editor>. Assembled by tools/docs-registry.ts.
export default {
	name: "Editor de color",
	description:
		"Las piezas de un selector de color, en la propia página: los colores de la página, los recientes, un cuadrado con un control de tono o un anillo, un control de transparencia, un cuentagotas y la elección del espacio de color. Un campo de color abre uno en su ventana emergente.",
	props: {
		value: {
			description: "El color, en cualquier sintaxis CSS; se escribe en el formato elegido al elegirlo.",
		},
		label: {
			description: "De qué es el color; se lee con el grupo.",
		},
		colorSpace: {
			description: "En qué espacio trabajan el cuadrado y los controles.",
		},
		format: {
			description: "Cómo se escribe un color elegido.",
		},
		variant: {
			description: "Un control bajo el cuadrado para el tono (area) o un anillo a su alrededor (wheel).",
		},
		alpha: {
			description: "Si el color puede ser translúcido. Desactivado, no hay control de transparencia.",
		},
		palette: {
			description: "Los colores de la página, ofrecidos primero: uno por línea o separados por comas.",
		},
		spacePicker: {
			description: "Dejar que el lector cambie el espacio de color.",
		},
		eyedropper: {
			description:
				"Un botón que toma un color de cualquier parte de la pantalla. Solo aparece donde el navegador lo admite (Chrome y Edge).",
		},
		recent: {
			description:
				"Recordar los colores elegidos aquí y volver a ofrecerlos, el más reciente primero. Solo en memoria.",
		},
		recentColors: {
			description: "Los colores recordados, el más reciente primero. Una página puede rellenarlo para conservarlos.",
		},
		recentLimit: {
			description: "Cuántos colores recientes recordar.",
		},
		size: {
			description: "Qué ancho tiene el cuadrado.",
		},
		disabled: {
			description: "Visible, pero no se puede elegir nada.",
		},
	},
	events: {
		change: "Se eligió un color: se soltó el cuadrado o un control, se pulsó una muestra o se usó el cuentagotas.",
		input: "El color mientras el cuadrado o un control aún se mueve.",
	},
	presets: {
		default: "Predeterminado",
		wheel: "Un anillo para el tono",
		palette: "Con colores a mano",
		recent: "Colores recientes",
		oklch: "En OKLCH",
		opaque: "Sin transparencia",
		disabled: "Desactivado",
	},
};
