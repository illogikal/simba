# The Spacer's own rules: there is no Spectrum CSS for layout, so they are all in the file's
# "Local styles" section.
import './spacer.styles'
import { SpacerStore } from './spacer.store'
import { connectProps } from '../../lib/store-tag'
import { applyLayoutVars, layoutSpacing } from '../../lib/layout'

export * from './spacer.store'

# Room in a Flex: all that is left, or a set amount.
#
#   <Flex align='center'> <Heading> "Inbox"; <Spacer>; <ActionButton …>   # the button at the end
#   <Flex> <Button> "Back"; <Spacer size='600'>; <Button> "Next"
#
# It is nothing to a screen reader, and nothing to click.
export tag Spacer
	def rendered
		applyLayoutVars(self, { '--spectrum-spacer-size': layoutSpacing(self.size) })

	def render
		<self.spectrum-Spacer .spectrum-Spacer--fixed=!!self.size ariaHidden='true'>

connectProps(Spacer, SpacerStore)
