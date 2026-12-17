import { DatePicker, DatePickerStore } from 'simba/date-picker'
import { changedValues } from '../../docs/preview-values'

# Renders a DatePicker for the docs from the playground's values (see date-picker.docs.ts),
# carried into the tag by one DatePickerStore. Picking a day writes into that same store, so
# the Options tab shows the day that was picked.
export tag DatePickerPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = DatePickerStore.create!

	#applied = {}

	# Picking a day in the page is the same as changing it in the playground: the day (and the
	# far end of a range) goes back, so the Options tab and the code window show it.
	def picked e
		return unless change
		change('value', e.detail.value)
		change('end', e.detail.end)

	def opened e
		change and change('open', e.detail)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<DatePicker store=store style=styleText @change=picked @open=opened>
