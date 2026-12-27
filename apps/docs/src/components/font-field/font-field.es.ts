// <font-field> in es. Keys follow font-field.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Campo de fuente",
	description:
		"Una tipografía, puesta entera o por partes. Familia, grosor, tamaño, estilo y altura de línea solo tienen sentido juntos, así que se dibujan las cinco con una muestra debajo; `facet` deja una sola parte, para una fila que solo da una.",
	props: {
		clearable: {
			description: "Ofrece, al principio de la lista de cada parte, una fila que la vacía.",
		},
		family: {
			description:
				"La familia tipográfica, tal como se escribió o eligió: una pila, o `var(--spectrum-serif-font-family-stack)`.",
		},
		weight: {
			description: "El grosor, guardado tal cual. En una página con tema suele ser un nombre y no un número.",
		},
		fontSize: {
			description: "El tamaño de letra. Se llama `fontSize` porque `size` es el tamaño del propio campo.",
		},
		fontStyle: {
			description: "El estilo de letra. Se llama `fontStyle` porque `style` es el atributo de estilo en línea.",
		},
		lineHeight: {
			description: "La altura de línea, un número o una longitud.",
		},
		facet: {
			description: "Qué parte única es el campo. Vacío dibuja las cinco.",
		},
		label: {
			description: "Las palabras sobre el campo, o sobre las cinco filas.",
		},
		sample: {
			description: "Las palabras dibujadas con lo que el campo tiene puesto.",
		},
		showSample: {
			description: "Dibujar la muestra debajo de las filas.",
		},
		variables: {
			description:
				"Ofrecer también las variables que declara la página, limitadas a las que sirven para la parte que se está poniendo. Así se llega a la escala tipográfica de Spectrum.",
		},
		letterSpacing: {
			description: "El espacio entre letras, tal como se escribió. Una longitud o `normal`.",
		},
		wordSpacing: {
			description: "El espacio entre palabras, tal como se escribió.",
		},
		textTransform: {
			description: "Mayúsculas y minúsculas: `uppercase`, `lowercase`, `capitalize`, o nada.",
		},
		textDecoration: {
			description: "La línea que cruza, subraya o sobraya el texto.",
		},
		textAlign: {
			description: "Cómo se colocan las líneas en el espacio que tienen.",
		},
		verticalAlign: {
			description:
				"Dónde queda el texto respecto a la línea base. Esto mueve la línea base, cosa que `Superíndice` no hace.",
		},
		variantPosition: {
			description:
				"Pide a la fuente sus propios glifos de superíndice o subíndice. Una fuente que no los tiene se queda igual, así que puede parecer que no hace nada.",
		},
		variantCaps: {
			description: "Versalitas y las demás variantes de caja que lleve la fuente.",
		},
		variantNumeric: {
			description:
				"Qué cifras usa la fuente — `tabular-nums` para una columna que cuadre, `oldstyle-nums` para texto corrido.",
		},
		fontFeatures: {
			description: "Funciones OpenType por su etiqueta, como las toma CSS: `'tnum' 1`.",
		},
		extras: {
			description: "Dibujar el último botón del grupo, que abre el resto de la tipografía.",
		},
		keywords: {
			description:
				"Ofrecer también las palabras clave propias de CSS de cada parte — `bold`, `oblique`, `sans-serif` — junto a los tokens. Las escalas de Spectrum no cubren ninguna de estas propiedades por completo.",
		},
		size: {
			description: "Tamaño de los campos y de sus controles.",
		},
		quiet: {
			description: "Quita el borde hasta que se usa el campo.",
		},
		sideLabel: {
			description: "Las etiquetas al lado de los campos en vez de encima.",
		},
		fullWidth: {
			description: "El campo ocupa todo lo que lo contiene.",
		},
		validation: {
			description: "Válido, no válido, o ninguno.",
		},
		helpText: {
			description: "Una línea debajo del campo.",
		},
		errorText: {
			description: "Sustituye al texto de ayuda mientras el campo no es válido.",
		},
		required: {
			description: "El formulario no se envía sin esto.",
		},
		readOnly: {
			description: "Se muestra y se lee, pero no se cambia.",
		},
		disabled: {
			description: "El campo no se puede usar.",
		},
		name: {
			description: "El nombre con el que un formulario enviaría las partes; cada fila añade el suyo.",
		},
		resolved: {
			description: "En qué queda aquí cada parte, como pares `facet=valor`. Lo escribe el componente.",
		},
		query: {
			description:
				"Lo que se ha escrito en el cuadro de la lista abierta, que reduce las filas de debajo. Lo escribe el componente.",
		},
		openFacet: {
			description: "Qué lista está abierta, si hay alguna.",
		},
	},
	presets: {
		default: "Por defecto",
		aSerifBody: "Cuerpo con serifa",
		oneFacet: "Solo una parte",
		plainValues: "Valores sueltos",
		pageVariables: "Variables de la página",
		disabled: "Desactivado",
	},
	events: {
		change: "Una parte cambió.",
		input: "Se está escribiendo una parte.",
		open: "Una lista se abrió o se cerró.",
	},
};
