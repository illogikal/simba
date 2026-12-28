// <data-picker> in es. Keys follow data-picker.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Selector de datos",
	description:
		"Un cuadro combinado con una lista ya incorporada —países, estados de EE. UU., zonas horarias— acotada y ordenada por sus propias props en lugar de escribir las opciones.",
	props: {
		kind: {
			description: "De qué lista salen las filas.",
		},
		only: {
			description: 'Conservar solo estos, por valor: "US,CA,MX". Vacío significa todos.',
		},
		except: {
			description: "Quitar estos, por valor. Se aplica después de `only`, así que siempre gana.",
		},
		first: {
			description: "Fijar estos arriba, en el orden dado, por encima de cualquier encabezado.",
		},
		sections: {
			description: "Dibujar los encabezados propios de la lista, cuando los tiene.",
		},
		locale: {
			description: "En qué idioma se nombran las cosas. Vacío significa el de la página.",
		},
		icons: {
			description:
				"Dibujar el icono propio del paquete en cada fila y en el campo, donde lo tenga: la bandera del país para países y prefijos telefónicos, y la del país emisor para monedas. Las banderas necesitan registerIconSets() de simba/icon-sets.",
		},
		names: {
			description:
				"Cómo se nombran los idiomas: en el idioma de la página (page), cada uno en el suyo (own: Deutsch, 日本語) o ambos (both: Deutsch — alemán). Siempre en el orden de la página. Las demás listas lo ignoran.",
		},
	},
	presets: {
		default: "Todos los países",
		pinned: "Con los habituales primero",
		narrowed: "Solo unos pocos países",
		states: "Estados, agrupados",
		zones: "Zonas horarias, agrupadas",
		multiple: "Más de un país",
		dialing: "Prefijo telefónico del país",
		plain: "Sin banderas",
		money: "Moneda",
		languages: "Idiomas con su propio nombre",
	},
	events: {
		input: "Mientras se escribe en el campo.",
		change: "Cuando se ha elegido una fila.",
	},
};
