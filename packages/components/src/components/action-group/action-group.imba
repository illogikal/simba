# All of the ActionGroup's styles: Spectrum's action group CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './action-group.styles'
import { ActionGroupStore } from './action-group.store'
import { connectStore } from '../../lib/store-tag'

export * from './action-group.store'

# Spectrum action group: a row (or column) of action buttons that belong together — a toolbar.
# The buttons are its children, and each one marks itself as an item of the group:
#
#   <ActionGroup label='Text formatting'>
#       <ActionButton item icon='TextBold' label='Bold' hideLabel>
#       <ActionButton item icon='TextItalic' label='Italic' hideLabel>
#
#   <ActionGroup compact label='View'>       # one shared outline, no gaps
#   <ActionGroup vertical justified>         # a column, buttons stretched
#
# Each button keeps its own state, including `selected`: the group arranges them and names the
# set, it does not decide which one is on.
#
# Keyboard: in a toolbar the arrow keys move between the buttons, with Home and End for the
# ends. Every button also stays reachable with Tab — the group does not take over the tab
# order, so a button is never skipped by someone who tabs through the page.
export tag ActionGroup
	# The group's buttons, in document order, skipping any that are disabled.
	get buttons
		Array.from(self.querySelectorAll('.spectrum-ActionButton')).filter do(button)
			!button.disabled and button.getAttribute('aria-disabled') != 'true'

	def moveFocus e, step
		const list = buttons
		return if list.length < 2
		const at = list.indexOf(e.target.closest('.spectrum-ActionButton'))
		return if at < 0
		e.preventDefault!
		# wraps around: a toolbar is a ring, not a line with two dead ends
		list[(at + step + list.length) % list.length].focus!

	def focusEnd e, which
		const list = buttons
		return unless list.length
		e.preventDefault!
		(which == 'first' ? list[0] : list[list.length - 1]).focus!

	def onkeydown e
		return unless store.takesArrowKeys
		const forward = store.vertical ? 'ArrowDown' : 'ArrowRight'
		const back = store.vertical ? 'ArrowUp' : 'ArrowLeft'
		if e.key == forward then moveFocus(e, 1)
		elif e.key == back then moveFocus(e, -1)
		elif e.key == 'Home' then focusEnd(e, 'first')
		elif e.key == 'End' then focusEnd(e, 'last')

	<self.spectrum-ActionGroup-host>
		# the group is an element of its own rather than the tag's own: on <self>, Imba sets
		# `role` as a property, which ARIA reflection exposes but no attribute selector or test
		# can see
		<div.spectrum-ActionGroup.{store.sizeClass}
			.spectrum-ActionGroup--vertical=store.vertical
			.spectrum-ActionGroup--compact=store.compact
			.spectrum-ActionGroup--quiet=store.quiet
			.spectrum-ActionGroup--justified=store.justified
			role=store.role
			ariaLabel=(store.label or null)
			ariaOrientation=(store.role == 'toolbar' ? store.orientation : null)
			@keydown=onkeydown
		>
			<slot>

connectStore(ActionGroup, ActionGroupStore)
