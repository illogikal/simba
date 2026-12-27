// The playground Showcase template in es. Keys follow playground.en.ts.
export default {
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
};
