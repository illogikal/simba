// <split-view> in es. Keys follow split-view.en.ts; tools/docs-registry.ts assembles them.
export default {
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
		split: {
			description: "Cuánto espacio ocupa el primer panel, en porcentaje.",
		},
		min: {
			description: "Lo mínimo que se le puede dar al primer panel.",
		},
		max: {
			description: "Lo máximo que se le puede dar al primer panel.",
		},
		vertical: {
			description: "Un panel encima del otro en vez de uno al lado del otro.",
		},
		resizable: {
			description: "La barra se puede arrastrar. Desactivado, es solo una línea entre los paneles.",
		},
		collapsible: {
			description:
				"El panel de cualquiera de los dos lados de la barra se puede plegar del todo, arrastrando la barra más allá de su mínimo o pulsando Intro sobre ella. Plegar es cosa de dos paneles: tres o cuatro cambian de tamaño pero ninguno se pliega.",
		},
		collapsed: {
			description: "Hay un panel plegado.",
		},
		collapsedSide: {
			description: "Qué panel está plegado: el de antes de la barra o el de después.",
		},
		sizes: {
			description:
				"Un porcentaje por panel, para tres o cuatro de ellos. Vacío, se reparten el espacio por igual; con dos paneles vale la división.",
		},
		gripper: {
			description: "La barra se dibuja con un asidero, para que se lea como algo que agarrar.",
		},
		panes: {
			description: "Cuántos paneles muestra esta demo. La vista en sí cuenta los hijos que recibe.",
		},
		label: {
			description: "Cómo se llama la barra para un lector de pantalla.",
		},
		step: {
			description: "Cuánto mueve la barra una tecla de flecha.",
		},
		disabled: {
			description: "La barra no se puede mover.",
		},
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
};
