import { InFieldButton, InFieldButtonStore } from 'simba/in-field-button'

# Renders a InFieldButton for the docs from the playground's values (see in-field-button.docs.ts),
# carried into the tag by one InFieldButtonStore.
export tag InFieldButtonPreview
	prop values = {}
	prop styleText = ''

	store = InFieldButtonStore.create!

	def render
		store.update(values)
		<self>
			<InFieldButton store=store style=styleText>
