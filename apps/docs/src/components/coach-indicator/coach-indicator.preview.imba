import { CoachIndicator, CoachIndicatorStore } from 'simba/coach-indicator'

# Renders a CoachIndicator for the docs from the playground's values (see
# coach-indicator.docs.ts), carried into the tag by one CoachIndicatorStore.
#
# The light rings are for a dark surface and the dark ones for a light surface, so the demo
# puts the matching one behind them rather than leaving one of the two invisible.
export tag CoachIndicatorPreview
	prop values = {}
	prop styleText = ''

	store = CoachIndicatorStore.create!

	def render
		store.update(values)
		<self.docs-CoachIndicatorDemo
			.docs-CoachIndicatorDemo--dark=(store.variant == 'light')
			.docs-CoachIndicatorDemo--light=(store.variant == 'dark')
		>
			<CoachIndicator store=store style=styleText>
