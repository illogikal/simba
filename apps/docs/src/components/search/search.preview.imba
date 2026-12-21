import { Search, SearchStore } from 'simba/search'
import { changedValues } from '../../docs/preview-values'

# Renders a Search for the docs from the playground's values (see search.docs.ts), carried into
# the tag by one SearchStore.
#
# The field holds its own text, its own chips and its own open list, so what the reader types,
# picks, removes or drags goes back into the playground's fields.
export tag SearchPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SearchStore.create!

	#applied = {}

	def typed e
		return unless change
		#applied = { ...#applied, value: e.detail.value }
		change('value', e.detail.value)

	def chose e
		return unless change
		#applied = { ...#applied, value: store.value }
		change('value', store.value)

	def tagged e
		return unless change
		const tags = (e.detail.tags or []).join(', ')
		#applied = { ...#applied, tags: tags }
		change('tags', tags)

	def opened e
		return unless change
		const open = !!e.detail
		return if open == !!#applied.open
		#applied = { ...#applied, open: open }
		change('open', open)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-SearchDemo>
			<Search store=store style=styleText @input=typed @select=chose @clear=typed @tags=tagged @open=opened>

global css .docs-SearchDemo
	inline-size: min(340px, 100%)
