import { AssetCard, AssetCardStore } from 'simba/asset-card'

# Renders an AssetCard for the docs from the playground's values (see asset-card.docs.ts),
# carried into the tag by one AssetCardStore.
#
# A card that can be picked keeps that state itself, so picking it in the demo tells the
# playground, the way the action bar does when it closes itself.
export tag AssetCardPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = AssetCardStore.create!
	#applied = ''

	def picked e
		change('selected', e.detail) if change

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update(values)
		<self.docs-AssetCardDemo>
			<AssetCard store=store style=styleText @select=picked>
