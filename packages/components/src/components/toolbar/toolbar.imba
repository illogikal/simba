# The Toolbar's own rules: there is no Spectrum CSS for it, so they are all in the file's
# "Local styles" section.
import './toolbar.styles'
import { ToolbarStore } from './toolbar.store'
import { connectStore, setByProp } from '../../lib/store-tag'
import { applyLayoutVars, layoutSpacing, unwatchWidth, watchWidth } from '../../lib/layout'
import { ActionMenu, ActionMenuItem } from '../action-menu/action-menu'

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
# The buttons a toolbar can move into its "More" menu: its own ActionButtons and Buttons.
const MOVABLE = '.spectrum-ActionButton-host, .spectrum-Button-host'

# What a moved button is called in the menu: its label, or its words, or its accessible name.
def nameOf el
	const store = el.store
	return store.label if store and store.label
	const button = el.querySelector('button, a')
	(button and button.getAttribute('aria-label')) or el.textContent.trim!

export tag Toolbar
	#current = null
	# the buttons moved into the "More" menu, in their order: { el, label, disabled }
	#moved = []
	#fitting = no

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
	def mount
		watchWidth(self) do fit!

	def unmount
		unwatchWidth(self)

	def rendered
		applyLayoutVars(self, { '--spectrum-toolbar-gap': layoutSpacing(store.gap) })
		sizeControls!
		fit!
		rove!

	# The toolbar's size, for every control in it that was given none (a control that was keeps
	# its own). Written to the control's store rather than through its prop, so it isn't taken
	# for the page's choice, and the page's next render leaves it be.
	def sizeControls
		return if store.size == 'auto'
		for el in self.querySelectorAll('*')
			const own = el.store
			continue unless own and typeof own.set == 'function' and own.size !== undefined
			continue if el.closest('.spectrum-Toolbar') != self or el.closest('[popover], .spectrum-Popover')
			continue if setByProp(el, 'size')
			el.store.set('size', store.size) unless el.store.size == store.size

	# The buttons this toolbar may move, in order: its own, not ones inside another control.
	get movable
		Array.from(self.querySelectorAll(MOVABLE)).filter do(el)
			el.closest('.spectrum-Toolbar') == self and !el.closest('.spectrum-Toolbar-more') and el.parentElement..closest(MOVABLE) == null

	# Puts every button back, then moves buttons from the end into the "More" menu until the row
	# fits. Measured, not guessed: the words in each button depend on the language.
	def fit
		return if #fitting
		#fitting = yes
		const before = #moved.map(do $1.el)
		for el in movable when el.hasAttribute('data-simba-moved')
			el.removeAttribute('data-simba-moved')
			el.style.removeProperty('display')
		const moved = []
		if store.overflow
			const more = $more
			more.style.removeProperty('display') if more
			const list = movable
			let at = list.length - 1
			while overflowing! and at >= 0
				const el = list[at]
				el.setAttribute('data-simba-moved', '')
				el.style.setProperty('display', 'none')
				moved.unshift({ el: el, label: nameOf(el), disabled: !!el.querySelector('button[disabled], [aria-disabled="true"]') })
				at -= 1
			more.style.setProperty('display', 'none') if more and !moved.length
		#fitting = no
		const changed = moved.length != before.length or moved.some(do(item, i) item.el != before[i])
		#moved = moved
		imba.commit! if changed

	# Whether something in the row sticks out past the toolbar's edge. The edges of what is in it,
	# not `scrollWidth`: a growing Spacer fills the row exactly, and rounding then made a row that
	# fits read a pixel or two too wide.
	def overflowing
		const box = self.getBoundingClientRect!
		Array.from(self.children).some do(el)
			const r = el.getBoundingClientRect!
			r.width > 0 and (r.right > box.right + 1 or r.left < box.left - 1)

	# A row chosen in the "More" menu presses the button it stands for.
	def pickMoved e
		const item = #moved[Number(e.detail and e.detail.value)]
		return unless item
		const button = item.el.querySelector('button, a')
		button..click!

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
		.spectrum-Toolbar--wrap=(store.wrap and !store.overflow)
		.spectrum-Toolbar--overflow=store.overflow
		role='toolbar'
		ariaLabel=(store.label or null)
		ariaOrientation='horizontal'
		@focusin=handleFocusin
		@keydown=handleKeydown
	>
		<slot>
		if store.overflow
			<ActionMenu$more.spectrum-Toolbar-more
				label=store.moreLabel
				quiet=yes
				alignment='end'
				size=(store.size == 'auto' ? 'M' : store.size)
				@select=pickMoved
			>
				for item, i in #moved
					<ActionMenuItem label=item.label value=String(i) disabled=item.disabled>

connectStore(Toolbar, ToolbarStore)
