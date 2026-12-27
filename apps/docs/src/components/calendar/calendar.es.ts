// <calendar> in es. Keys follow calendar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Calendario",
	description: "Un mes de días para elegir: un día, un tramo de ellos o varios sueltos.",
	props: {
		value: {
			description: "El día elegido, o el extremo cercano de un tramo, como YYYY-MM-DD.",
		},
		end: {
			description: "El extremo lejano de un tramo.",
		},
		range: {
			description: "Elegir un tramo de días: la primera pulsación lo empieza, la segunda lo cierra.",
		},
		multiple: {
			description: "Elegir varios días sueltos; pulsar uno ya elegido lo quita.",
		},
		month: {
			description: "Qué mes está a la vista. Vacío sigue al día elegido, o a hoy.",
		},
		values: {
			description: "Todos los días elegidos, cuando se pueden elegir varios.",
		},
		disabledDays: {
			description:
				"Días dentro de los límites que aun así no se pueden elegir — los ya ocupados, los días que está cerrado.",
		},
		cursor: {
			description: "El día en el que está el teclado dentro de la cuadrícula.",
		},
		hovered: {
			description: "El día bajo el puntero mientras un tramo espera su extremo lejano.",
		},
		pickingEnd: {
			description: "Si la próxima pulsación pone el extremo lejano en vez de empezar un tramo nuevo.",
		},
		today: {
			description: "Qué día se dibuja como hoy. Vacío lee el reloj.",
		},
		min: {
			description: "El primer día que se puede elegir.",
		},
		max: {
			description: "El último día que se puede elegir.",
		},
		locale: {
			description:
				"El idioma del mes y de los días de la semana, y en qué día empieza la semana. Vacío es el de quien lee.",
		},
		size: {
			description: "Tamaño de la cuadrícula y de su texto.",
		},
		label: {
			description: "Para qué es el calendario, para quien se encuentre la cuadrícula sola.",
		},
		years: {
			description: "Un segundo par de flechas que salta un año.",
		},
		buttons: {
			description: "La fila de botones bajo la cuadrícula.",
		},
		todayLabel: {
			description: "Cómo se llama el botón que vuelve a hoy.",
		},
		clearLabel: {
			description: "Cómo se llama el botón que quita la selección.",
		},
		selectionLabel: {
			description: "Cómo se llama el botón que vuelve al día elegido.",
		},
		disabled: {
			description: "El calendario se lee, no se responde.",
		},
		readOnly: {
			description: "Los días mostrados no se pueden cambiar, pero el calendario no se atenúa.",
		},
	},
	presets: {
		default: "Por defecto",
		range: "Un tramo de días",
		multiple: "Varios días",
		bounded: "Con límites",
		withButtons: "Con los botones",
		disabled: "Desactivado",
	},
	events: {
		change:
			"Se eligió un día o se quitó la selección. El detalle lleva el día, el extremo lejano y todos los días elegidos.",
		month: "Se puso a la vista otro mes.",
	},
};
