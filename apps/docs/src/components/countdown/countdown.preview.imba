import { Countdown, CountdownStore } from 'simba/countdown'
import { changedValues } from '../../docs/preview-values'

# Renders a Countdown for the docs from the playground's values (see countdown.docs.ts),
# carried into the tag by one CountdownStore. The tag owns the clock, so the preview only
# hands over what the playground changed.
export tag CountdownPreview
	prop values = {}
	prop styleText = ''

	store = CountdownStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Countdown store=store style=styleText>
