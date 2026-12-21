import { Card, CardStore } from 'simba/card'
import { t } from '../../i18n/index'

# A drawing kept with the docs rather than a photograph: it needs no network, it is the same
# in every run of the snapshot tests, and it says "picture" at any size.
export const CARD_EXAMPLE = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 120 80%22%3E%3Cdefs%3E%3ClinearGradient id=%22s%22 x1=%220%22 y1=%220%22 x2=%220%22 y2=%221%22%3E%3Cstop offset=%220%22 stop-color=%22%236fb1e8%22%2F%3E%3Cstop offset=%221%22 stop-color=%22%23f2c9a0%22%2F%3E%3C%2FlinearGradient%3E%3C%2Fdefs%3E%3Crect width=%22120%22 height=%2280%22 fill=%22url(%23s)%22%2F%3E%3Cpath d=%22M0 62l30-22 24 16 22-26 44 32v18H0z%22 fill=%22%234a7a5c%22%2F%3E%3Ccircle cx=%2296%22 cy=%2220%22 r=%2210%22 fill=%22%23fff3c4%22%2F%3E%3C%2Fsvg%3E'

# Renders a Card for the docs from the playground's values (see card.docs.ts), carried into
# the tag by one CardStore.
export tag CardPreview
	prop values = {}
	prop styleText = ''

	store = CardStore.create!

	# the values as they were last pushed into the store: pushing them on every render would
	# undo a pick, because `selected` is a value of the playground's too
	#applied = ''

	def render
		const next = JSON.stringify(values)
		if next != #applied
			#applied = next
			store.update({ ...values, coverPhoto: values.coverPhoto or CARD_EXAMPLE })
		<self.docs-CardDemo .docs-CardDemo--horizontal=(store.orientation == 'horizontal')>
			<Card store=store style=styleText>
