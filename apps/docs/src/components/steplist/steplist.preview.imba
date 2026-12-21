import { Steplist, SteplistStore } from 'simba/steplist'
import { changedValues } from '../../docs/preview-values'

# Renders a Steplist for the docs from the playground's values (see steplist.docs.ts), carried
# into the tag by one SteplistStore.
#
# An interactive list moves the reader itself, so the playground's `at` field follows it.
export tag SteplistPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = SteplistStore.create!

	#applied = {}

	def moved e
		return unless change
		#applied = { ...#applied, at: e.detail.at }
		change('at', e.detail.at)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self.docs-SteplistDemo>
			<Steplist store=store style=styleText @change=moved>

global css .docs-SteplistDemo
	display: flex
	justify-content: center
	min-inline-size: 320px
