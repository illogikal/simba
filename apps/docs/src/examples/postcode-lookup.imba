import { TextField } from 'simba/text-field'
import { Button } from 'simba/button'

# A worked example of replacing one field of an AddressForm, referenced from the component's own
# documentation. It is a real file rather than a snippet in a comment so that it compiles with the
# rest of the docs app — an example that has drifted out of date is worse than none.
#
#   import { PostcodeLookup } from './examples/postcode-lookup'
#   <AddressForm store=store fields={ postalCode: PostcodeLookup }>
#
# The form hands a replacement two props, `store` and `field`, and nothing else: everything a
# built-in field knows is on the store, which is the whole point of the arrangement. Note what this
# gets for free by reading the store rather than being told — it relabels itself when the country
# changes, it waits for the same blur before showing an error, and whatever it writes turns up in
# `store.value` and `store.oneLine` with no wiring.
export tag PostcodeLookup
	prop store = null
	prop field = 'postalCode'

	# Pretend lookup: a real one would call a provider (see DATA-SOURCES.md) and fill the city in.
	def lookup
		return unless store[field]
		store.set('city', 'Bristol')
		store.touch(field)

	<self.example-PostcodeLookup>
		<TextField
			label=(store.labelFor(field) or 'Postcode')
			value=store[field]
			helpText=store.helpFor(field)
			validation=(store.showsErrorFor(field) ? 'invalid' : 'neutral')
			autoComplete=store.autocompleteFor(field)
			name=field
			clearable=no
			@input=(do(e) store.set(field, e.target.value))
			@blur=(do store.touch(field))
		>
		<Button label='Look up' treatment='outline' @click=lookup>
