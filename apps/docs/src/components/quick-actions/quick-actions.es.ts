// <quick-actions> in es. Keys follow quick-actions.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Acciones rápidas",
	description:
		"La pequeña barra de botones que aparece sobre algo — una tarjeta, una imagen, una fila — con las dos o tres cosas que harías con ello.",
	props: {
		open: {
			description: "Si la barra está visible. Normalmente la página lo deja en manos de onHover.",
		},
		onHover: {
			description:
				"Mostrar la barra mientras el puntero está sobre el elemento al que pertenece, o mientras algo dentro tiene el teclado.",
		},
		placement: {
			description: "En qué esquina de ese elemento se coloca.",
		},
		label: {
			description: "Para qué es el conjunto de botones; se lee como el nombre del grupo.",
		},
		overlay: {
			description: "Un velo tras los botones, para una barra sobre una imagen donde si no no tendrían dónde apoyarse.",
		},
		disabled: {
			description: "Ninguna barra. No atenuada: una barra deshabilitada simplemente no se dibuja.",
		},
	},
	presets: {
		default: "Predeterminado",
		bottomStart: "Abajo a la izquierda",
		overlay: "Sobre una imagen",
		always: "Siempre visible",
	},
	slots: {
		default: "Los botones: ActionButton, normalmente solo con icono y discretos.",
	},
	demo: {
		edit: "Editar",
		delete: "Eliminar",
		hover: "Pasa el puntero o entra con Tab",
	},
};
