import { Stepper, StepperStore } from 'simba/stepper'
import { changedValues } from '../../docs/preview-values'

# Renders a Stepper for the docs from the playground's values (see stepper.docs.ts), carried
# into the tag by one StepperStore.
#
# The stepper moves its own number, so the playground's `value` field follows it.
export tag StepperPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = StepperStore.create!

	#applied = {}

	def changed e
		return unless change
		#applied = { ...#applied, value: e.detail.value }
		change('value', e.detail.value)

	def render
		const changed_ = changedValues(#applied, values)
		if changed_
			#applied = { ...values }
			store.update(changed_)
		<self>
			<Stepper store=store style=styleText @change=changed>
