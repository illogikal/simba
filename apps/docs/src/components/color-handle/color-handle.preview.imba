import { ColorHandle, ColorHandleStore } from 'simba/color-handle'

# Renders a ColorHandle for the docs from the playground's values (see color-handle.docs.ts),
# carried into the tag by one ColorHandleStore.
#
# A handle places itself against the point it is given, half its own size up and to the start,
# so on its own it would hang off the top-left corner of the page. The stage gives it a point
# to sit on — which is all a colour area, a slider or a wheel does for it.
export tag ColorHandlePreview
	prop values = {}
	prop styleText = ''

	store = ColorHandleStore.create!

	def render
		store.update(values)
		<self.docs-ColorHandleDemo>
			<div.docs-ColorHandleDemo-stage>
				<ColorHandle store=store style=styleText>
