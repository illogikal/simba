import { SpacingField, SpacingFieldStore } from 'simba/spacing-field'
import { changedValues } from '../../docs/preview-values'

# Renders a SpacingField for the docs from the playground's values (see spacing-field.docs.ts),
# carried into the tag by one SpacingFieldStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), as on the
# color field: writing every value on every render puts the playground's own back a frame later,
# so a length typed into the field would never be seen, the list would shut the moment it opened,
# and `resolved` — which the tag writes, because only the tag has an element to resolve against —
# would be wiped on the next render.
export tag SpacingFieldPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SpacingFieldStore.create!

	#applied = {}

	# The field and the list both write to the store, which the playground cannot see by itself,
	# so what they settle on is handed back to it.
	def settled e
		return unless change
		const length = e.detail and e.detail.value
		return if length == null
		#applied = { ...#applied, value: length }
		change('value', length)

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
			<SpacingField store=store style=styleText @change=settled @open=opened>
