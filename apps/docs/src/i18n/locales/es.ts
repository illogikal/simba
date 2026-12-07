/**
 * Español. Traducido de locales/en.ts; mismas claves y marcadores `%{…}` (ver ese archivo
 * y ../index.ts). `one`/`other` son formas de plural; `code` y [link](/path) los renderiza
 * docs/rich.imba y se mantienen igual.
 */
import type { Messages } from "../index";

const es: Messages = {
	guides: {
		getStarted: "Primeros pasos",
		preview: "Vista previa de componentes",
		variables: "Variables CSS",
		colors: "Estudio de color",
	},
	app: {
		pageTitle: "%{name} · imba-spectrum-next",
		components: "Componentes",
		guides: "Guías",
		siteNav: "Sitio",
		home: {
			description:
				"Componentes de Imba con el estilo de Adobe Spectrum. Cada componente consta de tres archivos Imba: la etiqueta, el CSS de Spectrum copiado a Imba (.styles.imba) y un store de mobx-state-tree con todos sus datos (.store.imba). Su página aquí tiene una vista previa en vivo, opciones, un editor de código bidireccional, la API y las anulaciones --mod-* de Spectrum.",
			useComponent: "Usar un componente",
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
	},
	docs: {
		coerce: {
			boolean: "se esperaba sí o no",
			number: "se esperaba un número",
			enum: "se esperaba uno de %{values}",
			text: "se esperaba texto",
		},
		groups: {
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
			negative: "Negativo",
			fill: "Relleno",
			outline: "Contorno",
			none: "Ninguno",
			white: "Blanco",
			black: "Negro",
		},
	},
	components: {
		button: {
			name: "Botón",
			description:
				"Los botones permiten a las personas realizar una acción o navegar. Use un botón de acento para la acción más importante de una vista, y botones primarios o secundarios para el resto.",
			props: {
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
				staticColor: {
					description:
						"Colores blancos o negros fijos para botones sobre imágenes o fondos de color, en cualquier tema. Úselo con la variante primaria o secundaria (acento solo admite relleno).",
				},
				noWrap: {
					description: "Mantener la etiqueta en una línea y truncarla con puntos suspensivos.",
				},
				disabled: {
					description: "No interactivo. Los clics nunca llegan a sus controladores.",
				},
				pending: {
					description:
						"Muestra un círculo de progreso en lugar del contenido. El botón sigue siendo enfocable pero ignora los clics.",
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
					description: "Tipo de botón nativo, para botones dentro de formularios.",
				},
				pendingLabel: {
					description:
						"Palabra que se lee después de la etiqueta mientras está pendiente («Save pending»). Ajústela para traducirla.",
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
				saving: "Guardando…",
				overAnImage: "Sobre una imagen",
				link: "Enlace",
			},
		},
		icon: {
			name: "Icono",
			description:
				"Un icono de flujo de trabajo de Spectrum por nombre, dibujado en el color de texto actual. Dele una etiqueta cuando tenga significado por sí solo; déjela vacía cuando el texto adyacente ya diga lo mismo.",
			props: {
				name: {
					description:
						"Nombre del icono de flujo de trabajo (`Edit`, `Delete`, `Star` …). El campo Iconos sugiere todos los nombres disponibles.",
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
						"Reflejar el icono en páginas de derecha a izquierda (para flechas y otros iconos dependientes de la dirección).",
				},
			},
			presets: {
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
				size: {
					description: "Tamaño del círculo.",
				},
				staticWhite: {
					description: "Blanco, para usar sobre imágenes o fondos de color.",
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
				default: "Predeterminado",
				loadingIndeterminate: "Cargando (indeterminado)",
				almostDone: "Casi listo",
				overAnImage: "Sobre una imagen",
			},
		},
	},
	preview: {
		hideCode: "Ocultar código",
		code: "Código",
		presets: "Preajustes de %{name}",
		description:
			"Todos los componentes de imba-spectrum-next. Cambie de preajuste para ver sus variantes, abra el código para copiarlo, o vaya a la página de un componente para ver todas las opciones. El selector de tema de arriba también se aplica aquí.",
	},
	codeBlock: {
		copied: "Copiado",
		copy: "Copiar",
	},
	mods: {
		help: "Spectrum lee estas propiedades personalizadas antes de sus propios tokens. Establézcalas en la etiqueta (como abajo) o en cualquier antecesor para re-estilizar sin anular los selectores de Spectrum.",
		filter: "Filtrar, p. ej. radius",
		property: "Propiedad personalizada",
		current: "Valor actual",
		override: "Anular",
		value: "valor",
		overrideName: "Anular %{name}",
		none: "Ninguna propiedad personalizada coincide.",
	},
	iconPicker: {
		none: "Ningún icono coincide",
		loading: "Cargando iconos…",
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
				"El paquete está en GitHub Packages como `@illogikal/imba-spectrum-next`. Apunte el ámbito `@illogikal` al registro de GitHub, con un token de GitHub que pueda leer paquetes (`read:packages`) en `GITHUB_TOKEN`:",
			manager: "Gestor de paquetes",
			alias: "Luego instálelo bajo su nombre simple, para que cada importación sea `imba-spectrum-next/…`:",
		},
		compile: {
			browser:
				"El paquete distribuye código fuente de Imba, no JavaScript compilado, así que su compilación también compila los archivos .imba dentro de `node_modules/imba-spectrum-next`. El paquete incluye el plugin de Bun que lo hace (`imba-spectrum-next/bun-plugin`); úselo para la compilación del navegador:",
			preload:
				"El código que Bun ejecuta directamente (un servidor, pruebas) también necesita el plugin, desde un archivo de precarga listado en `bunfig.toml` (`preload = ['./preload.ts']`):",
		},
		theme: {
			apply:
				"Importar el paquete trae los tokens de Spectrum. `theme.apply!` coloca las clases de color, escala y dirección en <html> y las mantiene sincronizadas con el store del tema (guardado en localStorage).",
			manual: "Sin `theme.apply!`, coloque las clases en <html> usted mismo:",
		},
		icons: {
			serve:
				"Los iconos son iconos de flujo de trabajo de Spectrum, cargados por nombre desde `/icons/<Name>.svg`. Sírvalos desde el paquete (el servidor de documentación hace lo mismo), o indique a los componentes otra ubicación con `setIconBaseUrl(url)`.",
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
	variables: {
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
		unexpected: '"%{char}" inesperado',
		unclosedTag: "A <%{tag}> le falta su > de cierre",
		noContent: "<%{tag}> no acepta contenido de texto",
		unclosedContent: "Cadena sin cerrar después de >",
		contentString: "El contenido después de > debe ser una cadena entre comillas",
	},
};

export default es;
