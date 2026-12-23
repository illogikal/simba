import { ColorArea, ColorAreaStore } from 'simba/color-area'
import { changedValues } from '../../docs/preview-values'
import { ColorReadout } from '../../docs/color-readout'

# Renders a ColorArea for the docs from the playground's values (see color-area.docs.ts),
# carried into the tag by one ColorAreaStore, with everything it is picking shown underneath —
# the same object a page gets on `input` and `change`.
#
# Only what the playground actually changed is pushed into the store. Pushing the lot would
# undo a drag — the axes are fields of the playground's too — so turning `disabled` on would
# send the handle back to where the preset left it.
export tag ColorAreaPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = ColorAreaStore.create!

	#applied = {}

	# Dragging the handle in the page is the same as moving it in the playground: where it was
	# put goes back, so the Options tab and the code window show the color that was picked.
	def moved e
		return unless change
		change('hue', e.detail.hue)
		change('x', e.detail.x)
		change('y', e.detail.y)
		# `color` works both ways, so it follows the handle rather than sitting on the color
		# the area used to be showing.
		change('color', e.detail.color) if e.detail.color

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-ColorPreview>
			<ColorArea store=store style=styleText @input=moved @change=moved>
			<ColorReadout detail=store.detail>
