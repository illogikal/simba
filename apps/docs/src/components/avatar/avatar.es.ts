// <avatar> in es. Keys follow avatar.en.ts; tools/docs-registry.ts assembles them.
export default {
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
};
