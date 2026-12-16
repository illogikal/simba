import { defineDocs } from "../../docs/spec";

export const coachMarkDocs = defineDocs({
	id: "coach-mark",
	tag: "CoachMark",
	importFrom: "simba/coach-mark",
	spectrum: {
		package: "@spectrum-css/coachmark",
		docs: "https://opensource.adobe.com/spectrum-css/?path=/docs/components-coach-mark--docs",
	},
	props: {
		open: { type: "boolean", default: false, example: true, group: "state" },
		title: { type: "string", default: "", example: "Filters", group: "content" },
		step: { type: "number", default: 0, example: 2, min: 0, max: 20, step: 1, group: "content" },
		steps: { type: "number", default: 0, example: 5, min: 0, max: 20, step: 1, group: "content" },
		image: { type: "string", default: "", example: "/images/coach-mark.svg", group: "content" },
		imageAlt: { type: "string", default: "", example: "A tool and its settings", group: "accessibility" },
		mobile: { type: "boolean", default: false, group: "appearance" },
	},
	presets: [
		{ id: "default", values: { open: true } },
		{ id: "shut", values: { open: false } },
		{ id: "withImage", values: { image: "/images/coach-mark.svg", imageAlt: "A tool and its settings" } },
		{ id: "alone", values: { step: 0, steps: 0 } },
		{ id: "mobile", values: { mobile: true } },
	],
	slots: ["menu", "footer", "default"],
	// A coach mark is a card with a tour's own words and buttons in it; an empty one teaches
	// the wrong shape.
	sample: {
		imports: ["import { Button } from 'simba/button'"],
		children: [
			'"Narrow a long list down to what you were looking for."',
			"<div slot='footer'>",
			"\t<Button treatment='outline'> \"Previous\"",
			"\t<Button variant='accent'> \"Next\"",
		],
	},
	mods: [],
});
