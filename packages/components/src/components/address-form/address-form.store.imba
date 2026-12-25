import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { VALIDATION_STATES } from '../../lib/field'
import { fieldsFor, formatFor } from '../../data/address-formats'
import { resolveCountries } from '../../data/country-groups'
import { CODES } from '../../data/countries'
import { nameIn } from '../../data/pack'
import { strings } from '../../lib/strings'

# Which fields a browser can fill in, and what it calls them. The form knows which field is which,
# so it can say so — and then Chrome, Safari and Firefox fill a saved address in correctly instead
# of guessing from a label. This is the cheapest accessibility and conversion win the component
# has, and it is only a mapping table.
#
# The names are the WHATWG autofill tokens, not invented ones: `address-level1` is the
# administrative area whatever the country calls it, `address-level2` the locality.
const AUTOCOMPLETE = {
	givenName: 'given-name'
	familyName: 'family-name'
	firstFamilyName: 'family-name'
	secondFamilyName: 'additional-name'
	companyName: 'organization'
	address1: 'address-line1'
	address2: 'address-line2'
	addressNum: 'address-line3'
	city: 'address-level2'
	postalCode: 'postal-code'
	state: 'address-level1'
	region: 'address-level1'
	province: 'address-level1'
	prefecture: 'address-level1'
	republic: 'address-level1'
	do: 'address-level1'
	si: 'address-level2'
	gu: 'address-level3'
	dong: 'address-level4'
	country: 'country'
}

# Countries whose administrative division this library already ships as a pack, so the field can
# be a picker instead of a box someone types "Tex", "TX" and "texas" into. Everything else stays
# text until there is sub-region data for it — see DATA-SOURCES.md.
const ADMIN_PACKS = {
	US: 'us-states'
	CA: 'ca-provinces'
}

# `field=text` pairs, the way ComboBox takes its `options`. A string rather than an object because
# that is how this library passes a small map through a prop, and because the docs playground can
# then offer it as something to type into and watch.
export def parseFieldMap text\string
	const out = {}
	return out unless text
	for part in String(text).split(/[\n,]/)
		const entry = part.trim!
		continue unless entry
		const at = entry.indexOf('=')
		continue if at < 1
		out[entry.slice(0, at).trim!] = entry.slice(at + 1).trim!
	out

export const ADDRESS_FORM_SIZES = ['S', 'M', 'L', 'XL']

# '' is no section at all, which is right for a page with one address on it.
export const ADDRESS_SECTIONS = ['', 'shipping', 'billing']

# Where the note about which countries a form takes is drawn. '' is nowhere, which is the default:
# most forms are not narrowed, and a form that says nothing about its countries is saying the
# truth. 'field' puts it under the country picker, where someone choosing a country will read it;
# 'form' puts it under the whole form, beside the other form-level help.
export const ADDRESS_FORM_NOTES = ['', 'field', 'form']

# Every field an address form in any country can ask for, in the order a form that asked for all
# of them would. A country uses a handful; the rest stay empty and are never drawn.
export const ADDRESS_FIELDS = [
	'givenName'
	'familyName'
	'firstFamilyName'
	'secondFamilyName'
	'companyName'
	'address1'
	'address2'
	'addressNum'
	'city'
	'postalCode'
	'state'
	'region'
	'province'
	'prefecture'
	'republic'
	'do'
	'si'
	'gu'
	'dong'
]

const values = {}
for field in ADDRESS_FIELDS
	values[field] = types.optional(types.string, '')

