// <icon> in es. Keys follow icon.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Icono",
	description:
		"Un icono de flujo de trabajo de Spectrum por nombre, dibujado en el color de texto actual. Dele una etiqueta cuando tenga significado por sí solo; déjela vacía cuando el texto adyacente ya diga lo mismo.",
	props: {
		iconSet: {
			description:
				"Qué tipo de icono es el nombre: un icono de flujo de trabajo de un paquete de iconos, o uno de los iconos de interfaz de Spectrum (como Chevron100), cuyo tamaño va en el nombre.",
		},
		fill: {
			description:
				"El color con que se dibuja el icono, cualquier color CSS. Vacío toma el color del texto que lo rodea.",
		},
		name: {
			description:
				"El nombre del icono. Un icono de flujo de trabajo solo (`Edit`, `Star`); uno de otro conjunto con su paquete delante: `ui:ChevronDown100` para los iconos de interfaz de Spectrum, `lucide:rocket`, `flags:jp`. El menú de bibliotecas del campo elige el conjunto y su lista muestra cada icono.",
		},
		size: {
			description: "Tamaño del icono de Spectrum.",
		},
		label: {
			description: "Nombre accesible. Vacío: el icono es decorativo y está oculto para los lectores de pantalla.",
			placeholder: "p. ej. Favorite",
		},
		flipRtl: {
			description:
				"Reflejar el icono en páginas de derecha a izquierda (para flechas y otros iconos dependientes de la dirección). De izquierda a derecha no hace nada: ponga la Dirección en RTL arriba de la página para verlo.",
		},
	},
	presets: {
		filled: "Un color propio",
		uiIcon: "Un icono de interfaz",
		default: "Predeterminado",
		largeLabelled: "Grande, con etiqueta",
		directionAware: "Consciente de la dirección",
		small: "Pequeño",
		lucide: "De Lucide",
		tabler: "De Tabler",
		phosphor: "De Phosphor, a dos tonos",
		spinner: "Un indicador animado",
	},
};
