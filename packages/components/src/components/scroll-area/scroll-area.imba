# The ScrollArea's own rules: there is no Spectrum CSS for it, so they are all in the file's
# "Local styles" section.
import './scroll-area.styles'
import { ScrollAreaStore } from './scroll-area.store'
import { connectStore } from '../../lib/store-tag'
import { applyLayoutVars, layoutLength } from '../../lib/layout'

export * from './scroll-area.store'

# A box that scrolls by itself, and keeps the scroll to itself.
#
#   <ScrollArea maxHeight=320 label='Messages'> for m in mail: <MailRow …>
#   <ScrollArea direction='horizontal' label='Comparison'> <Table …>
#
# Named, it is a region with a Tab stop of its own, so the keyboard can scroll it (axe asks for
# this: a scrolling region nobody can focus can't be scrolled without a mouse).
export tag ScrollArea
	# `tabIndex=null` would set the property to 0 rather than take the stop away, so the Tab stop
	# is given and taken here
	def rendered
		applyLayoutVars(self, { '--spectrum-scroll-area-max-height': layoutLength(store.maxHeight) })
		if store.label
			self.setAttribute('tabindex', '0') unless self.getAttribute('tabindex') == '0'
		elif self.hasAttribute('tabindex')
			self.removeAttribute('tabindex')

	<self.spectrum-ScrollArea.{store.overflowClass}
		.spectrum-ScrollArea--contain=store.contain
		role=(store.label ? 'region' : null)
		ariaLabel=(store.label or null)
	>
		<slot>

connectStore(ScrollArea, ScrollAreaStore)
