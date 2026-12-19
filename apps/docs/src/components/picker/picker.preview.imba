import { Picker, PickerStore } from 'simba/picker'
import { changedValues } from '../../docs/preview-values'

# Renders a Picker for the docs from the playground's values (see picker.docs.ts), carried into
# the tag by one PickerStore.
#
# Picking a row and opening the list both change the store, so the playground is told: its
# `value` field follows what was picked, and its `open` switch follows the list.
export tag PickerPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = PickerStore.create!

	#applied = {}

	# The multiple form keeps its answer in `values`, the single form in `value`, so the
	# playground is told whichever one moved.
	def chose e
		return unless change
		const field = store.multiple ? 'values' : 'value'
		const value = store.multiple ? store.values : e.detail.value
		#applied = { ...#applied, [field]: value }
		change(field, value)

	def opened e
		return unless change
		const open = !!e.detail
		return if open == !!#applied.open
		#applied = { ...#applied, open: open }
		change('open', open)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Picker store=store style=styleText @change=chose @open=opened>
