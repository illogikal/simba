import { Body, BodyStore } from 'simba/body'

# Renders a Body for the docs from the playground's values (see body.docs.ts),
# carried into the tag by one BodyStore.
export tag BodyPreview
	prop values = {}
	prop styleText = ''

	store = BodyStore.create!

	def render
		store.update(values)
		<self>
			<Body store=store style=styleText>
