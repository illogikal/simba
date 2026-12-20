import { TagGroup, TagGroupStore } from 'simba/tag-group'
import { changedValues } from '../../docs/preview-values'

# Renders a TagGroup for the docs from the playground's values (see tag-group.docs.ts), carried
# into the tag by one TagGroupStore. Picking and removing in the page go back to the playground,
# so the Options tab and the code window show what was done — and only what the playground
# changed is pushed back in, or a removed tag would come straight back.
export tag TagGroupPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = TagGroupStore.create!

	#applied = {}

	def picked e
		change and change('selected', e.detail.selected.join(','))

	def removed e
		change and change('tags', e.detail.tags.join(','))

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<TagGroup store=store style=styleText @change=picked @remove=removed>
