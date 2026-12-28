// The words the docs site shows for <audio-player>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Audio player",
	description:
		"Plays a sound, with the controls to work it: play and pause, a scrubber, a clock, how loud and how fast.",
	props: {
		src: {
			description:
				"The sound to play. Anything an audio element can load: a file, a stream, a data URI. Or drop a sound of your own on the box under the field: it plays on this page only, and isn't uploaded or kept.",
		},
		label: {
			description: "What is playing, shown above the controls. Left out when there is nothing to say.",
		},
		size: {
			description: "Size of the player and its type.",
		},
		download: {
			description: "Offers the sound as a download, beside the other controls.",
		},
		loop: {
			description: "Starts again at the end.",
		},
		autoplay: {
			description: "Starts as soon as the sound can play. A browser only allows this while muted.",
		},
		disabled: {
			description: "The controls are there but cannot be worked.",
		},
		playing: {
			description: "Whether the sound is playing. Working the play button comes back here.",
		},
		muted: {
			description: "Whether the sound is silenced. The volume it would play at is kept.",
		},
		volume: {
			description: "How loud, from 0 to 1.",
		},
		rate: {
			description: "How fast it plays. 1 is as recorded.",
		},
		waveform: {
			description:
				"Draw the sound's waveform over the scrubber, with the part already played in the accent color. A press on it seeks. The sound must be one the page may fetch (its own site, or one that allows it).",
		},
	},
	presets: {
		default: "Default",
		labelled: "Labelled",
		large: "Large",
		disabled: "Disabled",
		waveform: "With its waveform",
	},
};
