import { IllustratedMessage, IllustratedMessageStore } from 'simba/illustrated-message'

# Renders a IllustratedMessage for the docs from the playground's values (see illustrated-message.docs.ts),
# carried into the tag by one IllustratedMessageStore.
export tag IllustratedMessagePreview
	prop values = {}
	prop styleText = ''

	store = IllustratedMessageStore.create!

	def render
		store.update(values)
		<self>
			<IllustratedMessage store=store style=styleText>
