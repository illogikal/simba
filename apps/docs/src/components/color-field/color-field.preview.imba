import { ColorField, ColorFieldStore } from 'simba/color-field'
import { changedValues } from '../../docs/preview-values'

# Renders a ColorField for the docs from the playground's values (see color-field.docs.ts),
# carried into the tag by one ColorFieldStore.
#
# Only what the playground actually changed is pushed into the store (`changedValues`), so a
# color typed into the field or picked from the picker stays there: writing every value on
# every render would put the playground's `value` back a frame later and the typing would
# never be seen.
export tag ColorFieldPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ColorFieldStore.create!

	#applied = {}

	# The field and the picker both write to the store, which the playground cannot see by
	# itself, so what they settle on is handed back to it.
	def settled e
		return unless change
		const color = e.detail and e.detail.value
		return if color == null
		#applied = { ...#applied, value: color }
		change('value', color)

	def opened e
		return unless change
		#applied = { ...#applied, open: !!e.detail }
		change('open', !!e.detail)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<ColorField store=store style=styleText @change=settled @open=opened>
