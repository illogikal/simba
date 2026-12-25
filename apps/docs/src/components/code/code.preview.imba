import { Code, CodeStore } from 'simba/code'

# Renders a Code for the docs from the playground's values (see code.docs.ts),
# carried into the tag by one CodeStore.
export tag CodePreview
	prop values = {}
	prop styleText = ''

	store = CodeStore.create!

	def render
		store.update(values)
		<self>
			<Code store=store style=styleText>
