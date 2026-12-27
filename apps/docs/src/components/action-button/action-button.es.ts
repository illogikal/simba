// <action-button> in es. Keys follow action-button.en.ts; tools/docs-registry.ts assembles them.
export default {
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
		quiet: {
			description: "Quita el fondo hasta que se pasa por encima del botón.",
		},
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
};
