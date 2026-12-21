import { Asset, AssetStore } from 'simba/asset'

# Renders an Asset for the docs from the playground's values (see asset.docs.ts), carried into
# the tag by one AssetStore.
#
# An asset fills the box it is given, so the demo gives it one: on a card that box is the
# card's own frame.
export tag AssetPreview
	prop values = {}
	prop styleText = ''

	store = AssetStore.create!

	def render
		store.update(values)
		<self.docs-AssetDemo>
			<Asset store=store style=styleText>
