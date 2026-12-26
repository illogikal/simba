# The Toolbar's own rules: there is no Spectrum CSS for it, so they are all in the file's
# "Local styles" section.
import './toolbar.styles'
import { ToolbarStore } from './toolbar.store'
import { connectStore } from '../../lib/store-tag'
import { applyLayoutVars, layoutSpacing } from '../../lib/layout'

export * from './toolbar.store'

# What can take focus inside a toolbar. Disabled controls are left out: the arrow keys skip them.
const FOCUSABLE = 'button, input, select, textarea, a[href], [tabindex], [role="button"], [role="switch"], [role="checkbox"]'

# Keys a text field needs for itself: in one, left and right move the caret, not the focus.
def typesText el
	return no unless el
	return yes if el.isContentEditable
	const tag = el.tagName
	return yes if tag == 'TEXTAREA'
	tag == 'INPUT' and !['button', 'checkbox', 'radio', 'range', 'color', 'submit', 'reset', 'file'].includes(el.type)

# A row of controls — buttons, pickers, a switch, a search — that the keyboard treats as one
# stop, as ARIA's toolbar pattern has it: Tab comes in on the control last used, the arrow keys
# move between controls (Home and End to the ends), and Tab leaves.
#
#   <Toolbar label='Formatting'>
#   	<ActionButton icon='TextBold' label='Bold' hideLabel>
#   	<Picker label='Size' options=…>
#   	<Spacer>
#   	<Search label='Find'>
#
# In a text field the left and right keys stay the field's, for its caret; Home and End too.
# Controls with lists of their own (a picker's, a menu's) keep their up and down keys.
# `plainTabbing` turns all of this off, for a bar whose every control should be its own stop.
export tag Toolbar
	#current = null

	# The controls, in order: the focusable things inside, not the ones inside a popover of one
	# of them (a picker's open list), and not disabled ones.
	get items
		const all = Array.from(self.querySelectorAll(FOCUSABLE))
		all.filter do(el)
			return no if el.disabled or el.getAttribute('aria-disabled') == 'true'
			return no if el.closest('.spectrum-Popover, [role="listbox"], [role="menu"], [popover], dialog')
			return no if el.closest('.spectrum-Toolbar') != self
			# a control's own inner parts that are not stops of their own
			return no if el.getAttribute('tabindex') == '-1' and !el.hasAttribute('data-simba-toolbar')
			el.getClientRects().length > 0

	# One stop: the current control has tabindex 0, the rest -1, each marked as set by the
	# toolbar so it can be given back.
	def rendered
		applyLayoutVars(self, { '--spectrum-toolbar-gap': layoutSpacing(store.gap) })
		rove!

	def rove
		const list = items
		if store.plainTabbing
			for el in list when el.hasAttribute('data-simba-toolbar')
				el.removeAttribute('data-simba-toolbar')
				el.removeAttribute('tabindex')
			return
		#current = list[0] unless #current and list.includes(#current)
		for el in list
			el.setAttribute('data-simba-toolbar', '')
			el.setAttribute('tabindex', el == #current ? '0' : '-1')

	def focusOn el
		return unless el
		#current = el
		rove!
		el.focus!

	def handleFocusin e
		return if store.plainTabbing
		const list = items
		const item = list.find(do $1 == e.target or $1.contains(e.target))
		if item and item != #current
			#current = item
			rove!

	def handleKeydown e
		return if store.plainTabbing or e.altKey or e.ctrlKey or e.metaKey
		const list = items
		const at = list.findIndex(do $1 == e.target or $1.contains(e.target))
		return if at < 0
		const rtl = globalThis.getComputedStyle(self).direction == 'rtl'
		let next = -1
		if e.key == 'ArrowRight' or e.key == 'ArrowLeft'
			return if typesText(e.target)
			const forward = (e.key == 'ArrowRight') != rtl
			next = (at + (forward ? 1 : list.length - 1)) % list.length
		elif e.key == 'Home' or e.key == 'End'
			return if typesText(e.target)
			next = e.key == 'Home' ? 0 : list.length - 1
		return if next < 0
		e.preventDefault!
		focusOn(list[next])

	<self.spectrum-Toolbar
		.spectrum-Toolbar--wrap=store.wrap
		role='toolbar'
		ariaLabel=(store.label or null)
		ariaOrientation='horizontal'
		@focusin=handleFocusin
		@keydown=handleKeydown
	>
		<slot>

connectStore(Toolbar, ToolbarStore)
