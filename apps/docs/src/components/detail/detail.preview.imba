import { Detail, DetailStore } from 'simba/detail'

# Renders a Detail for the docs from the playground's values (see detail.docs.ts),
# carried into the tag by one DetailStore.
export tag DetailPreview
	prop values = {}
	prop styleText = ''

	store = DetailStore.create!

	def render
		store.update(values)
		<self>
			<Detail store=store style=styleText>
