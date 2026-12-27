// <form> in es. Keys follow form.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Formulario",
	description:
		"Campos con sus etiquetas, encima o en una columna propia al lado, y los botones que lo envían. Cada campo va en un FormItem con su etiqueta. Es un formulario de verdad: Intro lo envía, el navegador comprueba los campos obligatorios y submit trae los valores.",
	props: {
		labelPosition: {
			description: "Etiquetas encima de sus campos, o en una columna propia al lado.",
		},
		labelAlignment: {
			description: "Cómo se alinean en su columna las etiquetas al lado de los campos.",
		},
		disabled: {
			description: "Desactiva todos sus campos a la vez.",
		},
		name: {
			description: "El nombre del formulario, para los scripts de la página.",
		},
		action: {
			description:
				"Adónde lo envía el navegador. Vacío lo deja en la página: submit trae los valores y la página los envía.",
		},
		method: {
			description: "Cómo lo envía el navegador, cuando tiene action.",
		},
		noValidate: {
			description: "Omite las comprobaciones del navegador, para una página que hace las suyas.",
		},
		label: {
			description:
				"Cómo se llama el formulario para los lectores de pantalla, lo que lo convierte en un punto de referencia.",
		},
	},
	presets: {
		default: "Etiquetas encima",
		side: "Etiquetas al lado",
		sideEnd: "Etiquetas al lado, al final",
		disabled: "Desactivado",
	},
	events: {
		submit: "Se envió; el detail trae values, uno por nombre de campo, y el elemento del formulario.",
		reset: "Todos los campos volvieron a su estado inicial.",
	},
	slots: {
		default: "Los FormItem, cada uno con una etiqueta y su campo.",
	},
	demo: {
		name: "Nombre",
		email: "Correo electrónico",
		updates: "Enviarme novedades",
		reset: "Borrar",
		send: "Enviar",
	},
};
