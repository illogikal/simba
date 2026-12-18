import { defineDocs } from "../../docs/spec";

export const tourDocs = defineDocs({
	id: "tour",
	tag: "Tour",
	importFrom: "simba/tour",
	props: {
		// A list of objects, which the playground cannot edit: the preview supplies the steps
		// and a page passes its own.
		steps: { type: "list", default: [], group: "content", hidden: true },
		index: { type: "number", default: 0, group: "state" },
		open: { type: "boolean", default: false, group: "state" },
		overlay: { type: "boolean", default: true, group: "appearance" },
		spotlightPadding: { type: "number", default: 8, group: "appearance" },
		dismissOnEscape: { type: "boolean", default: true, group: "behaviour" },
		backLabel: { type: "string", default: "Back", group: "content" },
		nextLabel: { type: "string", default: "Next", group: "content" },
		doneLabel: { type: "string", default: "Done", group: "content" },
		skipLabel: { type: "string", default: "Skip", group: "content" },
		skippable: { type: "boolean", default: true, group: "behaviour" },
	},
	presets: [
		{ id: "default", values: {} },
		{ id: "noOverlay", values: { overlay: false } },
		{ id: "wideSpotlight", values: { spotlightPadding: 20 } },
		{ id: "noSkip", values: { skippable: false } },
	],
	events: ["start", "step", "end"],
	slots: ["default"],
	sample: {
		imports: ["import { Button } from 'simba/button'"],
		children: ['"…"  # what a step says, when the step itself carries no words'],
	},
	// A tour is a thing a page sets up and then starts, so the sample shows that much: the
	// stops, something to start it with, and where the page hears about each step. Without it
	// the code window would show `<Tour store=tour>` and nothing about what it does.
	binding: {
		code: [
			"# the stops: a selector for what each one is about, and what it says there",
			"tour.setSteps([",
			"\t{ target: '#filters', title: 'Filters', content: 'Narrow a long list down.' }",
			"\t{ target: '#save', title: 'Saving', content: 'Keep a search you will want again.' }",
			"\t# a stop with no target is shown in the middle of the window",
			"\t{ title: 'That is everything', content: 'Have a look around.' }",
			"])",
			"",
			"def moved detail",
			"\t# detail.index, detail.count and detail.target",
			"\tanalytics.sawTourStep(detail.index)",
			"",
			"<Button variant='accent' @click=(tour.start!)> \"Show me around\"",
		],
		attribute: "@step=(do moved($1.detail))",
	},
	mods: ["--mod-tour-overlay-color", "--mod-tour-overlay-z"],
});
