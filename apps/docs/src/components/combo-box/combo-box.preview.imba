import { ComboBox, ComboBoxStore } from 'simba/combo-box'
import { changedValues } from '../../docs/preview-values'

# Renders a ComboBox for the docs from the playground's values (see combo-box.docs.ts),
# carried into the tag by one ComboBoxStore. Typing and picking write into that same store, so
# the Options tab shows what has been picked.
export tag ComboBoxPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ComboBoxStore.create!

	#applied = {}

	# Typing and picking in the page are the same as changing them in the playground: what was
	# picked goes back, so the Options tab and the code window show it.
	def picked e
		return unless change
		if e.detail.multiple
			change('values', e.detail.values.join(','))
		else
			change('value', e.detail.value)
			change('text', e.detail.text)

	def typed e
		change and change('text', e.detail.text)

	def opened e
		change and change('open', e.detail)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<ComboBox store=store style=styleText @input=typed @change=picked @open=opened>
