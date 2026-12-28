import { AUDIO_PLAYER_SIZES } from "simba/audio-player";
import { defineDocs, enumOptions } from "../../docs/spec";

export const audioPlayerDocs = defineDocs({
	id: "audio-player",
	tag: "AudioPlayer",
	importFrom: "simba/audio-player",
	presets: [
		{ id: "default", values: {} },
		{ id: "labelled", values: { label: "Interview, take 1", download: true } },
		{ id: "large", values: { size: "L", label: "Interview, take 1" } },
		{ id: "waveform", values: { label: "Interview, take 1", waveform: true } },
		{ id: "disabled", values: { disabled: true } },
	],
	props: {
		src: {
			type: "string",
			default: "",
			example: "",
			// a sound of the reader's own, dropped on the Options panel
			file: "audio/*",
			group: "content",
		},
		label: {
			type: "string",
			default: "",
			example: "Interview, take 1",
			group: "content",
		},
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(AUDIO_PLAYER_SIZES),
		},
		download: {
			type: "boolean",
			default: false,
			group: "content",
		},
		waveform: {
			type: "boolean",
			default: false,
			group: "appearance",
		},
		loop: {
			type: "boolean",
			default: false,
			group: "state",
		},
		autoplay: {
			type: "boolean",
			default: false,
			group: "state",
		},
		disabled: {
			type: "boolean",
			default: false,
			group: "state",
		},
		playing: {
			type: "boolean",
			default: false,
			group: "state",
		},
		muted: {
			type: "boolean",
			default: false,
			group: "state",
		},
		volume: {
			type: "number",
			default: 1,
			group: "state",
		},
		rate: {
			type: "number",
			default: 1,
			group: "state",
		},
	},
	slots: [],
});
