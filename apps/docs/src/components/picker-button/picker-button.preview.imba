import { PickerButton, PickerButtonStore } from 'simba/picker-button'

# Renders a PickerButton for the docs from the playground's values (see picker-button.docs.ts),
# carried into the tag by one PickerButtonStore.
export tag PickerButtonPreview
	prop values = {}
	prop styleText = ''

	store = PickerButtonStore.create!

	def render
		store.update(values)
		<self>
			<PickerButton store=store style=styleText>
