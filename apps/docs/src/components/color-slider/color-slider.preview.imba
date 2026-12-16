import { ColorSlider, ColorSliderStore } from 'simba/color-slider'
import { changedValues } from '../../docs/preview-values'
import { ColorReadout } from '../../docs/color-readout'

# Renders a ColorSlider for the docs from the playground's values (see color-slider.docs.ts),
# carried into the tag by one ColorSliderStore, with everything it is picking shown underneath —
# the same object a page gets on `input` and `change`.
#
# Only what the playground actually changed is pushed into the store: the channel it is on is
# a field of the playground's as well as the slider's, and pushing the lot would undo a drag.
export tag ColorSliderPreview
	prop values = {}
	prop styleText = ''

	store = ColorSliderStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.isn-ColorPreview>
			<ColorSlider store=store style=styleText @input=imba.commit! @change=imba.commit!>
			<ColorReadout detail=store.detail>
