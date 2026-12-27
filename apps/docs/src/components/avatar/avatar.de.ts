// <avatar> in de. Keys follow avatar.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Avatar",
	description:
		"Ein Avatar zeigt, wer jemand ist: das Bild oder die Initialen, wenn es kein Bild gibt. Ein Statuspunkt kann zeigen, ob die Person da ist – und der Status wird auch vorgelesen.",
	props: {
		name: {
			description: "Die Person. Dient als Initialen, wenn kein Bild da ist, und als zugänglicher Name des Avatars.",
		},
		src: {
			description:
				"Das Bild. Ohne Bild werden die Initialen von `name` gezeichnet, in einer aus dem Namen abgeleiteten Farbe – dieselbe Person bekommt überall dieselbe Farbe.",
			placeholder: "z. B. /people/ada.jpg",
		},
		size: {
			description: "Größe des Avatars.",
		},
		status: {
			description:
				"Ein Anwesenheitspunkt. Er steht auch im zugänglichen Namen, denn ein farbiger Punkt allein sagt niemandem etwas, der ihn nicht sieht.",
		},
		href: {
			description: "Macht den Avatar zu einem Link auf diese Adresse.",
			placeholder: "z. B. /people/ada",
		},
		disabled: {
			description: "Dimmt den Avatar und entfernt den Link.",
		},
	},
	presets: {
		initials: "Initialen",
		picture: "Bild",
		online: "Online",
		busy: "Beschäftigt",
		link: "Als Link",
		pictureLink: "Bild als Link",
		small: "Klein",
		disabled: "Deaktiviert",
	},
};
