import { AddressForm, AddressFormStore } from 'simba/address-form'
import { changedValues } from '../../docs/preview-values'

# Renders an AddressForm for the docs from the playground's values (see address-form.docs.ts).
#
# Changing `country` in the Options tab is the thing worth watching: the fields, their order and
# their labels are all views over it, so the form redraws itself rather than being reconfigured.
# What the person types is handed back, so the Options tab shows it the way it does for every
# other component.
export tag AddressFormPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = AddressFormStore.create!

	#applied = {}

	# Only this form's own `input` carries a `field`. The text fields and the country combo box
	# each emit their own `input`, and the raw <input> elements' native ones bubble past with no
	# detail at all, so without this check the playground was handed `change(undefined, undefined)`.
	def typed e
		const detail = e.detail
		return unless detail and typeof detail.field == 'string'
		change and change(detail.field, detail.value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<AddressForm store=store style=styleText @input=typed>
