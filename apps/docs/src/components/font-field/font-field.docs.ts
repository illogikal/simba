import { VALIDATION_STATES } from "simba/field";
import {
	FONT_EXTRA_FACETS,
	FONT_FACET_ALL,
	FONT_FACET_MORE,
	FONT_FACET_NONE,
	FONT_FACETS,
	FONT_FIELD_SIZES,
} from "simba/font-field";
import { defineDocs, enumOptions } from "../../docs/spec";

export const fontFieldDocs = defineDocs({
	id: "font-field",
	tag: "FontField",
	importFrom: "simba/font-field",
	props: {
		clearable: { type: "boolean", default: true, group: "behaviour" },
		family: {
			type: "string",
			default: "",
			example: "var(--spectrum-serif-font-family-stack)",
			group: "content",
			content: true,
		},
		weight: { type: "string", default: "", group: "content" },
		fontSize: { type: "string", default: "", group: "content" },
		fontStyle: { type: "string", default: "", group: "content" },
		lineHeight: { type: "string", default: "", group: "content" },
		// the rest of typography, set behind the last button of the group
		letterSpacing: { type: "string", default: "", group: "content" },
		wordSpacing: { type: "string", default: "", group: "content" },
		textTransform: { type: "string", default: "", group: "content" },
		textDecoration: { type: "string", default: "", group: "content" },
		textAlign: { type: "string", default: "", group: "content" },
		verticalAlign: { type: "string", default: "", group: "content" },
		variantPosition: { type: "string", default: "", group: "content" },
		variantCaps: { type: "string", default: "", group: "content" },
		variantNumeric: { type: "string", default: "", group: "content" },
		fontFeatures: { type: "string", default: "", group: "content" },
		// `all` is the whole set, which is what the component is for; one name narrows it to a row
		facet: {
			type: "enum",
			default: FONT_FACET_ALL,
			group: "appearance",
			options: enumOptions([FONT_FACET_ALL, ...FONT_FACETS, ...FONT_EXTRA_FACETS]),
		},
		label: { type: "string", default: "", example: "Heading", group: "content" },
		sample: { type: "string", default: "Handgloves 0123", group: "content" },
		showSample: { type: "boolean", default: true, group: "appearance" },
		variables: { type: "boolean", default: false, group: "behaviour" },
		keywords: { type: "boolean", default: true, group: "behaviour" },
		extras: { type: "boolean", default: true, group: "behaviour" },
		size: {
			type: "enum",
			default: "M",
			group: "appearance",
			options: enumOptions(FONT_FIELD_SIZES),
		},
		quiet: { type: "boolean", default: false, group: "appearance" },
		sideLabel: { type: "boolean", default: false, group: "appearance" },
		fullWidth: { type: "boolean", default: false, group: "appearance" },
		validation: {
			type: "enum",
			default: "neutral",
			group: "state",
			options: enumOptions(VALIDATION_STATES),
		},
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		required: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		name: { type: "string", default: "", group: "content" },
		// written by the tag, which is the only part with an element to resolve a variable against
		resolved: { type: "string", default: "", group: "state", hidden: true },
		// what has been typed into the open list's box, which narrows the rows under it
		query: { type: "string", default: "", group: "state", hidden: true },
		openFacet: {
			type: "enum",
			default: FONT_FACET_NONE,
			group: "state",
			hidden: true,
			options: enumOptions([FONT_FACET_NONE, FONT_FACET_MORE, ...FONT_FACETS, ...FONT_EXTRA_FACETS]),
		},
	},
	presets: [
		{
			id: "default",
			values: {
				label: "Heading",
				family: "var(--spectrum-sans-font-family-stack)",
				weight: "var(--spectrum-bold-font-weight)",
				fontSize: "var(--spectrum-font-size-500)",
				lineHeight: "var(--spectrum-heading-line-height)",
			},
		},
		{
			id: "aSerifBody",
			values: {
				label: "Body",
				family: "var(--spectrum-serif-font-family-stack)",
				weight: "var(--spectrum-regular-font-weight)",
				fontSize: "var(--spectrum-font-size-100)",
				lineHeight: "var(--spectrum-body-line-height)",
			},
		},
		{ id: "oneFacet", values: { facet: "weight", label: "Weight", weight: "var(--spectrum-bold-font-weight)" } },
		{
			id: "plainValues",
			values: { label: "Code", family: "ui-monospace, monospace", fontSize: "13px", lineHeight: "1.4" },
		},
		{ id: "pageVariables", values: { label: "Heading", variables: true } },
		{ id: "disabled", values: { label: "Heading", family: "var(--spectrum-sans-font-family-stack)", disabled: true } },
	],
	events: ["change", "input", "open"],
	slots: [],
});
