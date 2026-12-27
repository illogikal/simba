// The words the docs site shows for <carousel>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Carousel",
	description: "A strip of slides with one of them in view, moved by pressing, swiping or a timer.",
	props: {
		index: {
			description: "Which slide is in view, counted from 0.",
		},
		count: {
			description: "How many slides there are. The carousel counts its own children.",
		},
		perView: {
			description:
				"How many slides are in view at once. More than one makes it a shelf that scrolls a slide at a time.",
		},
		autoplay: {
			description:
				"Move on by itself. The timer stops while the pointer is over it, while the keyboard is in it, and while the tab is in the background — and never starts for a reader who has asked for less motion.",
		},
		interval: {
			description: "How long each slide is left up, in milliseconds.",
		},
		motion: {
			description:
				"How the carousel moves when it moves itself. Stepping holds each slide still and then moves to the next; continuous never stops, drifting the strip past at a steady pace, the way a row of logos does.",
		},
		speed: {
			description:
				"How long one slide's worth of movement takes. 0 leaves a step to the browser's own smooth scrolling; any other number is how long the move takes, so a bigger number is slower.",
		},
		loop: {
			description: "Going past the end comes back to the beginning.",
		},
		arrows: {
			description: "The chevrons either side.",
		},
		dots: {
			description: "The row of dots underneath.",
		},
		label: {
			description: "What the carousel is for, for a reader meeting it on its own.",
		},
		previousLabel: {
			description: "What the chevron back is called.",
		},
		nextLabel: {
			description: "What the chevron on is called.",
		},
	},
	presets: {
		default: "Default",
		shelf: "Three at a time",
		autoplay: "Moving by itself",
		drifting: "Drifting past",
		slowStep: "A slower step",
		bare: "Without chevrons",
	},
	slots: {
		default: "The slides.",
	},
	events: {
		change: "A different slide came into view, by press, swipe or timer. The detail carries which.",
	},
	demo: {
		slide: "slide",
	},
};
