# The VisuallyHidden's own rules: there is no Spectrum CSS for it, so they are all in the file's
# "Local styles" section.
import './visually-hidden.styles'
import { VisuallyHiddenStore } from './visually-hidden.store'
import { connectProps } from '../../lib/store-tag'

export * from './visually-hidden.store'

# Words a screen reader reads and the page doesn't show: a column's name over its tick boxes,
# what an icon button does in a sentence, "(opens in a new tab)".
#
#   <VisuallyHidden> "Select all rows"
#   <VisuallyHidden focusable> <a href='#main'> "Skip to content"
#
# Not `display: none` and not `hidden`: those hide it from a screen reader too.
export tag VisuallyHidden
	def render
		<self.spectrum-VisuallyHidden .spectrum-VisuallyHidden--focusable=self.focusable>
			<slot>

connectProps(VisuallyHidden, VisuallyHiddenStore)
