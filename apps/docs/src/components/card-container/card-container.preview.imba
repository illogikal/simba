import { Card } from 'simba/card'
import { CardContainer, CardContainerStore } from 'simba/card-container'
import { t } from '../../i18n/index'
import { CARD_EXAMPLE } from '../card/card.preview'

# Renders a CardContainer for the docs from the playground's values (see
# card-container.docs.ts), carried into the tag by one CardContainerStore.
#
# A container has no cards of its own: they are its children. Four of them is enough to show
# the grid wrapping, and to show a scrolling row running past the edge.
export tag CardContainerPreview
	prop values = {}
	prop styleText = ''

	store = CardContainerStore.create!

	get titles
		[
			t("components.card-container.demo.report")
			t("components.card-container.demo.photos")
			t("components.card-container.demo.notes")
			t("components.card-container.demo.budget")
		]

	def render
		store.update(values)
		<self.docs-CardContainerDemo>
			<CardContainer store=store style=styleText>
				for title, index in titles
					<Card key=index title=title coverPhoto=CARD_EXAMPLE>
