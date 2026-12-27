// <button> in es. Keys follow button.en.ts; tools/docs-registry.ts assembles them.
export default {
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
};
