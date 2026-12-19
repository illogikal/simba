import { HelpText, HelpTextStore } from 'simba/help-text'

# Renders a HelpText for the docs from the playground's values (see help-text.docs.ts),
# carried into the tag by one HelpTextStore.
export tag HelpTextPreview
	prop values = {}
	prop styleText = ''

	store = HelpTextStore.create!

	def render
		store.update(values)
		<self>
			<HelpText store=store style=styleText>
