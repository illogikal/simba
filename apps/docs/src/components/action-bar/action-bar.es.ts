// <action-bar> in es. Keys follow action-bar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Barra de acciones",
	description:
		"La barra que aparece cuando hay algo seleccionado: dice cuántos elementos son y ofrece qué hacer con ellos. Las acciones son sus hijos, normalmente un grupo de acciones.",
	props: {
		open: {
			description: "Despliega la barra. Cerrada no tiene altura y nada en ella es alcanzable.",
		},
		selection: {
			description: "Lo que está seleccionado, en palabras: «2 seleccionados». La app cuenta, la barra muestra.",
		},
		label: {
			description:
				"El nombre accesible de la barra. Sin él se usa el texto de la selección, que cambia con el recuento.",
		},
		closeLabel: {
			description: "El nombre accesible del botón de cerrar.",
		},
		emphasized: {
			description: "Una barra más oscura, para cuando se sitúa sobre el contenido.",
		},
		sticky: {
			description: "Se queda pegada al fondo de su contenedor al desplazar la página.",
		},
		fixed: {
			description: "Fija la barra a la ventana en lugar de al contenedor.",
		},
		flexible: {
			description: "Ocupa todo el ancho disponible en vez de mantener su ancho máximo.",
		},
	},
	presets: {
		default: "Predeterminado",
		emphasized: "Enfatizado",
		flexible: "Flexible",
		closed: "Cerrada",
	},
	demo: {
		edit: "Editar",
		copy: "Duplicar",
		delete: "Eliminar",
	},
	slots: {
		default: "Qué hacer con la selección, normalmente un `<ActionGroup>`.",
	},
	events: {
		close: "Se pulsó el botón de cerrar. Limpia la selección: la barra no lo hace.",
	},
};
