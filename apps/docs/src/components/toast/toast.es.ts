// <toast> in es. Keys follow toast.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Toast",
	description:
		"Un mensaje breve que aparece sobre la página tras algo que ocurrió, como «Guardado» o «Error al subir», y se va solo. Pon un ToastRegion en la página y llama a toast(); el tiempo se detiene mientras el puntero o el foco están en él. Lo que hace la acción puede ser una función: onAction en la etiqueta, o en toast(). Aparece y desaparece como un Popover.",
	props: {
		variant: {
			description: "Neutra, información, positiva o negativa.",
		},
		message: {
			description: "El mensaje. Los hijos lo sustituyen.",
		},
		actionLabel: {
			description: "Una cosa que hacer al respecto, como botón de contorno. Un toast con una no caduca.",
		},
		dismissable: {
			description: "Su botón de cierre.",
		},
		timeout: {
			description:
				"Cuánto se queda, en milisegundos, no menos de 5000. 0 lo mantiene hasta que se cierra. El área de pruebas empieza en 0 para que se quede.",
		},
		closeLabel: {
			description: "Cómo se llama el botón de cierre para los lectores de pantalla.",
		},
		open: {
			description: "Si se muestra. Se cierra cuando se acaba su tiempo o se cierra.",
		},
		id: {
			description: "Qué toast de la cola es. El mismo id dos veces sustituye al primero.",
		},
	},
	presets: {
		default: "Predeterminado",
		info: "Información",
		positive: "Positiva",
		negative: "Negativa",
		long: "Mensaje largo",
		notDismissable: "No descartable",
	},
	events: {
		action: "Se pulsó su botón; luego el toast se cierra.",
		close: "Se cerró; el reason del detail es timeout, button o action.",
	},
	slots: {
		default: "El mensaje, en lugar de message.",
	},
	demo: {
		show: "Mostrar como toast",
		region: "Notificaciones",
		calls: "Con qué se llamaron las funciones",
		none: "Pulsa Deshacer, cierra un toast o deja que uno caduque.",
	},
};
