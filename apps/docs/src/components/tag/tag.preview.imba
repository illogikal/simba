import { Tag, TagStore } from 'simba/tag'

# Renders a Tag for the docs from the playground's values (see tag.docs.ts), carried into the
# tag by one TagStore.
export tag TagPreview
	prop values = {}
	prop styleText = ''

	store = TagStore.create!

	def render
		store.update(values)
		<self>
			<Tag store=store style=styleText>
