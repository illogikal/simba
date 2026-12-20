import { StatusLight, StatusLightStore } from 'simba/status-light'

# Renders a StatusLight for the docs from the playground's values (see status-light.docs.ts),
# carried into the tag by one StatusLightStore.
export tag StatusLightPreview
	prop values = {}
	prop styleText = ''

	store = StatusLightStore.create!

	def render
		store.update(values)
		<self>
			<StatusLight store=store style=styleText>
