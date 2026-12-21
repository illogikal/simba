import { FloatingActionButton, FloatingActionButtonStore } from 'simba/floating-action-button'

# Renders a FloatingActionButton for the docs from the playground's values (see
# floating-action-button.docs.ts), carried into the tag by one FloatingActionButtonStore.
#
# Where it floats is the page's business rather than the button's, so the preview does what a
# page would: a corner of its own for the button to sit in, which is also the only way to see
# that it floats at all.
export tag FloatingActionButtonPreview
	prop values = {}
	prop styleText = ''

	store = FloatingActionButtonStore.create!

	def render
		store.update(values)
		<self>
			<div.docs-FabPreview>
				<div.docs-FabPreview-corner>
					<FloatingActionButton store=store style=styleText>

global css .docs-FabPreview
	position: relative
	inline-size: 320px
	max-inline-size: 100%
	block-size: 160px
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-gray-100)

global css .docs-FabPreview-corner
	position: absolute
	inset-block-end: var(--spectrum-spacing-300)
	inset-inline-end: var(--spectrum-spacing-300)
