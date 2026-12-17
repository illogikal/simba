import { CycleButton, CycleButtonStore } from 'simba/cycle-button'
import { changedValues } from '../../docs/preview-values'

# Renders a CycleButton for the docs from the playground's values (see cycle-button.docs.ts),
# carried into the tag by one CycleButtonStore. Pressing it steps the store's own index, so
# the Options tab follows the button as well as the other way round.
export tag CycleButtonPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = CycleButtonStore.create!

	#applied = {}

	# Pressing the button in the page is the same as stepping it in the playground: the index
	# goes back, and a half-on button settles, so both say the same thing.
	def stepped e
		return unless change
		change('index', e.detail.index)
		change('indeterminate', e.detail.indeterminate)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<CycleButton store=store style=styleText @change=stepped>
