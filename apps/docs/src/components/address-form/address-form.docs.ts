import { ADDRESS_FIELDS, ADDRESS_FORM_NOTES, ADDRESS_FORM_SIZES, ADDRESS_SECTIONS } from "simba/address-form";
import { CODES as COUNTRY_CODES } from "simba/data/countries";
import { GROUP_IDS, GROUPS } from "simba/data/country-groups";
import { nameIn } from "simba/data/pack";
import { VALIDATION_STATES } from "simba/field";
import { defineDocs, enumOptions } from "../../docs/spec";

/**
 * The countries the form knows, for the `country` field to suggest.
 *
 * The same list the form's own picker shows, named the same way — typing a country into the
 * Options tab and picking one in the form are then the same act, which is the point: a form whose
 * layout is the whole demonstration should not make you type `JP` into a text box to see it.
 */
export function docsCountries(): { value: string; label: string }[] {
	return [...COUNTRY_CODES]
		.map((value) => ({ value, label: `${nameIn("region", value)} (${value})` }))
		.sort((a, b) => a.label.localeCompare(b.label));
}

/** The named country groups, for the `countries` field to suggest. */
export function docsCountryGroups(): { value: string; label: string }[] {
	return GROUP_IDS.map((id) => ({ value: id, label: `${id} (${GROUPS.get(id)?.codes.length ?? 0})` }));
}

/**
 * Groups above countries, under their own headings, for the three narrowing props.
 *
 * Both halves go in one control because `countries` takes them in one string: `europe,GB,CH` is a
 * continent and two countries, and a reader narrowing a form thinks in both at once — the EU, plus
 * Switzerland. Two controls whose values were concatenated would hide that they are one field.
 */
export function docsCountryChoices(): { value: string; label: string; section: string }[] {
	return [
		...docsCountryGroups().map((o) => ({ ...o, section: "Groups" })),
		...docsCountries().map((o) => ({ ...o, section: "Countries" })),
	];
}

/**
 * Every field the form can ask for, for `only` and `except` to suggest.
 *
 * The names, not the labels: these two props are written in code against field names, and a reader
 * ticking `postalCode` here is choosing the same word they would type. Which of them a given
 * country actually draws is the country's business — neither prop can add one.
 */
export function docsFields(): { value: string; label: string }[] {
	return ADDRESS_FIELDS.map((value) => ({ value, label: value }));
}

export const addressFormDocs = defineDocs({
	id: "address-form",
	tag: "AddressForm",
	importFrom: "simba/address-form",
	props: {
		country: { type: "string", default: "US", group: "content", suggestions: docsCountries },
		// Group names and country codes in one string: 'eu', 'europe,GB,CH', 'US,CA,MX'. Multiple,
		// so the control ticks rather than asking for the string to be typed.
		countries: { type: "string", default: "", group: "content", multiple: true, suggestions: docsCountryChoices },
		exceptCountries: {
			type: "string",
			default: "",
			group: "content",
			multiple: true,
			suggestions: docsCountryChoices,
		},
		onlyCountries: {
			type: "string",
			default: "",
			group: "content",
			multiple: true,
			suggestions: docsCountryChoices,
		},
		countryNote: {
			type: "enum",
			default: "",
			options: enumOptions(ADDRESS_FORM_NOTES, "raw"),
			group: "content",
		},
		// Field names, not countries: which of the fields the country writes to leave out or keep.
		except: { type: "string", default: "", group: "content", multiple: true, suggestions: docsFields },
		only: { type: "string", default: "", group: "content", multiple: true, suggestions: docsFields },
		// `field=text` pairs, the way ComboBox takes its options.
		errors: { type: "string", default: "", group: "state" },
		fieldHelp: { type: "string", default: "", group: "content" },
		labels: { type: "string", default: "", group: "content" },
		autocompleteSection: {
			type: "enum",
			default: "",
			options: enumOptions(ADDRESS_SECTIONS, "raw"),
			group: "form",
		},
		submitted: { type: "boolean", default: false, group: "state" },
		touched: { type: "list", default: [], group: "state", hidden: true },
		label: { type: "string", default: "", group: "content" },
		helpText: { type: "string", default: "", group: "content" },
		errorText: { type: "string", default: "", group: "content" },
		short: { type: "boolean", default: false, group: "content" },
		hideCountry: { type: "boolean", default: false, group: "appearance" },
		size: { type: "enum", default: "M", options: enumOptions(ADDRESS_FORM_SIZES), group: "appearance" },
		required: { type: "boolean", default: false, group: "state" },
		disabled: { type: "boolean", default: false, group: "state" },
		readOnly: { type: "boolean", default: false, group: "state" },
		validation: { type: "enum", default: "neutral", options: enumOptions(VALIDATION_STATES), group: "state" },
		// Every field the form can ask for. A country uses a handful and the rest stay empty, but
		// they are all props, so a form can be prefilled: <AddressForm country='GB' city='Bristol'>.
		givenName: { type: "string", default: "", group: "content" },
		familyName: { type: "string", default: "", group: "content" },
		firstFamilyName: { type: "string", default: "", group: "content" },
		secondFamilyName: { type: "string", default: "", group: "content" },
		companyName: { type: "string", default: "", group: "content" },
		address1: { type: "string", default: "", group: "content" },
		address2: { type: "string", default: "", group: "content" },
		addressNum: { type: "string", default: "", group: "content" },
		city: { type: "string", default: "", group: "content" },
		postalCode: { type: "string", default: "", group: "content" },
		state: { type: "string", default: "", group: "content" },
		region: { type: "string", default: "", group: "content" },
		province: { type: "string", default: "", group: "content" },
		prefecture: { type: "string", default: "", group: "content" },
		republic: { type: "string", default: "", group: "content" },
		do: { type: "string", default: "", group: "content" },
		si: { type: "string", default: "", group: "content" },
		gu: { type: "string", default: "", group: "content" },
		dong: { type: "string", default: "", group: "content" },
	},
	events: ["input"],
	presets: [
		{ id: "default", values: { country: "US", label: "Shipping address" } },
		{ id: "japan", values: { country: "JP", label: "お届け先" } },
		{ id: "britain", values: { country: "GB", label: "Delivery address" } },
		{ id: "noPostalCode", values: { country: "HK", label: "Delivery address" } },
		{ id: "short", values: { country: "US", label: "Where to", short: true } },
		{ id: "known", values: { country: "DE", label: "Lieferadresse", hideCountry: true } },
		{
			id: "euOnly",
			values: { countries: "eu", country: "DE", label: "Lieferadresse" },
		},
		{
			id: "fixed",
			values: { countries: "US", label: "Shipping address" },
		},
		{
			// A market minus the two members a courier cannot reach: the case the three props exist
			// for. Islands rather than politics, and both are genuinely in the group — excluding a
			// country the group never had would quietly remove nothing.
			id: "narrowed",
			values: {
				countries: "eu",
				exceptCountries: "CY,MT",
				country: "FR",
				label: "Delivery address",
				countryNote: "field",
			},
		},
		{
			id: "noteOnForm",
			values: {
				countries: "usmca,GB",
				country: "CA",
				label: "Shipping address",
				countryNote: "form",
			},
		},
		{
			id: "invalid",
			values: {
				country: "US",
				label: "Shipping address",
				validation: "invalid",
				errorText: "Check the postal code: it does not match the state.",
				errors: "postalCode=That ZIP is not in Texas",
				submitted: true,
			},
		},
	],
});
