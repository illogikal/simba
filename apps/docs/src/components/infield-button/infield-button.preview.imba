import { InfieldButton, InfieldButtonStore } from 'simba/infield-button'

# Renders a InfieldButton for the docs from the playground's values (see infield-button.docs.ts),
# carried into the tag by one InfieldButtonStore.
export tag InfieldButtonPreview
	prop values = {}
	prop styleText = ''

	store = InfieldButtonStore.create!

	def render
		store.update(values)
		<self>
			<InfieldButton store=store style=styleText>
