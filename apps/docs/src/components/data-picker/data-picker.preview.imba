import { DataPicker, DataPickerStore } from 'simba/data-picker'
import { changedValues } from '../../docs/preview-values'

# Renders a DataPicker for the docs from the playground's values (see data-picker.docs.ts).
#
# The same shape as the combo box's preview, because a DataPicker is a combo box: one store, only
# what the playground actually changed written into it, and what the page picks handed back so the
# Options tab shows it. What this one does not carry is `options` — the rows come from the pack
# named by `kind`, which is the whole point of the component.
export tag DataPickerPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = DataPickerStore.create!

	#applied = {}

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
			<DataPicker store=store style=styleText @input=typed @change=picked @open=opened>
