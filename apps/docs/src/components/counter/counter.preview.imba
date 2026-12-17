import { Counter, CounterStore } from 'simba/counter'
import { changedValues } from '../../docs/preview-values'

# Renders a Counter for the docs from the playground's values (see counter.docs.ts), carried
# into the tag by one CounterStore. Only what actually changed is pushed in, so switching a
# field that has nothing to do with the count doesn't start it again.
export tag CounterPreview
	prop values = {}
	prop styleText = ''

	store = CounterStore.create!

	#applied = {}

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Counter store=store style=styleText>
