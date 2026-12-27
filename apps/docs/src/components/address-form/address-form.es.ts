// <address-form> in es. Keys follow address-form.en.ts; tools/docs-registry.ts assembles them.
export default {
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
			description: "Limitar el conjunto a estos. Ni esto ni `exceptCountries` pueden añadir un país que nunca estuvo.",
		},
		countryNote: {
			description:
				"Dónde decir qué países acepta el formulario: `field` bajo el selector de país, `form` bajo todo el formulario, vacío para ninguno.",
		},
		except: {
			description: "Campos a omitir, separados por comas.",
		},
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
		labels: {
			description: "Sustituir etiquetas por campo, misma forma: `postalCode=Código postal`.",
		},
		autocompleteSection: {
			description: "La sección de autorrelleno, para una página con dirección de envío y de facturación.",
		},
		submitted: {
			description:
				"Se activa al intentar enviar: desde entonces se muestran todos los errores, se haya visitado el campo o no.",
		},
		touched: {
			description: "Qué campos se han abandonado, para que un error espere hasta entonces.",
		},
		country: {
			description: "Qué disposición de país usar, como código ISO. Cambiarlo redibuja el formulario.",
		},
		helpText: {
			description: "Una indicación bajo todo el formulario.",
		},
		errorText: {
			description: "Qué decir cuando el formulario está mal. Sustituye la indicación en lugar de apilarse debajo.",
		},
		label: {
			description: "El título sobre el formulario.",
		},
		short: {
			description: "Solo lo que necesita un envío: se quita la línea de empresa.",
		},
		hideCountry: {
			description: "Oculta la fila del país, para un formulario que ya sabe adónde envía.",
		},
		size: {
			description: "El tamaño de los campos.",
		},
		required: {
			description: "Marca como obligatorio cada campo que dibuja.",
		},
		disabled: {
			description: "Atenúa el formulario y deja de aceptar entradas.",
		},
		readOnly: {
			description: "Muestra lo que contiene sin dejar cambiarlo.",
		},
		validation: {
			description: "Si los campos se dibujan neutros, válidos o inválidos.",
		},
		givenName: {
			description: "Nombre.",
		},
		familyName: {
			description: "Apellido.",
		},
		firstFamilyName: {
			description: "Primer apellido, en países que piden dos.",
		},
		secondFamilyName: {
			description: "Segundo apellido, en países que piden dos.",
		},
		companyName: {
			description: "Empresa, donde la disposición del país tiene una línea para ello.",
		},
		address1: {
			description: "Calle y número.",
		},
		address2: {
			description: "Piso, puerta o planta.",
		},
		addressNum: {
			description: "Número del edificio, donde se pide aparte.",
		},
		city: {
			description: "Ciudad o población.",
		},
		postalCode: {
			description: "Código postal. No se dibuja en los países que no lo tienen.",
		},
		state: {
			description: "Estado, donde el país lo llama así.",
		},
		region: {
			description: "Región, donde el país la llama así.",
		},
		province: {
			description: "Provincia, donde el país la llama así.",
		},
		prefecture: {
			description: "Prefectura, como la llama Japón.",
		},
		republic: {
			description: "República, como la llama Rusia.",
		},
		do: {
			description: "Provincia, como la llama Corea.",
		},
		si: {
			description: "Ciudad, como la llama Corea.",
		},
		gu: {
			description: "Distrito, como lo llama Corea.",
		},
		dong: {
			description: "Barrio, como lo llama Corea.",
		},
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
};
