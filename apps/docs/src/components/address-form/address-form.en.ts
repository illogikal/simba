// The words the docs site shows for <address-form>: its name, what it is for, a line per prop and
// its presets. Beside the component rather than in locales/en.ts, so they go when it goes.
// Assembled into the `components` section by tools/docs-registry.ts.
export default {
	name: "Address form",
	description:
		"A form that asks for an address the way the country asks for it: its fields, in its order, with its own words — and no postal code where the country has none.",
	props: {
		countries: {
			description:
				"Which countries may be chosen: group names, country codes, or both. `eu`, `europe,GB,CH`, `US,CA,MX`. One country fixes it and hides the row.",
		},
		exceptCountries: {
			description: "Countries to take out of that set. Groups and codes, the same as `countries`.",
		},
		onlyCountries: {
			description: "Narrow the set to these. Neither this nor `exceptCountries` can add a country the set never had.",
		},
		countryNote: {
			description:
				"Where to say which countries the form takes: `field` under the country picker, `form` under the whole form, empty for nowhere.",
		},
		except: {
			description: "Fields to leave out, comma separated.",
		},
		only: {
			description: "Keep just these fields. Neither this nor `except` can add a field the country does not have.",
		},
		errors: {
			description:
				"Per-field messages as `field=message` pairs. A field named here is invalid and the message becomes its own help text.",
		},
		fieldHelp: {
			description: "Per-field hints, same shape. Shown under a field when it has no error.",
		},
		labels: {
			description: "Per-field label overrides, same shape: `postalCode=ZIP code`.",
		},
		autocompleteSection: {
			description: "The autofill section, for a page with both a shipping and a billing address.",
		},
		submitted: {
			description:
				"Set when a submit has been tried: from then on every error shows, whether or not the field has been visited.",
		},
		touched: {
			description: "Which fields have been left, so an error can wait until they have.",
		},
		country: {
			description: "Which country's layout to use, as an ISO code. Changing it redraws the whole form.",
		},
		helpText: {
			description: "A hint under the whole form.",
		},
		errorText: {
			description: "What to say when the form is wrong. Replaces the hint rather than stacking under it.",
		},
		label: {
			description: "The name over the form.",
		},
		short: {
			description: "Only what a delivery needs: the company line is dropped.",
		},
		hideCountry: {
			description: "Hides the country row, for a form that already knows where it is shipping.",
		},
		size: {
			description: "How big the fields are.",
		},
		required: {
			description: "Marks every field it draws as required.",
		},
		disabled: {
			description: "Greys the form out and stops it taking input.",
		},
		readOnly: {
			description: "Shows what it holds without letting it be changed.",
		},
		validation: {
			description: "Whether the fields draw as neutral, valid or invalid.",
		},
		givenName: {
			description: "First name.",
		},
		familyName: {
			description: "Last name.",
		},
		firstFamilyName: {
			description: "First surname, in countries that take two.",
		},
		secondFamilyName: {
			description: "Second surname, in countries that take two.",
		},
		companyName: {
			description: "Company, where the country's layout has a line for it.",
		},
		address1: {
			description: "Street and number.",
		},
		address2: {
			description: "Apartment, suite or floor.",
		},
		addressNum: {
			description: "Building number, where it is asked for separately.",
		},
		city: {
			description: "Town or city.",
		},
		postalCode: {
			description: "Postal code. Not drawn at all in the countries that have none.",
		},
		state: {
			description: "State, where that is what the country calls it.",
		},
		region: {
			description: "Region, where that is what the country calls it.",
		},
		province: {
			description: "Province, where that is what the country calls it.",
		},
		prefecture: {
			description: "Prefecture, as Japan calls it.",
		},
		republic: {
			description: "Republic, as Russia calls it.",
		},
		do: {
			description: "Province, as Korea calls it.",
		},
		si: {
			description: "City, as Korea calls it.",
		},
		gu: {
			description: "District, as Korea calls it.",
		},
		dong: {
			description: "Neighbourhood, as Korea calls it.",
		},
	},
	presets: {
		narrowed: "EU, minus the islands",
		noteOnForm: "Note under the form",
		euOnly: "EU only",
		fixed: "One country",
		invalid: "With an error",
		default: "Default",
		japan: "Japan",
		britain: "Britain",
		noPostalCode: "No postal code",
		short: "Short",
		known: "Country known",
	},
	events: {
		input: "When any field changes. The detail carries the field, its value and the whole address.",
	},
};
