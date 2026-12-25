import { Thumbnail, ThumbnailStore } from 'simba/thumbnail'

# Renders a Thumbnail for the docs from the playground's values (see thumbnail.docs.ts),
# carried into the tag by one ThumbnailStore.
export tag ThumbnailPreview
	prop values = {}
	prop styleText = ''

	store = ThumbnailStore.create!

	def render
		store.update(values)
		<self>
			<Thumbnail store=store style=styleText>
