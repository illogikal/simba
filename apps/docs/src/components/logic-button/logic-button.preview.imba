import { LogicButton, LogicButtonStore } from 'simba/logic-button'
import { changedValues } from '../../docs/preview-values'

# Renders a LogicButton for the docs from the playground's values (see logic-button.docs.ts),
# carried into the tag by one LogicButtonStore.
#
# The button changes its own operator when it is pressed, so only what the playground changed
# is written into the store and the new operator is handed back — otherwise the next render
# would put the old one straight back.
export tag LogicButtonPreview
	prop values = {}
	prop styleText = ''
	prop change = null

	store = LogicButtonStore.create!

	#applied = {}

	def switched e
		return unless change
		#applied = { ...#applied, operator: e.detail.operator }
		change('operator', e.detail.operator)

	def render
		const changed = changedValues(#applied, values)
		if changed
			#applied = { ...values }
			store.update(changed)
		<self>
			<LogicButton store=store style=styleText @change=switched>
