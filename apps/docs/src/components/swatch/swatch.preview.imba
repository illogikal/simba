import { Swatch, SwatchStore } from 'simba/swatch'

# Renders a Swatch for the docs from the playground's values (see swatch.docs.ts), carried into
# the tag by one SwatchStore.
export tag SwatchPreview
	prop values = {}
	prop styleText = ''

	store = SwatchStore.create!

	def render
		store.update(values)
		<self>
			<Swatch store=store style=styleText>
