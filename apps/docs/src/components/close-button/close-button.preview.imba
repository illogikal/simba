import { CloseButton, CloseButtonStore } from 'simba/close-button'

# Renders a CloseButton for the docs from the playground's values (see close-button.docs.ts),
# carried into the tag by one CloseButtonStore.
export tag CloseButtonPreview
	prop values = {}
	prop styleText = ''

	store = CloseButtonStore.create!

	def render
		store.update(values)
		<self>
			<CloseButton store=store style=styleText>
