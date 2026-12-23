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
	prop change = null

	store = ColorSliderStore.create!

	#applied = {}

	# Dragging the handle in the page is the same as moving it in the playground: the channel
	# it carries goes back, so the Options tab and the code window show it.
	def moved e
		return unless change
		const channel = e.detail.channel
		if channel == 'range' then change('position', e.detail.value)
		elif channel == 'hue' then change('hue', e.detail.hue)
		elif channel == 'alpha' then change('alpha', e.detail.alpha)
		elif channel == 'x' then change('x', e.detail.x)
		elif channel == 'y' then change('y', e.detail.y)
		# `color` works both ways, so it follows the handle whichever axis moved.
		change('color', e.detail.color) if e.detail.color

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-ColorPreview>
			<ColorSlider store=store style=styleText @input=moved @change=moved>
			<ColorReadout detail=store.detail>
