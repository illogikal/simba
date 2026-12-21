import { ColorLoupe, ColorLoupeStore } from 'simba/color-loupe'

# Renders a ColorLoupe for the docs from the playground's values (see color-loupe.docs.ts),
# carried into the tag by one ColorLoupeStore.
#
# Like the handle, the loupe hangs from a point: it sits above the handle it belongs to. The
# stage gives it that point and the room above to rise into.
export tag ColorLoupePreview
	prop values = {}
	prop styleText = ''

	store = ColorLoupeStore.create!

	def render
		store.update(values)
		<self.docs-ColorLoupeDemo>
			<div.docs-ColorLoupeDemo-stage>
				<ColorLoupe store=store style=styleText>
