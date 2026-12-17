import { Dial, DialStore } from 'simba/dial'
import { changedValues } from '../../docs/preview-values'

# Renders a Dial for the docs from the playground's values (see dial.docs.ts), carried into
# the tag by one DialStore. Turning the dial writes into that same store, so the Options tab
# shows the value it has been turned to.
export tag DialPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = DialStore.create!

	#applied = {}

	# Turning the dial in the page is the same as changing it in the playground: the value goes
	# back, so the Options tab and the code window show what it has been turned to.
	def turned e
		change and change('value', e.detail.value)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<Dial store=store style=styleText @input=turned @change=turned>
