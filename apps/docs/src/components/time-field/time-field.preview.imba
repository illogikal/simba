import { TimeField, TimeFieldStore } from 'simba/time-field'
import { changedValues } from '../../docs/preview-values'

# Renders a TimeField for the docs from the playground's values (see time-field.docs.ts),
# carried into the tag by one TimeFieldStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), as on the
# spacing and color fields: writing every value on every render puts the playground's own back a
# frame later, so a time typed into the field would be wiped before it was read, and the list
# would shut the moment it opened.
export tag TimeFieldPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TimeFieldStore.create!

	#applied = {}

	# The field and the list both write to the store, which the playground cannot see by itself,
	# so the time they settle on is handed back to it.
	def settled e
		return unless change
		const time = e.detail and e.detail.value
		return if time == null
		#applied = { ...#applied, value: time, text: '' }
		change('value', time)

	def opened e
		return unless change
		#applied = { ...#applied, open: !!(e.detail and e.detail.open) }
		change('open', !!(e.detail and e.detail.open))

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<TimeField store=store style=styleText @change=settled @open=opened>
