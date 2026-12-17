import { defineDocs } from "../../docs/spec";

export const countdownDocs = defineDocs({
	id: "countdown",
	tag: "Countdown",
	importFrom: "simba/countdown",
	props: {
		to: { type: "string", default: "", example: "2027-01-01T00:00:00Z", group: "content" },
		units: { type: "string", default: "days,hours,minutes,seconds", group: "content" },
		now: { type: "number", default: 0, group: "state", hidden: true },
		interval: { type: "number", default: 1000, min: 16, max: 60000, step: 100, group: "state" },
		countUp: { type: "boolean", default: false, group: "state" },
		agoWord: { type: "string", default: "ago", group: "content", hidden: true },
		pad: { type: "boolean", default: false, group: "appearance" },
		labels: { type: "boolean", default: true, group: "appearance" },
		locale: { type: "string", default: "", group: "appearance" },
		running: { type: "boolean", default: true, group: "state" },
	},
	events: ["finish"],
	presets: [
		{ id: "default", values: { to: "2027-01-01T00:00:00Z" } },
		{ id: "short", values: { to: "2027-01-01T00:00:00Z", units: "hours,minutes,seconds", pad: true } },
		{ id: "long", values: { to: "2029-06-01T00:00:00Z", units: "years,months,days" } },
		{ id: "bare", values: { to: "2027-01-01T00:00:00Z", labels: false, pad: true, units: "hours,minutes,seconds" } },
	],
	mods: [],
});