# Everything an AddressForm holds.
#
# The shape of the form is not stored: it is a view over `country`, read from the address-format
# data. That is the whole point of the component — the fields, their order and what they are
# called follow the country rather than being a fixed list with a few conditionals in it.
export const AddressFormStore = types.model('AddressFormStore', Object.assign({
	# ISO 3166-1 alpha-2. Changing it changes which fields are drawn and what they are called.
	country: types.optional(types.string, 'US')
	label: types.optional(types.string, '')
	# A hint under the whole form, and what to say when it is wrong. Same pair as ComboBox and
	# Stepper carry, so the three behave alike: the error replaces the hint rather than stacking
	# under it, because two lines of small print under a form is one more than anybody reads.
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# Per-field messages as `field=message` pairs: `postalCode=That ZIP is not in Texas`. A field
	# named here is invalid, and the message becomes its own help text — one structure rather than
	# a list of invalid fields beside a map of reasons, which could disagree.
	errors: types.optional(types.string, '')
	# Per-field hints, same shape. Shown under a field when it has no error.
	fieldHelp: types.optional(types.string, '')
	# Per-field label overrides, same shape: `postalCode=ZIP code`. `strings` is global, so this is
	# how one form says ZIP without changing every form in the application.
	labels: types.optional(types.string, '')
	# Which countries may be chosen: group names, country codes, or both together.
	# `eu`, `europe,GB,CH`, `US,CA,MX`. One country means the country is fixed.
	countries: types.optional(types.string, '')
	# Countries to take out of that set, and countries to narrow it to. Both read groups and
	# codes the way `countries` does, and neither can add a country the set never had:
	# `countries='eu'` with `onlyCountries='US'` allows nothing, because the EU has no US.
	exceptCountries: types.optional(types.string, '')
	onlyCountries: types.optional(types.string, '')
	# Where to say which countries the form takes: under the country field, under the whole
	# form, or nowhere. A form narrowed to a handful is worth saying out loud; one that takes
	# every country says so only when a page asks for the note.
	countryNote: types.optional(types.enumeration('AddressFormNote', ADDRESS_FORM_NOTES), '')
	# Fields to leave out, and fields to keep. Neither can add a field the country does not have:
	# the country's data decides what exists, these decide what is shown.
	except: types.optional(types.string, '')
	only: types.optional(types.string, '')
	# Which fields someone has left, so an error can wait until they have. A form that goes red
	# while it is being filled in is worse than one that waits.
	touched: types.optional(types.array(types.string), [])
	# Set when a submit has been attempted: from then on every error shows, touched or not.
	submitted: types.optional(types.boolean, no)
	# Emitted as the autofill section, for a page with both a shipping and a billing address.
	autocompleteSection: types.optional(types.enumeration('AddressFormSection', ADDRESS_SECTIONS), '')
	size: types.optional(types.enumeration('AddressFormSize', ADDRESS_FORM_SIZES), 'M')
	# every field, or only the ones a delivery address needs
	short: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('ValidationState', VALIDATION_STATES), 'neutral')
	# the country row, for a form that already knows where it is shipping
	hideCountry: types.optional(types.boolean, no)
}, values)).views(do(store)
	{
		# The rows of fields this country writes, in its own order, after `short`, `except` and
		# `only` have had their say — in that order, so a page can start from `short` and then
		# narrow further.
		#
		# None of the three can introduce a field: `only='state'` on a British form draws nothing,
		# because Britain has no such field. The country's data says what exists.
		get rows # type: string[][]
			let rows = formatFor(store.country).order.map(do(row) row.slice!)
			const drop = new Set
			drop.add('companyName') if store.short
			for field in String(store.except).split(',')
				const name = field.trim!
				drop.add(name) if name
			const keep = store.only ? new Set(String(store.only).split(',').map(do $1.trim!).filter(Boolean)) : null
			rows = rows.map(do(row) row.filter(do(f) !drop.has(f) and (!keep or keep.has(f))))
			rows.filter(do(row) row.length > 0)

		# The countries that may be chosen, with groups resolved and the narrowing applied in the
		# order it is written: `countries` sets the field, `exceptCountries` takes some away,
		# `onlyCountries` keeps some of what is left. Empty means every country, so the full list
		# is only ever built when something actually narrows it.
		get allowedCountries # type: string[]
			const base = store.countries ? resolveCountries(store.countries) : []
			const drop = store.exceptCountries ? new Set(resolveCountries(store.exceptCountries)) : null
			const keep = store.onlyCountries ? new Set(resolveCountries(store.onlyCountries)) : null
			return [] unless base.length or drop or keep
			let list = base.length ? base : CODES.slice!
			list = list.filter(do(code) !drop.has(code)) if drop
			list = list.filter(do(code) keep.has(code)) if keep
			list

		# What the narrowing took away: the countries `countries` allowed, or every country when it
		# named none, that `exceptCountries` or `onlyCountries` then removed. Empty when nothing was
		# subtracted, which is why the note can leave that half out rather than print the other 223.
		get excludedCountries # type: string[]
			return [] unless store.exceptCountries or store.onlyCountries
			const base = store.countries ? resolveCountries(store.countries) : CODES
			const allowed = new Set(store.allowedCountries)
			base.filter(do(code) !allowed.has(code))

		# One allowed country is not a choice, so the row for it is not drawn.
		get isCountryFixed
			store.allowedCountries.length == 1

		get showsCountryRow
			!store.hideCountry and !store.isCountryFixed

		# The note's two halves, as names rather than codes, because the note is for a reader and
		# `BQ` is not a country to anyone but a computer. The allowed half falls back to one phrase
		# when nothing narrows, rather than naming all 250.
		get allowedNote
			const allowed = store.allowedCountries
			return strings.everyCountry unless allowed.length
			"{strings.countriesAllowed}: {allowed.map(do(code) nameIn('region', code)).join(', ')}"

		# Empty when nothing was subtracted, so the note leaves this half out entirely.
		get excludedNote
			const excluded = store.excludedCountries
			return '' unless excluded.length
			"{strings.countriesExcluded}: {excluded.map(do(code) nameIn('region', code)).join(', ')}"

		# Both halves as one line, or nothing at all when the note is turned off. A fixed country
		# has no choice to describe, so it has no note either.
		get countryNoteText
			return '' unless store.countryNote and !store.isCountryFixed
			const parts = [store.allowedNote, store.excludedNote].filter(do(part) !!part)
			parts.join('. ')

		get showsFieldNote
			store.countryNote == 'field' and !!store.countryNoteText

		get showsFormNote
			store.countryNote == 'form' and !!store.countryNoteText

		get errorMap # type: Record<string, string>
			parseFieldMap(store.errors)

		get helpMap # type: Record<string, string>
			parseFieldMap(store.fieldHelp)

		get labelMap # type: Record<string, string>
			parseFieldMap(store.labels)

		# Every field with an error, whether or not it is being shown yet.
		get invalidFields # type: string[]
			Object.keys(store.errorMap).filter(do(f) store.errorMap[f])

		# The error for a field, '' when there is none. Always true when there is one, so a page
		# can ask "is this wrong" separately from "should the person see it yet".
		errorFor: do(field)
			store.errorMap[field] or ''

		isFieldInvalid: do(field)
			!!store.errorMap[field]

		# Whether to *show* it: once the field has been left, or once a submit has been tried.
		showsErrorFor: do(field)
			store.isFieldInvalid(field) and (store.submitted or store.touched.includes(field))

		# What goes under a field: its error when that is being shown, otherwise its hint.
		helpFor: do(field)
			store.showsErrorFor(field) ? store.errorFor(field) : (store.helpMap[field] or '')

		# The country's word for the field, unless this form overrides it.
		labelFor: do(field)
			store.labelMap[field] or ''

		# The WHATWG autofill token for a field, with the section in front where one is set.
		autocompleteFor: do(field)
			const token = AUTOCOMPLETE[field]
			return '' unless token
			store.autocompleteSection ? "{store.autocompleteSection} {token}" : token

		# The pack behind the administrative field, where this library has one.
		get adminPack
			ADMIN_PACKS[store.country] or ''

		# Is the whole form in an invalid state — a field is wrong, or the page said so.
		get hasErrors
			store.invalidFields.length > 0 or store.isInvalid

		# Flat, for anything that wants to walk the fields once.
		get fields # type: string[]
			store.rows.flat!

		# The error when there is one and the form is invalid, otherwise the hint.
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get isInvalid
			store.validation == 'invalid'

		get isValid
			store.validation == 'valid'

		get usesPostalCode
			formatFor(store.country).postalCode

		# What this country calls its top administrative division, or an empty string.
		get adminField
			formatFor(store.country).admin or ''

		# What the form currently holds, with the empty fields left out.
		get value # type: Record<string, string>
			const out = {}
			out.country = store.country
			for field in store.fields
				out[field] = store[field] if store[field]
			out

		# One line per row, the way the address would be written out.
		get oneLine
			store.rows
				.map(do(row) row.map(do(f) store[f]).filter(Boolean).join(' '))
				.filter(Boolean)
				.join(', ')
	}
).actions(do(store)
	{
		# Record that a field has been left, so its error may now be shown. Idempotent: blurring
		# the same field twice is not two changes, and writing an identical array would make mobx
		# redraw the form for nothing.
		touch: do(field)
			return unless field
			return if store.touched.includes(field)
			store.touched.push(field)

		# Called when a submit is attempted: every error shows from here on, touched or not.
		submit: do
			store.submitted = yes

		# Back to a form nobody has filled in: the values stay, the complaints go.
		clearTouched: do
			store.touched.clear!
			store.submitted = no
	}
).actions(storeActions)

export const createAddressFormStore = storeFactory(AddressFormStore)
