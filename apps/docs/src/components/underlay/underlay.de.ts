// <underlay> in de. Keys follow underlay.en.ts; tools/docs-registry.ts assembles them.
export default {
	name: "Unterlage",
	description:
		"Die abgedunkelte Schicht hinter einem Overlay, das eine Seite selbst baut. Modal, Dialog und Drawer nutzen stattdessen den Hintergrund des Browsers.",
	props: {
		open: {
			description: "Ob sie angezeigt wird. Sie blendet ein und aus und nimmt nur offen Klicks an.",
		},
		contained: {
			description: "Dunkelt das positionierte Elternelement ab statt des ganzen Fensters.",
		},
	},
	presets: {
		default: "Offen",
		shut: "Geschlossen",
	},
	events: {
		press: "Sie wurde gedrückt – so schließt eine Seite das Overlay darüber.",
	},
	demo: {
		text: "Das Feld unter der Unterlage. Drücken Sie auf den abgedunkelten Bereich, um sie zu schließen.",
	},
};
