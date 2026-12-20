import { SwatchGroup, SwatchGroupStore } from 'simba/swatch-group'
import { changedValues } from '../../docs/preview-values'

# Renders a SwatchGroup for the docs from the playground's values (see swatch-group.docs.ts),
# carried into the tag by one SwatchGroupStore. Picking in the page goes back to the playground,
# so the Options tab and the code window show what was picked — and only what the playground
# changed is pushed back in, or the next render would undo the pick.
export tag SwatchGroupPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SwatchGroupStore.create!

	#applied = {}

	def picked e
		change and change('selected', e.detail.selected.join(','))

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<SwatchGroup store=store style=styleText @change=picked>
