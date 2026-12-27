/**
 * Español. Traducido de locales/en.ts; mismas claves y marcadores `%{…}` (ver ese archivo
 * y ../index.ts). `one`/`other` son formas de plural; `code` y [link](/path) los renderiza
 * docs/rich.imba y se mantienen igual.
 */
import type { Messages } from "../index";

const es: Messages = {
	guides: {
		data: "Datos estáticos",
		getStarted: "Primeros pasos",
		preview: "Vista previa de componentes",
		variables: "Variables CSS",
		theme: "Tema",
		colors: "Estudio de color",
		formSubmit: "Envío de formulario",
		why: "Por qué simba",
		showcase: "Showcase",
		layouts: "Diseños",
	},
	layouts: {
		title: "Diseños",
		description:
			"Los componentes que ordenan a los demás: filas y columnas, cuadrículas, superficies, el encabezado y la barra de herramientas de una página y el marco de toda una aplicación. Usan el espaciado de Spectrum, responden al espacio que tienen y no a la ventana, y cuestan lo mismo que un div.",
		onThisPage: "En esta página",
		sections: {
			rows: "Filas y columnas",
			grids: "Cuadrículas",
			surfaces: "Superficies y ancho",
			pages: "Encabezado, barra y desplazamiento de una página",
			frame: "El marco de una aplicación",
			values: "Valores de espaciado",
		},
		rows: {
			body: "[Flex](/components/flex) coloca sus hijos en una fila o columna con espacio entre ellos, y [Spacer](/components/spacer) ocupa el espacio que queda y empuja lo siguiente al final. Con `list`, un Flex es una lista que cuenta un lector de pantalla. No hay `reverse` ni `order`: ambos muestran las cosas en un orden que el teclado no sigue.",
		},
		grids: {
			body: "[Grid](/components/grid) coloca sus hijos en columnas: un número fijo, tantas como quepan con un ancho mínimo, o columnas que tú midas. `stackBelow` la convierte en una sola columna donde la propia cuadrícula se queda sin espacio, así que una cuadrícula en una tarjeta estrecha se apila aunque la ventana sea ancha. Las columnas siempre pueden encogerse, de modo que una línea larga se desplaza en su celda en lugar de ensanchar la página.",
		},
		surfaces: {
			body: "[Box](/components/box) es una superficie: una de las capas de fondo de Spectrum, con espacio interior y normalmente un borde. Card le añade título y acciones, y Well es el marco hundido. [Container](/components/container) mantiene el contenido a un ancho legible, con espacio a cada lado.",
		},
		pages: {
			body: "[PageHeader](/components/page-header) es el título de una página, una línea sobre para qué sirve y sus acciones, que pasan debajo del título cuando el encabezado se queda sin espacio. [Toolbar](/components/toolbar) convierte una fila de controles en una sola parada de Tab dentro de la cual se mueven las flechas, y [ScrollArea](/components/scroll-area) es una caja que se desplaza por sí sola y, con nombre, se puede desplazar con el teclado.",
		},
		frame: {
			body: "[AppFrame](/components/app-frame) es el armazón de una aplicación: encabezado, navegación junto a la página, la página y, si los hay, un panel lateral y un pie, cada uno con el punto de referencia que espera un lector de pantalla. Cuando el marco es estrecho, la navegación pasa a un panel detrás de un botón de menú. Este sitio es uno; el ejemplo de abajo está contenido, así que enmarca su caja y no la ventana.",
		},
		values: {
			body: "Los huecos y el relleno aceptan un número de la escala de espaciado de Spectrum —`'300'` es `--spectrum-spacing-300`, así que un tema que cambie el token mueve todos los diseños que lo usan— o cualquier valor de espaciado CSS, y ambos se mezclan en un mismo valor. Cualquier otra cosa, un color o un número sin unidad, se rechaza, con un aviso en desarrollo.",
		},
		demo: {
			inbox: "Recibidos",
			markRead: "Marcar todo leído",
			compose: "Redactar",
			card: "Tarjeta %{n}",
			wide: "Dos partes del espacio",
			narrow: "Una parte",
			layer1: "Capa 1, con borde",
			layer2: "Capa 2",
			elevated: "Elevada",
			files: "Archivos",
			filesDescription: "Todo lo que ha compartido tu equipo.",
			upload: "Subir",
			tiles: "Mosaico",
			list: "Lista",
			find: "Buscar un archivo",
			file: "Archivo %{n}",
			folders: "Carpetas",
			menu: "Menú",
			brand: "Simba Mail",
			sent: "Enviados",
		},
	},
	data: {
		title: "Datos estáticos",
		description:
			"Listas que toda aplicación necesita y nadie disfruta escribiendo: países, estados, zonas horarias, unidades. Vienen como datos que puedes importar y como un selector que carga una de ellas.",
		onThisPage: "En esta página",
		sections: {
			try: "Pruébalo",
			pickers: "Uno por paquete",
			packs: "Qué se incluye",
			filtering: "Acotar una lista",
			staleness: "Mantenerlo al día",
		},
		try: {
			body: "Un `DataPicker` es un combo con la lista ya dentro. Escribe para acotar; los nombres salen en el idioma de la página, porque vienen del navegador y no de un archivo de este repositorio.",
			label: "País",
		},
		pickers: {
			body: "Trece etiquetas, una por paquete. Cada una es `DataPicker` con `kind` ya puesto y nada más cambiado, porque `<BloodTypePicker>` se lee mejor en un formulario que `<DataPicker kind='blood-types'>`. Todas las props del combo siguen funcionando, y `kind=` sigue mandando.",
		},
		packs: {
			body: "%{count} paquetes. Un paquete son datos más una nota que dice de dónde salieron y cuándo se miraron por última vez.",
			caption: "Cada paquete, su fuente y el día en que se puso al día.",
			fromEngine: "del motor",
			columns: {
				kind: "kind",
				rows: "Filas",
				source: "Fuente",
				checked: "Última revisión",
			},
		},
		filtering: {
			body: "Pocos formularios quieren los 250 países arriba del todo. Todos los paquetes aceptan los mismos cuatro, y se combinan: `only`, luego `except`, luego `first`.",
			props: {
				only: "Quedarse solo con estos, por código.",
				except: "Quitar estos.",
				first: "Subir estos arriba, sin sacarlos de la lista de abajo.",
				sections: "Dibujar los encabezados propios del paquete, cuando los tiene.",
				locale: "Nombrar las filas en este idioma en lugar del de la página.",
			},
		},
		staleness: {
			body: "Los datos que alguna vez fueron correctos son los que se estropean en silencio. Cada paquete anota el día de su última revisión y cada cuánto conviene repetirla, y `bun run data:check` dice cuáles van con retraso. Termina con código distinto de cero, así que un paso de CI puede fallar por ello.",
			drift:
				"Eso responde si alguien ha *mirado*. Si los datos siguen siendo *correctos* lo comprueba un test, y corre sin red: todo código debe seguir resolviéndose contra las tablas del propio navegador, y dos códigos no pueden dar el mismo nombre — que es como se ve por dentro un código retirado, porque CLDR redirige los códigos jubilados a sus sucesores en vez de eliminarlos.",
		},
		cadence: {
			never: "fijo",
			years: "anual",
			months: "mensual",
			weeks: "semanal",
		},
	},
	app: {
		brandName: "Simba",
		pageTitle: "%{name} · simba",
		pageFailed: "Esta parte del sitio no se cargó.",
		retry: "Reintentar",
		components: "Componentes",
		guides: "Guías",
		siteNav: "Sitio",
		// the button that opens the navigation on a narrow window
		menu: "Menú",
		filterComponents: "Filtrar componentes",
		noComponentsMatch: "Ningún componente coincide con «%{query}»",
		home: {
			description:
				"Componentes de Imba con el estilo de Adobe Spectrum. Cada componente consta de tres archivos Imba: la etiqueta, el CSS de Spectrum copiado a Imba (.styles.imba) y un store de mobx-state-tree con todos sus datos (.store.imba). Su página aquí tiene una vista previa en vivo, opciones, un editor de código bidireccional, la API y las anulaciones --mod-* de Spectrum.",
			useComponent: "Usar un componente",
			why: "¿Por qué simba?",
		},
		notFound: {
			title: "No encontrado",
			body: "No hay ninguna página en %{path}.",
			back: "Volver al resumen",
		},
	},
	vision: {
		none: "Normal",
		protanopia: "Protanopia",
		protanomaly: "Protanomalía",
		deuteranopia: "Deuteranopia",
		deuteranomaly: "Deuteranomalía",
		tritanopia: "Tritanopia",
		tritanomaly: "Tritanomalía",
		achromatopsia: "Acromatopsia",
	},
	docPage: {
		tabs: {
			options: "Opciones",
			code: "Código",
			api: "API",
			mods: "Mods",
		},
		backgrounds: {
			auto: "Auto",
			default: "Página",
			light: "Claro",
			dark: "Oscuro",
			checker: "Tablero",
		},
		previewRegion: "Vista previa de %{name}",
		preset: "Preajuste",
		custom: "Personalizado",
		background: "Fondo",
		vision: "Visión",
		linkCopied: "Enlace copiado",
		copyLink: "Copiar enlace",
		reset: "Restablecer",
		noPreview: "Sin vista previa para %{id}.",
		sections: "Secciones de documentación",
		code: {
			problems: {
				one: "%{count} problema — la vista previa conserva el último código válido",
				other: "%{count} problemas — la vista previa conserva el último código válido",
			},
			hint: "Edite el código: la vista previa y las opciones lo siguen",
			copied: "Copiado",
			copy: "Copiar código",
			issue: "Línea %{line}: %{message}",
		},
	},
	theme: {
		color: {
			label: "Tema",
			light: "Claro",
			dark: "Oscuro",
			system: "Sistema",
		},
		scale: {
			label: "Escala",
			medium: "Media",
			large: "Grande",
		},
		dir: {
			label: "Dirección",
			ltr: "LTR",
			rtl: "RTL",
		},
		express: "Express",
		// the switch that shows the custom theme or simba's own look; %{name} is the theme's name
		custom: "Usar «%{name}»",
		language: "Idioma",
	},
	api: {
		props: "Props",
		slots: "Slots",
		events: "Eventos",
		name: "Nombre",
		description: "Descripción",
		type: "Tipo",
		default: "Predeterminado",
		styles: "Estilos: ",
		spectrumDocs: "Documentación de Spectrum CSS",
		iconType: "nombre de icono de flujo de trabajo",
		colorType: "color CSS",
		colorListType: "colores CSS separados por comas",
	},
	docs: {
		aboutProp: "Acerca de %{name}",
		coerce: {
			boolean: "se esperaba sí o no",
			number: "se esperaba un número",
			enum: "se esperaba uno de %{values}",
			text: "se esperaba texto",
		},
		groups: {
			behaviour: "Comportamiento",
			props: "Props",
			content: "Contenido",
			appearance: "Apariencia",
			state: "Estado",
			link: "Enlace",
			form: "Formulario",
			icon: "Icono",
			accessibility: "Accesibilidad",
			progress: "Progreso",
		},
		values: {
			auto: "Automático",
			elevated: "Elevada",
			"2": "Capa 2",
			"1": "Capa 1",
			base: "Base",
			evenly: "Espacio uniforme",
			around: "Espacio alrededor",
			between: "Espacio entre",
			baseline: "Línea base",
			stretch: "Estirar",
			column: "Columna",
			row: "Fila",
			clear: "Transparente",
			heading: "Título",
			body: "Cuerpo",
			detail: "Detalle",
			code: "Código",
			overflow: "Desbordamiento",
			workflow: "Flujo de trabajo",
			ui: "Interfaz",
			confirmation: "Confirmación",
			information: "Información",
			destructive: "Destructiva",
			side: "Al lado",
			detached: "Separada",
			thumbnail: "Miniatura",
			help: "Ayuda",
			heavy: "Gruesa",
			letterSpacing: "Espaciado entre letras",
			wordSpacing: "Espaciado entre palabras",
			transform: "Mayúsculas y minúsculas",
			decoration: "Decoración",
			align: "Alineación",
			verticalAlign: "Alineación vertical",
			position: "Superíndice",
			caps: "Versalitas",
			numeric: "Cifras",
			features: "Funciones tipográficas",
			more: "Más",
			all: "Las cinco partes",
			weight: "Grosor",
			size: "Tamaño",
			family: "Familia",
			style: "Estilo",
			lineHeight: "Altura de línea",
			corners: "Esquinas",
			circular: "Circular",
			color: "Color",
			hue: "Tono",
			opacity: "Opacidad",
			photo: "Una foto",
			photos: "Imágenes",
			papers: "Documentos",
			mixed: "Imágenes y archivos",
			asc: "De menor a mayor",
			desc: "De mayor a menor",
			rectangle: "Rectángulo",
			password: "Contraseña",
			time: "Hora",
			noSearchResults: "Sin resultados",
			timeout: "Tiempo agotado",
			unauthorized: "No permitido",
			unavailable: "No disponible",
			search: "Búsqueda",
			text: "Texto",
			date: "Fecha",
			number: "Número",
			email: "Correo",
			tel: "Teléfono",
			url: "Dirección web",
			"top-start": "Arriba a la izquierda",
			"top-end": "Arriba a la derecha",
			"bottom-start": "Abajo a la izquierda",
			"bottom-end": "Abajo a la derecha",
			page: "Botones de página",
			and: "Todas",
			or: "Cualquiera",
			menu: "Cosas que hacer",
			listbox: "Opciones",
			single: "De una en una",
			multiple: "Varias",
			explicit: "Escribir la página",
			button: "Anterior y siguiente",
			standalone: "Por su cuenta",
			marker: "Franja de rotulador",
			full: "Línea entera",
			underline: "Subrayado",
			upload: "Subir",
			notFound: "Sin resultados",
			error: "Error",
			polite: "Esperar un hueco",
			assertive: "Interrumpir",
			staticBlack: "Negro fijo",
			inline: "En la línea",
			screen: "Sobre la página",
			invalid: "Comprobado y erróneo",
			valid: "Comprobado y correcto",
			contains: "En cualquier parte",
			starts: "Al principio",
			decimal: "Número llano",
			currency: "Dinero",
			percent: "Porcentaje",
			browser: "Ventana de navegador",
			phone: "Teléfono",
			both: "Los dos",
			square: "Cuadrado",
			"hue-lightness": "Arcoíris: tono y claridad",
			"hue-saturation": "Arcoíris: tono e intensidad",
			hsv: "HSV",
			oklch: "OKLCH",
			okhsv: "OKHSV",
			hex: "Hex",
			rgb: "rgb()",
			hsl: "hsl()",
			x: "Cuánto color",
			y: "Qué tan claro",
			saturation: "Cuánto color",
			value: "Qué tan claro",
			alpha: "Qué tan opaco",
			center: "Centro",
			"space-between": "Repartidos",
			vertical: "De pie",
			horizontal: "Tumbada",
			overBackground: "Sobre fondo",
			staticWhite: "Blanco fijo",
			pointerdown: "Al pulsar",
			click: "Al soltar",
			start: "Borde inicial",
			end: "Borde final",
			compact: "Compacto",
			regular: "Normal",
			spacious: "Amplio",
			checkbox: "Marca en la esquina",
			ordered: "Numerado",
			highlight: "Solo resaltar",
			image: "Imagen",
			file: "Archivo",
			folder: "Carpeta",
			chevron: "Galón",
			slash: "Barra",
			dot: "Punto",
			toolbar: "Barra de herramientas",
			group: "Grupo",
			left: "Izquierda",
			right: "Derecha",
			informative: "Informativo",
			neutral: "Neutro",
			colored: "Por estado",
			positive: "Positivo",
			notice: "Aviso",
			negative: "Negativo",
			gray: "Gris",
			red: "Rojo",
			orange: "Naranja",
			yellow: "Amarillo",
			chartreuse: "Chartreuse",
			celery: "Apio",
			green: "Verde",
			seafoam: "Verde mar",
			cyan: "Cian",
			indigo: "Índigo",
			purple: "Morado",
			fuchsia: "Fucsia",
			magenta: "Magenta",
			blue: "Azul",
			none: "Sin fijar",
			"block-start": "Arriba",
			"block-end": "Abajo",
			"inline-start": "Inicio",
			"inline-end": "Fin",
			online: "En línea",
			idle: "Ausente",
			busy: "Ocupado",
			offline: "Desconectado",
			XXXS: "Extra extra extra pequeño",
			XXXL: "Extra extra extra grande",
			standard: "Estándar",
			quiet: "Discreto",
			white: "Blanco estático",
			black: "Negro estático",
			default: "Predeterminado",
			current: "Color del texto",
			XXS: "Extra extra pequeño",
			XS: "Extra pequeño",
			S: "Pequeño",
			M: "Mediano",
			L: "Grande",
			XL: "Extra grande",
			XXL: "Extra extra grande",
			accent: "Acento",
			primary: "Primario",
			secondary: "Secundario",
			success: "Éxito",
			danger: "Peligro",
			warning: "Advertencia",
			info: "Información",
			light: "Claro",
			dark: "Oscuro",
			fill: "Relleno",
			outline: "Contorno",
			top: "Arriba",
			bottom: "Abajo",
			fullscreen: "Pantalla completa",
			fullscreenTakeover: "De borde a borde",
			verticalRight: "Lado derecho",
			step: "De uno en uno",
			continuous: "No se detiene",
		},
	},
	components: {
		"app-frame": {
			name: "Marco de aplicación",
			description:
				"El armazón de una aplicación: encabezado, navegación lateral, la página y, si los hay, un panel lateral y un pie, cada uno con el punto de referencia que espera un lector de pantalla. Cuando el marco, no la ventana, es estrecho, la navegación pasa a un panel que abre un botón de menú.",
			props: {
				stickyHeader: { description: "El encabezado se queda arriba al desplazarse, y la navegación a su lado." },
				navWidth: { description: "El ancho de la navegación junto a la página: una longitud CSS o píxeles." },
				asideWidth: { description: "El ancho del panel lateral, si lo hay." },
				narrowAt: {
					description:
						"Por debajo de este ancho —el del marco— la navegación pasa a un panel que abre un botón de menú. Vacío: nunca.",
				},
				navOpen: { description: "El panel está abierto (solo en estrecho)." },
				contained: {
					description:
						"Llena lo que lo contiene en vez de la ventana, para una aplicación dentro de una página; el panel se desliza solo sobre el marco.",
				},
				navLabel: { description: "Cómo se llama la navegación; se lee como nombre del punto de referencia." },
				menuLabel: { description: "Cómo se llama el botón de menú que la abre." },
			},
			presets: {
				default: "Ancho",
				narrow: "Estrecho",
				narrowOpen: "Estrecho, menú abierto",
			},
			slots: {
				header: "Lo que va arriba: la marca, los controles de toda la aplicación.",
				nav: "La navegación lateral, normalmente un SideNav.",
				default: "La página.",
				aside: "Algo junto a la página: detalles, ayuda, actividad.",
				footer: "Lo que va abajo.",
			},
			demo: {
				aside: "Detalles del mensaje abierto",
				brand: "Simba Mail",
				sections: "Carpetas",
				inbox: "Recibidos",
				sent: "Enviados",
				drafts: "Borradores",
				page: "Aquí va la página.",
				footer: "Un pie de página",
			},
		},
		"scroll-area": {
			name: "Área de desplazamiento",
			description:
				"Una caja que se desplaza por sí sola y no arrastra la página. Con nombre, es una región con su propia parada de Tab, para que el teclado también pueda desplazarla.",
			props: {
				direction: { description: "En qué sentido se desplaza." },
				maxHeight: { description: "Lo máximo que crece antes de desplazarse: una longitud CSS o píxeles." },
				label: { description: "Lo que contiene; se lee como nombre de una región. Con nombre, tiene parada de Tab." },
				contain: { description: "Un desplazamiento que llega al final no sigue con la página de detrás." },
			},
			presets: {
				default: "Hacia abajo",
				horizontal: "De lado",
			},
			slots: {
				default: "Lo que se desplaza.",
			},
			demo: {
				row: "Fila %{n}",
			},
		},
		toolbar: {
			name: "Barra de herramientas",
			description:
				"Una fila de controles que el teclado trata como una sola parada: Tab entra en el último usado, las flechas se mueven entre ellos y Tab sale. Los campos de texto conservan sus flechas.",
			props: {
				size: {
					description:
						"Un tamaño para sus controles: cada uno que no tenga tamaño propio toma este. Auto los deja como están.",
				},
				overflow: {
					description:
						"Los botones que no caben van a un menú Más al final en lugar de a otra línea. Solo se mueven botones; un selector o una búsqueda se quedan.",
				},
				moreLabel: { description: "Cómo se llama el botón del menú Más." },
				label: {
					description: "Para qué son los controles; se lee como nombre de la barra. Necesario si hay más de una.",
				},
				wrap: { description: "Los controles que no caben pasan a otra línea en lugar de cortarse." },
				gap: { description: "El espacio entre controles: un número de Spectrum o un valor CSS." },
				plainTabbing: { description: "Desactiva las flechas y deja cada control con su propia parada de Tab." },
			},
			presets: {
				small: "Controles pequeños",
				overflow: "Menú Más",
				default: "Flechas",
				plainTabbing: "Cada control, una parada de Tab",
			},
			slots: {
				default: "Los controles, en orden.",
			},
			demo: {
				bold: "Negrita",
				italic: "Cursiva",
				underline: "Subrayado",
				style: "Estilo",
				body: "Cuerpo",
				heading: "Encabezado",
				find: "Buscar",
			},
		},
		container: {
			name: "Contenedor",
			description:
				"Mantiene el contenido a un ancho legible, con espacio a ambos lados. S es una columna de lectura, M una página de formularios, L una página con tablas; o un ancho propio.",
			props: {
				size: { description: "Hasta qué ancho puede llegar el contenido." },
				maxWidth: { description: "Un ancho propio en lugar del del tamaño: una longitud CSS o píxeles." },
				padding: { description: "Espacio a cada lado, que es lo único que tiene una ventana estrecha." },
				centered: { description: "En el centro en lugar de al principio." },
			},
			presets: {
				default: "Página ancha",
				reading: "Columna de lectura",
				own: "Ancho propio",
			},
			slots: {
				default: "El contenido de la página.",
			},
			demo: {
				content: "Contenido",
			},
		},
		"page-header": {
			name: "Encabezado de página",
			description:
				"El título de una página, una línea sobre para qué sirve y sus acciones en la misma fila. Las acciones pasan debajo del título cuando el encabezado, no la ventana, se queda sin espacio.",
			props: {
				heading: { description: "El título de la página." },
				description: { description: "Una o dos frases bajo el título." },
				level: { description: "Qué nivel de encabezado es en el esquema; el título de la página es su h1." },
				size: { description: "El tamaño del título, en la escala de encabezados de Spectrum." },
				divider: { description: "Una línea bajo todo el encabezado, entre él y la página." },
			},
			presets: {
				default: "Con una acción",
				divider: "Con separador",
				small: "Tamaño de sección",
			},
			slots: {
				actions: "Botones para lo que se puede hacer en la página, al final de la fila del título.",
				default: "Lo que va bajo todo el encabezado: migas de pan, pestañas.",
			},
			demo: {
				action: "Redactar",
			},
		},
		"visually-hidden": {
			name: "Oculto visualmente",
			description:
				"Texto que lee un lector de pantalla y la página no muestra: el nombre de una columna de casillas, lo que hace un icono. Con focusable aparece al llegar con Tab, como un enlace para saltar.",
			props: {
				focusable: {
					description: "Visible mientras algo dentro tiene el foco del teclado: un enlace «Saltar al contenido».",
				},
			},
			slots: { default: "El texto o el enlace que se oculta." },
			presets: {
				default: "Texto oculto",
				skipLink: "Enlace para saltar",
			},
			demo: {
				note: "Aquí no se ve nada, pero un lector de pantalla lee «Tres mensajes nuevos».",
				hidden: "Tres mensajes nuevos",
				tab: "Pulsa Tab: el enlace de abajo aparece mientras tiene el foco.",
				skip: "Saltar al contenido",
			},
		},
		box: {
			name: "Box",
			description:
				"Una superficie sobre la que poner cosas: una de las capas de fondo de Spectrum, con espacio interior y, normalmente, un borde. Card añade título y acciones; Well es el marco hundido.",
			props: {
				layer: {
					description:
						"Qué fondo de Spectrum la pinta: la página (base), un panel sobre ella (1), algo sobre eso (2) o ninguno.",
				},
				padding: { description: "Espacio interior: un número de Spectrum o cualquier valor de espaciado CSS." },
				bordered: { description: "Una línea alrededor del borde, en el gris de las tarjetas de Spectrum." },
				radius: { description: "Lo redondeadas que son las esquinas." },
				label: {
					description:
						"Lo que contiene la caja; se lee como nombre de una región a la que puede saltar un lector de pantalla.",
				},
			},
			slots: { default: "Lo que contiene la caja." },
			presets: {
				default: "Panel",
				layer2: "Sobre un panel",
				elevated: "Elevada",
				region: "Región con nombre",
			},
			demo: {
				text: "Sobre una caja puede ir cualquier cosa.",
			},
		},
		spacer: {
			name: "Spacer",
			description:
				"Espacio en un Flex: todo el que queda, que empuja lo siguiente al otro extremo, o una cantidad fija. Un lector de pantalla lo omite.",
			props: {
				size: {
					description:
						"Vacío: todo el espacio restante. Con valor: exactamente eso, un número de Spectrum o un valor CSS.",
				},
			},
			presets: {
				default: "Todo lo que queda",
				fixed: "Una cantidad fija",
			},
		},
		grid: {
			name: "Grid",
			description:
				"Coloca sus hijos en columnas: un número fijo, tantas como quepan o las que tú midas. Puede apilarse en una sola columna cuando él, no la ventana, se queda sin espacio.",
			props: {
				columns: {
					description:
						"Cuántas columnas ('3'), 'auto' para tantas como quepan con minItemWidth, o las propias columnas ('2fr 1fr').",
				},
				minItemWidth: {
					description: "El ancho mínimo de una columna cuando columns es 'auto': una longitud CSS o píxeles.",
				},
				gap: { description: "El espacio entre celdas, como en Flex." },
				rowGap: { description: "El espacio entre filas, si difiere de gap." },
				align: { description: "Cómo se alinean las celdas en sus filas." },
				stackBelow: {
					description:
						"Por debajo de este ancho —el suyo, no el de la ventana— pasa a una sola columna. Una longitud CSS o píxeles.",
				},
				list: { description: "Los hijos son los elementos de una lista, que un lector de pantalla cuenta." },
				label: { description: "Cómo se llama la cuadrícula o la lista; se lee como su nombre." },
			},
			slots: { default: "Los hijos que se colocan en columnas." },
			presets: {
				default: "Tantas como quepan",
				three: "Tres columnas",
				split: "División que se apila",
				sidebar: "Fija y flexible",
			},
		},
		flex: {
			name: "Flex",
			description:
				"Coloca sus hijos en una fila o una columna, con espacio entre ellos. No tiene store propio, así que cuesta lo mismo que un div.",
			props: {
				direction: { description: "Si los hijos van en fila o en columna." },
				gap: {
					description:
						"El espacio entre los hijos: un número de la escala de Spectrum ('300') o cualquier valor de espaciado CSS ('1rem', 'clamp(…)').",
				},
				align: { description: "Cómo se alinean los hijos en el sentido transversal." },
				justify: { description: "Cómo reparten los hijos el espacio a lo largo de la dirección." },
				wrap: { description: "Los hijos que no caben pasan a otra línea." },
				inline: {
					description: "Se coloca en la línea de texto, tan ancho como sus hijos, en vez de ocupar una línea propia.",
				},
				padding: { description: "Espacio dentro del borde, como gap; hasta cuatro valores, como el padding de CSS." },
				list: { description: "Los hijos son los elementos de una lista, que un lector de pantalla cuenta." },
				label: { description: "Cómo se llama el grupo o la lista; se lee como su nombre." },
			},
			slots: { default: "Los hijos que se colocan." },
			presets: {
				default: "Predeterminado",
				column: "Columna",
				toolbar: "Extremos separados",
				wrapping: "Con salto de línea",
				css: "Valores CSS",
			},
		},
		"time-field": {
			name: "Campo de hora",
			description:
				"Una hora del día, escrita o elegida. Acepta la hora como la escribe la gente — 14:30, 2pm, 9h30 —, la muestra a la manera de quien lee y envía HH:MM en formato de 24 horas.",
			props: {
				value: { description: "La hora que envía un formulario: HH:MM en formato de 24 horas, o vacío." },
				text: { description: "Lo que hay en el campo mientras se escribe. Lo escribe el componente." },
				label: { description: "Las palabras sobre el campo." },
				placeholder: { description: "Se muestra mientras el campo está vacío." },
				locale: { description: "El idioma en que se escribe la hora. Vacío es el de quien lee." },
				min: {
					description: "La hora más temprana, como HH:MM. La lista empieza ahí y una hora anterior no es válida.",
				},
				max: {
					description: "La hora más tardía, como HH:MM. Si es anterior a min, el intervalo pasa de la medianoche.",
				},
				step: { description: "Minutos entre las horas de la lista, y cuánto mueven la hora las flechas." },
				size: { description: "Tamaño del campo y de sus controles." },
				quiet: { description: "Quita el borde del campo hasta que se usa." },
				sideLabel: { description: "La etiqueta al lado del campo en vez de encima." },
				fullWidth: { description: "El campo ocupa todo su contenedor." },
				clearable: { description: "Una cruz al final del campo que lo vacía." },
				validation: {
					description:
						"Válido, no válido o ninguno. Un texto que no es una hora, o una hora fuera de min y max, no es válido diga esto lo que diga.",
				},
				helpText: { description: "Una línea bajo el campo." },
				errorText: { description: "Sustituye al texto de ayuda mientras el campo no es válido." },
				required: { description: "El formulario no se envía sin él." },
				readOnly: { description: "Se muestra y se lee, pero no se cambia." },
				disabled: { description: "El campo no se puede usar." },
				name: { description: "El nombre con el que un formulario envía la hora, como HH:MM." },
				open: { description: "Si la lista está abierta." },
			},
			presets: {
				default: "Predeterminado",
				officeHours: "Horario de oficina, cada 15 minutos",
				german: "En alemán",
				open: "Abierto",
				sideLabel: "Etiqueta al lado",
				invalid: "No válido",
				disabled: "Deshabilitado",
			},
			events: {
				change:
					"Se fijó una hora: elegida, alcanzada con las flechas o escrita y dejada. El detalle lleva el valor y el texto.",
				input: "Se está escribiendo la hora.",
				open: "La lista se abrió o se cerró.",
			},
		},
		"tree-view": {
			name: "Vista de árbol",
			description:
				"Carpetas y su contenido, una fila cada uno, que se abren y cierran en su sitio: la barra lateral de un explorador de archivos, un panel de capas, un índice. Una sola parada de tabulación; las flechas recorren las filas, derecha e izquierda abren y cierran.",
			props: {
				items: {
					description:
						"Las filas, cada una con label y quizá value, icon, thumbnail, disabled y children. Una fila superior marcada con heading es un título de sección.",
				},
				size: { description: "Tamaño de las filas." },
				variant: {
					description: "Filas de borde a borde, como mosaicos separados o con una miniatura antes de la etiqueta.",
				},
				quiet: { description: "Sin fondo en las filas hasta que se pasa por encima o se seleccionan." },
				selection: { description: "Ninguna, una fila cada vez o varias." },
				selected: { description: "Las claves de las filas seleccionadas." },
				expanded: { description: "Las claves de las carpetas abiertas." },
				label: { description: "Cómo se llama el árbol para los lectores de pantalla." },
			},
			presets: {
				default: "Predeterminado",
				quiet: "Discreta",
				detached: "Separada",
				thumbnail: "Miniaturas",
				multiple: "Varias seleccionadas",
				small: "Pequeña",
				large: "Grande",
			},
			events: {
				select: "Se seleccionó una fila; el detail trae su clave y las claves ahora seleccionadas.",
				toggle: "Una carpeta se abrió o cerró; el detail trae su clave y open.",
			},
			demo: {
				projects: "Proyectos",
				archive: "Archivo",
				music: "Música",
			},
		},
		form: {
			name: "Formulario",
			description:
				"Campos con sus etiquetas, encima o en una columna propia al lado, y los botones que lo envían. Cada campo va en un FormItem con su etiqueta. Es un formulario de verdad: Intro lo envía, el navegador comprueba los campos obligatorios y submit trae los valores.",
			props: {
				labelPosition: { description: "Etiquetas encima de sus campos, o en una columna propia al lado." },
				labelAlignment: { description: "Cómo se alinean en su columna las etiquetas al lado de los campos." },
				disabled: { description: "Desactiva todos sus campos a la vez." },
				name: { description: "El nombre del formulario, para los scripts de la página." },
				action: {
					description:
						"Adónde lo envía el navegador. Vacío lo deja en la página: submit trae los valores y la página los envía.",
				},
				method: { description: "Cómo lo envía el navegador, cuando tiene action." },
				noValidate: { description: "Omite las comprobaciones del navegador, para una página que hace las suyas." },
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
		},
		tray: {
			name: "Bandeja",
			description:
				"Un panel que sube desde el borde inferior de la ventana sobre la página oscurecida, para lo que en una pantalla grande iría en un Popover o un diálogo: un menú, un selector, un formulario breve. Tan ancha como la ventana en vertical y de 375 px en horizontal.",
			props: {
				label: {
					description:
						"Cómo se llama la bandeja para los lectores de pantalla. Un título en su contenido la nombra mejor.",
				},
				dismissable: { description: "Un clic en la página oscurecida la cierra." },
				dismissOnEscape: { description: "Escape la cierra." },
				open: { description: "Si se muestra." },
			},
			presets: {
				default: "Predeterminado",
				mustAnswer: "Hay que responder",
			},
			events: {
				close: "Se cerró, con Escape, un clic en la página o porque la página cambió open.",
			},
			slots: {
				default: "Lo que contiene la bandeja.",
			},
			demo: {
				open: "Abrir la bandeja",
				heading: "Ordenar por",
				name: "Nombre",
				date: "Fecha de modificación",
				size: "Tamaño",
			},
		},
		"alert-dialog": {
			name: "Diálogo de alerta",
			description:
				"Una pregunta o advertencia que la página espera, como «¿Eliminar 3 archivos?», con unas palabras al respecto y hasta tres botones. Escape la cancela; un clic en la página oscurecida no hace nada. Desde el código, confirm() pregunta y espera la respuesta.",
			props: {
				variant: {
					description:
						"El tipo de Spectrum: confirmación (un botón de acento), información, advertencia y error (un botón de contorno; advertencia y error con un símbolo) o destructiva (un botón rojo, y el foco empieza en Cancelar).",
				},
				heading: { description: "La pregunta, que nombra el diálogo para los lectores de pantalla." },
				content: {
					description:
						"El texto bajo el título, que lo describe para los lectores de pantalla. Los hijos lo sustituyen.",
				},
				primaryLabel: { description: "La respuesta que pide el diálogo: la última y la más destacada." },
				secondaryLabel: { description: "Una segunda respuesta, antes de la principal. Vacío es ninguna." },
				cancelLabel: { description: "La salida sin responder, la primera. Vacío es ninguna." },
				dismissOnEscape: { description: "Escape lo cancela. Desactívalo para uno que debe responderse con un botón." },
				open: { description: "Si se muestra. Cada botón lo cierra." },
			},
			presets: {
				default: "Confirmación",
				information: "Información",
				warning: "Advertencia",
				error: "Error",
				destructive: "Destructiva",
			},
			events: {
				primary: "Se pulsó el botón principal.",
				secondary: "Se pulsó el botón secundario.",
				cancel: "Se pulsó Cancelar o Escape.",
				close: "Se cerró; el answer del detail es primary, secondary o cancel.",
			},
			slots: {
				default: "El texto bajo el título, en lugar de content.",
			},
			demo: {
				open: "Abrir el diálogo",
				ask: "Preguntar con confirm()",
				answer: "La respuesta:",
			},
		},
		"alert-banner": {
			name: "Banner de alerta",
			description:
				"Una barra en lo alto de una página o un panel con algo que afecta a toda la app, como una conexión perdida o una sesión que termina, y quizá una cosa que hacer al respecto. Un mensaje sobre una parte de la página es una alerta en línea, y uno que viene y va, un Toast.",
			props: {
				variant: {
					description:
						"Neutra, información, positiva, advertencia o negativa. Positiva y advertencia son de simba, sobre los colores positivo y de aviso de Spectrum; advertencia es texto oscuro sobre naranja.",
				},
				text: { description: "El mensaje. Los hijos lo sustituyen." },
				actionLabel: {
					description: "La única cosa que hacer al respecto, como botón de contorno al final. Vacío es ninguno.",
				},
				dismissable: {
					description:
						"Un botón de cierre tras un separador. Desactívalo para un banner que debe quedarse hasta que desaparezca su causa.",
				},
				closeLabel: { description: "Cómo se llama el botón de cierre para los lectores de pantalla." },
				open: { description: "Si se muestra. El botón de cierre lo cierra." },
			},
			presets: {
				default: "Predeterminado",
				info: "Información",
				positive: "Positiva",
				warning: "Advertencia",
				negative: "Negativa",
				fixed: "No descartable",
			},
			events: {
				action: "Se pulsó su botón.",
				close: "Se pulsó su botón de cierre y se cerró.",
			},
			slots: {
				default: "El mensaje, en lugar de text.",
			},
		},
		"contextual-help": {
			name: "Ayuda contextual",
			description:
				"Un botón pequeño y discreto junto a un campo o un título que abre unas palabras sobre él y, quizá, un enlace al resto. Para una o dos frases: un formulario, o algo que rellenar, necesita su propio Popover.",
			props: {
				icon: {
					description: "Información, para algo que conviene saber del elemento de al lado, o ayuda, para cómo usarlo.",
				},
				heading: {
					description: "El título en lo alto de la tarjeta, que también la nombra para los lectores de pantalla.",
				},
				body: { description: "El texto bajo el título. Los hijos lo sustituyen, para más de una o dos frases." },
				linkLabel: { description: "El texto de un enlace al final, hacia donde está todo." },
				linkHref: { description: "Adónde lleva ese enlace. El enlace solo aparece con los dos." },
				placement: { description: "En qué lado del botón se abre la tarjeta." },
				alignment: { description: "Dónde se alinea la tarjeta a lo largo de ese lado." },
				label: {
					description:
						"Cómo se llama el botón para los lectores de pantalla. Vacío es «Información» o «Ayuda», según el icono.",
				},
				open: { description: "Si la tarjeta se muestra. Escape o un clic fuera la cierra." },
			},
			presets: {
				default: "Predeterminado",
				open: "Abierta",
				withLink: "Con enlace",
				above: "Encima",
			},
			events: {
				open: "La tarjeta se abrió o se cerró; detail es true cuando se abrió.",
			},
			slots: {
				default: "El texto bajo el título, en lugar de body.",
			},
			demo: {
				label: "Permisos",
			},
		},
		toast: {
			name: "Toast",
			description:
				"Un mensaje breve que aparece sobre la página tras algo que ocurrió, como «Guardado» o «Error al subir», y se va solo. Pon un ToastRegion en la página y llama a toast(); el tiempo se detiene mientras el puntero o el foco están en él. Lo que hace la acción puede ser una función: onAction en la etiqueta, o en toast(). Aparece y desaparece como un Popover.",
			props: {
				variant: { description: "Neutra, información, positiva o negativa." },
				message: { description: "El mensaje. Los hijos lo sustituyen." },
				actionLabel: {
					description: "Una cosa que hacer al respecto, como botón de contorno. Un toast con una no caduca.",
				},
				dismissable: { description: "Su botón de cierre." },
				timeout: {
					description:
						"Cuánto se queda, en milisegundos, no menos de 5000. 0 lo mantiene hasta que se cierra. El área de pruebas empieza en 0 para que se quede.",
				},
				closeLabel: { description: "Cómo se llama el botón de cierre para los lectores de pantalla." },
				open: { description: "Si se muestra. Se cierra cuando se acaba su tiempo o se cierra." },
				id: { description: "Qué toast de la cola es. El mismo id dos veces sustituye al primero." },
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
		},
		tooltip: {
			name: "Información sobre herramientas",
			description:
				"Una etiqueta breve que aparece junto a un control mientras el puntero descansa sobre él o tiene el foco del teclado. Nombra o explica el control: lo que haya que leer con calma, o pulsar, va en un Popover.",
			props: {
				color: {
					description:
						"Un fondo propio, de cualquier color CSS, en lugar del de la variante (su símbolo se mantiene). El texto pasa a negro o blanco, lo que se lea mejor.",
				},
				label: { description: "El texto que muestra. Mejor breve: un nombre o una línea." },
				variant: {
					description:
						"Todos los colores de un Badge: neutra y de acento; información, positiva, aviso y negativa con un símbolo antes del texto; los catorce colores con nombre, de gris a magenta; o transparente, solo el texto sobre lo que haya detrás.",
				},
				placement: { description: "En qué lado del control aparece. Inicio y fin siguen la dirección de lectura." },
				alignment: { description: "Dónde se alinea a lo largo de ese lado." },
				tip: { description: "El pequeño triángulo que señala el control." },
				delay: {
					description:
						"Cuánto descansa el puntero antes de que aparezca, en milisegundos. El foco del teclado la abre al instante.",
				},
				disabled: { description: "No aparece nunca." },
				open: { description: "Si se está mostrando. Actívalo para mantenerla visible en un recorrido o una captura." },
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
			},
			slots: {
				default: "El control al que acompaña: su primer hijo, que describe con aria-describedby.",
			},
			demo: {
				button: "Copiar el enlace",
			},
		},
		code: {
			name: "Código",
			description: "Un nombre, un valor o una línea de código, en la tipografía de código de Spectrum.",
			props: {
				color: {
					description:
						"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-code-font-color de Spectrum.",
				},
				inline: { description: "En la línea del texto que lo rodea, en lugar de un bloque propio." },
				noMargin: { description: "Sin el espacio que Spectrum pone encima y debajo en un bloque Typography." },
				pre: { description: "Un bloque de código que conserva saltos de línea y espacios, en un <pre>." },
				text: { description: "Las palabras, cuando la etiqueta no tiene hijos propios." },
				size: { description: "Tamaño en la escala de código de Spectrum, de XS a XL." },
				strong: { description: "Más fuerte, como la variante strong de Spectrum." },
				emphasized: {
					description: "Enfatizado: cursiva en escrituras latinas, más grueso en chino, japonés y coreano.",
				},
			},
			presets: {
				block: "Bloque de código",
				default: "Predeterminado",
				large: "Grande",
				strong: "Fuerte",
			},
			slots: {
				default: "El código.",
			},
		},
		detail: {
			name: "Detalle",
			description: "Las versalitas de Spectrum: la etiqueta sobre un grupo, o cuándo pasó algo.",
			props: {
				color: {
					description:
						"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-detail-font-color de Spectrum.",
				},
				inline: { description: "En la línea del texto que lo rodea, en lugar de un bloque propio." },
				noMargin: { description: "Sin el espacio que Spectrum pone encima y debajo en un bloque Typography." },
				text: { description: "Las palabras, cuando la etiqueta no tiene hijos propios." },
				size: { description: "Tamaño en la escala de detalle de Spectrum, de S a XL." },
				light: { description: "El peso más ligero de Spectrum para un detalle." },
				serif: { description: "Con la tipografía con remates de Spectrum en vez de la de palo seco." },
				strong: { description: "Más fuerte, como la variante strong de Spectrum." },
				emphasized: {
					description: "Enfatizado: cursiva en escrituras latinas, más grueso en chino, japonés y coreano.",
				},
			},
			presets: {
				default: "Predeterminado",
				large: "Grande",
				light: "Ligero",
				serif: "Con remates",
			},
			slots: {
				default: "Las palabras del detalle.",
			},
		},
		body: {
			name: "Cuerpo",
			description: "Texto corrido en la escala tipográfica de Spectrum: un párrafo, una descripción, un mensaje.",
			props: {
				color: {
					description:
						"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-body-font-color de Spectrum.",
				},
				inline: { description: "En la línea del texto que lo rodea, en lugar de un bloque propio." },
				noMargin: { description: "Sin el espacio que Spectrum pone encima y debajo en un bloque Typography." },
				text: { description: "Las palabras, cuando la etiqueta no tiene hijos propios." },
				size: { description: "Tamaño en la escala de cuerpo de Spectrum, de XS a XXXL." },
				serif: { description: "Con la tipografía con remates de Spectrum en vez de la de palo seco." },
				strong: { description: "Más fuerte, como la variante strong de Spectrum." },
				emphasized: {
					description: "Enfatizado: cursiva en escrituras latinas, más grueso en chino, japonés y coreano.",
				},
			},
			presets: {
				default: "Predeterminado",
				large: "Grande",
				serif: "Con remates",
				strong: "Fuerte",
				emphasized: "Enfatizado",
			},
			slots: {
				default: "Las palabras del párrafo.",
			},
		},
		heading: {
			name: "Encabezado",
			description:
				"El título de una página o sección, en la escala tipográfica de Spectrum. El nivel del esquema sigue al tamaño si no se indica.",
			props: {
				color: {
					description:
						"Un color propio para el texto, cualquier color CSS, mediante el hook --mod-heading-font-color de Spectrum.",
				},
				inline: { description: "En la línea del texto que lo rodea, en lugar de un bloque propio." },
				noMargin: { description: "Sin el espacio que Spectrum pone encima y debajo en un bloque Typography." },
				text: { description: "Las palabras, cuando la etiqueta no tiene hijos propios." },
				size: { description: "Tamaño en la escala de encabezados de Spectrum, de XXS a XXXL." },
				weight: { description: "El peso grueso o ligero de Spectrum; predeterminado es el suyo." },
				serif: { description: "Con la tipografía con remates de Spectrum en vez de la de palo seco." },
				strong: { description: "Más fuerte, como la variante strong de Spectrum." },
				emphasized: {
					description: "Enfatizado: cursiva en escrituras latinas, más grueso en chino, japonés y coreano.",
				},
				level: {
					description:
						"Qué encabezado es en el esquema de la página, de 1 a 6. 0 lo deduce del tamaño: de XL en adelante es 1, L es 2, M es 3, etc.",
				},
			},
			presets: {
				default: "Predeterminado",
				large: "Grande",
				heavy: "Grueso",
				light: "Ligero",
				serif: "Con remates",
				emphasized: "Enfatizado",
			},
			slots: {
				default: "Las palabras del encabezado.",
			},
		},
		"opacity-checkerboard": {
			name: "Tablero de opacidad",
			description: "Los cuadros grises de Spectrum detrás de lo transparente, para distinguir transparente de blanco.",
			props: {
				position: {
					description:
						"Dónde empiezan los cuadros, como posición de fondo CSS. Dos tableros contiguos encajan si la comparten. Vacío es arriba a la izquierda.",
				},
				size: { description: "El lado de un cuadro, como longitud CSS. Vacío es el de Spectrum." },
			},
			presets: {
				default: "Predeterminado",
				small: "Cuadros pequeños",
				shifted: "Desplazado",
			},
			slots: {
				default: "Lo que va sobre el patrón.",
			},
			demo: {
				leaf: "Una hoja recortada",
			},
		},
		underlay: {
			name: "Capa inferior",
			description:
				"La capa oscurecida detrás de una superposición que construye la propia página. Modal, Dialog y Drawer usan el fondo del navegador.",
			props: {
				open: {
					description:
						"Si se muestra. Aparece y desaparece con un fundido y solo acepta pulsaciones mientras está abierta.",
				},
				contained: { description: "Oscurece su contenedor posicionado en vez de toda la ventana." },
			},
			presets: {
				default: "Abierta",
				shut: "Cerrada",
			},
			events: {
				press: "Se pulsó, que es como una página cierra la superposición encima.",
			},
			demo: {
				text: "El panel bajo la capa. Pulse la zona oscurecida para cerrarla.",
			},
		},
		typography: {
			name: "Tipografía",
			description:
				"Un bloque de títulos, párrafos, detalles y código con el espaciado de Spectrum entre ellos. Estos controles ajustan las cuatro etiquetas a la vez; cada una toma lo que tiene, y el código muestra cada una.",
			props: {
				lang: {
					description:
						"El idioma del texto. Spectrum usa sus tipografías y tamaños CJK para chino, japonés y coreano, y los suyos para árabe y hebreo. Vacío lo deja a la página. El campo sugiere los idiomas de esta documentación; se puede escribir cualquier código.",
				},
				parts: {
					description:
						"Cuáles de las cuatro mostrar: Detalle, Título, Cuerpo y Código se activan o desactivan por separado; al principio, las cuatro.",
				},
				text: { description: "El texto que muestra cada etiqueta. Vacío, cada una muestra el suyo." },
				size: { description: "El tamaño para las cuatro. Una etiqueta sin ese tamaño toma el más cercano." },
				color: { description: "Un color para el texto de las cuatro, mediante el hook font-color de cada una." },
				serif: { description: "La serifa de Spectrum, en todas menos Code." },
				emphasized: { description: "Enfatizado: cursiva en escrituras latinas." },
				strong: { description: "Fuerte: un peso mayor." },
				light: { description: "El peso ligero de un título y de un detalle. Cuerpo y código no lo tienen." },
				inline: { description: "Cada una en la línea del texto que la rodea." },
				pre: { description: "El código como un bloque que conserva sus saltos de línea." },
				noMargin: { description: "Sin el espaciado del bloque entre ellas." },
			},
			presets: {
				default: "Predeterminado",
				large: "Extragrande",
				serif: "Con serifa",
				colored: "Color de acento, fuerte",
				inline: "En línea, sin márgenes",
				japanese: "Japonés",
			},
			slots: {
				default: "Títulos, cuerpos, detalles y código.",
			},
			demo: {
				detail: "Cuenta",
				heading: "Facturación y facturas",
				body: "Tu plan se renueva el primer día de cada mes. Puedes cambiarlo o cancelarlo en cualquier momento.",
				code: "plan.renew()  # el primer día de cada mes",
			},
		},
		well: {
			name: "Pozo",
			description:
				"Un marco discreto que separa algo de la página que lo rodea: un ejemplo de código, una vista previa, un reproductor.",
			props: {
				padding: {
					description:
						"Cuánto espacio deja el marco alrededor de su contenido. Ninguno es para contenido que trae el suyo.",
				},
				label: {
					description:
						"Qué es el contenido enmarcado, leído como una región con nombre. Vacío deja el marco como decoración.",
				},
			},
			presets: {
				default: "Predeterminado",
				noPadding: "Sin relleno",
				region: "Una región con nombre",
			},
			slots: {
				default: "Lo que enmarca el pozo.",
			},
			demo: {
				text: "En un pozo cabe cualquier cosa: un ejemplo de código, una vista previa, un reproductor.",
			},
		},
		thumbnail: {
			name: "Miniatura",
			description:
				"Una pequeña vista previa cuadrada de una imagen, una capa o un color. Una imagen con transparencia deja ver un tablero de ajedrez, para distinguir transparente de blanco.",
			props: {
				src: { description: "Dirección de la imagen." },
				alt: {
					description:
						"Lo que muestra la imagen, para quien no la ve. Vacío la marca como decoración, lo correcto cuando una etiqueta al lado ya dice lo mismo.",
				},
				size: {
					description: "Tamaño de miniatura de Spectrum, de 50 a 1000. Cualquier número se dibuja con el más cercano.",
				},
				cover: { description: "La imagen llena el cuadrado y se recorta, en vez de caber dentro." },
				layer: { description: "Se dibuja como una capa de un panel de capas, con marco y estado seleccionado." },
				background: { description: "Un color detrás de la imagen, en lugar del tablero de ajedrez." },
				selected: { description: "Marcada como la elegida, para una capa." },
				disabled: { description: "Atenuada: se ve, pero no está disponible." },
			},
			presets: {
				selected: "Seleccionada",
				default: "Predeterminado",
				transparent: "Con transparencia",
				cover: "Recortada para llenar",
				background: "Sobre un color",
				layer: "Una capa seleccionada",
				large: "Grande",
				disabled: "Deshabilitado",
			},
		},
		"spacing-field": {
			name: "Campo de espaciado",
			description:
				"Una longitud que puede contener una variable. Un stepper solo admite un número, y la mayoría de las longitudes de una página con tema no son números sino nombres — así que esto es un campo de texto con la escala de espaciado detrás, y lo que se escribe se conserva.",
			props: {
				clearable: { description: "Dibuja la cruz que vacía el campo." },
				value: {
					description:
						"La longitud, tal como se escribió o se eligió: `12px`, `0`, `auto`, `var(--spectrum-spacing-200)`. Nunca se reescribe por su valor resultante.",
				},
				label: { description: "Las palabras sobre el campo." },
				placeholder: { description: "Se muestra mientras el campo está vacío." },
				scale: {
					description:
						"Los tokens que ofrece la lista, uno por línea o separados por comas. Vacío significa la escala de espaciado de Spectrum.",
				},
				variables: {
					description:
						"Ofrecer también las variables que declara la propia página, limitadas a las que resultan en una longitud.",
				},
				size: { description: "Tamaño del campo y sus controles." },
				quiet: { description: "Quita el borde del campo hasta que se usa." },
				sideLabel: { description: "La etiqueta al lado del campo en vez de encima." },
				fullWidth: { description: "El campo ocupa todo el contenedor." },
				validation: { description: "Válido, no válido, o ninguno." },
				helpText: { description: "Una línea bajo el campo." },
				errorText: { description: "Sustituye al texto de ayuda mientras el campo no es válido." },
				required: { description: "El formulario no se envía sin él." },
				readOnly: { description: "Se muestra y se lee, pero no se cambia." },
				disabled: { description: "El campo no se puede usar." },
				name: { description: "El nombre con el que un formulario enviaría el valor." },
				resolved: { description: "En qué resulta aquí la variable del campo. Lo escribe el componente." },
				chain: { description: "Los nombres por los que pasa una variable hasta su valor. Lo escribe el componente." },
				open: { description: "Si la lista está abierta." },
			},
			presets: {
				default: "Predeterminado",
				aPlainLength: "Una longitud simple",
				pageVariables: "Variables de la página",
				sideLabel: "Etiqueta al lado",
				invalid: "No válido",
				disabled: "Deshabilitado",
			},
			events: {
				change: "La longitud cambió.",
				input: "Se está escribiendo la longitud.",
				open: "La lista se abrió o se cerró.",
			},
		},
		"color-field-group": {
			name: "Grupo de campos de color",
			description:
				"Una lista de colores, un campo por fila, que se puede ampliar, recortar y reordenar. El valor es la misma lista separada por comas que toma un grupo de muestras.",
			props: {
				colors: { description: "Los colores, uno por línea o separados por comas." },
				label: { description: "Las palabras sobre todo el grupo." },
				addLabel: { description: "Lo que dice el botón del final." },
				helpText: { description: "Lo que la página dice debajo." },
				size: { description: "El tamaño de las filas." },
				compact: { description: "Una fila con solo la muestra y el texto, para listas largas." },
				colorSpace: { description: "El espacio en el que trabajan las filas." },
				format: { description: "Cómo se escribe cada color." },
				alpha: { description: "Permite que los colores sean translúcidos." },
				spacePicker: { description: "Permite cambiar el espacio desde cada selector." },
				variables: { description: "Permite que una fila contenga una variable CSS en vez de un color propio." },
				maxColors: { description: "Cuántas filas puede haber. Cero es sin límite." },
				disabled: { description: "Desactiva todo el grupo." },
				readOnly: { description: "Muestra los colores sin dejar cambiarlos." },
				dragging: { description: "Qué fila se está arrastrando. Se calcula, no se establece." },
				dropAt: { description: "Dónde caería esa fila. Se calcula, no se establece." },
			},
			events: {
				change: "Cambió un color, se añadió o quitó una fila, o cambió el orden.",
			},
			presets: {
				default: "Predeterminado",
				compact: "Compacto",
				empty: "Vacío",
				max: "Hasta un límite",
				variables: "Del tema",
				helpText: "Con texto de ayuda",
				readOnly: "Solo lectura",
				disabled: "Desactivado",
			},
		},
		"color-field": {
			name: "Campo de color",
			description:
				"Un campo de texto con un color y una muestra al final que abre un selector. Se acepta todo lo que el navegador lee — hex, nombre, rgb — y se devuelve siempre de una forma.",
			props: {
				clearable: { description: "Dibuja la cruz que vacía el campo." },
				value: {
					description: "El color. Se escribe en el formato elegido en cuanto se lee como color y se deja el campo.",
				},
				label: { description: "Las palabras sobre el campo." },
				placeholder: { description: "El texto fantasma dentro del campo, antes de escribir nada." },
				size: { description: "El tamaño del campo." },
				quiet: { description: "Lo dibuja con una línea debajo en vez de un recuadro." },
				sideLabel: { description: "Pone la etiqueta al lado del campo en vez de encima." },
				fullWidth: { description: "Deja que el campo ocupe todo el ancho disponible." },
				disabled: { description: "El campo no admite nada y el teclado lo salta." },
				readOnly: { description: "El color se puede leer y copiar, pero no cambiar." },
				required: { description: "Hay que rellenarlo antes de enviar un formulario." },
				validation: { description: "Lo que la página dice del color. Lo que no es un color está mal de todos modos." },
				helpText: { description: "La línea bajo el campo." },
				errorText: { description: "La línea bajo el campo cuando el color está mal, en lugar de la ayuda." },
				name: { description: "Cómo se llama el campo al enviarlo con un formulario." },
				colorSpace: { description: "En qué espacio trabaja el selector y se escribe el valor." },
				format: { description: "La forma en que se escribe el color: hex, rgb, hsl u oklch." },
				alpha: { description: "Permite que el color sea translúcido y da al selector un control de alfa." },
				spacePicker: { description: "Permite cambiar el espacio de color desde el selector." },
				mode: { description: "Para qué sirve el campo: un color entero, solo un tono o solo una opacidad." },
				variables: {
					description:
						"Permite que una variable CSS haga de color: se conserva tal como se escribió y se muestra como se resuelve.",
				},
				placeholderColor: {
					description: "Un color que se muestra en la muestra mientras el campo está vacío. Nunca se escribe.",
				},
				resolved: { description: "El color que da la variable del campo en esta página. Se calcula, no se establece." },
				chain: { description: "Las variables por las que pasa la del campo, en orden. Se calcula, no se establece." },
				palette: { description: "Colores ofrecidos antes del área, uno por línea o separados por comas." },
				open: { description: "Si el selector está abierto." },
			},
			events: {
				change: "El color quedó fijado: escrito y terminado, o elegido.",
				input: "El color mientras un control sigue moviéndose o aún se está escribiendo.",
				open: "El selector se abrió o se cerró.",
			},
			presets: {
				hue: "Solo tono",
				opacity: "Solo opacidad",
				default: "Por defecto",
				named: "Un color por su nombre",
				palette: "Con colores a mano",
				alpha: "Translúcido",
				oklch: "En OKLCH",
				invalid: "No es un color",
				sideLabel: "Etiqueta al lado",
				disabled: "Desactivado",
			},
		},
		table: {
			name: "Tabla",
			description:
				"Columnas de valores, con una cabecera que se puede ordenar, filas que se pueden marcar y filas que se abren para mostrar más debajo. Una columna se ordena como se lee, o con una función que le da la página.",
			props: {
				columns: { description: "Las columnas, escritas una tras otra como 'clave=Nombre'." },
				rows: {
					description:
						"Las filas, una por línea, con las celdas separadas por una barra. Una línea que empieza por > es el detalle de la fila anterior.",
				},
				label: { description: "De qué es la tabla; se lee junto a ella." },
				size: { description: "Tamaño del texto de la tabla." },
				density: {
					description:
						"Cuánto miden de alto las filas. Compacta cabe más en pantalla; amplia se lee mejor de lado a lado.",
				},
				quiet: {
					description: "Sin contorno alrededor de toda la tabla, para una que ya está dentro de su propio panel.",
				},
				emphasized: { description: "Dibuja las filas marcadas en el color de acento en vez de gris." },
				striped: {
					description: "Sombrea una de cada dos filas, para seguir fácilmente una fila ancha a lo largo de la tabla.",
				},
				plain: {
					description:
						"Una tabla de datos para leer, no una cuadrícula para trabajar: un lector de pantalla oye una tabla con celdas y encabezados de fila, no una cuadrícula que espera flechas y marcas. Ordenar sigue funcionando; marcar filas no.",
				},
				sortable: {
					description:
						"Permite ordenar las columnas: pulsar la cabecera de una columna ordena las filas por ella, y pulsarla otra vez invierte el orden.",
				},
				sortRows: {
					description:
						"Si la tabla reordena sus propias filas al ordenar. Desactívalo para una página que las ordena ella misma, en un servidor por ejemplo, y solo quiere saber qué columna y en qué sentido.",
				},
				sortColumn: { description: "Qué columna está ordenada, por su clave." },
				sortDirection: { description: "En qué sentido está ordenada esa columna." },
				selection: { description: "Si las filas se pueden marcar, y cuántas a la vez." },
				selected: { description: "Qué filas están marcadas, por sus claves." },
				expandable: { description: "Permite que las filas se abran debajo para su detalle." },
				expanded: { description: "Qué filas están abiertas, por sus claves." },
				stickyHeader: {
					description:
						"Mantiene la cabecera en su sitio mientras el cuerpo se desplaza. Necesita una altura dentro de la cual desplazarse.",
				},
				maxHeight: { description: "Cuánto puede crecer la tabla antes de desplazarse. 0 es tan alta como quiera." },
			},
			presets: {
				default: "Predeterminado",
				sortable: "Columnas ordenables",
				picking: "Filas marcables",
				expandable: "Filas que se abren",
				sticky: "Cabecera fija",
				striped: "Filas alternas",
				plain: "Una tabla para leer",
				compact: "Compacta y discreta",
				spacious: "Amplia",
			},
			slots: {
				default: "Hijos `<TableRow>` y `<TableCell>`, en lugar de las filas de rows.",
			},
			events: {
				sort: "Al pulsar la cabecera de una columna, con la columna y el sentido actual.",
				change: "Al marcar o desmarcar una fila, con todas las filas marcadas ahora.",
				expand: "Al abrir o cerrar una fila, con todas las filas abiertas ahora.",
			},
		},
		"swatch-group": {
			name: "Grupo de muestras",
			description:
				"Varias muestras en una cuadrícula, que pasan a la línea siguiente cuando se quedan sin sitio. El grupo es una sola parada de tabulación y las flechas se mueven entre las muestras.",
			props: {
				colors: { description: "Los colores, uno por línea o separados por comas, en cualquier forma que acepte CSS." },
				label: { description: "De qué es el grupo; se lee junto a él." },
				size: { description: "Tamaño de todas las muestras del grupo." },
				density: {
					description:
						"Cuánto sitio hay entre ellas. Una cuadrícula apretada se lee como una superficie de color; una suelta, como cosas distintas que elegir.",
				},
				selection: { description: "Si los colores se pueden elegir, y cuántos a la vez." },
				selected: { description: "Qué colores están elegidos, con los mismos nombres que en colors." },
				border: { description: "El contorno con el que se dibuja cada muestra del grupo." },
				rounding: { description: "Cuánto se redondean las esquinas de cada muestra." },
				disabled: { description: "Atenúa todo el grupo." },
				active: { description: "En qué muestra están las flechas." },
			},
			presets: {
				default: "Predeterminado",
				picked: "Una elegida",
				compact: "Muy juntas",
				multiple: "Varios",
				round: "Totalmente redondas",
				disabled: "Desactivado",
			},
			slots: {
				default: "Hijos `<Swatch>`, en lugar de los colores de colors.",
			},
			events: {
				change: "Al elegir o desmarcar un color, con todo lo elegido ahora.",
			},
		},
		swatch: {
			name: "Muestra de color",
			description:
				"Un color, o una imagen, como un bloque pequeño que se puede elegir. Es un botón, porque elegir un color es hacer algo, y dice cómo se llama el color en vez de dejar a un lector de pantalla con un cuadrado sin nombre.",
			props: {
				color: { description: "El color que muestra, en cualquier forma que acepte CSS." },
				image: {
					description:
						"Una imagen en lugar de un color, para un patrón o una foto. La muestra enseña una cosa o la otra.",
				},
				label: { description: "Cómo se llama el color; se lee en lugar del valor." },
				size: { description: "Tamaño de la muestra." },
				shape: { description: "Un cuadrado, o un rectángulo cuando va junto a un nombre como fila de una lista." },
				rounding: { description: "Cuánto se redondean sus esquinas." },
				border: {
					description:
						"El contorno. Uno claro es para fondos oscuros; ninguno es para una cuadrícula donde cada borde es otra muestra.",
				},
				selected: { description: "La dibuja como elegida." },
				nothing: { description: "Ningún color, dibujado como una barra." },
				mixed: { description: "Hay varias cosas elegidas y no todas del mismo color, dibujado como un guion." },
				disabled: { description: "La atenúa y no hace nada al pulsarla." },
				value: { description: "Lo que representa, cuando el color mostrado no es la cosa misma." },
			},
			presets: {
				default: "Predeterminado",
				selected: "Elegida",
				rectangle: "Rectángulo",
				round: "Totalmente redonda",
				lightBorder: "Contorno claro",
				nothing: "Sin color",
				mixed: "Varios colores",
				disabled: "Desactivada",
			},
			events: {
				click: "Al pulsarla, con lo que representa.",
			},
		},
		"tag-group": {
			name: "Grupo de etiquetas",
			description:
				"Varias etiquetas en fila, que pasan a la línea siguiente cuando se quedan sin sitio. El grupo es una sola parada de tabulación, las flechas se mueven entre las etiquetas y Retroceso quita una donde el grupo lo permite.",
			props: {
				invalid: {
					description:
						"Todas las etiquetas con el estilo de inválido de Spectrum, para una lista que el formulario rechazó entera. Las etiquetas escritas como hijas deciden por sí mismas.",
				},
				tags: { description: "Las etiquetas, una por línea o separadas por comas." },
				label: { description: "De qué es el grupo; se lee junto a él." },
				size: { description: "Tamaño de todas las etiquetas del grupo." },
				removable: { description: "Da una cruz a cada etiqueta." },
				selection: { description: "Si las etiquetas se pueden elegir, y cuántas a la vez." },
				selected: { description: "Qué etiquetas están elegidas, con los mismos nombres que en tags." },
				emphasized: { description: "Dibuja las etiquetas elegidas en el color de acento en vez de gris." },
				disabled: { description: "Atenúa todo el grupo." },
				active: { description: "En qué etiqueta están las flechas." },
			},
			presets: {
				invalid: "No válido",
				default: "Predeterminado",
				removable: "Con cruces",
				picking: "Varios",
				oneAtATime: "Una a la vez",
				small: "Pequeñas",
				disabled: "Desactivado",
			},
			slots: {
				default: "Hijos `<Tag>`, en lugar de las palabras de tags.",
			},
			events: {
				change: "Al elegir o desmarcar una etiqueta, con todo lo elegido ahora.",
				remove: "Al pulsar la cruz de una etiqueta, con lo que queda.",
			},
		},
		tag: {
			name: "Etiqueta",
			description:
				"Una cosa elegida o aplicada, dibujada como una ficha, con una marca opcional delante y una cruz para quitarla. Una etiqueta con cruz es una elección que se puede deshacer; una sin cruz es un rótulo.",
			props: {
				label: { description: "Las palabras de la etiqueta." },
				size: { description: "Tamaño de la etiqueta." },
				icon: { description: "Un icono de flujo de trabajo delante de las palabras." },
				avatar: {
					description:
						"Una cara delante de las palabras, cuando la etiqueta representa a una persona. Muestra cara o símbolo, no ambos.",
				},
				removable: {
					description: "Pone una cruz al final. Solo avisa de que la etiqueta debe irse; no quita nada por sí misma.",
				},
				selected: { description: "La dibuja como elegida." },
				emphasized: { description: "Dibuja una etiqueta elegida en el color de acento en vez de gris." },
				invalid: { description: "Algo no va bien con esta: demasiadas, no permitida, no encontrada." },
				disabled: { description: "La atenúa y no hace nada al pulsarla." },
				value: {
					description:
						"Lo que representa, cuando las palabras mostradas no son la cosa misma. Es lo que sale con el evento remove.",
				},
				listRole: {
					description:
						"Qué es esta etiqueta dentro de la lista que la rodea. Una etiqueta suelta no tiene ninguna: 'listitem' fuera de una lista es una mentira que un verificador detecta.",
				},
				color: {
					description: "Cuál de los colores del Badge lleva esta etiqueta. `none` es la gris de siempre.",
				},
				soft: {
					description: "El mismo color contenido: un tinte detrás de las palabras en vez de debajo.",
				},
				ownColor: {
					description:
						"Un color propio de la página, como cualquier color CSS. Gana a `color` y también a `--mod-tag-color` puesto en una hoja de estilos.",
				},
			},
			presets: {
				default: "Predeterminado",
				removable: "Con cruz",
				icon: "Con icono",
				avatar: "Con cara",
				selected: "Elegida",
				invalid: "Algo no va bien",
				disabled: "Desactivada",
			},
			slots: {
				default: "Las palabras de la etiqueta, cuando no son texto plano.",
			},
			events: {
				remove: "Al pulsar la cruz, con lo que la etiqueta representa.",
			},
		},
		"text-field": {
			name: "Campo de texto",
			description:
				"Una línea de escritura, con su nombre encima o al lado y la ayuda debajo. El campo dice qué clase de escritura admite, y eso decide el teclado que ofrece un móvil y lo que el navegador puede rellenar.",
			props: {
				clearable: { description: "Dibuja al final del campo una cruz que lo vacía." },
				clearLabel: {
					description: 'Cómo se llama esa cruz para quien no puede verla. Vacío, se llama "Clear the writing".',
				},
				label: { description: "El nombre del campo, que se lee junto a él." },
				ariaLabel: {
					description:
						"Cómo se llama el campo cuando no muestra etiqueta: se lee en su lugar, nunca se dibuja. Sin ella, un lector de pantalla oye «Campo de texto».",
				},
				placeholder: {
					description:
						"Palabras grises en el campo vacío. Desaparecen al escribir, así que lo que siga haciendo falta va en el nombre o en la ayuda.",
				},
				value: { description: "Lo que contiene el campo." },
				type: { description: "Qué clase de escritura admite." },
				size: { description: "Tamaño del campo." },
				quiet: { description: "Lo dibuja como una sola línea en vez de una caja." },
				sideLabel: { description: "Pone el nombre al lado del campo en vez de encima." },
				fullWidth: { description: "Ocupa todo el ancho disponible." },
				validation: { description: "Si lo que contiene se ha comprobado y cómo salió." },
				helpText: { description: "Palabras bajo el campo que dicen qué se espera." },
				errorText: { description: "Palabras bajo el campo mientras lo que contiene está mal, en lugar de la ayuda." },
				maxLength: { description: "El máximo de caracteres que admite. 0 es sin límite." },
				showCount: { description: "Muestra cuánto queda del límite, al final de la fila del nombre." },
				required: { description: "Lo marca como obligatorio." },
				readOnly: { description: "Muestra lo que contiene pero no admite escritura." },
				disabled: { description: "Lo atenúa y no admite escritura." },
				name: { description: "Con qué nombre lo envía un formulario." },
				autoComplete: { description: "Lo que el navegador puede rellenar aquí." },
				pattern: { description: "El patrón con el que un formulario comprueba la escritura." },
			},
			presets: {
				default: "Predeterminado",
				help: "Con recuento y ayuda",
				invalid: "Comprobado y mal",
				valid: "Comprobado y bien",
				quiet: "Discreto",
				sideLabel: "Nombre al lado",
				readOnly: "Solo lectura",
				disabled: "Desactivado",
			},
			events: {
				input: "En cada pulsación, con lo que el campo contiene ahora.",
				change: "Cuando se deja de escribir, con lo que contiene el campo.",
			},
		},
		"text-area": {
			name: "Área de texto",
			description:
				"Varias líneas de escritura, con su nombre encima o al lado y la ayuda debajo. Se puede arrastrar para agrandarla, o puede crecer con la escritura, midiéndose a sí misma tras cada pulsación.",
			props: {
				clearable: {
					description: "Dibuja en la esquina superior una cruz que vacía el área. Desactivado por omisión.",
				},
				label: { description: "El nombre del área, que se lee junto a ella." },
				placeholder: { description: "Palabras grises en el área vacía. Desaparecen al escribir." },
				value: { description: "Lo que contiene el área." },
				size: { description: "Tamaño del área." },
				rows: {
					description:
						"Con cuántas líneas se dibuja antes de escribir en ella. 0 lo deja a la altura mínima de Spectrum.",
				},
				grows: { description: "Crece con la escritura en vez de desplazarse dentro de una altura fija." },
				resize: {
					description:
						"Hacia dónde puede arrastrarse para agrandarla. Un área que crece, y una discreta, nunca se arrastran.",
				},
				quiet: { description: "La dibuja como una sola línea en vez de una caja." },
				sideLabel: { description: "Pone el nombre al lado del área en vez de encima." },
				fullWidth: { description: "Ocupa todo el ancho disponible." },
				validation: { description: "Si lo que contiene se ha comprobado y cómo salió." },
				helpText: { description: "Palabras bajo el área que dicen qué se espera." },
				errorText: { description: "Palabras bajo el área mientras lo que contiene está mal, en lugar de la ayuda." },
				maxLength: { description: "El máximo de caracteres que admite. 0 es sin límite." },
				showCount: { description: "Muestra cuánto queda del límite, al final de la fila del nombre." },
				required: { description: "La marca como obligatoria." },
				readOnly: { description: "Muestra lo que contiene pero no admite escritura." },
				disabled: { description: "La atenúa y no admite escritura." },
				name: { description: "Con qué nombre la envía un formulario." },
			},
			presets: {
				default: "Predeterminado",
				counted: "Con recuento",
				grows: "Crece con la escritura",
				invalid: "Comprobado y mal",
				quiet: "Discreta",
				fixed: "Altura fija",
				readOnly: "Solo lectura",
				disabled: "Desactivada",
			},
			events: {
				input: "En cada pulsación, con lo que el área contiene ahora.",
				change: "Cuando se deja de escribir, con lo que contiene el área.",
			},
		},
		switch: {
			name: "Interruptor",
			description:
				"Un ajuste que surte efecto en cuanto se acciona. Úsalo cuando no hay nada que confirmar; la casilla es para una elección que un formulario enviará después.",
			props: {
				label: { description: "Las palabras junto al interruptor, que dicen qué activa." },
				size: { description: "Tamaño del interruptor y de sus palabras." },
				checked: { description: "Si está activado." },
				emphasized: { description: "El interruptor acentuado, para un ajuste con peso." },
				readOnly: {
					description:
						"Se puede leer y alcanzar pero no accionar; el puntero lo indica y el lector de pantalla lo anuncia.",
				},
				disabled: { description: "No se puede leer ni accionar." },
				labelFirst: { description: "Las palabras primero y el interruptor al final, para una columna de ajustes." },
				name: { description: "Con qué nombre lo enviaría un formulario." },
				value: { description: "Lo que enviaría un formulario cuando está activado." },
				fullWidth: { description: "Ocupa toda la columna en vez del ancho de sus palabras." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
			},
			presets: {
				default: "Predeterminado",
				on: "Activado",
				settingsRow: "Una fila de ajustes",
				readOnly: "Solo lectura",
				disabled: "Deshabilitado",
			},
			events: {
				change: "Se accionó, con si ahora está activado y el valor que lleva.",
			},
		},
		search: {
			name: "Búsqueda",
			description:
				"Un campo con una lupa y una cruz para vaciarlo. Puede ofrecer sugerencias mientras se escribe y guardar lo ya buscado como fichas.",
			props: {
				ariaLabel: {
					description:
						"Cómo se llama el campo cuando no hay etiqueta visible; se lee como su nombre, por ejemplo en una barra de herramientas.",
				},
				clearable: { description: "Dibuja la cruz que vacía la búsqueda." },
				value: { description: "Lo que hay en el campo." },
				placeholder: { description: "Las palabras grises del campo vacío." },
				defaultValue: {
					description: "A qué recurre una búsqueda sin texto; se muestra donde iría el marcador cuando no hay ninguno.",
				},
				label: { description: "Para qué es el campo, escrito encima." },
				size: { description: "Tamaño del campo, de su lupa y de su cruz." },
				quiet: { description: "Sin borde hasta que se pasa el puntero o recibe el teclado." },
				disabled: { description: "El campo no se puede leer ni escribir." },
				readOnly: { description: "El campo se puede leer pero no escribir." },
				loading: { description: "Ya hay una búsqueda en marcha: la cruz es un indicador hasta que vuelva." },
				fullWidth: { description: "El campo ocupa todo el ancho disponible." },
				fullHeight: {
					description: "Campo más alto con una lupa más grande, para una búsqueda que es el centro de la página.",
				},
				name: { description: "Con qué nombre enviaría el texto un formulario." },
				inputType: {
					description: "Qué admite el campo: uno de fecha abre un calendario; uno numérico, un teclado numérico.",
				},
				validation: { description: "Si lo que hay en el campo es válido, inválido o aún sin juzgar." },
				helpText: { description: "Las palabras bajo el campo: lo que se espera." },
				errorText: { description: "Las palabras bajo el campo mientras es inválido, en lugar del texto de ayuda." },
				tags: { description: "Lo ya buscado, como fichas en el campo: una por línea o separadas por comas." },
				tagsRemovable: { description: "Cada ficha lleva una cruz que la quita." },
				tagsReorderable: {
					description: "Las fichas se pueden arrastrar a otro orden, para búsquedas donde el orden es la consulta.",
				},
				collects: { description: "Una fila elegida de la lista se convierte en ficha en vez de llenar el campo." },
				suggestions: {
					description:
						"Lo que se puede buscar: uno por línea o separados por comas. Escribir lo reduce, buscando en cualquier parte de la palabra y no solo al principio.",
				},
				external: {
					description:
						"La página filtra las sugerencias por su cuenta: llegan ya filtradas y la lista se muestra tal cual.",
				},
				suggestionsLoading: {
					description: "Las sugerencias vienen en camino: la lista dice que espera en vez de que no hay nada.",
				},
				open: { description: "La lista bajo el campo está desplegada." },
				highlighted: { description: "En qué fila de la lista está el teclado." },
				limit: { description: "Cuántas filas se ofrecen como mucho a la vez." },
			},
			presets: {
				default: "Predeterminado",
				suggestions: "Con sugerencias",
				collecting: "Reuniendo fichas",
				loading: "Buscando",
				waiting: "Esperando sugerencias",
				quiet: "Discreto",
				fullHeight: "Altura completa",
				invalid: "Inválido",
				disabled: "Deshabilitado",
			},
			events: {
				input: "Se escribió en el campo, con lo que hay ahora.",
				search: "Se pulsó Intro sin fila que tomar, así que el texto es la búsqueda.",
				select: "Se tomó una fila de la lista.",
				clear: "La cruz vació el campo.",
				tags: "Se añadió, quitó o movió una ficha, con toda la fila tal como queda.",
				open: "La lista se abrió o se cerró.",
			},
		},
		"side-nav": {
			demo: {
				overview: "Resumen",
				reports: "Informes",
				settings: "Ajustes",
				recent: "Recientes",
				all: "Todo",
				daily: "Diario",
				weekly: "Semanal",
			},
			name: "Navegación lateral",
			description:
				"La lista de páginas al lado de una aplicación. Las filas se escriben como hijos: cada una un enlace a una página o un encabezado sobre un grupo de ellas.",
			props: {
				multiLevel: { description: "Las filas pueden contener filas propias, dibujadas con sangría debajo." },
				hasIcon: { description: "Cada fila reserva sitio para un icono, para que las palabras queden alineadas." },
				label: { description: "Para qué es la lista entera; se lee como su nombre." },
				value: { description: "Qué fila es la página actual, comparada con el valor o el enlace de cada fila." },
				disabled: { description: "Ninguna fila se puede pulsar." },
			},
			presets: {
				default: "Predeterminado",
				icons: "Con iconos",
				multiLevel: "Grupos y encabezados",
				disabled: "Deshabilitado",
			},
			slots: {
				default: "Las filas: un SideNavItem cada una, con etiqueta y enlace o valor, o un encabezado con filas dentro.",
			},
			events: {
				select: "Se pulsó una fila, con su valor, sus palabras y su enlace.",
			},
		},
		"split-view": {
			demo: {
				pane1: "Navegación",
				pane2: "Contenido",
				pane3: "Detalles",
				pane4: "Notas",
			},
			name: "Vista dividida",
			description:
				"De dos a cuatro paneles con una barra entre cada par que reparte el espacio. Se arrastra una barra para dar más ventana al lado en el que se está trabajando.",
			props: {
				split: { description: "Cuánto espacio ocupa el primer panel, en porcentaje." },
				min: { description: "Lo mínimo que se le puede dar al primer panel." },
				max: { description: "Lo máximo que se le puede dar al primer panel." },
				vertical: { description: "Un panel encima del otro en vez de uno al lado del otro." },
				resizable: { description: "La barra se puede arrastrar. Desactivado, es solo una línea entre los paneles." },
				collapsible: {
					description:
						"El panel de cualquiera de los dos lados de la barra se puede plegar del todo, arrastrando la barra más allá de su mínimo o pulsando Intro sobre ella. Plegar es cosa de dos paneles: tres o cuatro cambian de tamaño pero ninguno se pliega.",
				},
				collapsed: { description: "Hay un panel plegado." },
				collapsedSide: { description: "Qué panel está plegado: el de antes de la barra o el de después." },
				sizes: {
					description:
						"Un porcentaje por panel, para tres o cuatro de ellos. Vacío, se reparten el espacio por igual; con dos paneles vale la división.",
				},
				gripper: { description: "La barra se dibuja con un asidero, para que se lea como algo que agarrar." },
				panes: { description: "Cuántos paneles muestra esta demo. La vista en sí cuenta los hijos que recibe." },
				label: { description: "Cómo se llama la barra para un lector de pantalla." },
				step: { description: "Cuánto mueve la barra una tecla de flecha." },
				disabled: { description: "La barra no se puede mover." },
			},
			presets: {
				default: "Predeterminado",
				plain: "Solo una barra",
				vertical: "Uno encima del otro",
				collapsible: "Primer panel plegable",
				fixed: "Fijo",
				three: "Tres paneles",
				four: "Cuatro paneles",
			},
			slots: {
				default: "Los paneles, en orden. Entre cada par aparece una barra, hasta cuatro paneles.",
			},
			events: {
				input: "La barra se está moviendo, con su posición.",
				change: "Se soltó la barra, con dónde quedó y si hay un panel plegado.",
			},
		},
		slider: {
			name: "Control deslizante",
			description:
				"Un número elegido arrastrando un tirador por una pista. Para cifras donde importa más la sensación que los dígitos: un volumen, un tope de precio, la suavidad de un pincel.",
			props: {
				fillColor: {
					description:
						"El color de la parte rellena de la pista, o del tramo entre los tiradores de un intervalo, cualquier color CSS. Vacío es el de Spectrum.",
				},
				value: { description: "El número del tirador. En un rango, el del primero." },
				secondValue: {
					description:
						"El número del segundo tirador, en un rango. No se mantienen en orden: cualquiera puede pasar al otro.",
				},
				min: { description: "Lo más bajo que llega." },
				max: { description: "Lo más alto que llega." },
				step: { description: "Cuánto mueve un tirador una tecla de flecha o un tope del arrastre." },
				range: { description: "Dos tiradores, con el tramo entre ellos relleno: un desde y un hasta." },
				ramp: {
					description:
						"La pista se dibuja como una cuña, creciendo de la nada a su grosor completo, para algo sin unidades naturales.",
				},
				filled: { description: "La pista se colorea desde un extremo hasta el tirador." },
				fillFrom: {
					description: "Dónde empieza el relleno, para un control que va a ambos lados de un centro, como un balance.",
				},
				label: { description: "Para qué es el número, escrito sobre la pista." },
				showValue: { description: "El número en sí, al final de la fila de la etiqueta." },
				sideLabel: { description: "La etiqueta junto a la pista en vez de encima." },
				ticks: { description: "Cuántas marcas hay a lo largo de la pista, repartidas por igual." },
				tickLabels: {
					description:
						"Palabras bajo las marcas: una por línea o separadas por comas. Deja alguna vacía para etiquetar solo algunas.",
				},
				size: { description: "Tamaño del tirador y de la pista." },
				disabled: { description: "Los tiradores no se pueden mover." },
				name: { description: "Con qué nombre enviaría un formulario el número, o los dos números." },
			},
			presets: {
				fillColor: "Un color de relleno propio",
				default: "Predeterminado",
				filled: "Pista rellena",
				fromMiddle: "Relleno desde el centro",
				range: "Rango",
				ramp: "Cuña",
				ticks: "Marcas y palabras",
				sideLabel: "Etiqueta al lado",
				disabled: "Deshabilitado",
			},
			events: {
				input: "Un tirador se está moviendo, con el número por el que pasa.",
				change: "Se soltó un tirador, con el número en el que quedó.",
			},
		},
		"split-button": {
			demo: {
				acted: "Guardado",
				copy: "Guardar una copia",
				template: "Guardar como plantilla",
				export: "Exportar como PDF",
			},
			name: "Botón dividido",
			description:
				"Un botón que hace lo habitual, unido a otro más pequeño que abre el resto. Dos botones en vez de uno con dos tareas: se espera que la mitad principal actúe, no que abra una lista.",
			props: {
				label: { description: "Lo que dice la mitad principal, y lo que hace." },
				icon: { description: "Nombre de un icono de flujo de trabajo, antes de las palabras de la mitad principal." },
				variant: { description: "Color y significado, el mismo conjunto que tiene el botón." },
				treatment: { description: "Relleno o con contorno, como en el botón." },
				size: { description: "Tamaño de ambas mitades." },
				side: { description: "En qué extremo queda el chevron." },
				open: { description: "Si la lista está desplegada." },
				disabled: { description: "No se puede pulsar ninguna de las dos mitades." },
				actionDisabled: {
					description:
						"La mitad principal está apagada mientras la lista sigue disponible: una página sin nada que hacer por defecto pero con mucho que elegir.",
				},
				menuLabel: { description: "Cómo se llama la mitad del chevron para un lector de pantalla." },
			},
			presets: {
				default: "Predeterminado",
				secondary: "Secundario, con contorno",
				left: "Chevron a la izquierda",
				actionOff: "Mitad principal apagada",
				disabled: "Deshabilitado",
			},
			slots: {
				default: "Lo que abre el chevron: un Menu o cualquier otra cosa.",
			},
			events: {
				action: "Se pulsó la mitad principal.",
				select: "Se eligió una fila de la lista; la lista se cierra tras ello.",
				open: "La lista se abrió o se cerró.",
			},
		},
		stepper: {
			name: "Paso numérico",
			description:
				"Un número con dos botoncitos que lo recorren. Para una cifra que se ajusta a toques — copias, plazas, un nivel de zoom — más que una que se escribe de cero.",
			props: {
				value: { description: "El número en sí. Venga de donde venga, cae en un paso y dentro de sus límites." },
				min: { description: "Lo más bajo que llega." },
				max: { description: "Lo más alto que llega." },
				step: {
					description:
						"Cuánto mueve una pulsación o una tecla de flecha. Admite fracciones: `0.25` cuenta de cuarto en cuarto.",
				},
				label: { description: "Para qué es el número, escrito sobre el campo." },
				size: { description: "Tamaño del campo y de sus botones." },
				quiet: { description: "Sin borde hasta que se pasa el puntero o recibe el teclado." },
				autoWidth: { description: "El campo solo es tan ancho como su número, en vez de un ancho fijo." },
				typable: {
					description: "El número también se puede escribir. Desactivado, los botones son la única forma de moverlo.",
				},
				disabled: { description: "El número no se puede leer ni cambiar." },
				readOnly: { description: "El número se puede leer pero no cambiar." },
				validation: { description: "Si lo que hay en el campo es válido, inválido o aún sin juzgar." },
				helpText: { description: "Las palabras bajo el campo: lo que se espera." },
				errorText: { description: "Las palabras bajo el campo mientras es inválido, en lugar del texto de ayuda." },
				name: { description: "Con qué nombre enviaría el número un formulario." },
			},
			presets: {
				default: "Predeterminado",
				quiet: "Discreto",
				fractions: "De cuarto en cuarto",
				buttonsOnly: "Solo botones",
				invalid: "Inválido",
				disabled: "Deshabilitado",
			},
			events: {
				change: "El número se movió, por pulsación, tecla o escritura.",
			},
		},
		steplist: {
			name: "Lista de pasos",
			description:
				"Hasta dónde ha llegado la persona: una compra, un asistente, un formulario por partes. Todo lo anterior al paso actual se dibuja como hecho; lo posterior, como pendiente.",
			props: {
				steps: {
					description:
						"Los pasos: uno por línea o separados por comas, terminando en `!` para un paso al que no se puede saltar.",
				},
				at: { description: "En qué paso está la persona, contando desde cero." },
				showLabels: {
					description:
						"Las palabras bajo cada marcador. Desactivado, siguen ahí para el lector de pantalla y el tooltip.",
				},
				interactive: { description: "Se puede saltar a los pasos, lo que convierte cada marcador en un botón." },
				small: { description: "Marcadores más pequeños y espaciado más ajustado, para una lista dentro de otra cosa." },
				tooltip: { description: "Las palabras del paso al pasar el puntero, para una lista sin etiquetas." },
				label: { description: "Para qué es la lista entera; se lee como su nombre." },
			},
			presets: {
				default: "Predeterminado",
				interactive: "Pasos a los que saltar",
				markersOnly: "Solo marcadores",
				small: "Pequeño",
			},
			events: {
				change: "La persona pasó a otro paso, con su número y sus palabras.",
			},
		},
		"status-light": {
			name: "Indicador de estado",
			description:
				"Un punto de color con palabras al lado, para el estado de algo: una compilación, un servicio, un documento. Las palabras son el estado; el color las repite.",
			props: {
				ownColor: {
					description:
						"Un color propio de la página para el punto, en lugar del de la variante. El estado lo siguen diciendo las palabras.",
				},
				label: {
					description: "El estado, en palabras. Sin ellas, a quien no distingue el verde del rojo no le dice nada.",
				},
				variant: {
					description:
						"Color y significado. Los seis primeros se leen como significado; el resto son colores para distinguir categorías.",
				},
				size: { description: "Tamaño del punto y de sus palabras." },
				disabled: { description: "Aquello que describe no está en juego." },
				live: {
					description:
						"Anunciar el estado cuando cambia. Desactivado para un indicador que es solo parte de la página.",
				},
			},
			presets: {
				ownColor: "Un color propio",
				default: "Predeterminado",
				positive: "Positivo",
				notice: "Aviso",
				negative: "Negativo",
				color: "Uno de los colores",
				disabled: "Deshabilitado",
			},
			slots: {
				default: "Las palabras, en lugar de la propiedad `label`.",
			},
		},
		"quick-actions": {
			name: "Acciones rápidas",
			description:
				"La pequeña barra de botones que aparece sobre algo — una tarjeta, una imagen, una fila — con las dos o tres cosas que harías con ello.",
			props: {
				open: { description: "Si la barra está visible. Normalmente la página lo deja en manos de onHover." },
				onHover: {
					description:
						"Mostrar la barra mientras el puntero está sobre el elemento al que pertenece, o mientras algo dentro tiene el teclado.",
				},
				placement: { description: "En qué esquina de ese elemento se coloca." },
				label: { description: "Para qué es el conjunto de botones; se lee como el nombre del grupo." },
				overlay: {
					description:
						"Un velo tras los botones, para una barra sobre una imagen donde si no no tendrían dónde apoyarse.",
				},
				disabled: { description: "Ninguna barra. No atenuada: una barra deshabilitada simplemente no se dibuja." },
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
		},
		rating: {
			name: "Valoración",
			description:
				'Una fila de estrellas, algunas rellenas. Es un control deslizante y no un conjunto de botones: quien usa lector de pantalla oye "3 de 5" y las flechas funcionan como en cualquier otro sitio.',
			props: {
				value: { description: "Cuántas estrellas están rellenas." },
				max: { description: "Cuántas estrellas hay." },
				label: { description: "Qué se está valorando. Sin etiqueta es una fila de estrellas sin contexto." },
				emphasized: { description: "La estrella acentuada que Spectrum usa cuando la valoración pesa." },
				readOnly: {
					description:
						"Visible, leída y no modificable. A diferencia de deshabilitada, sigue en el orden de tabulación.",
				},
				disabled: { description: "No se puede valorar." },
				name: { description: "El nombre con el que un formulario enviaría el valor." },
			},
			presets: {
				default: "Predeterminado",
				emphasized: "Acentuado",
				readOnly: "Solo lectura",
				outOfTen: "Sobre diez",
				disabled: "Deshabilitado",
			},
			events: {
				change: "La valoración cambió, con su nuevo valor.",
			},
		},
		radio: {
			name: "Grupo de opciones",
			description:
				"Un conjunto de botones de opción: una pregunta, una respuesta. El grupo guarda el valor y da a cada botón el mismo tamaño y tratamiento.",
			props: {
				label: { description: "Lo que pregunta el conjunto. Se lee como el nombre del grupo." },
				value: { description: "El valor del botón elegido." },
				horizontal: { description: "Los botones en fila en vez de uno debajo de otro." },
				size: { description: "Tamaño de los botones y de sus palabras." },
				emphasized: { description: "El punto acentuado que Spectrum usa cuando la elección pesa." },
				validation: {
					description:
						"Si la página considera la respuesta buena o mala. Dibuja el anillo y lo comunica al lector de pantalla.",
				},
				readOnly: {
					description:
						"Visible, leído y no modificable. A diferencia de deshabilitado, sigue en el orden de tabulación.",
				},
				disabled: { description: "No se puede responder." },
				required: { description: "Marca la pregunta como obligatoria." },
				name: {
					description:
						"El nombre con el que se envía cada botón en un formulario. Si se deja vacío, el grupo inventa uno.",
				},
				sideLabel: { description: "La etiqueta al lado de los botones en vez de encima." },
				helpText: { description: "Las palabras bajo el conjunto: lo que se espera." },
				errorText: { description: "Las palabras bajo el conjunto mientras no es válido, en lugar del texto de ayuda." },
			},
			presets: {
				default: "Predeterminado",
				horizontal: "En fila",
				emphasized: "Acentuado",
				invalid: "No válido",
				readOnly: "Solo lectura",
			},
			slots: {
				default: "Los botones: Radio, cada uno con su etiqueta y su valor.",
			},
			events: {
				change: "Se eligió un botón, con su valor.",
			},
			demo: {
				email: "Por correo",
				text: "Por SMS",
				none: "Nunca",
			},
		},
		"progress-bar": {
			name: "Barra de progreso",
			description:
				"Cuánto se ha avanzado en una tarea. Sin valor es la barra deslizante, para una tarea de duración aún desconocida.",
			props: {
				ownColor: {
					description: "Un color propio de la página para el relleno, en lugar del azul predeterminado.",
				},
				value: {
					description: "Cuánto se lleva hecho, entre min y max. Si se omite, la barra se desliza en vez de llenarse.",
				},
				min: { description: "El número en el que empieza la pista." },
				max: { description: "El número en el que termina la pista." },
				label: { description: "De qué va la tarea. Una barra sin etiqueta no se puede leer." },
				size: { description: "Altura de la pista y tamaño de las palabras." },
				indeterminate: { description: "La barra deslizante, aunque se haya dado un valor." },
				showValue: { description: "Dibuja el avance al final de la línea de la etiqueta." },
				valueLabel: {
					description: "Las palabras para el valor, cuando un porcentaje no expresa lo que el número significa.",
				},
				sideLabel: { description: "La etiqueta al lado de la barra en vez de encima." },
				staticWhite: {
					description: "Blanco diga lo que diga el tema, para una barra sobre una imagen o un panel de color.",
				},
			},
			presets: {
				ownColor: "Un color propio",
				default: "Predeterminado",
				indeterminate: "Aún sin valor",
				sideLabel: "Etiqueta al lado",
				ownWords: "Palabras propias",
				large: "Grande",
			},
			slots: {
				default: "Palabras para la etiqueta, en lugar de la propiedad `label`.",
			},
		},
		picker: {
			name: "Selector",
			description:
				"Un botón que indica lo elegido y abre una lista con el resto: un select con las filas y marcas de Spectrum. Como campo o como botón de selector, con una respuesta o con varias.",
			props: {
				options: {
					description:
						"Las filas entre las que elegir: una por línea o separadas por comas, `value=Label` cuando el valor difiere de las palabras, terminando en `!` para una fila que no se puede elegir.",
				},
				value: { description: "El valor de la fila elegida, en la forma simple." },
				values: {
					description:
						"Los valores de las filas elegidas, separados por comas, en la forma múltiple. `value` se deja intacto, así una página puede pasar de una forma a otra sin perder ninguna.",
				},
				multiple: { description: "Se pueden elegir varias filas. La lista permanece abierta mientras tanto." },
				selectedWord: {
					description:
						'La palabra tras el número cuando hay más de una fila elegida: "3 seleccionados", "3 platos". Una sola fila muestra sus propias palabras.',
				},
				allSelector: {
					description:
						'Una fila por encima del resto que significa todas: el "sin filtro" de un filtro. Elegirla anula las demás.',
				},
				allSelectorText: {
					description: "Lo que dice esa fila, y lo que dice el botón mientras no hay nada más elegido.",
				},
				label: { description: "Cómo se llama el selector, encima del botón o al lado." },
				placeholder: { description: "Lo que dice el botón sin nada elegido y sin fila de todas." },
				size: { description: "Tamaño del botón y de sus filas." },
				asButton: {
					description:
						"Dibujado como el botón de selector de Spectrum con esta lista debajo, en vez de como campo propio: la forma para una barra de herramientas o el final de un campo ajeno.",
				},
				buttonRounded: {
					description: "La forma de botón con esquinas redondeadas por todos lados, sin unirse a nada.",
				},
				direction: { description: "A qué borde de un campo se une la forma de botón." },
				iconOnly: { description: "La forma de botón sin palabra alguna, solo la marca." },
				icon: {
					description:
						"La marca del botón. Vacío es el chevron de todo selector; cualquier otro valor es el nombre de un icono de flujo de trabajo.",
				},
				fullWidth: { description: "Tan ancho como aquello que lo contiene." },
				sideLabel: { description: "La etiqueta al lado del botón en vez de encima." },
				quiet: { description: "Sin borde ni fondo hasta que el puntero pasa por encima." },
				loading: {
					description:
						"Las filas están en camino: un indicador en lugar del chevron, y la lista no se abrirá hasta que lleguen.",
				},
				open: { description: "Si la lista está desplegada." },
				disabled: { description: "No se puede abrir ni elegir." },
				readOnly: { description: "Muestra lo elegido y no se abre." },
				validation: {
					description:
						"Si la página considera la respuesta buena o mala. Dibuja la marca de Spectrum y lo comunica al lector de pantalla.",
				},
				helpText: { description: "Las palabras bajo el campo: lo que se espera." },
				errorText: { description: "Las palabras bajo el campo mientras no es válido, en lugar del texto de ayuda." },
			},
			presets: {
				default: "Predeterminado",
				picked: "Algo elegido",
				multiple: "Varias a la vez",
				allSelector: "Con fila de todas",
				asButton: "Como botón de selector",
				iconOnly: "Solo la marca",
				loading: "Filas en camino",
				quiet: "Discreto",
				invalid: "No válido",
			},
			events: {
				change:
					"Se eligió una fila, con el valor, todos los valores elegidos y las palabras que ahora muestra el botón.",
				open: "La lista se abrió o se cerró.",
			},
		},
		"picker-button": {
			name: "Botón de selector",
			description:
				"El botoncito al final de un campo que abre aquello entre lo que el campo elige: la lista de un combo, el calendario de un selector de fecha, el menú de un selector.",
			props: {
				size: { description: "Tamaño del botón, a juego con el campo al que se une." },
				position: {
					description:
						"A qué borde de un campo se une. Independiente es el botón solo, con esquinas redondeadas por todos lados.",
				},
				icon: {
					description:
						"La marca que lleva: chevron o calendar, ambas dibujadas por el componente, o el nombre de un icono de flujo de trabajo que cargar.",
				},
				label: {
					description:
						"Palabras junto a la marca, para un botón que es un selector por sí mismo y no el final de un campo.",
				},
				quiet: { description: "Sin borde ni fondo hasta que el puntero pasa por encima." },
				rounded: { description: "Esquinas redondeadas por todos lados, para un botón que no se une a nada." },
				open: { description: "Si lo que abre está desplegado. Dibuja el estado pulsado." },
				invalid: { description: "El campo al que pertenece tiene algo mal." },
				disabled: { description: "No se puede pulsar." },
				focusable: {
					description:
						"El botón recibe el teclado. Desactivado dentro de un campo, donde lo recibe el campo y las flechas abren la lista.",
				},
			},
			presets: {
				default: "Predeterminado",
				calendar: "Marca de calendario",
				withLabel: "Con palabras",
				quietOpen: "Discreto, abierto",
			},
			events: {
				click: "Se pulsó el botón.",
			},
		},
		popover: {
			name: "Popover",
			description:
				"Una tarjeta que cuelga de algo y queda por encima de todo lo demás en la página. Los menús, listas y calendarios de la biblioteca son esto con otro contenido dentro.",
			props: {
				open: { description: "Si el popover está visible." },
				placement: { description: "De qué lado de su ancla cuelga. Salta al lado opuesto cuando no hay sitio." },
				alignment: { description: "Con qué borde del ancla se alinea, en el otro eje." },
				tip: { description: "Dibujar el triangulito de Spectrum que apunta al ancla." },
				card: {
					description:
						"Pintar una tarjeta alrededor del contenido. Desactivado para contenido que pinta la suya; entonces el popover es solo posición.",
				},
				gap: { description: "Espacio entre el ancla y el popover, en píxeles." },
				matchWidth: { description: "Tomar exactamente el ancho del ancla, como una lista bajo su campo." },
				minWidth: { description: "Nunca ser más estrecho que el ancla, como un menú bajo su botón." },
				dismissable: {
					description: "Escape y un clic fuera lo cierran. Desactivado para un popover que cierra la propia página.",
				},
				label: {
					description:
						"Cómo se llama el popover, para un lector de pantalla, cuando es algo propio y no la lista de un campo.",
				},
			},
			presets: {
				default: "Predeterminado",
				withTip: "Con punta",
				beside: "Junto a su ancla",
				above: "Encima de su ancla",
			},
			slots: {
				default: "Lo que vaya dentro del popover.",
			},
			events: {
				open: "El popover se abrió o se cerró, por cualquier vía.",
				dismiss: "La persona lo cerró: Escape, un clic fuera o Tab.",
			},
			demo: {
				open: "Mostrar el popover",
				text: "Un popover admite cualquier cosa que una página quiera poner al lado de algo: unas palabras, un formulario, una lista.",
			},
		},
		"miller-columns": {
			name: "Columnas Miller",
			description:
				"Un árbol recorrido de lado: cada columna lista lo que contiene la fila elegida en la anterior, así que todo el camino queda a la vista.",
			props: {
				items: {
					description: "El árbol: filas con filas debajo.",
				},
				path: {
					description: "Qué fila está elegida en cada columna, desde la izquierda. Se escribe según se camina.",
				},
				selected: {
					description:
						"Las filas marcadas, cuando es seleccionable. Marcar una carpeta marca todo lo que contiene, y la carpeta solo queda marcada cuando lo está todo.",
				},
				label: {
					description: "Cómo se llama el conjunto, para el lector de pantalla.",
				},
				selectable: {
					description: "Una marca en cada fila, para elegir varias cosas en vez de caminar hasta una.",
				},
				columnWidth: {
					description: "Qué ancho tiene cada columna.",
				},
				height: {
					description: "Qué altas son las columnas.",
				},
			},
			presets: {
				default: "Por defecto",
				selectable: "Con marcas",
				narrowColumns: "Columnas estrechas",
				tall: "Alto",
			},
			events: {
				choose: "Se ha elegido una fila, con su columna, su valor y el camino.",
				select: "Se ha marcado o desmarcado una fila.",
			},
			demo: {
				projects: "Proyectos",
				twentySix: "2026",
				twentyFive: "2025",
				music: "Música",
			},
		},

		pagination: {
			name: "Paginación",
			description:
				"La forma de recorrer una lista que no cabe en una pantalla, en las tres formas de Spectrum: Anterior y Siguiente, un campo para el número de página, o un botón por página.",
			props: {
				variant: {
					description: "Cuál de las tres formas se dibuja.",
				},
				page: {
					description: "La página que se está viendo, contando desde 1.",
				},
				total: {
					description: "Cuántas páginas hay.",
				},
				size: {
					description: "Tamaño de los botones.",
				},
				label: {
					description: "Cómo se llama el conjunto, para el lector de pantalla.",
				},
				siblings: {
					description: "Cuántos botones numerados se dibujan a cada lado de la página actual antes de un hueco.",
				},
				previousLabel: {
					description: "Cómo se llama el botón a la página anterior.",
				},
				nextLabel: {
					description: "Cómo se llama el botón a la página siguiente.",
				},
				pageLabel: {
					description: "Cómo se llama el campo de página, para el lector de pantalla.",
				},
				ofLabel: {
					description: "La palabra entre el número de página y cuántas hay.",
				},
				disabled: {
					description: "Apagado: no se puede pulsar ni escribir nada.",
				},
			},
			presets: {
				default: "Por defecto",
				explicit: "Escribir el número",
				numbered: "Un botón por página",
				fewPages: "Pocas páginas",
				disabled: "Desactivado",
			},
			events: {
				change: "La página ha cambiado.",
			},
		},

		modal: {
			name: "Modal",
			description:
				"La caja que aparece sobre una página atenuada, con lo que quieras dentro. Un diálogo es la caja con título y botones; esto es el contenedor para contenido propio.",
			props: {
				open: {
					description: "Si la caja está abierta.",
				},
				size: {
					description: "Cuánto ocupa de la ventana. Las dos últimas la llenan.",
				},
				label: {
					description: "Cómo se llama la caja, para el lector de pantalla.",
				},
				dismissable: {
					description: "Pulsar la página atenuada la cierra.",
				},
				dismissOnEscape: {
					description: "Escape la cierra. Desactívalo si hay que responder.",
				},
				responsive: {
					description: "En ventanas de móvil, llenar la pantalla en vez de flotar en el medio.",
				},
			},
			presets: {
				cannotEscape: "Escape no la cierra",
				default: "Por defecto",
				large: "Grande, se puede cerrar",
				fullscreen: "Llenando la ventana",
			},
			slots: {
				default: "Lo que va dentro de la caja.",
			},
			events: {
				close: "La caja se ha ido: por Escape, por una pulsación fuera, o porque se lo han dicho.",
			},
			demo: {
				open: "Ábrela",
				close: "Cerrar",
				heading: "Elige un plan",
				text: "Todo lo de Standard, más lo que pediste.",
			},
		},

		meter: {
			name: "Medidor",
			description:
				"Una barra que muestra cuánto queda o cuánto se ha usado de algo —almacenamiento, una cuota, una batería— en un color que dice si eso está bien.",
			props: {
				ownColor: {
					description:
						"Un color propio de la página para el relleno, en lugar del de la variante. Si el color significa algo, usa una variante.",
				},
				label: {
					description: "Qué se está midiendo. Sin eso es una barra ilegible.",
				},
				value: {
					description: "Hasta dónde se llena la barra, entre el mínimo y el máximo.",
				},
				min: {
					description: "El número en el que la barra está vacía.",
				},
				max: {
					description: "El número en el que la barra está llena.",
				},
				variant: {
					description: "Qué significa el número: nada en concreto, queda de sobra, va justo, o se acabó.",
				},
				size: {
					description: "Qué grosor tiene la barra.",
				},
				showValue: {
					description: "Dibujar lo avanzado al final de la línea de la etiqueta.",
				},
				valueLabel: {
					description: "El texto del valor cuando un porcentaje no es lo que el número significa.",
				},
				sideLabel: {
					description: "Poner la etiqueta al lado de la barra en vez de encima.",
				},
				fullWidth: {
					description: "Estirar la barra a todo el ancho disponible, en vez del ancho fijo de Spectrum.",
				},
				staticWhite: {
					description: "Blanco diga lo que diga el tema, para imágenes o paneles de color.",
				},
			},
			presets: {
				ownColor: "Un color propio",
				default: "Por defecto",
				gettingTight: "Va justo",
				full: "Se acabó",
				plenty: "De sobra",
				small: "Pequeño, etiqueta al lado",
				acrossTheRow: "A todo lo ancho",
			},
			slots: {
				default: "El texto de la etiqueta, cuando no se pasa como `label`.",
			},
		},

		"logic-button": {
			name: "Botón lógico",
			description:
				"El Y o el O entre dos reglas de un constructor de consultas: al pulsarlo dices si deben cumplirse ambas o basta con una.",
			props: {
				operator: {
					description: "Cómo se unen las reglas de alrededor.",
				},
				label: {
					description: "Lo que dice. Vacío significa el nombre del operador en el idioma de la biblioteca.",
				},
				readOnly: {
					description: "Indica cómo se unen sin ser la forma de cambiarlo.",
				},
				disabled: {
					description: "Apagado: ni puntero, ni teclado, ni pulsación.",
				},
			},
			presets: {
				default: "Por defecto",
				or: "Cualquiera",
				readOnly: "Solo lectura",
				disabled: "Desactivado",
			},
			events: {
				change: "El operador ha cambiado al otro.",
			},
		},

		menu: {
			name: "Menú",
			description:
				"La lista que se abre desde un botón, un selector o un campo: cosas que hacer, o cosas entre las que elegir. Solo la lista: abrirla y colocarla son de quien la contiene.",
			props: {
				label: {
					description: "Cómo se llama el menú entero, para el lector de pantalla.",
				},
				size: {
					description: "Tamaño de las filas y su texto.",
				},
				role: {
					description: "Para qué es el menú: cosas que hacer, cosas que elegir, o un grupo dentro de uno de esos.",
				},
				selection: {
					description: "Cuántas filas pueden estar elegidas a la vez. «none» es un menú de acciones.",
				},
				roving: {
					description: "Las flechas mueven el foco de fila en fila. Desactívalo si el foco vive en otro sitio.",
				},
			},
			presets: {
				default: "Por defecto",
				settings: "Ajustes que se marcan",
				options: "Opciones para elegir",
				large: "Grande",
			},
			slots: {
				default: "Las filas: MenuItem, MenuSection y MenuDivider.",
			},
			events: {
				select: "Se ha elegido una fila, con su valor y su texto.",
			},
			demo: {
				rename: "Cambiar el nombre",
				duplicate: "Duplicar",
				export: "Exportar",
				exportKinds: "PNG, JPG o PDF",
				delete: "Eliminar",
			},
		},

		loading: {
			name: "Cargando",
			description:
				"Una espera, dibujada: el círculo de progreso —o un icono propio girando— puesto donde está la espera. En la línea, en medio de un panel, sobre un panel o sobre la página.",
			props: {
				active: {
					description: "Se está esperando algo. Enlázalo y el indicador aparece y desaparece con ello.",
				},
				placement: {
					description: "Dónde va el indicador, y si se atenúa lo que hay detrás.",
				},
				size: {
					description: "Tamaño del indicador.",
				},
				label: {
					description: "Qué se está esperando. Se lee en voz alta aunque el texto no se dibuje.",
				},
				showLabel: {
					description: "Dibujar el texto bajo el indicador, además de leerlo.",
				},
				icon: {
					description: "Un icono de flujo que gire en lugar del círculo de progreso.",
				},
				delay: {
					description: "Cuánto esperar antes de dibujar nada, en milisegundos. Una espera más corta no muestra nada.",
				},
				value: {
					description: "Cuánto lleva hecho, de 0 a 100. Déjalo vacío si no se sabe cuánto durará.",
				},
				current: {
					description: "Dibujarlo del color del texto que lo rodea, para una imagen o un panel de color.",
				},
			},
			presets: {
				partWayThrough: "A medio camino",
				unknownLength: "Espera de duración desconocida",
				default: "Por defecto",
				inAPanel: "En un panel",
				overAPanel: "Sobre un panel",
				anIcon: "Icono propio",
				delayed: "Con retardo",
			},
			demo: { panel: "Para qué sirve el panel" },
		},

		"highlight-text": {
			name: "Texto resaltado",
			description:
				"Un rotulador: palabras con una franja de color detrás. El color es decoración y no se lee en voz alta.",
			props: {
				label: {
					description: "Las palabras que se marcan.",
				},
				color: {
					description: "De qué color de Spectrum es el rotulador.",
				},
				ownColor: {
					description: "Cualquier color CSS, que manda sobre el anterior.",
				},
				treatment: {
					description: "Una franja sobre las palabras, la línea entera llena, o una raya gruesa debajo.",
				},
				weight: {
					description: "Qué alta es la franja, como parte de la línea. 1 es la línea entera.",
				},
			},
			presets: {
				default: "Por defecto",
				underline: "Subrayado",
				full: "Línea entera",
				thin: "Franja fina",
				aColorOfYourOwn: "Color propio",
			},
			demo: { fromTheSlot: "desde el hueco", fromTheStore: "desde el store" },
			slots: {
				default: "Las palabras, cuando no se pasan como `label`.",
			},
		},

		link: {
			name: "Enlace",
			description:
				"Una o dos palabras dentro del texto que llevan a algún sitio. Un enlace dentro de esta app lo lleva el enrutador, así que abre sin recargar la página; lo demás es un ancla normal.",
			props: {
				label: {
					description: "Las palabras que son el enlace.",
				},
				href: {
					description: "Adónde lleva.",
				},
				target: {
					description: "En qué ventana abre. _blank abre una pestaña nueva y el enlace recibe rel=noopener.",
				},
				download: {
					description: "Guardar el archivo con este nombre en lugar de abrirlo.",
				},
				variant: {
					description: "Azul, o del color del texto que lo rodea.",
				},
				treatment: {
					description: "Blanco o negro diga lo que diga el tema, para un enlace sobre una imagen.",
				},
				quiet: {
					description: "Sin subrayado hasta que el puntero esté encima. No para un enlace dentro de un párrafo.",
				},
				active: {
					description: "Esta es la página en la que se está.",
				},
				disabled: {
					description: "Apagado: las palabras correctas, pero fuera del tabulador y sin efecto al pulsar Intro.",
				},
			},
			presets: {
				default: "Por defecto",
				inText: "Dentro de un párrafo",
				quiet: "Discreto",
				external: "Otro sitio",
				current: "La página actual",
				disabled: "Desactivado",
			},
			slots: {
				default: "Las palabras, cuando no se pasan como `label`.",
			},
		},

		"in-line-alert": {
			name: "Alerta en línea",
			description:
				"Un mensaje enmarcado dentro de la propia página, donde está aquello de lo que habla: ni encima como un diálogo, ni en una esquina como un aviso emergente.",
			props: {
				ownColor: {
					description: "Un color propio de la página para el borde y el icono, en lugar del de la variante.",
				},
				footerButtons: { description: "Poner dos botones propios bajo el texto, en lugar del botón de cerrar." },
				header: {
					description: "La línea de arriba, en negrita.",
				},
				content: {
					description: "Lo que tiene que decir.",
				},
				variant: {
					description:
						"De qué trata: una noticia, algo que ha salido bien, algo a tener en cuenta o algo que ha fallado.",
				},
				live: {
					description: "Cómo se avisa al lector de pantalla. Déjalo en «none» si la alerta está desde el principio.",
				},
				dismissible: {
					description: "Dibujar bajo el texto un botón que quita la alerta.",
				},
				dismissLabel: {
					description: "Cómo se llama ese botón.",
				},
				dismissed: {
					description: "La alerta se ha quitado y ya no dibuja nada.",
				},
			},
			presets: {
				ownColor: "Un color propio",
				buttonsOfYourOwn: "Botones propios",
				default: "Por defecto",
				positive: "Ha ido bien",
				negative: "Ha ido mal",
				notice: "Conviene saberlo",
				dismissible: "Se puede cerrar",
			},
			demo: { later: "Ahora no", plans: "Ver los planes" },
			slots: {
				default: "Lo que tiene que decir, cuando no se pasa como `content`.",
				header: "La línea de arriba, cuando no se pasa como `header`.",
				footer: "Botones propios bajo el texto, en lugar del botón de cerrar.",
			},
			events: {
				dismiss: "La alerta se ha quitado con su botón.",
			},
		},

		"infield-button": {
			name: "Botón en el campo",
			description:
				"El botón pegado al extremo de un campo: la flecha que abre una lista, las dos mitades de un contador, el ojo que muestra una contraseña.",
			props: {
				icon: {
					description: "Qué icono de flujo dibuja.",
				},
				label: {
					description: "Qué hace, para quien no ve el icono.",
				},
				position: {
					description:
						"A qué borde del campo se une: ese borde queda recto. Arriba y abajo son las dos mitades de un contador; por su cuenta mantiene las cuatro esquinas redondeadas.",
				},
				size: {
					description: "Tamaño del botón, a juego con el campo.",
				},
				quiet: {
					description: "Quitar el fondo y la unión, dejando el icono sobre el campo.",
				},
				controls: {
					description: "El id del campo al que pertenece, para el lector de pantalla.",
					placeholder: "el id del campo sobre el que se apoya",
				},
				disabled: {
					description: "Apagado: ni puntero, ni teclado, ni pulsación.",
				},
			},
			presets: {
				standalone: "Por su cuenta",
				onTheLeft: "A la izquierda",
				default: "Por defecto",
				stepperUp: "Media mitad de contador",
				quiet: "Discreto",
				large: "Grande",
				disabled: "Desactivado",
			},
			events: {
				click: "Se ha pulsado el botón.",
			},
		},

		"illustrated-message": {
			name: "Mensaje ilustrado",
			description:
				"Un dibujo, una línea que dice qué ha pasado y otra que dice qué hacer. Para una lista vacía, una búsqueda sin resultados o una página que no existe.",
			props: {
				heading: {
					description: "La línea que dice qué ha pasado.",
				},
				description: {
					description: "La línea que dice qué hacer.",
				},
				illustration: {
					description: "Qué dibujo mostrar. Elige «none» para poner uno propio en el hueco de ilustración.",
				},
				cta: {
					description: "Dejar sitio bajo el texto para un botón.",
				},
			},
			presets: {
				default: "Por defecto",
				noResults: "Sin resultados",
				error: "Ya no está",
				wordsOnly: "Solo texto",
			},
			slots: {
				default: "La línea que dice qué hacer, cuando no se pasa como `description`.",
				illustration: "Un dibujo propio en lugar de los incluidos.",
				heading: "La línea que dice qué ha pasado, cuando no se pasa como `heading`.",
				cta: "El botón bajo el texto. Necesita `cta`.",
			},
		},

		"help-text": {
			name: "Texto de ayuda",
			description: "Las palabras bajo un campo: lo que se espera de la persona, o qué falla en lo que ha escrito.",
			props: {
				label: {
					description: "Lo que dice.",
				},
				variant: {
					description: "Gris para una pista, rojo para un error.",
				},
				size: {
					description: "Tamaño del texto, a juego con el campo de encima.",
				},
				icon: {
					description: "Dibujar el aviso delante del texto. Solo en el rojo.",
				},
				disabled: {
					description: "Atenuado, para un campo apagado.",
				},
			},
			presets: {
				default: "Por defecto",
				error: "Qué ha fallado",
				large: "Grande",
				disabled: "Desactivado",
			},
			slots: {
				default: "Las palabras, cuando no se pasan como `label`.",
			},
		},

		tour: {
			name: "Recorrido",
			description:
				"Un paseo guiado por la página: una tarjeta que se detiene en una cosa tras otra y dice para qué es cada una.",
			props: {
				steps: {
					description:
						"Las paradas: a qué apunta cada una, como selector CSS, y qué dice allí. Una parada sin objetivo se muestra en el centro de la ventana.",
				},
				index: { description: "Qué parada está a la vista, contando desde 0." },
				open: { description: "El recorrido está en marcha." },
				overlay: { description: "Atenuar el resto de la página y dejar un hueco alrededor de lo señalado." },
				spotlightPadding: { description: "Cuánto se sale el hueco del objetivo, en píxeles." },
				dismissOnEscape: { description: "Escape termina el recorrido." },
				backLabel: { description: "Cómo se llama el botón de una parada atrás." },
				nextLabel: { description: "Cómo se llama el botón de una parada adelante." },
				doneLabel: { description: "Qué dice ese mismo botón en la última parada." },
				skipLabel: { description: "Cómo se llama el botón para salir antes." },
				skippable: { description: "Dibujar el botón para salir antes." },
			},
			presets: {
				default: "Por defecto",
				noOverlay: "Sin atenuar",
				wideSpotlight: "Hueco más amplio",
				noSkip: "Sin salida anticipada",
			},
			slots: {
				default: "Lo que dice la parada, cuando la parada no lleva las palabras.",
			},
			events: {
				start: "Empezó el recorrido.",
				step: "El recorrido pasó a otra parada. El detalle lleva cuál y a qué apunta.",
				end: "El recorrido terminó o se abandonó.",
			},
			demo: {
				start: "Enséñame",
				filtersTitle: "Filtros",
				filters: "Reducir una lista larga a lo que buscabas.",
				saveTitle: "Guardar",
				save: "Conservar una búsqueda que sabes que volverás a querer.",
				shareTitle: "Compartir",
				share: "Enviar a otra persona lo que estás viendo.",
			},
		},
		"scroll-menu": {
			name: "Menú de desplazamiento",
			description: "Una página larga junto a un menú de sus secciones, con la que se está leyendo marcada.",
			props: {
				sections: {
					description:
						"Las secciones: una clave, que es el id de la parte de la página a la que apunta, y cómo se llama en el menú.",
				},
				current: { description: "Qué sección está marcada, por clave. Vacío marca la primera." },
				side: { description: "De qué lado del contenido va el menú. Una ventana estrecha lo pone arriba igualmente." },
				menuWidth: { description: "Qué ancho tiene la columna del menú." },
				label: { description: "Para qué es el menú, para quien se lo encuentre solo." },
				offset: {
					description:
						"A qué distancia del borde superior del contenido una sección cuenta como la que se está leyendo. Una página con su propia cabecera querrá más o menos esa altura.",
				},
			},
			presets: {
				default: "Por defecto",
				end: "Menú al otro lado",
				wide: "Menú más ancho",
			},
			slots: {
				default: "El contenido, en secciones con ids que coinciden con las claves.",
			},
			events: {
				change: "Cambió la sección que se está leyendo. El detalle lleva su clave.",
				select: "Se eligió una sección en el menú.",
			},
			demo: {
				section1: "Introducción",
				section2: "Lo que aceptas",
				section3: "Qué hacemos con tus datos",
				section4: "Cómo contactarnos",
			},
		},
		carousel: {
			name: "Carrusel",
			description: "Una tira de diapositivas con una a la vista, movida al pulsar, al deslizar o por un temporizador.",
			props: {
				index: { description: "Qué diapositiva está a la vista, contando desde 0." },
				count: { description: "Cuántas diapositivas hay. El carrusel cuenta sus propios hijos." },
				perView: {
					description:
						"Cuántas diapositivas se ven a la vez. Más de una lo convierte en un estante que avanza de una en una.",
				},
				autoplay: {
					description:
						"Avanza solo. El temporizador se detiene mientras el puntero está encima, mientras el teclado está dentro y mientras la pestaña está en segundo plano — y no arranca nunca para quien ha pedido menos movimiento.",
				},
				interval: { description: "Cuánto se deja cada diapositiva, en milisegundos." },
				motion: {
					description:
						"Cómo se mueve el carrusel cuando se mueve solo. A pasos deja quieta cada diapositiva y luego pasa a la siguiente; continuo no se detiene nunca y hace desfilar la tira a ritmo constante, como una fila de logotipos.",
				},
				speed: {
					description:
						"Cuánto tarda el movimiento de una diapositiva. 0 deja el paso al desplazamiento suave del navegador; cualquier otro número es lo que dura el movimiento, así que más grande es más lento.",
				},
				loop: { description: "Pasado el final se vuelve al principio." },
				arrows: { description: "Las flechas de los lados." },
				dots: { description: "La fila de puntos de abajo." },
				label: { description: "Para qué es el carrusel, para quien se lo encuentre solo." },
				previousLabel: { description: "Cómo se llama la flecha hacia atrás." },
				nextLabel: { description: "Cómo se llama la flecha hacia delante." },
			},
			presets: {
				default: "Por defecto",
				shelf: "Tres a la vez",
				autoplay: "Se mueve solo",
				drifting: "Desfilando",
				slowStep: "Un paso más lento",
				bare: "Sin flechas",
			},
			slots: {
				default: "Las diapositivas.",
			},
			events: {
				change: "Entró otra diapositiva, por pulsación, deslizamiento o temporizador. El detalle lleva cuál.",
			},
			demo: {
				slide: "diapositiva",
			},
		},
		calendar: {
			name: "Calendario",
			description: "Un mes de días para elegir: un día, un tramo de ellos o varios sueltos.",
			props: {
				value: { description: "El día elegido, o el extremo cercano de un tramo, como YYYY-MM-DD." },
				end: { description: "El extremo lejano de un tramo." },
				range: { description: "Elegir un tramo de días: la primera pulsación lo empieza, la segunda lo cierra." },
				multiple: { description: "Elegir varios días sueltos; pulsar uno ya elegido lo quita." },
				month: { description: "Qué mes está a la vista. Vacío sigue al día elegido, o a hoy." },
				values: { description: "Todos los días elegidos, cuando se pueden elegir varios." },
				disabledDays: {
					description:
						"Días dentro de los límites que aun así no se pueden elegir — los ya ocupados, los días que está cerrado.",
				},
				cursor: { description: "El día en el que está el teclado dentro de la cuadrícula." },
				hovered: { description: "El día bajo el puntero mientras un tramo espera su extremo lejano." },
				pickingEnd: { description: "Si la próxima pulsación pone el extremo lejano en vez de empezar un tramo nuevo." },
				today: { description: "Qué día se dibuja como hoy. Vacío lee el reloj." },
				min: { description: "El primer día que se puede elegir." },
				max: { description: "El último día que se puede elegir." },
				locale: {
					description:
						"El idioma del mes y de los días de la semana, y en qué día empieza la semana. Vacío es el de quien lee.",
				},
				size: { description: "Tamaño de la cuadrícula y de su texto." },
				label: { description: "Para qué es el calendario, para quien se encuentre la cuadrícula sola." },
				years: { description: "Un segundo par de flechas que salta un año." },
				buttons: { description: "La fila de botones bajo la cuadrícula." },
				todayLabel: { description: "Cómo se llama el botón que vuelve a hoy." },
				clearLabel: { description: "Cómo se llama el botón que quita la selección." },
				selectionLabel: { description: "Cómo se llama el botón que vuelve al día elegido." },
				disabled: { description: "El calendario se lee, no se responde." },
				readOnly: { description: "Los días mostrados no se pueden cambiar, pero el calendario no se atenúa." },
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
		},
		tabs: {
			name: "Pestañas",
			description: "Una tira con los nombres de los paneles de una misma cosa, con uno abierto y una línea debajo.",
			props: {
				selected: { description: "Qué pestaña está abierta, por su clave. Vacío abre la primera que se pueda abrir." },
				orientation: {
					description:
						"Hacia dónde va la tira y de qué lado queda la línea. Desbordamiento pone las pestañas en un selector, para un espacio estrecho.",
				},
				size: { description: "Tamaño de los nombres de la tira." },
				quiet: { description: "Sin fondo ni separador, para pestañas dentro de algo que ya tiene bordes." },
				compact: { description: "Más apretada, para una tira en un panel o una barra de herramientas." },
				emphasized: {
					description:
						"El color de acento en la línea y en la pestaña abierta, para la navegación principal de una página.",
				},
				label: { description: "Para qué es la tira, para quien se la encuentre sola." },
				followFocus: {
					description:
						"Llegar a una pestaña con las flechas la abre. Apagado, mover el foco solo mueve el foco, que es lo que conviene cuando abrir un panel cuesta algo.",
				},
			},
			presets: {
				overflow: "Desbordamiento",
				default: "Por defecto",
				emphasized: "Destacada",
				quiet: "Discreta",
				vertical: "A un lado",
				compact: "Compacta",
			},
			slots: {
				default: "Las pestañas.",
			},
			events: {
				change: "Se abrió otra pestaña. El detalle lleva su clave.",
			},
			demo: {
				overview: "Resumen",
				usage: "Uso",
				billing: "Facturación",
			},
		},
		drawer: {
			name: "Cajón",
			description:
				"Un panel que entra desde un borde de la ventana, para los ajustes o los detalles que van al lado de la página y no encima.",
			props: {
				open: { description: "El cajón está a la vista." },
				side: { description: "Desde qué borde entra. Inicio y fin siguen el sentido de lectura." },
				size: { description: "Hasta dónde llega desde su borde." },
				heading: { description: "La línea de arriba, que nombra lo que contiene." },
				content: { description: "Lo que dice el cajón." },
				dismissable: { description: "Añade la cruz de cerrar y deja que un toque fuera lo cierre." },
				modal: { description: "Oscurece la página y retiene el teclado dentro del cajón hasta cerrarlo." },
				dismissOnEscape: { description: "Escape cierra el cajón." },
				label: { description: "Para qué es el cajón, para quien no pueda ver el título." },
				closeLabel: { description: "Cómo se llama la cruz de cerrar." },
			},
			presets: { default: "Por defecto", start: "Desde el borde inicial", bottom: "Desde abajo", large: "Grande" },
			slots: {
				default: "Lo que contiene el cajón.",
				footer: "La línea de abajo, para los botones.",
			},
			events: {
				close: "El cajón se cerró. El detalle dice qué lo cerró.",
			},
			demo: {
				open: "Mostrar el cajón",
				done: "Listo",
			},
		},
		"field-group": {
			name: "Grupo de campos",
			description:
				"Los campos que juntos responden a una pregunta, con un nombre encima y las palabras de debajo que dicen qué se espera, o qué salió mal.",
			props: {
				label: { description: "Para qué es todo el grupo." },
				size: { description: "Tamaño de la etiqueta y de las palabras de debajo." },
				horizontal: { description: "Los campos al lado en vez de apilados." },
				sideLabel: { description: "El nombre junto a los campos en vez de encima." },
				helpText: { description: "Las palabras bajo el grupo, que dicen qué se espera de él." },
				errorText: { description: "Las palabras bajo el grupo mientras está mal, en lugar de la ayuda." },
				validation: { description: "Si lo que tiene el grupo se ha comprobado, y cómo salió." },
				required: { description: "Marca el grupo como uno que hay que responder." },
				disabled: { description: "Todo el grupo queda fuera de uso." },
			},
			presets: {
				default: "Por defecto",
				horizontal: "Al lado",
				sideLabel: "Nombre junto a los campos",
				invalid: "Comprobado y erróneo",
				required: "Obligatorio",
			},
			slots: {
				default: "Los campos del grupo.",
			},
			demo: { email: "Por correo", text: "Por mensaje de texto" },
		},
		"drop-zone": {
			name: "Zona de soltar",
			description:
				"El área de borde discontinuo donde se arrastra un archivo, con un enlace detrás para quien prefiera elegir uno.",
			props: {
				illustration: {
					description: "Qué dibujo va sobre el texto. Elige «none» para poner uno propio en el hueco de ilustración.",
				},
				heading: { description: "La línea del centro, que dice qué se puede soltar." },
				description: { description: "La línea de debajo, donde está el enlace para elegir un archivo." },
				accept: { description: "Qué archivos ofrece el selector, tal como lo toma el campo de archivo." },
				multiple: { description: "Se puede soltar o elegir más de un archivo." },
				disabled: { description: "La zona no acepta nada y el teclado la salta." },
				dragged: { description: "Algo está encima de la zona. La etiqueta lo marca cuando un arrastre llega y se va." },
				files: {
					description: "Los archivos que tiene la zona. Una página puede ponerlos para que empiece ya con archivos.",
				},
				maxFiles: { description: "Cuántos archivos admite a la vez, cuando admite varios. 0 es sin límite." },
				demo: { description: "Qué archivos pone esta demo en la zona. La zona guarda lo que se le suelte." },
				preview: {
					description:
						"Una imagen que se muestra en lugar del mensaje: una foto recién soltada, o una que la página ya tiene.",
				},
				previewLabel: {
					description:
						"Qué se le dice a quien no puede ver la imagen. Vacío, la imagen es decorativa y el nombre del archivo habla por ella.",
				},
				clearable: { description: "Dibuja un botón para volver a sacar el archivo soltado." },
				clearLabel: { description: "Cómo se llama ese botón, para quien no pueda verlo." },
				moreLabel: { description: "Cómo se llama el enlace para añadir más archivos, en una zona que admite varios." },
				refusedCount: {
					description: "Cuántos del último envío se rechazaron por no coincidir con los tipos permitidos.",
				},
				refusedText: { description: "Qué dice la zona cuando se suelta algo que no admite." },
				refusedFull: { description: "Lo rechazado se rechazó solo porque la zona está llena." },
				fullText: { description: "Lo que dice cuando está llena, en vez de que el archivo no sea del tipo admitido." },
			},
			presets: {
				default: "Por defecto",
				dragged: "Con un archivo encima",
				images: "Solo imágenes",
				disabled: "Desactivada",
				picture: "Una foto soltada encima",
				filled: "Archivos recibidos",
				gallery: "Varias fotos",
				mixed: "Fotos y documentos",
				refused: "Algo que no admite",
			},
			slots: {
				default: "Las palabras del enlace que elige un archivo.",
				illustration: "La imagen sobre las palabras.",
			},
			events: {
				change: "Llegaron archivos, soltados o elegidos. El detalle los lleva, cuántos son y el nombre del primero.",
				refuse: "Se soltaron archivos que los tipos permitidos no cubren. El detalle los lleva y cuántos son.",
				clear: "Se volvió a sacar el archivo soltado.",
			},
		},
		"data-picker": {
			name: "Selector de datos",
			description:
				"Un cuadro combinado con una lista ya incorporada —países, estados de EE. UU., zonas horarias— acotada y ordenada por sus propias props en lugar de escribir las opciones.",
			props: {
				kind: { description: "De qué lista salen las filas." },
				only: { description: 'Conservar solo estos, por valor: "US,CA,MX". Vacío significa todos.' },
				except: { description: "Quitar estos, por valor. Se aplica después de `only`, así que siempre gana." },
				first: { description: "Fijar estos arriba, en el orden dado, por encima de cualquier encabezado." },
				sections: { description: "Dibujar los encabezados propios de la lista, cuando los tiene." },
				locale: { description: "En qué idioma se nombran las cosas. Vacío significa el de la página." },
			},
			presets: {
				default: "Todos los países",
				pinned: "Con los habituales primero",
				narrowed: "Solo unos pocos países",
				states: "Estados, agrupados",
				zones: "Zonas horarias, agrupadas",
				multiple: "Más de un país",
			},
			events: {
				input: "Mientras se escribe en el campo.",
				change: "Cuando se ha elegido una fila.",
			},
		},
		dialog: {
			name: "Diálogo",
			description:
				"Una ventana sobre la página que espera una respuesta: una confirmación, un formulario, un aviso que hay que leer antes que nada.",
			props: {
				open: { description: "El diálogo está a la vista." },
				size: { description: "Lo ancho que es el diálogo, hasta llenar la ventana." },
				heading: { description: "La línea de arriba, que nombra lo que se pregunta." },
				header: { description: "Una segunda línea junto al título, para un paso o una fecha." },
				content: { description: "Lo que dice el diálogo." },
				footer: { description: "La línea de abajo, junto a los botones." },
				dismissable: { description: "Añade la cruz de cerrar y deja que un toque fuera del diálogo lo cierre." },
				divider: { description: "Dibuja la raya bajo el título." },
				modal: { description: "Oscurece la página y retiene el teclado dentro del diálogo hasta que se responda." },
				dismissOnEscape: { description: "Escape cierra el diálogo." },
				label: { description: "Para qué es el diálogo, para quien no pueda ver el título." },
				closeLabel: { description: "Cómo se llama la cruz de cerrar." },
			},
			presets: {
				default: "Por defecto",
				dismissable: "Con cruz de cerrar",
				small: "Pequeño",
				takeover: "Llenando la ventana",
			},
			slots: {
				default: "Lo que dice el diálogo.",
				hero: "Una imagen de lado a lado, sobre el título.",
				buttons: "Los botones de abajo a la derecha.",
			},
			events: {
				close: "El diálogo se cerró. El detalle dice qué lo cerró.",
			},
			demo: {
				open: "Mostrar el diálogo",
				cancel: "Cancelar",
				confirm: "Confirmar",
			},
		},
		"font-field": {
			name: "Campo de fuente",
			description:
				"Una tipografía, puesta entera o por partes. Familia, grosor, tamaño, estilo y altura de línea solo tienen sentido juntos, así que se dibujan las cinco con una muestra debajo; `facet` deja una sola parte, para una fila que solo da una.",
			props: {
				clearable: { description: "Ofrece, al principio de la lista de cada parte, una fila que la vacía." },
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
				lineHeight: { description: "La altura de línea, un número o una longitud." },
				facet: { description: "Qué parte única es el campo. Vacío dibuja las cinco." },
				label: { description: "Las palabras sobre el campo, o sobre las cinco filas." },
				sample: { description: "Las palabras dibujadas con lo que el campo tiene puesto." },
				showSample: { description: "Dibujar la muestra debajo de las filas." },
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
				size: { description: "Tamaño de los campos y de sus controles." },
				quiet: { description: "Quita el borde hasta que se usa el campo." },
				sideLabel: { description: "Las etiquetas al lado de los campos en vez de encima." },
				fullWidth: { description: "El campo ocupa todo lo que lo contiene." },
				validation: { description: "Válido, no válido, o ninguno." },
				helpText: { description: "Una línea debajo del campo." },
				errorText: { description: "Sustituye al texto de ayuda mientras el campo no es válido." },
				required: { description: "El formulario no se envía sin esto." },
				readOnly: { description: "Se muestra y se lee, pero no se cambia." },
				disabled: { description: "El campo no se puede usar." },
				name: { description: "El nombre con el que un formulario enviaría las partes; cada fila añade el suyo." },
				resolved: { description: "En qué queda aquí cada parte, como pares `facet=valor`. Lo escribe el componente." },
				query: {
					description:
						"Lo que se ha escrito en el cuadro de la lista abierta, que reduce las filas de debajo. Lo escribe el componente.",
				},
				openFacet: { description: "Qué lista está abierta, si hay alguna." },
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
		},
		"floating-action-button": {
			name: "Botón de acción flotante",
			description:
				"El botón redondo sobre la página, para lo único a lo que suele estar: escribir un mensaje, añadir un registro, iniciar una llamada.",
			props: {
				variant: { description: "Lo fuerte que suena el botón." },
				icon: { description: "Qué icono lleva." },
				label: { description: "Qué hace el botón, para quien no pueda ver el icono." },
				disabled: { description: "El botón no se puede pulsar y el teclado lo salta." },
				size: { description: "Tamaño del botón y del icono que lleva." },
			},
			presets: {
				default: "Por defecto",
				secondary: "Secundario",
				disabled: "Desactivado",
				danger: "Peligro",
				light: "Sobre una imagen",
				large: "Grande",
				small: "Pequeño",
			},
			events: {
				click: "Se pulsó el botón.",
			},
		},
		"drop-indicator": {
			name: "Indicador de destino",
			description: "La línea que muestra dónde caería lo arrastrado, entre dos filas o entre dos columnas.",
			props: {
				vertical: { description: "Va de pie, para soltar entre dos columnas." },
				label: {
					description:
						"Qué significa la línea, para quien no pueda verla. Sin etiqueta queda oculta para ellos, porque una línea entre dos filas no dice nada.",
				},
			},
			presets: { default: "Por defecto", vertical: "De pie", labelled: "Con nombre para el lector de pantalla" },
		},
		divider: {
			name: "Separador",
			description:
				"La raya que separa una parte de la página de la siguiente, con palabras en medio si le hacen falta.",
			props: {
				size: { description: "Lo grueso que es la raya." },
				vertical: { description: "Va de pie, entre dos cosas puestas al lado." },
				static: {
					description: "Mantiene su color sobre una imagen o un bloque de color, donde el de la página se perdería.",
				},
				label: {
					description:
						"Palabras en medio de la raya. Sin ellas la raya queda oculta al lector de pantalla, porque una línea no se lee en voz alta.",
				},
			},
			presets: {
				default: "Por defecto",
				large: "Grande",
				small: "Pequeño",
				labelled: "Con palabras en medio",
				vertical: "De pie",
			},
		},
		"date-picker": {
			name: "Selector de fecha",
			description:
				"Un campo con un calendario debajo, para un día o para un intervalo. Los días entran y salen como fechas llanas, sin hora ni zona que perder.",
			props: {
				withTime: {
					description:
						"Pide una hora además del día, en un campo de hora bajo el calendario. El campo muestra entonces ambos.",
				},
				time: {
					description: "La hora del día, como HH:MM en formato de 24 horas. Se muestra como la escribe quien lee.",
				},
				endTime: { description: "La hora del extremo final de un intervalo, como HH:MM." },
				required: {
					description:
						"Hay que elegir un día. La etiqueta lleva el asterisco de Spectrum y el campo se anuncia como obligatorio.",
				},
				value: { placeholder: "2027-03-10", description: "El día elegido." },
				end: { placeholder: "2027-03-17", description: "El otro extremo, cuando se elige un intervalo." },
				range: { description: "Elegir dos días en lugar de uno." },
				month: { description: "Qué mes enseña el calendario." },
				cursor: { description: "El día en que están las flechas." },
				today: { description: "Cuál es el día de hoy. El tag lo pone al montarse." },
				min: { placeholder: "2027-01-01", description: "El primer día que se puede elegir." },
				max: { placeholder: "2027-12-31", description: "El último día que se puede elegir." },
				locale: {
					placeholder: "es-MX",
					description: "El idioma del mes, los días de la semana y el campo. Vacío es el del lector.",
				},
				label: { placeholder: "Empieza", description: "Para qué es el campo." },
				placeholder: { placeholder: "Elige un día", description: "Lo que dice el campo vacío." },
				size: { description: "Tamaño del campo." },
				quiet: { description: "Deja el borde en una sola línea debajo." },
				disabled: { description: "El campo no se puede usar y el teclado lo salta." },
				readOnly: { description: "El día se puede leer, pero no cambiar." },
				open: { description: "El calendario está abierto." },
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				fullWidth: { description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho." },
				pickingEnd: {
					description: "Si el próximo día elegido es el otro extremo del intervalo en vez de su principio.",
				},
				hovered: {
					description:
						"El día sobre el que está el puntero mientras falta el otro extremo del intervalo; muestra por adelantado lo que tomaría una pulsación.",
				},
				disabledDays: { description: "Días dentro de los límites que aun así no se pueden elegir — los ya ocupados." },
				multiple: { description: "No es para un campo: elegir varios días sueltos es cosa del calendario." },
				values: { description: "Todos los días elegidos, que solo usa un calendario de varios días." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				dateTime: "Días y horas",
				required: "Obligatorio",
				default: "Por defecto",
				range: "Un intervalo",
				bounded: "Dentro de un mes",
				german: "En alemán",
				quiet: "Discreto",
				invalid: "Comprobado y erróneo",
			},
			events: {
				change:
					"Se eligió un día. El detalle lleva el día y, en un intervalo, su otro extremo. Con hora, el detalle también lleva las horas, y los campos de hora también lo envían.",
				open: "El calendario se abrió o se cerró.",
			},
		},
		"combo-box": {
			name: "Cuadro combinado",
			description:
				"Un campo de texto con una lista debajo, para elegir entre muchos cuando escribir las primeras letras es más rápido que desplazarse.",
			props: {
				name: { description: "El nombre del campo, para que un envío de formulario normal lleve el valor." },
				autoComplete: { description: "El token de autorrelleno, para que el navegador pueda poner un valor guardado." },
				sideLabel: { description: "La etiqueta al lado del campo en vez de encima." },
				options: {
					placeholder: "gb=Reino Unido, fr=Francia, de=Alemania!",
					description:
						"Las filas, separadas por comas o una por línea. Una fila puede llevar su propio valor, y acaba en ! cuando no se puede elegir.",
				},
				value: { description: "El valor elegido." },
				text: { description: "Lo que hay en el campo, que no es lo elegido hasta que se elige." },
				label: { placeholder: "País", description: "Para qué es el campo." },
				placeholder: { placeholder: "Escribe para buscar", description: "Lo que dice el campo vacío." },
				filter: { description: "Cómo se estrecha la lista al escribir." },
				size: { description: "Tamaño del campo." },
				quiet: { description: "Deja el borde en una sola línea debajo." },
				loading: { description: "Enseña que las filas vienen de camino." },
				disabled: { description: "El campo no se puede usar y el teclado lo salta." },
				readOnly: { description: "El campo se puede leer y copiar, pero no cambiar." },
				open: { description: "La lista está abierta." },
				active: { description: "En qué fila están las flechas." },
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				fullWidth: { description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho." },
				multiple: {
					description:
						"Elegir más de uno. La lista sigue abierta mientras se marcan filas, y el campo dice cuántas van.",
				},
				values: { placeholder: "fr,jp", description: "Todo lo elegido, como lista de valores separados por comas." },
				selectedWord: {
					description: "La palabra que sigue al número cuando hay varias filas elegidas («3 seleccionados»).",
				},
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				sideLabel: "Etiqueta al lado",
				default: "Por defecto",
				starts: "Por el principio",
				quiet: "Discreto",
				loading: "Cargando",
				invalid: "Erróneo",
				valid: "Comprobado y correcto",
				multiple: "Varios a la vez",
			},
			events: {
				input: "Se escribió en el campo. El detalle lleva el texto.",
				change: "Se eligió una fila. El detalle lleva el valor, su etiqueta y el texto.",
				open: "La lista se abrió o se cerró.",
			},
		},
		dial: {
			name: "Mando",
			description:
				"Una rueda que gira tres cuartos de círculo, para un valor al que una página le deja poco sitio: un volumen, una mezcla, una velocidad.",
			props: {
				value: { description: "Hasta dónde está girado el mando." },
				min: { description: "El valor en su extremo bajo." },
				max: { description: "El valor en su extremo alto." },
				step: { description: "Cuánto lo mueve un paso. Cero lo deja girar sin saltos." },
				label: { placeholder: "Volumen", description: "Para qué es el mando." },
				showValue: { description: "Mostrar el número junto a la etiqueta." },
				size: { description: "Tamaño del mando." },
				disabled: { description: "El mando no se puede girar y el teclado lo salta." },
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				default: "Por defecto",
				withValue: "Con su valor",
				steps: "De cinco en cinco",
				small: "Pequeño",
				disabled: "Desactivado",
				invalid: "Comprobado y erróneo",
			},
			events: {
				input: "El mando se está girando. El detalle lleva el valor, su fracción y los dos extremos.",
				change: "Se soltó el mando. El detalle es el mismo que el de input.",
			},
		},
		"device-mockup": {
			name: "Maqueta de dispositivo",
			description:
				"Una captura dentro de un dispositivo: una ventana de navegador, un teléfono o los dos, para enseñar un trabajo en una página que habla de él.",
			props: {
				kind: { description: "En qué dispositivo se enseña la pantalla." },
				screen: { placeholder: "/images/screen.svg", description: "La imagen dentro de la ventana." },
				phoneScreen: { placeholder: "/images/screen-small.svg", description: "La imagen dentro del teléfono." },
				url: { placeholder: "simba.dev", description: "Lo que pone la barra de direcciones." },
				alt: {
					description:
						"Qué se le dice a un lector de pantalla sobre las imágenes. Sin esto son adorno y se pasan por alto.",
				},
				shadow: { description: "Levanta los dispositivos de la página con una sombra." },
				wide: { description: "Una ventana más ancha, para una captura que necesita sitio." },
			},
			presets: {
				default: "Por defecto",
				phone: "Teléfono",
				both: "Los dos",
				flat: "Sin sombra",
			},
			demo: { page: "Aquí va tu página", app: "Aquí va tu app" },
			slots: {
				browser: "Lo que enseña la ventana, en lugar de una imagen.",
				phone: "Lo que enseña el teléfono, en lugar de una imagen.",
			},
		},
		"cycle-button": {
			name: "Botón cíclico",
			description:
				"Un botón que recorre una lista corta de estados, uno por pulsación: reproducir y pausar, cuadrícula y lista, encendido y apagado.",
			props: {
				states: { placeholder: "play,pause", description: "Los estados, separados por comas." },
				icons: { placeholder: "Play,Pause", description: "El icono de cada estado, en el mismo orden." },
				labels: {
					placeholder: "Play,Pause",
					description: "Cómo se llama cada estado. Sin esto se usan sus propios nombres.",
				},
				index: { description: "En qué estado está ahora." },
				size: { description: "Tamaño del botón." },
				quiet: { description: "Quita el fondo hasta que se pasa por encima del botón. Activado por defecto." },
				emphasized: { description: "Lo dibuja en el color de acento en lugar de en gris." },
				hideLabel: { description: "Mostrar solo el icono; el nombre queda para los lectores de pantalla." },
				disabled: { description: "El botón no se puede pulsar y el teclado lo salta." },
				indeterminate: {
					description:
						"Ningún estado: la raya que lleva un botón cuando lo que cambia está a medias. La siguiente pulsación lo asienta.",
				},
				variant: {
					description:
						"Coloreado lee los estados como una opinión: verde en el primero, rojo en el último, amarillo mientras está a medias. Un botón discreto lo lleva en el icono y el texto.",
				},
			},
			presets: {
				default: "Por defecto",
				play: "Reproducir y pausar",
				views: "Tres vistas",
				emphasized: "Destacado",
				colored: "Coloreado según el estado",
				coloredQuiet: "Coloreado, discreto, con etiquetas",
				mixed: "A medias",
			},
			events: {
				change: "El botón avanzó. El detalle lleva el estado, su índice y su nombre.",
			},
		},
		countdown: {
			name: "Cuenta atrás",
			description:
				"Cuánto falta para un momento, unidad a unidad: los días para un lanzamiento, los minutos para el saque — o cuánto hace que ocurrió.",
			props: {
				to: { placeholder: "2027-01-01T00:00:00Z", description: "El momento al que cuenta, como fecha y hora." },
				units: {
					placeholder: "days,hours,minutes,seconds",
					description:
						"Qué unidades se muestran, separadas por comas. Lo que sobra por encima de la mayor se suma a ella.",
				},
				now: { description: "El reloj. El tag escribe aquí la hora en cada tictac." },
				interval: { description: "Cada cuánto hace tictac, en milisegundos." },
				countUp: { description: "Pasado el momento, seguir contando cuánto hace que fue." },
				agoWord: { description: "La palabra tras los números una vez pasado el momento («3 días atrás»)." },
				pad: { description: "Rellenar cada número a dos cifras." },
				labels: { description: "Mostrar la unidad debajo de cada número." },
				locale: {
					placeholder: "es-MX",
					description: "El idioma de los nombres de las unidades. Vacío es el del lector.",
				},
				running: { description: "El reloj corre. Apágalo para dejar los números quietos." },
			},
			presets: {
				default: "Por defecto",
				short: "Horas, minutos, segundos",
				long: "Años y meses",
				bare: "Solo números",
			},
			events: {
				finish: "Llegó el momento. El detalle lleva el momento contado.",
			},
		},
		counter: {
			name: "Contador",
			description:
				"Un número que sube hasta su valor en lugar de aparecer ya puesto, para las cifras de un panel o para el número sobre el que gira una página.",
			props: {
				value: { description: "El número hasta el que cuenta. Si se vuelve a fijar, cuenta desde donde iba." },
				from: { description: "El número por el que empieza, y al que vuelve cuando se cuenta de nuevo." },
				shown: { description: "Por dónde va la cuenta. El tag lo escribe en cada fotograma." },
				duration: { description: "Cuánto dura la cuenta, en milisegundos. Cero pone el número de una vez." },
				decimals: { description: "Cuántos decimales se cuentan y se muestran." },
				format: { description: "Cómo se escribe el número: llano, como dinero, como porcentaje o abreviado." },
				currency: { description: "Qué moneda, con su código de tres letras, cuando el número es dinero." },
				locale: { placeholder: "es-MX", description: "El idioma en que se escribe el número. Vacío es el del lector." },
				prefix: { description: "Se pone delante del número." },
				suffix: { description: "Se pone detrás del número." },
				counting: { description: "Lo pone el contador mientras cuenta." },
			},
			presets: {
				default: "Por defecto",
				money: "Dinero",
				compact: "Abreviado",
				slow: "Lento, con palabra",
			},
			events: {
				complete: "La cuenta llegó a su valor. El detalle lleva el valor.",
			},
		},
		"color-wheel": {
			name: "Rueda de color",
			description:
				"El anillo que elige un tono, con sitio en el centro para un área de color que elija el resto. Juntos son un selector de color completo.",
			props: {
				color: {
					description:
						"El color, en ambos sentidos: al establecerlo el control se mueve ahí; al mover el control se reescribe.",
				},
				hue: { description: "Dónde está el tirador en el anillo, de 0 a 360." },
				size: { description: "Qué tan ancha se dibuja la rueda entera, como lo escribe CSS." },
				thickness: { description: "Qué tan grueso es el anillo. Lo que queda en el centro es para un área de color." },
				disabled: { description: "El anillo no se puede arrastrar y el teclado lo salta." },
				withArea: {
					description:
						"Pone un área de color en el hueco del centro. Un control de esta demo, no una propiedad de la rueda: una app la anida ella misma.",
				},
				colorSpace: {
					description: "En qué espacio se dibuja el anillo. Ambos espacios perceptuales mantienen una misma claridad.",
				},
				format: { description: "Cómo se escribe el color al salir: hex, rgb(), hsl() u oklch()." },
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				default: "Predeterminado",
				withArea: "Con área de color",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				thick: "Anillo más grueso",
				disabled: "Desactivado",
			},
			slots: { default: "Lo que va en el hueco del centro, normalmente un área de color." },
		},
		"color-slider": {
			name: "Deslizante de color",
			description:
				"Una parte de un color a lo largo de una pista: el tono con el que se dibuja un área de color, o cuánto color, qué tan claro o qué tan opaco es.",
			props: {
				channel: { description: "Qué parte del color recorre la pista." },
				color: {
					description:
						"El color, en ambos sentidos: al establecerlo el control se mueve ahí; al mover el control se reescribe.",
				},
				hue: { description: "El tono en el que se mantienen los demás canales. La pista de tono no lo usa." },
				vertical: { description: "Una columna en vez de una fila, como va un deslizante junto a un área de color." },
				length: { description: "Qué tan larga se dibuja la pista, como lo escribe CSS." },
				disabled: { description: "La pista no se puede arrastrar y el teclado la salta." },
				x: { description: "El primer eje en el que se mantiene el color: saturación en HSV, croma en OKLCH." },
				y: { description: "El segundo eje: valor en HSV, luminosidad en OKLCH." },
				alpha: { description: "Qué tan opaco es el color. La pista alfa lleva este eje de transparente a sólido." },
				colorSpace: {
					description:
						"En qué espacio trabaja la pista. Los espacios perceptuales mantienen una fila en una misma claridad; OKHSV se queda dentro de la gama.",
				},
				format: { description: "Cómo se escribe el color al salir: hex, rgb(), hsl() u oklch()." },
				colors: {
					placeholder: "#fee8d2, #cfa87a, #658bb2",
					description:
						"Una pista con los colores de la propia página en vez de un eje del color: colores CSS separados por comas, recorridos en orden.",
				},
				position: {
					description:
						"Dónde está el tirador en una pista propia, de 0 a 1. Los canales guardan su posición en el color mismo.",
				},
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				fullWidth: { description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				default: "Tono",
				saturation: "Cuánto color",
				alpha: "Qué tan opaco",
				oklch: "Luminosidad OKLCH",
				okhsv: "OKHSV",
				vertical: "Vertical",
				disabled: "Desactivado",
				range: "Una pista propia",
				rangeOklch: "Una pista, mezclada en OKLCH",
			},
		},
		"color-area": {
			name: "Área de color",
			description:
				"El cuadrado que elige cuánto color hay y qué tan claro es; el tono viene de un control deslizante o de una rueda al lado.",
			props: {
				color: {
					description:
						"El color, en ambos sentidos: al establecerlo el control se mueve ahí; al mover el control se reescribe.",
				},
				hue: {
					description: "El tono con el que se dibuja el cuadrado, de 0 a 360. Lo fija un deslizante o una rueda.",
				},
				size: { description: "Qué tan ancho y alto se dibuja el cuadrado, como lo escribe CSS." },
				disabled: { description: "El cuadrado no se puede arrastrar y el teclado lo salta." },
				x: { description: "A lo ancho del cuadrado: cuánto color. Saturación en HSV, croma en OKLCH." },
				y: { description: "Hacia arriba: qué tan claro. Valor en HSV, luminosidad en OKLCH." },
				alpha: { description: "Qué tan opaco es el color elegido. Se ve sobre el damero del tirador." },
				colorSpace: {
					description:
						"En qué espacio trabaja el cuadrado. OKLCH mantiene una fila en una misma claridad; OKHSV también, y sin esquina fuera de gama.",
				},
				format: { description: "Cómo se escribe el color al salir: hex, rgb(), hsl() u oklch()." },
				mode: {
					description:
						"Qué dos cosas elige el cuadrado. Los modos arcoíris recorren todos los tonos a lo ancho, así que elige el tono sin una rueda al lado.",
				},
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				default: "Predeterminado",
				oklch: "OKLCH",
				okhsv: "OKHSV",
				muted: "Un color apagado",
				disabled: "Desactivado",
				rainbow: "Arcoíris",
				rainbowSaturation: "Arcoíris por intensidad",
				rainbowOklch: "Arcoíris en OKLCH",
			},
		},
		"color-loupe": {
			name: "Lupa de color",
			description:
				"La burbuja que sube por encima de un tirador arrastrado para mostrar el color bajo el dedo, que si no taparía justo lo que se está eligiendo.",
			props: {
				color: { description: "El color con el que se rellena la burbuja." },
				open: { description: "La burbuja está arriba. Los componentes de color la suben mientras se arrastra." },
				disabled: { description: "El control al que pertenece no se puede usar." },
				flipped: {
					description:
						"Dada la vuelta, colgando bajo el tirador. Cerca del borde superior de la ventana, si no, se dibujaría fuera.",
				},
			},
			presets: { default: "Arriba", closed: "Abajo", flipped: "Dada la vuelta" },
		},
		"color-handle": {
			name: "Tirador de color",
			description:
				"El anillo que marca el color elegido en un área, un deslizante o una rueda. Los componentes de color ponen el suyo, así que rara vez hace falta escribirlo.",
			props: {
				color: { description: "El color dentro del anillo: aquello sobre lo que está el tirador." },
				focused: { description: "El control al que pertenece tiene la atención del teclado." },
				disabled: { description: "El control al que pertenece no se puede usar." },
			},
			presets: {
				default: "Predeterminado",
				focused: "Enfocado",
				translucent: "Semitransparente",
				disabled: "Desactivado",
			},
		},
		"coach-mark": {
			name: "Marca de guía",
			description:
				"La tarjeta en la que se detiene un recorrido guiado: un título, una imagen, unas palabras sobre una cosa de la página y los botones que siguen adelante.",
			props: {
				title: { description: "El título: la única cosa de la que trata esta parada." },
				step: { description: "Qué parada es esta. Solo se muestra junto al total." },
				steps: { description: "Cuántas paradas tiene el recorrido. Solo se muestra junto a la actual." },
				image: { description: "Una imagen o un vídeo corto sobre las palabras, como URL." },
				imageAlt: { description: "Qué muestra la imagen, para quien no pueda verla." },
				mobile: {
					description:
						"Disposición estrecha: los botones se estiran y el menú se mueve, como Spectrum lo dibuja en el móvil.",
				},
				open: {
					description:
						"Si la tarjeta está visible. Una parada del recorrido aparece cuando el recorrido llega y luego se va.",
				},
			},
			presets: {
				default: "Predeterminado",
				withImage: "Con imagen",
				alone: "Por sí sola",
				mobile: "Estrecha",
				shut: "Cerrada",
			},
			slots: {
				menu: "Un menú junto al título, para salir del recorrido o saltárselo.",
				footer: "Los botones que hacen avanzar el recorrido.",
				default: "Lo que dice esta parada del recorrido.",
			},
			demo: {
				body: "Reduce una lista larga a lo que estabas buscando.",
				previous: "Anterior",
				next: "Siguiente",
				show: "Mostrar el aviso",
				hide: "Ocultar el aviso",
			},
		},
		clickout: {
			name: "Clic fuera",
			description:
				"Avisa a la página cuando una pulsación cae fuera de lo que envuelve: la pieza que necesita todo lo que se cierra solo.",
			props: {
				enabled: { description: "Dejar de vigilar sin sacar la envoltura de la página." },
				on: { description: "A qué pulsación responde: en cuanto empieza, o al soltarla." },
				includeBlur: { description: "Contar también como pulsación fuera una en otro marco o un cambio de pestaña." },
			},
			presets: { default: "Predeterminado", onClick: "Al hacer clic", withBlur: "Con pérdida de foco", off: "Apagado" },
			slots: { default: "Aquello contra lo que se miden las pulsaciones." },
			demo: {
				panel: "Pulsa fuera de mí",
				inside: "Última pulsación: dentro",
				outside: "Última pulsación: fuera",
				waiting: "Aún sin pulsaciones",
				off: "No está vigilando",
			},
		},
		"card-container": {
			name: "Contenedor de tarjetas",
			description:
				"La cuadrícula donde va un conjunto de tarjetas. Pone tantas en fila como permita el sitio y nunca dibuja una demasiado estrecha.",
			props: {
				gap: { description: "Cuánto aire entre las tarjetas." },
				minCardWidth: {
					description: "Lo más estrecha que puede quedar una tarjeta antes de que la cuadrícula quite una columna.",
				},
				scrolls: { description: "Una fila que se desplaza de lado, en vez de una cuadrícula que salta de línea." },
				padded: { description: "Sitio alrededor del conjunto, del mismo tamaño que el hueco." },
				label: { description: "Qué es el conjunto, leído antes que él." },
			},
			presets: {
				default: "Predeterminado",
				wide: "Tarjetas anchas",
				scrolls: "Fila desplazable",
				padded: "Con margen",
			},
			slots: { default: "Las tarjetas." },
			demo: { report: "Informe trimestral", photos: "Fotos", notes: "Notas de la reunión", budget: "Presupuesto" },
		},
		"gallery-card": {
			name: "Tarjeta de galería",
			description:
				"Una tarjeta hecha sobre todo de su imagen, para un muro de ellas: fotografías, plantillas, portadas.",
			props: {
				title: { description: "El nombre de la tarjeta, bajo la imagen." },
				subtitle: { description: "Una segunda línea bajo el nombre." },
				description: { description: "Una línea o dos sobre lo que muestra la imagen." },
				coverPhoto: { description: "La imagen de la que se compone la tarjeta." },
				ratio: { description: "Cuánto mide de alto la imagen frente a su ancho, como proporción CSS." },
				selection: {
					description: "Cómo se muestra la elección: una marca en la esquina, un número de orden, un tinte o nada.",
				},
				selected: { description: "La tarjeta está elegida." },
				order: {
					description:
						"Qué lugar ocupa la tarjeta en el orden de elección, con selección numerada. 0 deja el aro vacío.",
				},
			},
			presets: { default: "Predeterminado", wide: "Ancha", ordered: "Numerada", checkbox: "Elegida, con marca" },
			slots: {
				preview: "La imagen, en lugar de una foto de portada.",
				actions: "Botones junto al título.",
				default: "Lo demás, bajo el cuerpo.",
			},
		},
		"coach-indicator": {
			name: "Indicador de guía",
			description: "Los anillos que laten señalando aquello de lo que habla un aviso guiado.",
			props: {
				ownColor: {
					description: "Un color propio de la página para los anillos, en lugar del de la variante.",
				},
				variant: { description: "Con el color del tema, o fijo claro u oscuro para una superficie que no lo sigue." },
				quiet: { description: "Un solo anillo quieto en vez de tres que laten." },
				label: { description: "A qué apuntan los anillos. Si se deja vacío se tratan como decoración." },
			},
			presets: {
				ownColor: "Un color propio",
				default: "Predeterminado",
				quiet: "Discreto",
				danger: "Peligro",
				light: "Claro",
			},
		},
		"clear-button": {
			name: "Botón de borrar",
			description: "La crucecita redonda que vacía un campo, quita una etiqueta o saca una imagen de una subida.",
			props: {
				label: { description: "Qué borra. El botón es una cruz sin palabras, así que sin esto no dice nada." },
				size: { description: "Tamaño del botón y de su cruz." },
				treatment: {
					description:
						"Estándar para la página, sobre fondo para un color o una imagen, blanco fijo para una superficie oscura.",
				},
				quiet: { description: "Quita el fondo redondo hasta que el puntero pasa por encima." },
				disabled: { description: "El botón no se puede pulsar." },
			},
			presets: {
				default: "Predeterminado",
				quiet: "Discreto",
				overBackground: "Sobre un fondo",
				disabled: "Deshabilitado",
			},
		},
		checkbox: {
			name: "Casilla",
			description:
				"Una casilla que está marcada, sin marcar, o en medio. Las palabras de al lado forman parte del control: al pulsarlas se marca.",
			props: {
				label: { description: "Las palabras junto a la casilla." },
				hideLabel: {
					description:
						"El rótulo se lee pero no se dibuja, para una casilla cuyo sentido se ve por dónde está, como la de la cabecera de una columna.",
				},
				size: { description: "Tamaño de la casilla y de sus palabras." },
				checked: { description: "La casilla está marcada." },
				indeterminate: {
					description:
						"Ni una cosa ni la otra: la raya que lleva una casilla madre cuando solo algunas de las suyas están marcadas.",
				},
				emphasized: { description: "La marca acentuada, cuando la elección pesa." },
				readOnly: {
					description:
						"Se ve y se lee, pero no se cambia. A diferencia de deshabilitada, sigue en el orden de tabulación.",
				},
				disabled: { description: "La casilla no se puede marcar y el teclado la salta." },
				name: { description: "El nombre con el que la enviaría un formulario." },
				value: { description: "El valor que enviaría un formulario cuando está marcada." },
				validation: { description: "Si lo que hay en el campo se ha comprobado, y cómo salió." },
				fullWidth: { description: "Ocupa toda la columna en la que está el campo, en vez de su propio ancho." },
				helpText: {
					description: "El texto de debajo, para lo que la etiqueta no dice por sí sola.",
				},
				errorText: {
					description: "Lo que se pone ahí mientras el valor no es válido.",
				},
			},
			presets: {
				default: "Predeterminado",
				checked: "Marcada",
				indeterminate: "A medias",
				disabled: "Deshabilitada",
				valid: "Comprobado y correcto",
				invalid: "Comprobado y erróneo",
			},
		},
		card: {
			name: "Tarjeta",
			description:
				"Algo de una página — un archivo, un proyecto, una persona — con su imagen, su nombre y una línea o dos sobre ello.",
			props: {
				title: { description: "El nombre de la tarjeta, su primera línea." },
				subtitle: { description: "Una segunda línea debajo: un tipo, un tamaño, una fecha." },
				description: { description: "Una línea o dos sobre lo que representa la tarjeta." },
				coverPhoto: { description: "La imagen de arriba, o la del lado cuando la tarjeta está tumbada." },
				footer: { description: "La letra pequeña bajo el cuerpo. Spectrum la omite en una tarjeta tumbada." },
				quiet: { description: "Sin borde, para una cuadrícula de tarjetas en una página que ya es una superficie." },
				orientation: { description: "De pie, con la imagen sobre las palabras, o tumbada con la imagen al lado." },
				selectable: { description: "La tarjeta se puede elegir: responde al clic y a Intro, y dice qué es." },
				selected: { description: "La tarjeta está elegida." },
				dropTarget: { description: "Se está arrastrando algo sobre la tarjeta." },
			},
			presets: { default: "Predeterminado", quiet: "Discreta", horizontal: "Tumbada", selectable: "Elegida" },
			slots: {
				preview: "La imagen, en lugar de una foto de portada.",
				actions: "Botones junto al título.",
				default: "Lo demás, bajo el cuerpo.",
			},
		},
		"button-group": {
			name: "Grupo de botones",
			description:
				"Los botones con los que termina un diálogo, un formulario o una tarjeta: los que van juntos y se leen como un conjunto.",
			props: {
				size: {
					description:
						"Tamaño de los botones del grupo. S también reduce los huecos entre ellos; M deja a cada botón su propio tamaño.",
				},
				vertical: { description: "Apila los botones en una columna, todos tan anchos como el más ancho." },
				alignment: { description: "Dónde quedan los botones cuando el grupo tiene más sitio del que necesita." },
				label: { description: "Para qué son los botones, leído antes de ellos." },
			},
			presets: {
				default: "Predeterminado",
				vertical: "Vertical",
				end: "Alineado al final",
				compact: "Compacto",
				large: "Grande",
			},
			slots: { default: "Los botones." },
			demo: { save: "Guardar", cancel: "Cancelar" },
		},
		"audio-player": {
			name: "Reproductor de audio",
			description:
				"Reproduce un sonido, con los controles para manejarlo: reproducir y pausar, una barra de avance, un reloj, el volumen y la velocidad.",
			props: {
				src: {
					description:
						"El sonido que se reproduce. Cualquier cosa que un elemento de audio pueda cargar: un archivo, un flujo, una URI de datos.",
				},
				label: { description: "Qué suena, encima de los controles. Se omite cuando no hay nada que decir." },
				size: { description: "Tamaño del reproductor y de su texto." },
				download: { description: "Ofrece el sonido como descarga, junto a los demás controles." },
				loop: { description: "Vuelve a empezar al terminar." },
				autoplay: {
					description: "Empieza en cuanto el sonido se puede reproducir. Un navegador solo lo permite en silencio.",
				},
				disabled: { description: "Los controles están, pero no se pueden usar." },
				playing: { description: "Si el sonido está sonando. El botón de reproducción vuelve aquí." },
				muted: { description: "Si el sonido está silenciado. Se conserva el volumen que tendría." },
				volume: { description: "Qué volumen, de 0 a 1." },
				rate: { description: "A qué velocidad se reproduce. 1 es tal como se grabó." },
			},
			presets: { default: "Predeterminado", labelled: "Con etiqueta", large: "Grande", disabled: "Deshabilitado" },
		},
		"action-menu": {
			name: "Menú de acciones",
			description:
				"Un botón que abre un menú breve de cosas por hacer. Las filas son sus hijos; al elegir una se indica cuál y el menú se cierra.",
			props: {
				placement: { description: "En qué lado del botón se abre el menú. Si no hay sitio, pasa al lado contrario." },
				tip: { description: "Añade al menú un pequeño triángulo que apunta al botón." },
				size: { description: "Tamaño del botón y de las filas." },
				label: { description: "Qué hace el botón. Lleva un icono y ninguna palabra, así que sin esto no dice nada." },
				icon: {
					description: "El icono del botón. Los tres puntos son lo que lleva un menú de acciones casi en todas partes.",
				},
				alignment: { description: "Con qué borde del botón se alinea el menú." },
				quiet: { description: "Quita el fondo del botón hasta que el puntero pasa por encima." },
				disabled: { description: "El botón no se puede pulsar y el menú no se puede abrir." },
				open: { description: "Si el menú está a la vista. Cerrarlo de cualquier otra forma vuelve aquí." },
			},
			presets: {
				default: "Predeterminado",
				open: "Abierto",
				quiet: "Discreto",
				disabled: "Deshabilitado",
				tip: "Con punta",
			},
			demo: {
				rename: "Cambiar nombre",
				duplicate: "Duplicar",
				sortName: "Ordenar por nombre",
				sortDate: "Ordenar por fecha",
				rulers: "Mostrar reglas",
				delete: "Eliminar",
			},
			slots: { default: "Las filas, como hijos `<ActionMenuItem>`." },
		},
		accordion: {
			name: "Acordeón",
			description:
				"Una pila de secciones: cada una, un encabezado que se pulsa y lo que esconde. Las secciones son sus hijos y cada una recuerda si está abierta.",
			props: {
				size: { description: "Tamaño de los encabezados y del espacio que ocupan." },
				density: { description: "Cuánto espacio ocupa cada encabezado. Regular es el de Spectrum." },
				single: { description: "Abrir una sección cierra las demás, para una lista que se lee de una en una." },
				disabled: {
					description: "Deja fuera de uso todas las secciones. Una sección también puede deshabilitarse sola.",
				},
			},
			presets: {
				default: "Predeterminado",
				single: "De una en una",
				compact: "Compacto",
				spacious: "Amplio",
				disabled: "Deshabilitado",
			},
			demo: {
				shippingLabel: "Envío",
				shipping: "Llega en tres días, o al día siguiente si lo pides en caja.",
				returnsLabel: "Devoluciones",
				returns: "Treinta días, sin preguntas, mientras vuelva en su caja.",
				warrantyLabel: "Garantía",
				warranty: "Dos años desde el envío, piezas y mano de obra.",
			},
			slots: { default: "Las secciones, como hijos `<AccordionItem>`." },
		},
		"asset-list": {
			name: "Lista de recursos",
			description:
				"Una lista de cosas —archivos, carpetas, sonidos, imágenes— cada una con su nombre y lo que es. Es un árbol: una fila de carpeta contiene las filas de debajo. Las filas son sus hijos.",
			props: {
				label: {
					description: "De qué es esta lista. Un árbol sin nombre no le da nada que anunciar a un lector de pantalla.",
				},
				selectable: { description: "Pone una casilla en cada fila, para una lista de la que se elige." },
			},
			presets: { default: "Predeterminado", selectable: "Seleccionable" },
			demo: { report: "Informe.pdf", photos: "Fotos", picture: "barco.jpg", track: "Tema.wav" },
			slots: { default: "Las filas, como hijos `<AssetListItem>`. Las filas de una carpeta son a su vez sus hijos." },
		},
		"asset-card": {
			name: "Tarjeta de recurso",
			description:
				"Una cosa dentro de una galería: su imagen, su nombre y lo que merezca decirse de ella. Una tarjeta que puede elegirse es un control: avisa de que se eligió y deja el significado a la app.",
			props: {
				title: { description: "El nombre de la cosa." },
				detail: { description: "El texto pequeño junto al nombre: tipo de archivo, tamaño, fecha." },
				content: { description: "Una o dos líneas bajo la cabecera. Los hijos la sustituyen." },
				kind: { description: "Qué representa el recurso cuando no hay imagen: un archivo o una carpeta." },
				src: { description: "La imagen." },
				selection: {
					description:
						"Cómo se muestra la elección: una marca en la esquina, un número en el orden elegido, o solo un tinte con la imagen algo más pequeña.",
				},
				selected: { description: "Si esta tarjeta está elegida." },
				order: { description: "Su posición en el orden de elección, para el tipo numerado. 0 es sin número." },
				dropTarget: { description: "Se está arrastrando algo sobre la tarjeta." },
			},
			presets: {
				default: "Predeterminado",
				checkbox: "Elegida, con marca",
				ordered: "Elegida, numerada",
				highlight: "Elegida, resaltada",
				folder: "Carpeta",
			},
			slots: { default: "Lo que se dice de la cosa, en lugar del texto." },
			events: { select: "La tarjeta se eligió o se dejó de elegir. El detalle es el nuevo estado." },
		},
		asset: {
			name: "Recurso",
			description:
				"El aspecto de algo antes de abrirlo: una imagen suya, o el dibujo de un archivo o una carpeta cuando no hay imagen. Ocupa la caja que se le da, así que la caja decide su tamaño.",
			props: {
				kind: { description: "Qué representa el recurso. Una imagen se muestra; un archivo y una carpeta se dibujan." },
				src: { description: "La imagen, para un recurso de imagen. Sin nada que mostrar se usa el dibujo de archivo." },
				label: {
					description:
						"Qué muestra la imagen. Un archivo o una carpeta junto a su propio nombre son decoración y no se leen salvo que aquí se indique.",
				},
			},
			presets: { image: "Imagen", file: "Archivo", folder: "Carpeta", empty: "Imagen sin contenido" },
		},
		"address-form": {
			name: "Formulario de dirección",
			description:
				"Un formulario que pide la dirección como la pide el país: sus campos, en su orden, con sus palabras — y sin código postal donde el país no lo tiene.",
			props: {
				countries: {
					description:
						"Qué países se pueden elegir: nombres de grupo, códigos de país o ambos. `eu`, `europe,GB,CH`, `US,CA,MX`. Un solo país lo fija y oculta la fila.",
				},
				exceptCountries: {
					description: "Países que se quitan de ese conjunto. Grupos y códigos, igual que `countries`.",
				},
				onlyCountries: {
					description:
						"Limitar el conjunto a estos. Ni esto ni `exceptCountries` pueden añadir un país que nunca estuvo.",
				},
				countryNote: {
					description:
						"Dónde decir qué países acepta el formulario: `field` bajo el selector de país, `form` bajo todo el formulario, vacío para ninguno.",
				},
				except: { description: "Campos a omitir, separados por comas." },
				only: {
					description: "Conservar solo estos campos. Ni esto ni `except` pueden añadir un campo que el país no tiene.",
				},
				errors: {
					description:
						"Mensajes por campo como pares `field=message`. Un campo nombrado aquí es inválido y el mensaje pasa a ser su indicación.",
				},
				fieldHelp: {
					description: "Indicaciones por campo, misma forma. Se muestran bajo un campo cuando no tiene error.",
				},
				labels: { description: "Sustituir etiquetas por campo, misma forma: `postalCode=Código postal`." },
				autocompleteSection: {
					description: "La sección de autorrelleno, para una página con dirección de envío y de facturación.",
				},
				submitted: {
					description:
						"Se activa al intentar enviar: desde entonces se muestran todos los errores, se haya visitado el campo o no.",
				},
				touched: { description: "Qué campos se han abandonado, para que un error espere hasta entonces." },
				country: { description: "Qué disposición de país usar, como código ISO. Cambiarlo redibuja el formulario." },
				helpText: { description: "Una indicación bajo todo el formulario." },
				errorText: {
					description: "Qué decir cuando el formulario está mal. Sustituye la indicación en lugar de apilarse debajo.",
				},
				label: { description: "El título sobre el formulario." },
				short: { description: "Solo lo que necesita un envío: se quita la línea de empresa." },
				hideCountry: { description: "Oculta la fila del país, para un formulario que ya sabe adónde envía." },
				size: { description: "El tamaño de los campos." },
				required: { description: "Marca como obligatorio cada campo que dibuja." },
				disabled: { description: "Atenúa el formulario y deja de aceptar entradas." },
				readOnly: { description: "Muestra lo que contiene sin dejar cambiarlo." },
				validation: { description: "Si los campos se dibujan neutros, válidos o inválidos." },
				givenName: { description: "Nombre." },
				familyName: { description: "Apellido." },
				firstFamilyName: { description: "Primer apellido, en países que piden dos." },
				secondFamilyName: { description: "Segundo apellido, en países que piden dos." },
				companyName: { description: "Empresa, donde la disposición del país tiene una línea para ello." },
				address1: { description: "Calle y número." },
				address2: { description: "Piso, puerta o planta." },
				addressNum: { description: "Número del edificio, donde se pide aparte." },
				city: { description: "Ciudad o población." },
				postalCode: { description: "Código postal. No se dibuja en los países que no lo tienen." },
				state: { description: "Estado, donde el país lo llama así." },
				region: { description: "Región, donde el país la llama así." },
				province: { description: "Provincia, donde el país la llama así." },
				prefecture: { description: "Prefectura, como la llama Japón." },
				republic: { description: "República, como la llama Rusia." },
				do: { description: "Provincia, como la llama Corea." },
				si: { description: "Ciudad, como la llama Corea." },
				gu: { description: "Distrito, como lo llama Corea." },
				dong: { description: "Barrio, como lo llama Corea." },
			},
			presets: {
				narrowed: "UE, menos las islas",
				noteOnForm: "Nota bajo el formulario",
				euOnly: "Solo UE",
				fixed: "Un país",
				invalid: "Con error",
				default: "Predeterminado",
				japan: "Japón",
				britain: "Gran Bretaña",
				noPostalCode: "Sin código postal",
				short: "Breve",
				known: "País conocido",
			},
			events: {
				input: "Cuando cambia cualquier campo. El detalle lleva el campo, su valor y la dirección completa.",
			},
		},
		"action-bar": {
			name: "Barra de acciones",
			description:
				"La barra que aparece cuando hay algo seleccionado: dice cuántos elementos son y ofrece qué hacer con ellos. Las acciones son sus hijos, normalmente un grupo de acciones.",
			props: {
				open: { description: "Despliega la barra. Cerrada no tiene altura y nada en ella es alcanzable." },
				selection: {
					description: "Lo que está seleccionado, en palabras: «2 seleccionados». La app cuenta, la barra muestra.",
				},
				label: {
					description:
						"El nombre accesible de la barra. Sin él se usa el texto de la selección, que cambia con el recuento.",
				},
				closeLabel: { description: "El nombre accesible del botón de cerrar." },
				emphasized: { description: "Una barra más oscura, para cuando se sitúa sobre el contenido." },
				sticky: { description: "Se queda pegada al fondo de su contenedor al desplazar la página." },
				fixed: { description: "Fija la barra a la ventana en lugar de al contenedor." },
				flexible: { description: "Ocupa todo el ancho disponible en vez de mantener su ancho máximo." },
			},
			presets: { default: "Predeterminado", emphasized: "Enfatizado", flexible: "Flexible", closed: "Cerrada" },
			demo: { edit: "Editar", copy: "Duplicar", delete: "Eliminar" },
			slots: { default: "Qué hacer con la selección, normalmente un `<ActionGroup>`." },
			events: { close: "Se pulsó el botón de cerrar. Limpia la selección: la barra no lo hace." },
		},
		breadcrumbs: {
			name: "Migas de pan",
			description:
				"El rastro de dónde está una página: cada paso por encima y después la página misma. Es una región de navegación con una lista de migas, y las migas son sus hijos.",
			props: {
				label: {
					description:
						"El nombre de la región de navegación. En una página con más de una navegación, un lector de pantalla no puede distinguirlas sin él.",
				},
				compact: { description: "Texto más pequeño y espaciado más ajustado, para un rastro dentro de un panel." },
				multiline: { description: "Permite que el rastro se parta, con la página actual en su propia línea." },
				size: {
					description: "Tamaño del texto del rastro. Propio de simba: las migas de Spectrum tienen un solo tamaño.",
				},
				separator: { description: "Lo que va entre dos migas. Propio de simba; Spectrum dibuja un galón." },
			},
			presets: {
				default: "Predeterminado",
				compact: "Compacto",
				multiline: "Varias líneas",
				large: "Grande",
				slash: "Barras",
			},
			demo: { home: "Inicio", reports: "Informes", year: "2026", quarter: "T3" },
			slots: { default: "Las migas, como hijos `<BreadcrumbItem>`. Marca la última con `current`." },
		},
		"action-group": {
			name: "Grupo de acciones",
			description:
				"Una fila —o una columna— de botones de acción que van juntos: una barra de herramientas. Los botones son sus hijos y cada uno conserva su estado; el grupo los ordena, nombra el conjunto y permite moverse entre ellos con las flechas.",
			props: {
				emphasized: {
					description:
						"Cada botón del grupo muestra su estado seleccionado en el color de acento, como si cada uno tuviera `emphasized`.",
				},
				static: {
					description:
						"Cada botón del grupo en el blanco o negro estático de Spectrum, para una barra sobre una foto o un banner de color. Un botón con su propio `static` lo conserva.",
				},
				iconOnly: { description: "Cada botón muestra solo su icono; su etiqueta sigue siendo su nombre accesible." },
				disabled: { description: "Desactiva todos los botones del grupo a la vez." },
				label: {
					description:
						"El nombre accesible del grupo. Una barra de botones con iconos no dice nada de sí misma sin él.",
				},
				size: { description: "Tamaño de los espacios del grupo. Da a los botones el mismo tamaño." },
				role: {
					description:
						"Una barra de herramientas es un conjunto de controles y responde a las flechas; un grupo es un contenedor sin más.",
				},
				vertical: { description: "Apila los botones en columna en lugar de en fila." },
				compact: { description: "Une los botones en un solo contorno, sin huecos entre ellos." },
				quiet: { description: "Quita el fondo de los botones hasta que se pasa por encima." },
				justified: { description: "Estira los botones hasta llenar la fila." },
				showLabels: {
					description:
						"Muestra el texto de los botones además de sus iconos. Un control de esta demostración, no una propiedad del grupo: cada botón lo decide con `hideLabel`.",
				},
			},
			presets: {
				default: "Predeterminado",
				compact: "Compacto",
				quiet: "Discreto",
				vertical: "Vertical",
				justified: "Justificado",
				withText: "Con texto",
				withTextCompact: "Con texto, compacto",
			},
			demo: { bold: "Negrita", italic: "Cursiva", underline: "Subrayado" },
			slots: { default: "Los botones del grupo, cada uno con `item`." },
		},
		"field-label": {
			name: "Etiqueta de campo",
			description:
				"El texto pequeño que nombra un campo, con el asterisco que lo marca como obligatorio. Representa un <label> cuando se le da un campo que etiquetar y un <span> cuando es texto suelto, como el recuento de una barra de acciones.",
			props: {
				label: { description: "El texto. Los hijos lo sustituyen, para una etiqueta que necesite más que una cadena." },
				forId: {
					description:
						"El id del control de formulario que etiqueta. Con uno es un `<label for>`; sin él, un `<span>`.",
				},
				size: { description: "Tamaño del texto, acorde con el campo que nombra." },
				side: {
					description: "Coloca la etiqueta junto al campo en lugar de encima, alineada a la izquierda o a la derecha.",
				},
				required: {
					description: "Muestra el asterisco. Marca también el campo como obligatorio: esto solo es la señal.",
				},
				disabled: { description: "Atenúa la etiqueta, para un campo fuera de uso." },
			},
			presets: {
				default: "Predeterminado",
				required: "Obligatorio",
				beside: "Junto al campo",
				standing: "Texto suelto",
				disabled: "Deshabilitado",
			},
			slots: { default: "El contenido de la etiqueta, en lugar del texto." },
		},
		"close-button": {
			name: "Botón de cerrar",
			description:
				"La cruz que descarta algo: un diálogo, un aviso, una barra de acciones. No lleva texto, así que se lee su etiqueta en su lugar.",
			props: {
				size: { description: "Tamaño del botón, acorde con aquello en lo que se encuentra." },
				static: {
					description: "Fija los colores para un fondo de color o una fotografía, donde los del tema no se leerían.",
				},
				disabled: { description: "Deja el botón fuera de uso, para el puntero y el teclado." },
				label: {
					description:
						"El nombre accesible. El botón no muestra texto, así que esto es todo lo que tiene un lector de pantalla.",
				},
			},
			presets: {
				default: "Predeterminado",
				small: "Pequeño",
				staticWhite: "Sobre fondo oscuro",
				staticBlack: "Sobre fondo claro",
				disabled: "Deshabilitado",
			},
			events: { click: "Se pulsó el botón." },
		},
		"action-button": {
			name: "Botón de acción",
			description:
				"Los botones de acción son los botones pequeños de las barras de herramientas y los grupos de acciones. A diferencia de un botón, tienen un estado propio —seleccionado o no—, ideal para «negrita», «vista de lista» o «mostrar cuadrícula».",
			props: {
				controls: {
					description:
						"El id de lo que el botón muestra y oculta. Con valor, selected se lee como expandido o contraído en lugar de pulsado.",
				},
				hasPopup: {
					description:
						"Qué abre el botón, para lectores de pantalla (`aria-haspopup`): `menu`, `listbox`, `tree`, `grid` o `dialog`, o `true` para un menú. No cambia nada en pantalla; la marca de la esquina la dibuja `hold`.",
				},
				label: {
					description: "Texto del botón. Con `hideLabel` se mantiene como nombre accesible.",
				},
				icon: {
					description: "Nombre de un icono de flujo de trabajo de Spectrum mostrado antes del texto.",
					placeholder: "p. ej. Edit",
				},
				hideLabel: {
					description: "Solo icono. Mantén un `label` para que los lectores de pantalla puedan nombrarlo.",
				},
				size: {
					description: "Tamaño del botón.",
				},
				quiet: { description: "Quita el fondo hasta que se pasa por encima del botón." },
				emphasized: {
					description: "Colorea el estado seleccionado con el color de acento en lugar de gris.",
				},
				static: {
					description:
						"Fija los colores en blanco o negro, para un botón sobre una foto o un banner de color donde los colores del tema se perderían.",
				},
				variant: {
					description:
						"Color y significado, el mismo conjunto que tiene el botón. `neutral` es el botón de acción propio de Spectrum, que es su aspecto en una barra de herramientas.",
				},
				look: {
					description: "Relleno o contorno, como en el botón. Es independiente de `treatment`, que lo vuelve discreto.",
				},
				pending: {
					description:
						"Muestra un círculo de progreso junto a la etiqueta, con los colores del botón, algo atenuados. El botón sigue siendo enfocable pero ignora los clics.",
				},
				pendingLabel: {
					description:
						"Palabra que se lee después de la etiqueta mientras está pendiente («Save pending»). Ajústela para traducirla.",
				},
				succeeded: {
					description:
						"Muestra el éxito: la variante de éxito, una marca de verificación y `successLabel`. Lo activa `action=` al terminar la acción, o puede activarlo usted.",
				},
				successLabel: {
					description: "Etiqueta que se muestra al tener éxito («Guardado»). Vacía mantiene la etiqueta.",
				},
				successDuration: {
					description: "Cuánto tiempo se muestra el éxito, en milisegundos. 0 lo mantiene hasta el siguiente clic.",
				},
				failed: {
					description:
						"Muestra el error: la variante de peligro, un icono de alerta y `errorLabel`. Lo activa `action=` cuando la acción falla o se agota el tiempo, o puede activarlo usted.",
				},
				errorLabel: {
					description: "Etiqueta que se muestra en caso de error («Error»). Vacía mantiene la etiqueta.",
				},
				errorDuration: {
					description: "Cuánto tiempo se muestra el error, en milisegundos. 0 lo mantiene hasta el siguiente clic.",
				},
				timeout: {
					description:
						"Milisegundos que `action=` espera antes de rendirse con un TimeoutError. 0 espera lo que haga falta.",
				},
				warned: {
					description:
						"Muestra la advertencia: la variante de advertencia, un icono de alerta y `warningLabel`. Lo activa `action=` cuando la acción se resuelve con `{ warning }`, o puede activarlo usted.",
				},
				warningLabel: {
					description: "Etiqueta para una advertencia («Enviado en parte»). Vacía mantiene la etiqueta.",
				},
				retries: {
					description: "Cuántas veces más lo intenta `action=` tras un error que se puede repetir (red o 5xx).",
				},
				retryDelay: {
					description: "Milisegundos antes del primer reintento; cada reintento siguiente espera el doble.",
				},
				slowAfter: {
					description: "Milisegundos pendiente antes de que el botón muestre `slowLabel`. 0: nunca.",
				},
				slowLabel: {
					description: "Etiqueta cuando tarda («Sigue enviando…»). Vacía mantiene la etiqueta.",
				},
				slow: {
					description: "Pendiente más de `slowAfter`: muestra `slowLabel`. Lo activa el propio botón.",
				},
				waitSeconds: {
					description:
						"Segundos que el botón queda bloqueado tras un límite de peticiones (un error con `retryAfter`), en cuenta atrás.",
				},
				waitLabel: {
					description:
						"Etiqueta mientras está bloqueado; `{seconds}` es la cuenta atrás («Reintente en {seconds} s»). Vacía mantiene la etiqueta.",
				},
				selected: {
					description: "Si el botón está pulsado. Se comunica como `aria-pressed`.",
				},
				disabled: {
					description: "Deshabilita el botón y lo atenúa.",
				},
				hold: {
					description:
						"Muestra la marca de esquina que indica que hay más al mantener pulsado, para un botón que abre un menú.",
				},
				item: {
					description:
						"Marca el botón como un elemento de un `<ActionGroup>`, que es lo que permite al grupo darle forma y espaciarlo.",
				},
				toggles: {
					description:
						"Si el botón es un conmutador. Desactívalo para un botón que lanza algo en vez de quedarse pulsado; también quita `aria-pressed`.",
				},
			},
			presets: {
				default: "Predeterminado",
				iconOnly: "Solo icono",
				selected: "Seleccionado",
				emphasized: "Enfatizado",
				quiet: "Discreto",
				hold: "Mantener",
				disabled: "Deshabilitado",
				variants: "Peligro",
				outline: "Éxito con contorno",
				saving: "Guardando",
				failing: "Guardado con error",
			},
		},
		avatar: {
			name: "Avatar",
			description:
				"Un avatar muestra quién es alguien: su foto, o sus iniciales cuando no hay foto. Un punto de estado puede indicar si está disponible, y ese estado también se lee en voz alta.",
			props: {
				name: {
					description: "La persona. Se usa para las iniciales cuando no hay foto y como nombre accesible del avatar.",
				},
				src: {
					description:
						"La foto. Sin ella se dibujan las iniciales de `name`, en un color derivado del nombre, de modo que cada persona conserva su color.",
					placeholder: "p. ej. /people/ada.jpg",
				},
				size: {
					description: "Tamaño del avatar.",
				},
				status: {
					description:
						"Un punto de presencia. También se añade al nombre accesible, porque un punto de color por sí solo no dice nada a quien no lo ve.",
				},
				href: {
					description: "Convierte el avatar en un enlace a esta dirección.",
					placeholder: "p. ej. /people/ada",
				},
				disabled: {
					description: "Atenúa el avatar y quita el enlace.",
				},
			},
			presets: {
				initials: "Iniciales",
				picture: "Foto",
				online: "En línea",
				busy: "Ocupado",
				link: "Como enlace",
				pictureLink: "Foto con enlace",
				small: "Pequeño",
				disabled: "Deshabilitado",
			},
		},
		badge: {
			name: "Insignia",
			description:
				"Las insignias etiquetan un estado o una categoría de forma compacta: un estado junto a un título, un recuento en una tarjeta. Las seis variantes semánticas tienen significado; los colores no, así que el color nunca debe ser lo único que lo diga.",
			props: {
				ownColor: {
					description:
						"Un color propio de la página, en lugar del de la variante. La etiqueta no cambia, así que elige uno sobre el que se lea una etiqueta blanca.",
				},
				label: {
					description:
						'Texto de la insignia. Como contenido de la etiqueta (`<Badge> "Borrador"`) o como `label=`. Con icono y sin texto, pasa a ser el nombre accesible.',
				},
				variant: {
					description:
						"Significado o color. `accent`, `informative`, `neutral`, `positive`, `notice` y `negative` se leen como significado; el resto son colores para distinguir categorías.",
				},
				size: {
					description: "Tamaño de la insignia.",
				},
				icon: {
					description:
						"Nombre de un icono de flujo de trabajo de Spectrum mostrado antes del texto. Sin texto, la insignia es solo icono.",
					placeholder: "p. ej. Checkmark",
				},
				hideLabel: {
					description: "Insignia de solo icono. Mantén un `label` para que los lectores de pantalla puedan nombrarla.",
				},
				fixed: {
					description:
						"Fija la insignia a un borde del elemento que la contiene, para una insignia sobre una tarjeta o una imagen.",
				},
			},
			presets: {
				ownColor: "Un color propio",
				default: "Predeterminado",
				shipped: "Enviado",
				failed: "Fallido",
				notice: "Requiere revisión",
				category: "Categoría",
				large: "Grande, acento",
				iconOnly: "Solo icono",
			},
		},
		button: {
			name: "Botón",
			description:
				"Los botones permiten a las personas realizar una acción o navegar. Use un botón de acento para la acción más importante de una vista, y botones primarios o secundarios para el resto.",
			props: {
				uiIcon: {
					description:
						"Un icono de interfaz de Spectrum dibujado en línea — un chevron, una cruz — en lugar de un icono de flujo de trabajo cargado por nombre. Son conjuntos distintos: `icon` no puede dibujar estos.",
				},
				label: {
					description:
						'Texto del botón. Se escribe como contenido de la etiqueta (`<Button> "Save"`) o como `label=`. Con `hideLabel`, se convierte en el nombre accesible.',
				},
				icon: {
					description:
						"Nombre de un icono de flujo de trabajo de Spectrum (`Edit`, `Delete`, `Add` …) que se muestra antes de la etiqueta.",
					placeholder: "p. ej. Edit",
				},
				iconAfter: {
					description: "Mostrar el icono después de la etiqueta en lugar de antes.",
				},
				hideLabel: {
					description: "Botón solo de icono. Mantenga un `label` para que los lectores de pantalla puedan nombrarlo.",
				},
				variant: {
					description: "Peso visual y significado de la acción.",
				},
				treatment: {
					description: "Relleno o contorneado.",
				},
				size: {
					description: "Tamaño del botón.",
				},
				noWrap: {
					description: "Mantener la etiqueta en una línea y truncarla con puntos suspensivos.",
				},
				fullWidth: {
					description: "Ocupa todo el ancho de su contenedor, para formularios, diálogos y pantallas estrechas.",
				},
				disabled: {
					description: "No interactivo. Los clics nunca llegan a sus controladores.",
				},
				pending: {
					description:
						"Muestra un círculo de progreso junto a la etiqueta, con los colores del botón, algo atenuados. El botón sigue siendo enfocable pero ignora los clics.",
				},
				href: {
					description: "Renderiza un `<a>` con estilo de botón.",
					placeholder: "https://…",
				},
				target: {
					description: 'Destino del enlace. `_blank` también establece `rel="noopener noreferrer"`.',
					placeholder: "_blank",
				},
				type: {
					description:
						"Tipo de botón nativo, para botones dentro de formularios. No combine `submit` con `action=`: un clic enviaría el formulario y ejecutaría la acción, así que el trabajo se haría dos veces (el botón avisa durante el desarrollo).",
				},
				pendingLabel: {
					description:
						"Palabra que se lee después de la etiqueta mientras está pendiente («Save pending»). Ajústela para traducirla.",
				},
				succeeded: {
					description:
						"Muestra el éxito: la variante de éxito, una marca de verificación y `successLabel`. Lo activa `action=` al terminar la acción, o puede activarlo usted.",
				},
				successLabel: {
					description: "Etiqueta que se muestra al tener éxito («Guardado»). Vacía mantiene la etiqueta.",
				},
				successDuration: {
					description: "Cuánto tiempo se muestra el éxito, en milisegundos. 0 lo mantiene hasta el siguiente clic.",
				},
				failed: {
					description:
						"Muestra el error: la variante de peligro, un icono de alerta y `errorLabel`. Lo activa `action=` cuando la acción falla o se agota el tiempo, o puede activarlo usted.",
				},
				errorLabel: {
					description: "Etiqueta que se muestra en caso de error («Error»). Vacía mantiene la etiqueta.",
				},
				errorDuration: {
					description: "Cuánto tiempo se muestra el error, en milisegundos. 0 lo mantiene hasta el siguiente clic.",
				},
				timeout: {
					description:
						"Milisegundos que `action=` espera antes de rendirse con un TimeoutError. 0 espera lo que haga falta.",
				},
				warned: {
					description:
						"Muestra la advertencia: la variante de advertencia, un icono de alerta y `warningLabel`. Lo activa `action=` cuando la acción se resuelve con `{ warning }`, o puede activarlo usted.",
				},
				warningLabel: {
					description: "Etiqueta para una advertencia («Enviado en parte»). Vacía mantiene la etiqueta.",
				},
				retries: {
					description: "Cuántas veces más lo intenta `action=` tras un error que se puede repetir (red o 5xx).",
				},
				retryDelay: {
					description: "Milisegundos antes del primer reintento; cada reintento siguiente espera el doble.",
				},
				slowAfter: {
					description: "Milisegundos pendiente antes de que el botón muestre `slowLabel`. 0: nunca.",
				},
				slowLabel: {
					description: "Etiqueta cuando tarda («Sigue enviando…»). Vacía mantiene la etiqueta.",
				},
				slow: {
					description: "Pendiente más de `slowAfter`: muestra `slowLabel`. Lo activa el propio botón.",
				},
				waitSeconds: {
					description:
						"Segundos que el botón queda bloqueado tras un límite de peticiones (un error con `retryAfter`), en cuenta atrás.",
				},
				waitLabel: {
					description:
						"Etiqueta mientras está bloqueado; `{seconds}` es la cuenta atrás («Reintente en {seconds} s»). Vacía mantiene la etiqueta.",
				},
			},
			slots: {
				default: "La etiqueta. Reemplaza `label` cuando se proporciona.",
			},
			events: {
				click: "Clic nativo en el botón. No se envía mientras `disabled` o `pending`.",
			},
			presets: {
				default: "Predeterminado",
				savePrimaryAction: "Guardar (acción primaria)",
				cancel: "Cancelar",
				delete: "Eliminar",
				iconOnly: "Solo icono",
				publish: "Publicar (éxito)",
				saving: "Guardando…",
				saveWithFeedback: "Guardar con confirmación (haga clic)",
				overAnImage: "Sobre una imagen",
				link: "Enlace",
			},
		},
		icon: {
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
						"Nombre del icono de flujo de trabajo (`Edit`, `Delete`, `Star` …). El campo Iconos sugiere todos los nombres disponibles: los iconos de interfaz de Spectrum (`ChevronDown100`, `Cross100` …) cuando `iconSet` es Interfaz.",
					placeholder: "p. ej. Edit",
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
			},
		},
		"progress-circle": {
			name: "Círculo de progreso",
			description:
				"Muestra que algo se está cargando o cuánto ha avanzado una operación. Indeterminado cuando se desconoce la duración; con un valor (0–100) cuando se conoce.",
			props: {
				staticWhite: {
					description: "Blanco diga lo que diga el tema, para un círculo sobre una imagen o un panel de color.",
				},
				ownColor: {
					description: "Un color propio de la página para la parte llena del anillo.",
				},
				size: {
					description: "Tamaño del círculo.",
				},
				color: {
					description:
						"Color: el azul de Spectrum sobre gris, o `current` para el color del texto que lo rodea (sobre una imagen, un fondo de color o dentro de un botón).",
				},
				indeterminate: {
					description: "Gira sin mostrar un valor. También es el caso siempre que `value` no esté establecido.",
				},
				value: {
					description: "Progreso de 0 a 100. Omítalo (o establezca `indeterminate`) cuando se desconozca la duración.",
				},
				label: {
					description: "Nombre accesible de la barra de progreso.",
				},
			},
			presets: {
				ownColor: "Un color propio",
				default: "Predeterminado",
				loadingIndeterminate: "Cargando (indeterminado)",
				almostDone: "Casi listo",
				overAnImage: "Sobre una imagen",
			},
		},
	},
	themePage: {
		moveHeading: "¿Reemplazar lo que ya hay?",
		moveConfirm: "Reemplazarlo",
		moveCancel: "Dejarlo como está",
		moveBody: "%{name} ya está definida para %{applies}. Moverla ahí sobrescribe ese valor.",
		changedHeading: "Lo que cambia este tema",
		usedByComponent: "Usada por el componente",
		anyComponent: "Cualquier componente",
		onlyRoots: "Solo variables base",
		showUsedBy: "Mostrar qué componentes usan cada variable",
		scopes: {
			all: "ambos esquemas",
			light: "solo claro",
			dark: "solo oscuro",
		},
		history: "Historial",
		historyHelp:
			"Cada cambio de este tema, del más antiguo al más reciente. Deshacer y rehacer se mueven por él; una fila atenuada es una que ya dejaste atrás.",
		historyEmpty: "Aún no hay cambios. Define una variable y aparecerá aquí.",
		historyLabel: "Deshacer y rehacer",
		historySet: "%{name} → %{value}",
		historyRemoved: "Se quitó %{name}",
		historyCleared: "Se vaciaron %{count} variables",
		historyLoaded: "Se cargaron %{count} variables",
		savedAt: "guardado %{when}",
		undo: "Deshacer",
		redo: "Rehacer",
		switchHeading: "¿Cambiar de tema?",
		switchConfirm: "Cambiar y perder el historial",
		switchCancel: "Quedarme aquí",
		switchBody: "Pasar a «%{name}» descarta los %{count} pasos de deshacer de este tema. El tema en sí se conserva.",
		title: "Estudio de temas",
		description:
			"Crea un tema para tu app: sobrescribe cualquier variable de Spectrum, míralo en componentes reales en ambos esquemas de color y llévatelo todo en un único archivo.",
		themes: "Temas",
		newTheme: "Nuevo tema",
		newName: "Nuevo tema",
		deleteTheme: "Eliminar",
		drop: "Suelta aquí un archivo de tema, o haz clic para elegirlo",
		imported: "Se leyeron %{count} sobrescrituras en «%{name}».",
		importEmpty: "Ese archivo no tiene sobrescrituras.",
		preview: "Cómo se ve",
		previewHelp: "Los mismos componentes en ambos esquemas. Una sobrescritura acotada aparece solo en un lado.",
		variables: "Todas las variables",
		variablesHelp:
			"Todo lo que declara esta página. Abre una para ver de qué está hecha, a qué componentes llega y para asignarla en cada esquema.",
		onlyOverridden: "Solo lo que cambié",
		found: "%{count} variables",
		overridden: "Cambiada",
		default: "Predeterminado",
		affects: "Afecta a",
		affectsNone: "Ningún componente la lee.",
		contrast: "Contraste",
		revert: "Volver al valor por defecto",
		scheme: {
			light: "Claro",
			dark: "Oscuro",
		},
		sample: {
			title: "Invitar a alguien del equipo",
			text: "Recibirá un correo con un enlace para unirse. Puedes cambiar su rol más tarde.",
			field: "Correo",
			fieldValue: "sam@example.com",
			save: "Enviar invitación",
			cancel: "Cancelar",
			primary: "Principal",
			done: "Hecho",
			careful: "Cuidado",
			star: "Destacado",
			progress: "Dos tercios completado",
			edit: "Editar",
			copy: "Copiar",
			delete: "Eliminar",
			working: "En curso",
		},
	},

	themeStudio: {
		formatImba: "Imba",
		formatCss: "CSS",
		title: "Tema",
		help: "Dale un valor nuevo a cualquier variable de Spectrum. Todo el sitio muestra tu tema mientras lo creas, y sale como un único archivo que puedes poner en una app.",
		variable: "Variable",
		value: "Valor",
		scope: "Se aplica a",
		useCurrent: "Usar el color actual",
		add: "Añadir al tema",
		empty: "Aún no hay nada sobrescrito. Indica una variable arriba y dale un valor: todo el sitio lo seguirá.",
		remove: "Quitar %{name}",
		name: "Nombre del tema",
		format: "Formato de archivo",
		download: "Descargar",
		clear: "Vaciar el tema",
		setToken: "Poner %{name} en el color actual",
		scopes: {
			all: "Ambos esquemas",
			light: "Solo claro",
			dark: "Solo oscuro",
		},
	},

	preview: {
		default: "Predeterminado",
		view: "Vista",
		viewCards: "Interactivo",
		viewPresets: "Todos los presets",
		hideCode: "Ocultar código",
		code: "Código",
		presets: "Preajustes de %{name}",
		description:
			"Todos los componentes de simba. Cambie de preajuste para ver sus variantes, abra el código para copiarlo, o vaya a la página de un componente para ver todas las opciones. El selector de tema de arriba también se aplica aquí.",
	},
	codeBlock: {
		copied: "Copiado",
		copy: "Copiar",
	},
	mods: {
		expandAll: "Abrir todo",
		collapseAll: "Cerrar todo",
		groupCount: "%{rows} de %{hooks}",
		help: "Spectrum lee estas propiedades personalizadas antes de sus propios tokens. Establézcalas en la etiqueta (como abajo) o en cualquier antecesor para re-estilizar sin anular los selectores de Spectrum.",
		filter: "Filtrar, p. ej. radius",
		property: "Propiedad personalizada",
		current: "Valor actual",
		override: "Anular",
		value: "valor",
		overrideName: "Anular %{name}",
		none: "Ninguna propiedad personalizada coincide.",
		sectionOwn: "Propias",
		sectionOther: "Leídas a través de este",
		sectionGlobal: "Globales",
		kindColor: "Color",
		kindSize: "Tamaño",
		kindSpacing: "Espaciado",
		kindCorner: "Esquina",
		kindType: "Tipografía",
		kindMotion: "Movimiento",
		kindLayout: "Disposición",
		kindOther: "Sin categoría",
		states: "%{count} estados",
		collapse: "Ocultar estados",
	},
	editor: {
		notBuilt: "El editor de código aún no está compilado: ejecute `bun run build`",
		failed: "El editor no se pudo cargar: %{error}",
		loading: "Cargando editor…",
	},
	getStarted: {
		description:
			"Componentes de Imba con el estilo de Adobe Spectrum. Cada componente consta de tres archivos Imba: la etiqueta, el CSS de Spectrum copiado a Imba (.styles.imba) y un store de mobx-state-tree con todos sus datos (.store.imba). Estos pasos toman unos 10 minutos en un proyecto Imba + Bun existente.",
		toc: "En esta página",
		terminal: "Terminal",
		sections: {
			install: "1. Instalar",
			compile: "2. Compilar Imba desde node_modules",
			theme: "3. Aplicar el tema",
			icons: "4. Servir los iconos",
			button: "5. Añadir un botón",
			store: "6. Controlarlo desde un store",
			restyle: "7. Re-estilizar",
		},
		install: {
			registry:
				"El paquete está en GitHub Packages como `@illogikal/simba`. Apunte el ámbito `@illogikal` al registro de GitHub, con un token de GitHub que pueda leer paquetes (`read:packages`) en `GITHUB_TOKEN`:",
			manager: "Gestor de paquetes",
			alias: "Luego instálelo bajo su nombre simple, para que cada importación sea `simba/…`:",
		},
		compile: {
			browser:
				"El paquete distribuye código fuente de Imba, no JavaScript compilado, así que su compilación también compila los archivos .imba dentro de `node_modules/simba`. El paquete incluye el plugin de Bun que lo hace (`simba/bun-plugin`); úselo para la compilación del navegador:",
			preload:
				"El código que Bun ejecuta directamente (un servidor, pruebas) también necesita el plugin, desde un archivo de precarga listado en `bunfig.toml` (`preload = ['./preload.ts']`):",
		},
		theme: {
			apply:
				"Importar el paquete trae los tokens de Spectrum. `theme.apply!` coloca las clases de color, escala y dirección en <html> y las mantiene sincronizadas con el store del tema (guardado en localStorage).",
			manual: "Sin `theme.apply!`, coloque las clases en <html> usted mismo:",
			strings:
				"Los componentes tienen algunas palabras propias: la etiqueta de un ProgressCircle y la palabra que un Button en espera añade a su nombre («Guardar en curso»). Están en inglés; ponlas una vez en el idioma de tu app, antes de crear stores:",
		},
		icons: {
			serve:
				"Los iconos vienen de paquetes. De fábrica hay uno, `spectrum`, que carga los iconos de flujo de trabajo de Spectrum por nombre desde `/icons/<Name>.svg`: el paquete los incluye, así que sírvalos desde ahí o apunte ese paquete a otro sitio con `setIconBaseUrl(url)`.",
			packs:
				"Un paquete es cualquier conjunto de dibujos con nombre, así que su propia biblioteca es una línea de configuración y no una bifurcación. Pedir un icono cada vez es lo más barato para una biblioteca grande: cada archivo pesa unos cientos de bytes, se guarda en caché por separado y una página solo paga por lo que dibuja. Un conjunto pequeño que la aplicación siempre necesita puede compilarse dentro, sin nada que pedir.",
			sprite:
				"¿Ya tiene un sprite? `spriteIconPack` carga un archivo de elementos `<symbol>` o un mapa JSON, y `symbolIconPack` lee los símbolos que la aplicación ha incrustado en su propio HTML. `bun run icons:split <sprite> <out>` convierte un sprite en un archivo por icono, listo para alojar.",
		},
		button: {
			attributes:
				"Los atributos funcionan como en cualquier etiqueta de Imba. Cada página de componente tiene un editor: cambie las opciones allí y copie el código.",
			next: "[Abrir la página de Button](/components/button) · [Vista previa de todos los componentes](/preview)",
		},
		store: {
			intro:
				"Todos los datos de un componente viven en un store de mobx-state-tree. Pase el suyo propio y cámbielo desde cualquier lugar: el botón se vuelve a renderizar. Los valores inválidos se ignoran, así que el store siempre contiene algo que Spectrum puede dibujar.",
		},
		restyle: {
			mods: "Establezca las propiedades personalizadas --mod-* de Spectrum en un componente o en cualquier antecesor. Cada página de componente las lista, con sus valores actuales, en Mods. Para cambios en toda la aplicación, anule los tokens; la página de [variables CSS](/variables) las lista todas.",
		},
	},
	usedBy: {
		label: "Lo usan",
		count: {
			one: "Lo usa %{count} componente",
			other: "Lo usan %{count} componentes",
		},
		help: "Un componente aparece si lee la variable, o lee otra que se resuelve en ella: es lo que usa el componente mientras no haya una variable más específica.",
	},

	variables: {
		details: "Detalles de %{name}",
		description:
			"Cada token de Spectrum en esta página, con su valor en el tema actual. Haga clic en un nombre para copiar var(--name). Anúlelos en CSS global para re-estilizar toda la aplicación; las páginas de componentes listan las propiedades --mod-* propias de cada componente.",
		search: "Buscar nombres y valores, p. ej. «gray 800» o «button»",
		searchLabel: "Buscar variables",
		definedIn: "Definido en",
		all: "Todos",
		groups: {
			global: "Global",
			light: "Claro",
			dark: "Oscuro",
			medium: "Escala media",
			large: "Escala grande",
		},
		kindsLabel: "Tipos",
		kinds: {
			color: "Colores",
			size: "Tamaños",
			duration: "Duraciones",
			opacity: "Opacidades",
			font: "Fuentes",
			other: "Otros",
		},
		onlyReferences: "Solo referencias",
		showChain: "Mostrar cadena var()",
		count: {
			one: "%{count} de %{total} variables",
			other: "%{count} de %{total} variables",
		},
		clear: "Borrar filtros",
		section: "%{name} (%{count})",
		copyTitle: "Copiar var(…)",
		copied: "var() copiado",
		more: "Mostrar más (%{count} restantes)",
		none: "Ninguna variable coincide con estos filtros.",
	},
	colorReadout: {
		hue: "tono",
		saturation: "saturación",
		value: "valor",
		chroma: "croma",
		lightness: "luminosidad",
		alpha: "alfa",
	},
	colorStudio: {
		description:
			"Elija un color, explore sus armonías, extraiga colores de una imagen y reúna una paleta. Haga clic en cualquier muestra para añadirla a la paleta; haga clic en un color de la paleta para editarlo. La paleta se guarda en este navegador.",
		addColor: "Añadir %{color} a la paleta",
		area: "Saturación y brillo",
		areaValue: "saturación %{saturation}%, brillo %{brightness}%",
		picker: "Selector",
		pick: "Elegir",
		hue: "Tono %{value}°",
		opacity: "Opacidad %{value}%",
		value: "Valor de color",
		invalid: "No es un color",
		format: "Formato",
		add: "Añadir a la paleta",
		copied: "Copiado",
		copy: "Copiar",
		harmoniesTitle: "Armonías",
		harmonies: {
			analogous: "Análogo",
			monochrome: "Monocromo",
			splitComplement: "Complementario dividido",
			triad: "Tríada",
			tetrad: "Tétrada",
			complement: "Complementario",
		},
		counts: {
			analogousResults: "Colores",
			analogousSlices: "Dispersión",
			monochromeResults: "Colores",
		},
		tokensAndImage: "Tokens de Spectrum e imagen",
		nearest: "Colores de Spectrum más cercanos",
		nearestHelp:
			"Tokens de la escala de color de Spectrum más cercanos al color actual en este tema. Haga clic en uno para copiar var(…).",
		copiedVar: "var() copiado",
		fromImage: "Colores de una imagen",
		imageAlt: "Imagen de la que extraer colores",
		drop: "Suelte una imagen aquí, o haga clic para elegir una",
		removeImage: "Quitar imagen",
		addAllFromImage: "Añadir todos a la paleta (%{count})",
		allInPalette: "Todos en la paleta",
		paletteTitle: "Paleta",
		palette: "Paleta (%{count})",
		copyList: "Copiar lista",
		copyCss: "Copiar como variables CSS",
		clear: "Vaciar",
		editTitle: "Editar este color",
		edit: "Editar %{color}",
		remove: "Quitar %{color}",
		empty: "Vacío. Haga clic en una muestra o en Añadir a la paleta.",
	},
	parse: {
		unclosedString: "cadena sin cerrar",
		literalOnly: "aquí solo se pueden editar valores literales",
		unknown: 'El valor "%{name}" se ignora por desconocido',
		twice: '"%{name}" está establecido dos veces; gana el último',
		unclosedCall: "( sin cerrar después de create%{tag}Store",
		unclosedValues: "{ sin cerrar en los valores del store",
		unexpectedInValues: '"%{char}" inesperado en los valores del store',
		expectedPair: '%{name}: se esperaba "name: value"',
		noTag: "No se encontró ninguna etiqueta <%{tag}>",
		unclosedStyle: "Bloque de estilo [ sin cerrar",
		unclosedHandler: "Paréntesis ( sin cerrar en un manejador de eventos",
		unexpected: '"%{char}" inesperado',
		unclosedTag: "A <%{tag}> le falta su > de cierre",
		noContent: "<%{tag}> no acepta contenido de texto",
		unclosedContent: "Cadena sin cerrar después de >",
		contentString: "El contenido después de > debe ser una cadena entre comillas",
	},
	formSubmit: {
		description:
			"Un formulario cuyo botón de envío muestra todos los estados que vive uno real: pendiente mientras envía, luego enviado, enviado en parte o con error, y qué hacer con errores de campo, reintentos, tiempos de espera, envíos repetidos, falta de conexión, límites de peticiones, sesiones caducadas, cancelaciones y salidas de la página. Todo funciona con `run` del botón.",
		sections: {
			demo: "Pruébelo",
			how: "Cómo funciona",
			validation: "Errores de campo",
			errors: "Errores y reintentos",
			timeout: "Servidores lentos, tiempo de espera y cancelar",
			duplicates: "Enviar dos veces",
			offline: "Sin conexión",
			limits: "Límites de peticiones y sesiones caducadas",
			partial: "Enviado en parte",
			leaving: "Salir de la página",
			code: "El código",
		},
		demo: {
			intro:
				"Elija qué hace el servidor simulado, rellene el formulario y pulse Enviar (o Intro). El registro de abajo muestra cada petición que recibió el servidor.",
			server: "El servidor",
			pretendOffline: "Simular que no hay conexión",
			modes: {
				ok: "Responde",
				partial: "Funciona en parte",
				rejects: "Rechaza el correo",
				flaky: "Falla una vez y luego responde",
				fails: "Falla siempre",
				slow: "Es demasiado lento",
				limited: "Dice: demasiadas peticiones",
				expired: "Dice: sesión caducada",
			},
			name: "Nombre",
			email: "Correo electrónico",
			send: "Enviar",
			sent: "Enviado",
			partlySent: "Enviado en parte",
			failed: "Error",
			pending: "enviando",
			stillSending: "Sigue enviando…",
			wait: "Reintente en {seconds} s",
			cancel: "Cancelar",
			errors: {
				nameRequired: "Escriba su nombre.",
				emailRequired: "Escriba su correo electrónico.",
				emailInvalid: "Escriba un correo como nombre@example.com.",
				emailTaken: "Este correo ya está en la lista.",
			},
			thanks: "¡Gracias, %{name}! Su mensaje se ha enviado.",
			partialWhy: "no se pudo enviar el correo de confirmación",
			partial: "¡Gracias, %{name}! Su mensaje se ha enviado, pero %{why}.",
			cancelled: "Envío cancelado. Pulse Enviar para intentarlo de nuevo.",
			offline: "No hay conexión. Su mensaje se enviará solo cuando vuelva a estar en línea.",
			timedOut:
				"El servidor tardó más de %{seconds} segundos. Pulse Enviar de nuevo: si el primer intento llegó, no se guardará dos veces.",
			limited: "Demasiados intentos. El botón hace una cuenta atrás hasta que pueda volver a enviar.",
			expired: "Su sesión ha caducado. Su mensaje sigue aquí.",
			logIn: "Iniciar sesión de nuevo",
			loggedIn: "Ha vuelto a iniciar sesión. Pulse Enviar.",
			failedAll:
				"No se pudo enviar tras %{tries} intentos: el servidor tuvo un error. No se ha perdido nada de lo escrito; inténtelo más tarde.",
			logTitle: "Lo que recibió el servidor",
			logEmpty: "Nada todavía.",
			log: {
				stored: "%{name}: guardado (intento %{attempt})",
				repeat: "%{name}: repetición de un mensaje guardado, ignorada (intento %{attempt})",
				rejected: "%{name}: rechazado, el correo ya existe (422)",
				error: "%{name}: error del servidor, no se guardó nada (503, intento %{attempt})",
				limited: "%{name}: demasiadas peticiones (429)",
				expired: "%{name}: sin sesión iniciada (401)",
			},
		},
		how: {
			store:
				"Un store de botón para el botón de envío: `type: 'submit'` para que Intro en un campo envíe, y etiquetas para cada estado (`successLabel`, `errorLabel` …).",
			submit:
				"El manejador `@submit.prevent` del formulario comprueba los campos y luego llama a `send.run(task)`; `task` hace el envío y devuelve una promesa.",
			pending:
				"Mientras `task` se ejecuta, el botón está pendiente: indicador de progreso, etiqueta visible, clics e Intro ignorados. Bloquee los campos con `<fieldset disabled=send.pending>`; deje el botón fuera para que conserve el foco.",
			success:
				"Cuando `task` se resuelve, el botón muestra el éxito (verde, marca de verificación, `successLabel`) durante `successDuration` ms, 2000 por defecto, y vuelve a la normalidad.",
		},
		validation: {
			body: "Compruebe los campos antes de enviar, con `noValidate=yes` en el formulario para que sus mensajes sustituyan a los del navegador: ponga cada mensaje bajo su campo, marque el campo con `aria-invalid` y `aria-describedby`, lleve el foco al primero incorrecto y no llame a `run`. El servidor aún puede rechazar un campo («Rechaza el correo»): lance un error con `fields` (o llamado `ValidationError`) y `run` devuelve el botón a la normalidad en vez de mostrar «Error», para que el mensaje vaya al campo correspondiente. Borre el mensaje de un campo en cuanto se edite.",
		},
		errors: {
			body: "Si `task` lanza un error o su promesa se rechaza, el botón muestra el error durante `errorDuration` ms: rojo, un icono de alerta y `errorLabel`, y `run` pasa el error para que pueda decir qué falló (conserve lo escrito). Con `retries` primero lo vuelve a intentar, tras `retryDelay` ms y luego el doble cada vez, pero solo con errores que vale la pena repetir: fallos de red y respuestas 5xx, o cualquier error con `retryable: true`. Una petición rechazada (4xx) falla enseguida, porque volvería a fallar igual. «Falla una vez y luego responde» muestra un reintento que funciona; «Falla siempre», uno que se agota.",
		},
		timeout: {
			body: "`timeout` (ms) da a cada intento un plazo: pasado ese plazo, `run` deja de esperar y el botón muestra el error (un Error llamado `TimeoutError`). Antes, `slowAfter` y `slowLabel` dicen «Sigue enviando…», para que nadie recargue la página. `send.cancel()` detiene el envío a mano, para un botón Cancelar: el botón vuelve a la normalidad y `run` se rechaza con un `AbortError`. Ambos cancelan la `signal` que recibe `task`; pásela a `fetch` para que la petición también se detenga.",
		},
		duplicates: {
			body: "Una petición que agotó el tiempo puede haber llegado igualmente: en la demo, «Es demasiado lento» guarda el mensaje a los 10 segundos aunque el botón se rindió a los 6. Si después se pulsa Enviar otra vez, el servidor lo guardaría dos veces. Dé a cada mensaje una clave de idempotencia y envíela con cada petición (cabecera `Idempotency-Key`); `run` le pasa una a `task` (la misma en cada reintento) o toma la suya con `run(task, key: key)`. Conserve la clave hasta que el mensaje esté guardado y cree una nueva cuando el mensaje cambie; el servidor ignora una clave que ya guardó. Mire el registro: el segundo envío aparece como repetición, no como un segundo mensaje.",
		},
		offline: {
			body: "Cuando el navegador sabe que no hay conexión (`navigator.onLine` es false), `run` falla enseguida con un `OfflineError` en lugar de esperar a que se agote el tiempo, y el botón vuelve a la normalidad: nada se ha roto. Dígalo, conserve el mensaje y envíelo solo cuando llegue el evento `online`. «Simular que no hay conexión» en la demo hace lo mismo: desmárquelo y el mensaje en espera se envía.",
		},
		limits: {
			body: "Una respuesta 429 (demasiadas peticiones) suele indicar cuánto esperar (`Retry-After`). Lance un error con `retryAfter` (segundos) y el botón se bloquea y hace una cuenta atrás en `waitLabel` («Reintente en {seconds} s»). Un 401 (sesión caducada) no es un fallo del mensaje: dé al error `quiet: true` para que el botón no se ponga rojo, conserve lo escrito, deje que el usuario vuelva a iniciar sesión (aquí: «Iniciar sesión de nuevo») y envíe después.",
		},
		partial: {
			body: "A veces lo principal funcionó y otra cosa no: el mensaje se guardó, el correo de confirmación no. Resuelva `task` con `{ warning: … }` y el botón muestra la advertencia (amarillo, icono de alerta, `warningLabel`); `run` se resuelve con su resultado, así que diga qué no funcionó.",
		},
		leaving: {
			body: "Si la página se cierra con texto escrito o un envío en curso, pregunte antes: un listener de `beforeunload` que llame a `preventDefault()` hace que el navegador muestre su pregunta «¿Salir del sitio?». Si el propio formulario desaparece (otra página de la app), llame a `send.cancel()` en `unmount` para detener la petición; un botón con `action=` lo hace solo.",
		},
		code: {
			action:
				"Para un botón que no está en un formulario, `action=` hace lo mismo en una línea: `<Button action=(do(signal) await save(signal)) successLabel='Saved'> \"Save\"`. No ponga `action=` en un botón con `type='submit'`: el clic también enviaría el formulario, así que el trabajo se haría dos veces. En un formulario, use `type: 'submit'` y llame a `run` desde `@submit`, como arriba; el botón avisa durante el desarrollo si están los dos.",
		},
	},
	library: {
		loading: "Cargando…",
		pending: "en curso",
		selected: "seleccionados",
		ago: "atrás",
		close: "Cerrar",
		clear: "Quitar",
		rejected: "Ese tipo de archivo no va aquí",
		today: "Hoy",
		goToSelection: "Ir a la selección",
		previousMonth: "Mes anterior",
		nextMonth: "Mes siguiente",
		previousYear: "Año anterior",
		nextYear: "Año siguiente",
		skip: "Saltar",
	},
	why: {
		kb: "%{size} kB",
		toc: "En esta página",
		hero: {
			eyebrow: "Por qué simba + Imba",
			title: "Apps con la calidad de Spectrum y una fracción del código.",
			sub: "simba te da el diseño y la accesibilidad de Adobe Spectrum como componentes de Imba, cada uno con su propio store. Escribes menos que en React, envías menos que React + React Spectrum, y las partes difíciles de un botón (espera, tiempos límite, reintentos, avisos para lectores de pantalla) ya vienen hechas.",
			start: "Empezar",
			components: "Ver los componentes",
			note: "Cada número de esta página se midió el %{date} con `bun run why:numbers`; las fuentes están al final.",
		},
		sections: {
			reasons: "Tres razones para unirte a la manada",
			compare: "Lado a lado",
			demo: "Pruébalo",
			included: "Incluido",
			table: "Comparado",
			tradeoffs: "Desventajas, con honestidad",
			start: "Empezar",
			sources: "Fuentes",
			setup: "De cero a una app funcionando",
		},
		reasons: {
			less: {
				title: "Menos código",
				body: "Imba se compila a JavaScript normal, con marcado, lógica y estilos en una sola sintaxis con sangría: sin JSX, sin hooks, sin arrays de dependencias. Esa flexibilidad hace que crear lógica y componentes nuevos sea rápido: una etiqueta con su estado, sus eventos y sus estilos son unas pocas líneas en un archivo, así que hay menos líneas que la siguiente persona tiene que leer y entender. Cada componente de simba guarda sus datos en un store tipado que puedes cambiar desde cualquier parte, y el componente lo sigue.",
				proof:
					"Una app de contador completa con su servidor Express: %{imbaFiles} archivos y %{imbaLines} líneas en Imba, %{reactFiles} archivos y %{reactLines} líneas en React. Un botón de enviar que pasa de espera a hecho: %{simba} líneas con simba, %{rs} con React + React Spectrum.",
			},
			spectrum: {
				title: "Spectrum, incorporado",
				body: "Los componentes usan el propio CSS y los tokens de diseño de Adobe Spectrum, convertidos a Imba, así que se ven y se comportan como Spectrum en claro, oscuro y alto contraste. Los anillos de foco, las regiones en vivo y el movimiento reducido vienen incluidos, y axe revisa cada página de la documentación.",
				proof:
					"Esta página está hecha con el Button de simba y tokens de Spectrum. Cambia el tema en la cabecera o en la demo de abajo y todo lo sigue.",
			},
			light: {
				title: "Ligero donde importa",
				body: "Imba no tiene DOM virtual: compila los árboles de etiquetas a un DOM memoizado y solo toca lo que cambió. Su propio empaquetador conserva solo el runtime que usas: en la app de contador es más o menos lo mismo que Svelte, la mitad que Vue y una quinta parte que React; solo Solid envía menos. simba trae el CSS de Spectrum por componente, no la biblioteca entera.",
				proof:
					"La app de contador envía %{imbaSize} de JS con Imba y %{reactSize} con React (gzip). La app del botón de enviar descarga %{simbaSize} (JS + CSS) con simba y %{rsSize} con React + React Spectrum: un %{saved} % menos.",
			},
		},
		compare: {
			intro:
				"La misma función de las dos maneras: un botón de Spectrum que muestra un indicador mientras envía, luego «Enviado» con una marca o «Error» con una alerta, se rinde a los %{seconds} segundos y anuncia el resultado a los lectores de pantalla. Ambos archivos compilan y funcionan; son los que se midieron en esta página.",
			simba: "Imba + simba",
			react: "React + React Spectrum",
			lines: "%{count} líneas",
			note: "Para ser justos: el archivo de React es un componente que escribes una vez y luego reutilizas. El Button de simba ya lo trae, además de reintentos, un «Aún enviando…», límites de frecuencia, modo sin conexión y cancelar, y cada uno sería más código de React.",
		},
		demo: {
			intro:
				"El Button real, no una imagen. Elige qué hace el servidor de mentira, pulsa el botón y pruébalo en modo oscuro.",
			outcome: "El servidor",
			outcomes: {
				success: "Responde",
				error: "Falla",
				timeout: "Nunca responde (se rinde a los %{seconds} s)",
			},
			variant: "Variante",
			treatment: "Tratamiento",
			theme: "Tema",
			send: "Enviar",
			sending: "Enviando…",
			sent: "Enviado",
			failed: "Error",
			code: "Este botón en código",
		},
		included: {
			stores: {
				title: "Un store por componente",
				body: "Los datos de cada componente viven en un store de mobx-state-tree. Cámbialos con atributos, desde código o desde otro componente, y el componente lo sigue.",
			},
			states: {
				title: "Espera, éxito, error",
				body: "`action=` ejecuta tu función con el botón en espera y luego muestra el resultado. Reintentos, tiempos límite, «Aún enviando…», límites de frecuencia y cancelar son opciones, no código que escribes.",
			},
			a11y: {
				title: "Accesibilidad",
				body: "Los resultados se anuncian mediante regiones en vivo, el alto contraste y el movimiento reducido están resueltos, y axe revisa cada página y pestaña de la documentación.",
			},
			i18n: {
				title: "Documentación en 5 idiomas",
				body: "Esta documentación está en inglés, alemán, español, japonés y chino, con ajustes tipográficos para chino, japonés y coreano. Elige uno en la cabecera.",
			},
			playground: {
				title: "El playground",
				body: "Cada página de componente tiene una vista previa en vivo, sus opciones, un editor de código en ambos sentidos y los overrides `--mod-*` de Spectrum.",
			},
			types: {
				title: "Stores tipados",
				body: "`bun run types` escribe tipos de TypeScript para cada store, así los editores completan las opciones y detectan erratas.",
			},
			tests: {
				title: "Tests",
				body: "Tests unitarios, tests de extremo a extremo en Chromium, axe e instantáneas de color en claro, oscuro y Express detectan regresiones antes de publicarlas.",
			},
		},
		table: {
			caption:
				"Las tres primeras filas son nuestras mediciones de la misma app de contador con un servidor Express, construida con la herramienta de cada framework (`tools/why/setup`); el resto viene de la documentación de cada proyecto, enlazada en Fuentes.",
			what: "Qué",
			frameworks: {
				imba: "Imba + simba",
				react: "React",
				vue: "Vue",
				svelte: "Svelte",
				solid: "Solid",
			},
			rows: {
				files: "App de contador, archivos",
				lines: "App de contador, líneas",
				size: "App de contador, JS (gzip)",
				rendering: "Cómo se actualiza la página",
				styling: "Estilos",
				state: "Estado",
				learning: "Curva de aprendizaje",
				ecosystem: "Ecosistema",
			},
			cells: {
				imba: {
					rendering: "DOM memoizado, compilado; sin DOM virtual",
					styling: "`css` en las etiquetas, limitado al archivo o la etiqueta, con abreviaturas",
					state: "Campos normales; un store tipado por componente de simba",
					learning: "Sintaxis nueva, la semántica de JavaScript",
					ecosystem: "Pequeño; los paquetes de JavaScript normales funcionan",
				},
				react: {
					rendering: "Vuelve a renderizar los componentes y luego aplica los cambios al DOM",
					styling: "A tu elección: CSS modules, CSS-in-JS, Tailwind…",
					state: "Hooks; Redux, Zustand… para más",
					learning: "JSX es rápido; hooks, efectos y memoización llevan más",
					ecosystem: "El más grande",
				},
				vue: {
					rendering: "DOM virtual, optimizado por su compilador de plantillas",
					styling: "`<style>` con ámbito en componentes de un solo archivo",
					state: "Refs reactivas; Pinia",
					learning: "Suave; las plantillas son HTML",
					ecosystem: "Grande",
				},
				svelte: {
					rendering: "Compilado a actualizaciones directas del DOM",
					styling: "`<style>` con ámbito en los componentes",
					state: "Runas (`$state`) y stores",
					learning: "Suave; cercano a HTML",
					ecosystem: "Mediano y creciendo",
				},
				solid: {
					rendering: "Señales de grano fino; sin DOM virtual",
					styling: "A tu elección",
					state: "Señales y stores",
					learning: "JSX como React, pero los componentes se ejecutan una vez",
					ecosystem: "Pequeño",
				},
			},
		},
		tradeoffs: {
			intro: "simba es joven e Imba no es React. Esto es lo que te cuesta y lo que puedes hacer al respecto.",
			ecosystem: {
				title: "Un ecosistema y una comunidad más pequeños",
				body: "Menos tutoriales, menos respuestas en internet, menos gente que ya se topó con tu error.",
				fix: "Qué hacer: Imba se compila a JavaScript e importa cualquier paquete de npm que no necesite React (fechas, gráficos, validación). Ten a mano `COMPONENT_NOTES.md` y esta documentación, y pregunta a la comunidad de Imba en Discord.",
			},
			alpha: {
				title: "Imba 2 sigue en alfa",
				body: "Imba 2 se publica como versiones 2.0.0-alpha desde 2019; este repo usa %{version}. Una versión puede cambiar cosas.",
				fix: "Qué hacer: fija la versión exacta, como hace este repo, y actualiza a propósito. Los tests unitarios, de extremo a extremo, de axe y de instantáneas de color muestran qué cambió.",
			},
			hiring: {
				title: "Contratación",
				body: "Pocos desarrolladores tienen Imba en su currículum.",
				fix: "Qué hacer: contrata a desarrolladores de JavaScript. Imba mantiene la semántica de JavaScript; lo nuevo es la sintaxis y las etiquetas. Haced juntos el primer componente; la receta de `COMPONENT_NOTES.md` mantiene coherente cada uno nuevo.",
			},
			libraries: {
				title: "Menos componentes listos para usar",
				body: "simba tiene hoy %{count} componentes (Button, Icon, ProgressCircle). React tiene bibliotecas enteras de tablas de datos, selectores de fecha y editores de texto enriquecido.",
				fix: "Qué hacer: envuelve una biblioteca de JavaScript normal o un web component en una etiqueta, o añade un componente con `bun run new <name>`, que escribe la etiqueta, el store, los estilos, la documentación y la vista previa.",
			},
			react: {
				title: "Cuándo React sigue siendo mejor opción",
				body: "Elige React si compartes código con React Native, ya tienes una base de código grande en React, necesitas una biblioteca solo para React en el núcleo de tu app o quieres un framework como Next.js para renderizar en el servidor. simba encaja en apps web nuevas donde un equipo pequeño valora menos código y el diseño de Spectrum.",
			},
		},
		start: {
			intro:
				"simba está en GitHub Packages. Apunta el scope @illogikal hacia allí (la guía explica cómo), instálalo con su nombre simple y renderiza tu primer botón:",
			more: "La guía [Empezar](/get-started) explica el token del registro, el plugin de Bun, el tema y los iconos.",
		},
		sources: {
			measured:
				"Nuestros números: `bun run why:numbers` instala y construye cada configuración de `tools/why/setup` con la herramienta de su framework, y empaqueta los botones de enviar con Bun (minificados, build de producción); tamaños con gzip nivel 9; última vez el %{date}. El botón de enviar con simba se empaqueta con Bun, que aún incluye todo el runtime de Imba; el build propio de Imba sería más pequeño. Los iconos de simba se cargan como pequeños SVG cuando se muestran y no se cuentan. Los archivos de ejemplo están escritos de forma compacta y sin pasar por un formateador; Prettier alargaría los de React.",
			docs: "Esta documentación, con sus cinco idiomas, ocupa %{js} de JS y %{css} de CSS (gzip); el editor de código solo se carga en las páginas que lo usan.",
			links: {
				imbaRendering: "Imba: renderizado y el DOM memoizado",
				imbaCss: "Imba: estilos",
				imbaVersions: "Las versiones de Imba en npm",
				react: "React: renderizar y confirmar",
				vue: "Vue: mecanismo de renderizado",
				svelte: "Svelte: visión general",
				solid: "Solid: introducción a la reactividad",
				spectrum: "Sistema de diseño Adobe Spectrum",
				npmtrends: "Descargas de npm comparadas, en vivo (npm trends)",
				imbaFullStack: "Imba: apps full-stack con Express",
				vite: "Vite: primeros pasos",
				express: "Express",
			},
		},
		setup: {
			intro:
				"La app entera, servidor incluido: un contador de clics servido por Express, configurado como recomienda cada framework. Imba construye el servidor y el cliente con una sola herramienta; los demás usan Vite con el plugin del framework. Estos son todos los archivos que escribes, y todos compilan y funcionan.",
			compareWith: "Comparar con",
			summary: "%{files} archivos · %{lines} líneas · %{size} de JS",
			dev: "En desarrollo, `imba -w server.imba` ejecuta Express y reconstruye el cliente en un solo proceso. Con Vite ejecutas su servidor de desarrollo junto a Express, o añades el modo middleware de Vite al servidor, que es más código.",
		},
	},
	showcase: {
		title: "Showcase",
		description:
			"Pantallas completas hechas con componentes de simba: un inicio de sesión, un cliente de correo, un panel, un proceso de compra y más. Cada plantilla es una carpeta propia en src/showcase, con su propio store, para que puedas leerla y copiarla.",
		lines: {
			one: "Hecho en %{count} línea de código",
			other: "Hecho en %{count} líneas de código",
		},
		view: "Vista",
		views: {
			preview: "Vista previa",
			code: "Código",
		},
		sourceFiles: "Archivos",
		copy: "Copiar",
		copied: "Copiado",
		loading: "Cargando el código…",
		tabs: {
			login: "Inicio de sesión",
			mail: "Correo",
			dashboard: "Panel",
			cards: "Tarjetas",
			playground: "Playground",
			forms: "Formularios",
			music: "Música",
			checkout: "Compra",
			files: "Archivos",
			admin: "Tabla de usuarios",
			settings: "Ajustes",
		},
		login: {
			brandTitle: "Acme Studio",
			brandQuote:
				"«Esta biblioteca me ha ahorrado incontables horas de trabajo y me ha ayudado a entregar a mis clientes diseños impresionantes más rápido que nunca».",
			brandAuthor: "Sofia Davis",
			title: "Iniciar sesión",
			subtitle: "Escribe tu correo y tu contraseña para entrar en tu cuenta.",
			email: "Correo electrónico",
			emailPlaceholder: "nombre@example.com",
			password: "Contraseña",
			passwordHelp: "Al menos 8 caracteres.",
			remember: "Mantener la sesión iniciada",
			forgot: "¿Has olvidado la contraseña?",
			signIn: "Iniciar sesión",
			signedIn: "Sesión iniciada",
			noAccount: "¿No tienes cuenta?",
			signUp: "Regístrate",
			welcomeTitle: "Hola de nuevo",
			welcome: "Has iniciado sesión como %{email}.",
			signOut: "Cerrar sesión",
			errors: {
				emailEmpty: "Escribe tu dirección de correo.",
				emailInvalid: "Eso no parece una dirección de correo.",
				passwordShort: "La contraseña necesita al menos 8 caracteres.",
			},
		},
		mail: {
			panes: "Carpetas, mensajes y el mensaje abierto",
			account: "Cuenta",
			accounts: {
				work: "alicia@example.com",
				personal: "alicia.koch@example.net",
			},
			folders: {
				label: "Carpetas",
				inbox: "Recibidos",
				drafts: "Borradores",
				sent: "Enviados",
				junk: "Correo no deseado",
				trash: "Papelera",
				archive: "Archivo",
			},
			categories: {
				label: "Categorías",
				social: "Social",
				updates: "Novedades",
				forums: "Foros",
				shopping: "Compras",
				promotions: "Promociones",
			},
			show: "Mostrar",
			all: "Todos",
			unread: "No leídos",
			unreadCount: {
				one: "%{count} sin leer",
				other: "%{count} sin leer",
			},
			search: "Buscar en el correo",
			empty: "No hay mensajes aquí.",
			noneOpen: "Ningún mensaje abierto",
			noneOpenHint: "Elige un mensaje de la lista para leerlo.",
			replyTo: "Responder a: %{address}",
			replyLabel: "Responder a %{name}",
			mute: "Silenciar esta conversación",
			send: "Enviar",
			sent: "Enviado",
			actions: {
				label: "Mensaje",
				respond: "Responder",
				archive: "Archivar",
				junk: "Mover a no deseado",
				trash: "Mover a la papelera",
				snooze: "Posponer",
				reply: "Responder",
				forward: "Reenviar",
				unread: "Marcar como no leído",
			},
			tags: {
				meeting: "reunión",
				work: "trabajo",
				important: "importante",
				personal: "personal",
				budget: "presupuesto",
			},
			messages: {
				m1: {
					from: "William Smith",
					address: "williamsmith@example.com",
					subject: "Reunión mañana",
					body: "Hola, hagamos una reunión mañana para hablar del proyecto. He revisado los detalles y tengo algunas ideas que quiero compartir.",
					full: "Hola, hagamos una reunión mañana para hablar del proyecto. He revisado los detalles y tengo algunas ideas que quiero compartir. Es fundamental que nos pongamos de acuerdo en los próximos pasos para que el proyecto salga bien.\n\nTrae las preguntas o ideas que tengas. ¡Hasta mañana!\n\nUn saludo, William",
				},
				m2: {
					from: "Alice Smith",
					address: "alicesmith@example.com",
					subject: "Re: Estado del proyecto",
					body: "Gracias por la actualización del proyecto. ¡Tiene muy buena pinta! He leído el informe y el avance es impresionante.",
					full: "Gracias por la actualización del proyecto. ¡Tiene muy buena pinta! He leído el informe y el avance es impresionante. El equipo ha hecho un trabajo fantástico y agradezco el esfuerzo de todos.\n\nTengo algunas sugerencias pequeñas que incluyo en el documento adjunto. Lo comentamos en la próxima reunión.\n\n¡Seguid así!\n\nUn saludo, Alice",
				},
				m3: {
					from: "Bob Johnson",
					address: "bobjohnson@example.com",
					subject: "Planes para el fin de semana",
					body: "¿Tienes planes para el fin de semana? Estaba pensando en ir de excursión a la montaña. Hace tiempo que no hacemos nada al aire libre.",
					full: "¿Tienes planes para el fin de semana? Estaba pensando en ir de excursión a la montaña. Hace tiempo que no hacemos nada al aire libre.\n\nSi te apetece, avísame y organizamos los detalles. Será una buena forma de desconectar y disfrutar de la naturaleza.\n\n¡Espero tu respuesta!\n\nUn abrazo, Bob",
				},
				m4: {
					from: "Emily Davis",
					address: "emilydavis@example.com",
					subject: "Re: Pregunta sobre el presupuesto",
					body: "Tengo una pregunta sobre el presupuesto del próximo proyecto. Parece que hay una discrepancia en el reparto de recursos.",
					full: "Tengo una pregunta sobre el presupuesto del próximo proyecto. Parece que hay una discrepancia en el reparto de recursos.\n\nHe revisado el informe del presupuesto y he encontrado algunos puntos en los que podríamos ahorrar sin perjudicar la calidad del proyecto.\n\nAdjunto un análisis detallado. Lo hablamos en la próxima reunión.\n\nGracias, Emily",
				},
				m5: {
					from: "Michael Wilson",
					address: "michaelwilson@example.com",
					subject: "Anuncio importante",
					body: "Tengo un anuncio importante para la reunión de equipo. Se trata de un cambio de estrategia para el próximo lanzamiento.",
					full: "Tengo un anuncio importante para la reunión de equipo. Se trata de un cambio de estrategia para el próximo lanzamiento. Hemos recibido opiniones muy útiles de quienes probaron la beta y creo que es momento de hacer algunos ajustes.\n\nVuestra opinión y vuestro apoyo serán clave para que el lanzamiento salga bien. Por favor, no faltéis a la reunión.\n\nUn saludo, Michael",
				},
				m6: {
					from: "Sarah Brown",
					address: "sarahbrown@example.com",
					subject: "Re: Comentarios sobre la propuesta",
					body: "Gracias por tus comentarios sobre la propuesta. ¡Tiene muy buena pinta! Me alegra que te parezca prometedora.",
					full: "Gracias por tus comentarios sobre la propuesta. ¡Tiene muy buena pinta! Me alegra que te parezca prometedora.\n\nEl equipo ha trabajado a fondo en todos los puntos que señalaste y creo que ahora tenemos una base sólida para el proyecto.\n\nAdjunto la propuesta revisada. Dime si tienes más comentarios o sugerencias.\n\nUn saludo, Sarah",
				},
				m7: {
					from: "David Lee",
					address: "davidlee@example.com",
					subject: "Idea para un proyecto nuevo",
					body: "Tengo una idea de proyecto muy interesante que quiero comentarte. Consiste en ampliar nuestros servicios a un mercado de nicho.",
					full: "Tengo una idea de proyecto muy interesante que quiero comentarte. Consiste en ampliar nuestros servicios a un mercado de nicho que ha crecido mucho en los últimos meses.\n\nHe preparado una propuesta detallada con las ventajas posibles y el plan para llevarla a cabo. Busquemos un hueco para repasarla.\n\nUn saludo, David",
				},
				m8: {
					from: "Olivia Wilson",
					address: "oliviawilson@example.com",
					subject: "Planes de vacaciones",
					body: "Planeemos las vacaciones del mes que viene. ¿Qué te parece? Estaba pensando en un paraíso tropical.",
					full: "Planeemos las vacaciones del mes que viene. ¿Qué te parece? Estaba pensando en un paraíso tropical y he reunido algunos destinos posibles.\n\nCreo que nos toca desconectar y recargar pilas. Echa un vistazo a las opciones y dime cuáles te gustan. En cuanto decidamos, empezamos a reservar.\n\nUn beso, Olivia",
				},
			},
		},
		dashboard: {
			title: "Panel",
			team: "Equipo",
			teams: {
				acme: "Acme Inc.",
				monsters: "Monsters Ltd.",
			},
			nav: "Secciones",
			sections: {
				overview: "Resumen",
				customers: "Clientes",
				products: "Productos",
				settings: "Ajustes",
			},
			search: "Buscar",
			range: "Fechas",
			download: "Descargar",
			tabs: {
				overview: "Resumen",
				analytics: "Analítica",
				reports: "Informes",
				notifications: "Avisos",
			},
			kpi: {
				revenue: "Ingresos totales",
				revenueChange: "+20,1 % respecto al periodo anterior",
				subscriptions: "Suscripciones",
				subscriptionsChange: "+180,1 % respecto al periodo anterior",
				sales: "Ventas",
				salesChange: "+19 % respecto al periodo anterior",
				active: "Activos ahora",
				activeChange: "+201 desde la última hora",
			},
			chart: {
				title: "Ingresos a lo largo del tiempo",
				soon: "Aquí va un gráfico.",
				todo: "simba todavía no tiene un componente de gráficos; está en la lista de pendientes.",
			},
			recent: {
				title: "Ventas recientes",
				subtitle: {
					one: "Has hecho %{count} venta este mes.",
					other: "Has hecho %{count} ventas este mes.",
				},
			},
			people: {
				you: "Alicia Koch",
				olivia: "Olivia Martin",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				william: "William Kim",
				sofia: "Sofia Davis",
			},
			emails: {
				olivia: "olivia.martin@email.com",
				jackson: "jackson.lee@email.com",
				isabella: "isabella.nguyen@email.com",
				william: "will@email.com",
				sofia: "sofia.davis@email.com",
			},
			sources: {
				title: "De dónde llegaron las visitas",
				search: "Buscadores",
				direct: "Directo",
				social: "Redes sociales",
				email: "Correo",
			},
			reports: {
				title: "Informes",
				name: "Informe",
				period: "Periodo",
				size: "Tamaño",
				items: {
					monthly: "Ingresos mensuales",
					quarterly: "Resumen trimestral",
					churn: "Bajas de clientes",
					tax: "IVA",
				},
				periods: {
					monthly: "Noviembre",
					quarterly: "T3",
					churn: "Últimos 90 días",
					tax: "Este año",
				},
			},
			notes: {
				markRead: "Marcar como leído",
				done: "Leído",
				payout: {
					title: "Pago enviado",
					text: "12.340,00 $ van de camino a tu cuenta bancaria.",
				},
				refund: {
					title: "Reembolso solicitado",
					text: "Jackson Lee ha pedido el reembolso del pedido n.º 3021.",
				},
				failed: {
					title: "Pago fallido",
					text: "Se ha rechazado una tarjeta al renovar el plan Pro.",
				},
				signup: {
					title: "Nuevo registro",
					text: "Isabella Nguyen ha empezado una prueba gratuita.",
				},
			},
		},
		cards: {
			email: "Correo electrónico",
			emailPlaceholder: "m@example.com",
			password: "Contraseña",
			continue: "Continuar",
			cancel: "Cancelar",
			signup: {
				title: "Crear una cuenta",
				subtitle: "Escribe tu correo para crear tu cuenta.",
				github: "GitHub",
				google: "Google",
				or: "O sigue con",
				create: "Crear cuenta",
			},
			payment: {
				title: "Método de pago",
				subtitle: "Añade un método de pago nuevo a tu cuenta.",
				method: "Pagar con",
				card: "Tarjeta",
				paypal: "PayPal",
				apple: "Apple Pay",
				name: "Nombre en la tarjeta",
				number: "Número de tarjeta",
				month: "Mes",
				year: "Año",
				cvc: "CVC",
			},
			team: {
				title: "Miembros del equipo",
				subtitle: "Invita a tu equipo a colaborar.",
				role: "Rol",
			},
			roles: {
				owner: "Propietario",
				member: "Miembro",
				billing: "Facturación",
				viewer: "Lector",
			},
			share: {
				title: "Compartir este documento",
				subtitle: "Cualquiera con el enlace puede ver este documento.",
				link: "Enlace",
				copy: "Copiar enlace",
				copied: "Copiado",
				people: "Personas con acceso",
				access: "Acceso",
			},
			access: {
				edit: "Puede editar",
				view: "Puede ver",
			},
			people: {
				sofia: "Sofia Davis",
				jackson: "Jackson Lee",
				isabella: "Isabella Nguyen",
				olivia: "Olivia Martin",
			},
			emails: {
				sofia: "m@example.com",
				jackson: "p@example.com",
				isabella: "i@example.com",
				olivia: "o@example.com",
			},
			issue: {
				title: "Informar de un problema",
				subtitle: "¿En qué área tienes problemas?",
				area: "Área",
				level: "Gravedad",
				subject: "Asunto",
				subjectPlaceholder: "Necesito ayuda con…",
				description: "Descripción",
				descriptionPlaceholder: "Incluye toda la información que puedas.",
				submit: "Enviar",
				sent: "Enviado",
			},
			areas: {
				team: "Equipo",
				billing: "Facturación",
				account: "Cuenta",
				deployments: "Despliegues",
				support: "Soporte",
			},
			levels: {
				"1": "Gravedad 1 (la más alta)",
				"2": "Gravedad 2",
				"3": "Gravedad 3",
				"4": "Gravedad 4 (la más baja)",
			},
			cookies: {
				title: "Ajustes de cookies",
				subtitle: "Gestiona aquí tus ajustes de cookies.",
				save: "Guardar preferencias",
				necessary: {
					title: "Estrictamente necesarias",
					text: "Estas cookies son imprescindibles para usar el sitio web y sus funciones.",
				},
				functional: {
					title: "Cookies funcionales",
					text: "Estas cookies permiten que el sitio ofrezca funciones personalizadas.",
				},
				performance: {
					title: "Cookies de rendimiento",
					text: "Estas cookies ayudan a mejorar el rendimiento del sitio.",
				},
			},
			notify: {
				title: "Notificaciones",
				subtitle: "Elige sobre qué quieres recibir avisos.",
				everything: {
					title: "Todo",
					text: "Resumen por correo, menciones y toda la actividad.",
				},
				available: {
					title: "Disponible",
					text: "Solo menciones y comentarios.",
				},
				ignoring: {
					title: "Ignorar",
					text: "Desactiva todas las notificaciones.",
				},
			},
			repo: {
				title: "simba",
				subtitle: "Componentes de Spectrum para Imba, cada uno con un store que puedes manejar desde cualquier parte.",
				language: "Imba",
				stars: "estrellas",
				updated: "Actualizado en diciembre de 2026",
				star: "Dar estrella",
				starred: "Con estrella",
			},
		},
		playground: {
			title: "Playground",
			preset: "Plantilla",
			presetPlaceholder: "Cargar una plantilla…",
			save: "Guardar",
			viewCode: "Ver código",
			share: "Compartir",
			more: "Más",
			menu: {
				filters: "Preferencias del filtro de contenido",
				delete: "Eliminar plantilla",
			},
			instruction: "Instrucción",
			instructionPlaceholder: {
				insert: "¿Qué va en medio?",
				edit: "Corrige la gramática.",
			},
			text: "Tu texto",
			textPlaceholder: "Escribe un eslogan para una heladería.",
			submit: "Enviar",
			done: "Hecho",
			undo: "Deshacer la última ejecución",
			mode: "Modo",
			modes: {
				complete: "Completar",
				insert: "Insertar",
				edit: "Editar",
			},
			model: "Modelo",
			models: {
				large: "Grande",
				medium: "Mediano",
				small: "Pequeño",
				code: "Código",
			},
			settings: {
				temperature: {
					label: "Temperatura",
					help: "Los valores bajos hacen la salida más precisa y repetible; los altos, más variada.",
				},
				maxLength: {
					label: "Longitud máxima",
					help: "Cuántos tokens puede añadir una ejecución como mucho. Un token es unas tres cuartas partes de una palabra.",
				},
				topP: {
					label: "Top P",
					help: "Para la siguiente palabra solo se tienen en cuenta las más probables, hasta sumar esta proporción.",
				},
			},
			presetNames: {
				grammar: "Español correcto",
				tweet: "Clasificador de tuits",
				summary: "Resumir para un niño de primaria",
				translate: "Traducir al francés",
			},
			presets: {
				grammar: {
					text: "Ayer no fuistes al mercado.",
					instruction: "Corrige esto para que sea español correcto.",
				},
				tweet: {
					text: "Decide si el tono de un tuit es positivo, neutro o negativo.\n\nTuit: ¡Me encantó la nueva película de Batman!\nTono:",
					instruction: "Clasifica el tono.",
				},
				summary: {
					text: "Júpiter es el quinto planeta desde el Sol y el más grande del sistema solar.",
					instruction: "Resume esto para un niño de primaria.",
				},
				translate: {
					text: "¿Qué habitaciones tienen libres?",
					instruction: "Traduce esto al francés.",
				},
			},
			reply: {
				default:
					"Bolas de felicidad, cada día. Cada cucurucho se hace a mano, con fruta de la granja de al lado y nada que no sepas pronunciar.",
				grammar: "Ayer no fuiste al mercado.",
				tweet: "Positivo",
				summary:
					"Júpiter es el planeta más grande que tenemos cerca. ¡Es tan grande que dentro cabrían más de mil Tierras!",
				translate: "Quelles chambres avez-vous de disponibles ?",
			},
		},
		forms: {
			title: "Ajustes",
			subtitle: "Gestiona los ajustes de tu cuenta y tus preferencias de correo.",
			saved: "Guardado",
			profile: {
				title: "Perfil",
				subtitle: "Así te verán los demás en el sitio.",
				username: "Nombre de usuario",
				usernameHelp: "Tu nombre público. Puedes cambiarlo una vez cada 30 días.",
				email: "Correo electrónico",
				emailPlaceholder: "Elige una dirección verificada",
				emailHelp: "Puedes gestionar las direcciones verificadas en los ajustes de correo.",
				bio: "Biografía",
				bioPlaceholder: "Cuéntanos un poco sobre ti",
				urls: "URL",
				urlNumber: "URL %{number}",
				addUrl: "Añadir URL",
				save: "Actualizar perfil",
			},
			addresses: {
				m: "m@example.com",
				google: "m@google.com",
				support: "m@support.com",
			},
			account: {
				title: "Cuenta",
				subtitle: "Actualiza los ajustes de tu cuenta. Elige tu idioma y tu zona horaria.",
				name: "Nombre",
				birthday: "Fecha de nacimiento",
				birthdayHelp: "Tu fecha de nacimiento se usa para calcular tu edad.",
				language: "Idioma",
				save: "Actualizar cuenta",
			},
			languages: {
				en: "English",
				de: "Deutsch",
				es: "Español",
				ja: "日本語",
				zh: "中文",
			},
			appearance: {
				title: "Apariencia",
				subtitle: "Personaliza el aspecto de la aplicación. Cambia entre el tema claro y el oscuro.",
				font: "Tipo de letra",
				fontHelp: "El tipo de letra que quieres usar en el panel.",
				theme: "Tema",
				light: "Claro",
				dark: "Oscuro",
				save: "Actualizar preferencias",
			},
			fonts: {
				inter: "Inter",
				manrope: "Manrope",
				system: "Sistema",
			},
			notifications: {
				title: "Notificaciones",
				subtitle: "Configura cómo recibes las notificaciones.",
				notifyAbout: "Avisarme de…",
				notify: {
					all: "Todos los mensajes nuevos",
					mentions: "Mensajes directos y menciones",
					nothing: "Nada",
				},
				emails: "Notificaciones por correo",
				topics: {
					communication: {
						title: "Comunicación",
						text: "Recibe correos sobre la actividad de tu cuenta.",
					},
					marketing: {
						title: "Marketing",
						text: "Recibe correos sobre productos y funciones nuevos, y más.",
					},
					social: {
						title: "Social",
						text: "Recibe correos sobre solicitudes de amistad, seguidores y más.",
					},
					security: {
						title: "Seguridad",
						text: "Recibe correos sobre la actividad y la seguridad de tu cuenta.",
					},
				},
				mobile: "Usar ajustes distintos en mis dispositivos móviles",
				save: "Actualizar notificaciones",
			},
			display: {
				title: "Pantalla",
				subtitle: "Activa o desactiva elementos para decidir qué muestra la aplicación.",
				sidebar: "Elige los elementos que quieres ver en la barra lateral.",
				items: {
					recents: "Recientes",
					home: "Inicio",
					applications: "Aplicaciones",
					desktop: "Escritorio",
					downloads: "Descargas",
					documents: "Documentos",
				},
				save: "Actualizar pantalla",
			},
			errors: {
				usernameShort: "El nombre de usuario necesita al menos 2 caracteres.",
				usernameLong: "El nombre de usuario no puede tener más de 30 caracteres.",
				emailMissing: "Elige un correo para mostrar.",
				nameMissing: "Escribe tu nombre.",
				urlInvalid: "Escribe una URL válida.",
			},
		},
		music: {
			library: "Biblioteca",
			discover: "Descubrir",
			playlists: "Listas",
			pages: {
				listenNow: "Escuchar ahora",
				browse: "Explorar",
				radio: "Radio",
				playlists: "Listas",
				songs: "Canciones",
				madeForYou: "Hecho para ti",
				artists: "Artistas",
				albums: "Álbumes",
			},
			lists: {
				recentlyAdded: "Añadidas hace poco",
				recentlyPlayed: "Escuchadas hace poco",
				topSongs: "Canciones más escuchadas",
				topAlbums: "Álbumes más escuchados",
				topArtists: "Artistas más escuchados",
				discography: "Discografía de Logic",
				bedtime: "Para dormir",
				happy: "Buen humor",
			},
			tabsLabel: "Qué escuchar",
			tabs: {
				music: "Música",
				podcasts: "Pódcasts",
				live: "En directo",
			},
			add: "Añadir música",
			listenNow: "Escuchar ahora",
			topPicks: "Lo mejor para ti. Se actualiza cada día.",
			madeForYou: "Hecho para ti",
			personal: "Tus listas personales. Se actualizan cada día.",
			like: "Me gusta",
			player: "Sonando ahora",
			albums: {
				moonlit: {
					title: "Moonlit Serenade",
					artist: "Luna Melody",
				},
				echoes: {
					title: "Echoes of the Future",
					artist: "The Harmonic Shift",
				},
				neon: {
					title: "Neon Dreamscape",
					artist: "DJ Pulsewave",
				},
				rhythms: {
					title: "Rhythms of the Heart",
					artist: "Sylvia Keys",
				},
				whispers: {
					title: "Whispers in the Wind",
					artist: "Crimson Strings",
				},
				timeless: {
					title: "Timeless Journey",
					artist: "Echoes & Keys",
				},
			},
			mixes: {
				thinking: {
					title: "Thinking Components",
					artist: "Lofi Lounge",
				},
				focus: {
					title: "Functional Fury",
					artist: "The Stateful Band",
				},
				reading: {
					title: "React Rendezvous",
					artist: "Async Ensemble",
				},
				travel: {
					title: "Stateful Symphony",
					artist: "The Hooks Collective",
				},
				sleep: {
					title: "Async Awakenings",
					artist: "Promise Trio",
				},
				workout: {
					title: "The Art of Reusability",
					artist: "Modular Melodies",
				},
			},
		},
		checkout: {
			title: "Compra",
			steps: {
				cart: "Cesta",
				shipping: "Envío",
				payment: "Pago",
				review: "Revisión",
			},
			back: "Atrás",
			continue: "Continuar",
			products: {
				vinyl: {
					name: "Moonlit Serenade en vinilo",
					detail: "Luna Melody · prensado de 180 g",
				},
				headphones: {
					name: "Auriculares de estudio",
					detail: "Cerrados · cable incluido",
				},
				poster: {
					name: "Póster de la gira",
					detail: "A2 · firmado por el grupo",
				},
			},
			cart: {
				title: "Tu cesta",
				quantity: "Cantidad",
				remove: "Quitar de la cesta",
				empty: "Tu cesta está vacía",
				emptyHint: "Lo que añadas te esperará aquí.",
			},
			shipping: {
				title: "¿Adónde lo enviamos?",
				address: "Dirección de envío",
				delivery: "Envío",
				standard: "Estándar, de 3 a 5 días laborables",
				express: "Exprés, el siguiente día laborable",
			},
			payment: {
				title: "¿Cómo quieres pagar?",
				with: "Pagar con",
				iban: "Transferencia (IBAN)",
				card: "Tarjeta",
				holder: "Titular de la cuenta",
				ibanLabel: "IBAN",
				ibanPlaceholder: "ES91 2100 0418 4502 0005 1332",
				ibanHelp: "Se comprueba mientras escribes; los espacios son opcionales.",
				ibanErrors: {
					empty: "Escribe tu IBAN.",
					country: "El IBAN empieza por un código de país que este formulario no conoce.",
					length: "La longitud no es la de un IBAN de ese país.",
					shape: "Una parte de este IBAN no tiene la forma que usa su país.",
					checksum: "Los dígitos de control no coinciden: probablemente hay un carácter mal escrito.",
				},
				cardTitle: "Los datos de la tarjeta vienen después",
				cardText: "Los escribirás en la página de tu banco después de hacer el pedido.",
			},
			review: {
				title: "Revisa tu pedido",
				shipTo: "Enviar a",
				delivery: "Envío",
				payment: "Pago",
				place: "Hacer el pedido · %{total}",
				placed: "Pedido hecho",
			},
			summary: {
				title: "Resumen del pedido",
				items: {
					one: "%{count} artículo",
					other: "%{count} artículos",
				},
				shipping: "Envío",
				free: "Gratis",
				tax: "Impuestos",
				total: "Total",
				freeShipping: "Envío gratis",
				toGo: "faltan %{amount}",
				freeShippingDone: "Tu envío es gratis.",
			},
			done: {
				title: "Gracias por tu pedido",
				text: "El pedido %{number} está confirmado. Te escribiremos cuando salga.",
				again: "Empezar de nuevo",
			},
		},
		files: {
			where: "Dónde estás",
			root: "Archivos",
			search: "Buscar en esta carpeta",
			view: "Vista",
			views: {
				list: "Lista",
				grid: "Cuadrícula",
				columns: "Columnas",
			},
			contents: "Lo que hay en esta carpeta",
			folders: {
				label: "Carpetas",
				projects: "Proyectos",
				brand: "Marca",
				website: "Sitio web",
				photos: "Fotos",
				music: "Música",
				documents: "Documentos",
			},
			items: {
				one: "%{count} elemento",
				other: "%{count} elementos",
			},
			kind: "Tipo",
			kinds: {
				folder: "Carpeta",
				file: "Documento",
				image: "Imagen",
				sound: "Audio",
			},
			size: "Tamaño",
			changed: "Modificado",
			download: "Descargar",
			share: "Compartir",
			nothingPicked: "Nada seleccionado",
			nothingPickedHint: "Elige un archivo para ver qué es.",
			empty: "Aquí no hay nada",
			emptyHint: "La carpeta está vacía o nada coincide con la búsqueda.",
			drop: "Suelta los archivos aquí",
			dropHint: "O pulsa para elegirlos. Se añaden a la carpeta en la que estás.",
		},
		admin: {
			title: "Usuarios",
			subtitle: {
				one: "%{count} persona tiene acceso a este espacio de trabajo.",
				other: "%{count} personas tienen acceso a este espacio de trabajo.",
			},
			invite: "Invitar a personas",
			search: "Buscar",
			searchPlaceholder: "Nombre o correo",
			filterRoles: "Rol",
			filterStatus: "Estado",
			columns: {
				email: "Correo",
				name: "Nombre",
				role: "Rol",
				status: "Estado",
				seen: "Última vez",
			},
			roles: {
				admin: "Administrador",
				editor: "Editor",
				viewer: "Lector",
			},
			statuses: {
				active: "Activo",
				invited: "Invitado",
				suspended: "Suspendido",
			},
			online: "Conectado ahora",
			showing: "%{from}–%{to} de %{count}",
			pages: "Páginas",
			empty: "Nadie coincide",
			emptyHint: "Prueba con otro nombre o quita los filtros.",
			bulk: "Con las personas marcadas",
			selected: {
				one: "%{count} seleccionada",
				other: "%{count} seleccionadas",
			},
			setRole: "Cambiar rol",
			suspend: "Suspender",
			activate: "Activar",
			remove: "Quitar",
			people: {
				"olivia-martin": "Olivia Martin",
				"jackson-lee": "Jackson Lee",
				"isabella-nguyen": "Isabella Nguyen",
				"william-kim": "William Kim",
				"sofia-davis": "Sofia Davis",
				"liam-chen": "Liam Chen",
				"emma-garcia": "Emma Garcia",
				"noah-patel": "Noah Patel",
				"ava-rossi": "Ava Rossi",
				"lucas-muller": "Lucas Müller",
				"mia-tanaka": "Mia Tanaka",
				"ethan-novak": "Ethan Novak",
				"amelia-silva": "Amelia Silva",
				"james-okafor": "James Okafor",
				"harper-jensen": "Harper Jensen",
				"henry-dubois": "Henry Dubois",
				"ella-kowalski": "Ella Kowalski",
				"leo-moreau": "Léo Moreau",
			},
		},
		settings: {
			title: "Espacio de trabajo",
			save: "Guardar cambios",
			saved: "Guardado",
			general: {
				title: "General",
				subtitle: "El nombre del espacio de trabajo y la zona horaria de sus fechas.",
				name: "Nombre del espacio de trabajo",
				namePlaceholder: "Acme Studio",
				timezone: "Zona horaria",
			},
			appearance: {
				title: "Apariencia",
				subtitle: "Cómo ven el espacio de trabajo todos los que están en él. La vista previa sigue tus cambios.",
				accent: "Color de acento",
				accentHelp: "Los botones, los enlaces y el elemento elegido de una lista se dibujan en este color.",
				font: "Tipo de letra",
				fontHelp:
					"La familia en la que se compone el texto. Elige un token de diseño o escribe cualquier pila de fuentes CSS.",
				spacing: "Espaciado",
				spacingHelp: "El espacio entre las cosas de una página. Más da calma; menos cabe más en pantalla.",
				radius: "Radio de las esquinas",
				radiusHelp: "Lo redondeadas que son las esquinas de tarjetas y botones, en píxeles.",
				compact: "Diseño compacto",
				motion: "Reducir el movimiento",
				preview: "Vista previa",
				reset: "Volver a los valores por defecto",
				sampleName: "Sofia Davis",
				sampleRole: "Responsable de diseño",
				sampleText: "La campaña de primavera está lista para revisar. ¿Le echas un vistazo antes del viernes?",
				sampleAction: "Revisar",
				sampleSecondary: "Luego",
			},
			notifications: {
				title: "Notificaciones",
				subtitle: "Sobre qué te avisa el espacio de trabajo, y cuándo.",
				channels: {
					email: "Avisarme por correo de la actividad",
					push: "Notificaciones push en este dispositivo",
					digest: "Un resumen semanal",
					mentions: "Avisarme cuando alguien me mencione",
				},
				quiet: "Horas de silencio",
				hours: "Enviar notificaciones entre",
				hoursText: "Fuera de %{from}:00–%{to}:00 esperan hasta la mañana.",
			},
		},
	},
};

export default es;
