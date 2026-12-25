import './address-form.styles'
import { AddressFormStore } from './address-form.store'
import { connectStore } from '../../lib/store-tag'
import { TextField } from '../text-field/text-field'
import { FieldLabel } from '../field-label/field-label'
import { HelpText } from '../help-text/help-text'
import { CountryPicker, DataPicker } from '../data-picker/data-picker'
import { strings } from '../../lib/strings'

export * from './address-form.store'

# An address form that asks the way the country asks.
#
#   <AddressForm country='JP' label='お届け先'>
#   <AddressForm countries='eu' label='Delivery address'>
#   <AddressForm countries='europe' exceptCountries='RU,BY' countryNote='field'>
#   <AddressForm country='US' errors='postalCode=That ZIP is not in Texas'>
#
# The fields, their order and their labels all come from `country`. A US form puts city, state and
# ZIP on one line; a British one gives the postcode a line of its own after the town; a Japanese
# one starts with the postal code and asks for the family name first. Fifty-two countries have no
# postal code at all and simply do not draw the field — a required postcode is the commonest way
# to make a form impossible to finish from Hong Kong or Panama.
#
# **Narrowing the countries.** `countries` sets which countries the picker offers, as group names,
# codes, or both: `eu`, `europe,GB,CH`, `US,CA,MX`. `exceptCountries` takes some away and
# `onlyCountries` keeps some of what is left, both reading groups the same way. None of the three
# can add a country the set never had. One country left means there is no choice to make, so the
# row is not drawn at all. `countryNote` says where to tell the reader which countries are taken —
# under the field, under the form, or nowhere, which is the default.
#
# **Replacing a field.** `fields` maps a field name to a tag that draws it instead:
#
#   import { PostcodeLookup } from './examples/postcode-lookup'
#   <AddressForm store=store fields={ postalCode: PostcodeLookup }>
#
# The replacement is handed two props, `store` and `field`, and nothing else — everything a
# built-in field knows is on the store, which is the point of the arrangement. A replacement that
# reads the store relabels itself when the country changes, waits for the same blur before showing
# an error, and whatever it writes turns up in `store.value` and `store.oneLine` with no wiring:
#
#   store.labelFor(field)        # this form's override, or '' to fall through
#   store.helpFor(field)         # its error if that is being shown yet, else its hint
#   store.showsErrorFor(field)   # whether to look wrong yet
#   store.autocompleteFor(field) # the autofill token, section included
#   store[field]                 # the value, read and written directly
#   store.touch(field)           # on blur, so its error may now show
#
# A worked one lives in `apps/docs/src/examples/postcode-lookup.imba`, which compiles with the
# docs app so it cannot drift out of date.
#
# What this does not do is validate a postcode against a country's pattern, or check that a street
# exists. Both need data that changes under you (see DATA-SOURCES.md); the shape of the form does
# not, which is why this part can ship.
export tag AddressForm
	# Field name to a tag that draws it. Not a store field: a tag is not serialisable, and this is
	# a tag prop the way Popover takes its `anchor`.
	prop fields = null

	# Labels come from `strings` so a page can replace the lot, and from the store's `labels` when
	# one form wants different wording. A field with no entry anywhere falls back to its own name,
	# which is ugly and visible rather than blank and silent.
	def labelFor field
		store.labelFor(field) or strings["address_{field}"] or field

	def onInput field, e
		store.set(field, e.target.value)
		emit('input', { field: field, value: e.target.value, address: store.value })

	# The combo box emits `change` with a detail, and the input element's native `change` bubbles
	# past right after it with none. Both reach this handler, so the detail is checked rather than
	# reached into — and note that Imba's `?.` is no help here: `e.detail?.value` compiles to
	# `pred$(e, e.detail).value`, which reads `.value` whether or not the detail is there.
	def onPicked field, e
		const detail = e.detail
		return unless detail and typeof detail.value == 'string' and detail.value
		return if detail.value == store[field]
		store.set(field, detail.value)
		store.touch(field)
		emit('input', { field: field, value: store[field], address: store.value })

	# Shared by every field, built-in or not, so a replacement starts from the same state.
	def stateFor field
		{
			label: labelFor(field)
			help: store.helpFor(field)
			invalid: store.showsErrorFor(field)
			autocomplete: store.autocompleteFor(field)
		}

	<self.spectrum-AddressForm-host .is-disabled=store.disabled>
		if store.label
			<FieldLabel size=store.size> store.label
		<div.spectrum-AddressForm>
			if store.showsCountryRow
				# The country comes first because everything under it depends on the answer.
				<div.spectrum-AddressForm-row>
					<CountryPicker
						value=store.country
						only=store.allowedCountries.join(',')
						helpText=(store.showsFieldNote ? store.countryNoteText : '')
						label=labelFor('country')
						autoComplete=store.autocompleteFor('country')
						name='country'
						size=store.size
						disabled=store.disabled
						required=store.required
						@change=(do(e) onPicked('country', e))
					>
			for row in store.rows
				<div.spectrum-AddressForm-row>
					for field in row
						const Custom = fields and fields[field]
						const state = stateFor(field)
						if Custom
							<{Custom} store=store field=field key=field>
						elif field == store.adminField and store.adminPack
							# The administrative field is a picker wherever this library ships the
							# list: a US state box collects "Tex", "TX" and "texas" otherwise.
							<DataPicker
								kind=store.adminPack
								value=store[field]
								label=state.label
								helpText=state.help
								validation=(state.invalid ? 'invalid' : store.validation)
								autoComplete=state.autocomplete
								name=field
								size=store.size
								disabled=store.disabled
								readOnly=store.readOnly
								required=store.required
								key=field
								@change=(do(e) onPicked(field, e))
							>
						else
							<TextField
								label=state.label
								value=store[field]
								helpText=state.help
								validation=(state.invalid ? 'invalid' : store.validation)
								autoComplete=state.autocomplete
								name=field
								size=store.size
								disabled=store.disabled
								readOnly=store.readOnly
								required=store.required
								clearable=no
								key=field
								@input=(do(e) onInput(field, e))
								@blur=(do store.touch(field))
							>
			if store.shownHelp
				<HelpText.spectrum-AddressForm-help
					label=store.shownHelp
					size=store.size
					variant=(store.isInvalid ? 'negative' : 'neutral')
					disabled=store.disabled
				>
			if store.showsFormNote
				# The note is never an error, whatever the form's validation says: which countries a
				# form takes is a fact about the form, not a complaint about the answer.
				<HelpText.spectrum-AddressForm-note
					label=store.countryNoteText
					size=store.size
					variant='neutral'
					disabled=store.disabled
				>

connectStore(AddressForm, AddressFormStore)
