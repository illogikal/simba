import { GalleryCard, GalleryCardStore } from 'simba/gallery-card'
import { CARD_EXAMPLE } from '../card/card.preview'

# Renders a GalleryCard for the docs from the playground's values (see gallery-card.docs.ts),
# carried into the tag by one GalleryCardStore. The picture is the card's own drawing, shared
# with the card's page.
export tag GalleryCardPreview
	prop values = {}
	prop styleText = ''

	store = GalleryCardStore.create!

	#applied = ''

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update({ ...values, coverPhoto: values.coverPhoto or CARD_EXAMPLE })
		<self.docs-GalleryCardDemo>
			<GalleryCard store=store style=styleText>
