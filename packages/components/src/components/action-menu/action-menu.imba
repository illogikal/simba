# All of the ActionMenu's styles: Spectrum's menu CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './action-menu.styles'
import { ActionMenuStore } from './action-menu.store'
import { connectStore } from '../../lib/store-tag'
import { ActionButton } from '../action-button/action-button'

export * from './action-menu.store'

# One row of an ActionMenu. The rows are the menu's children, so a page writes what it has
# rather than handing the store an array:
#
#   <ActionMenuItem label='Rename'>
#   <ActionMenuItem label='Duplicate' value='copy'>
#   <ActionMenuItem label='Delete' disabled>
#   <ActionMenuItem label='Show rulers' selected>     # a checkmark, for a setting
#   <ActionMenuItem label='Show grid' checkable>      # the same setting, currently off
#
# Picking one fires `select` on the item, with `{ value, label }`, which the menu turns into
# its own `select` and then closes. `value` falls back to the label.
export tag ActionMenuItem
	prop label = ''
	prop value = null
	prop disabled = no
	# A row that carries a setting rather than an action: it shows a tick when it is on. ARIA
	# has a role of its own for that, and `aria-checked` is only allowed on that role, so a
	# row marked `selected` is checkable whether or not `checkable` says so as well — which is
	# how a setting that is currently off still reads as one.
	prop checkable = no
	prop selected = no

	get pickedValue
		value ?? label

	get isCheckable
		!!checkable or !!selected

	def pick
		return if disabled
		emit('select', { value: pickedValue, label: label })

	def handleClick e
		e.stopPropagation!
		pick!

	def handleItemKeydown e
		# a row is a div, not a button: Enter and Space are ours to act on
		return unless e.key == 'Enter' or e.key == ' '
		e.preventDefault!
		pick!

	# `aria-disabled` rather than `disabled`: a row that cannot be picked is still read out and
	# still reached by the arrow keys, which is how a menu tells you an option exists but is
	# not available now.
	<self.isn-ActionMenuItem
		.spectrum-Menu-item
		.is-disabled=disabled
		.is-selected=selected
		role=(isCheckable ? 'menuitemcheckbox' : 'menuitem')
		tabIndex=-1
		ariaDisabled=(disabled ? 'true' : 'false')
		ariaChecked=(isCheckable ? (selected ? 'true' : 'false') : null)
		@click=handleClick
		@keydown=handleItemKeydown
	>
		<span.spectrum-Menu-itemLabel> label
		if selected
			<svg.spectrum-Menu-checkmark.isn-ActionMenuItem-checkmark
				viewBox='0 0 10 10'
				fill='none'
				stroke='currentColor'
				stroke-width='1.5'
				stroke-linecap='round'
				stroke-linejoin='round'
				focusable='false'
				aria-hidden='true'
			>
				<path d='M1.5 5.5L4 8l4.5-5.5'>

# Spectrum action menu: an action button that opens a menu of things to do. Its own data lives
# in an ActionMenuStore (action-menu.store.imba); the rows are its children.
#
#   <ActionMenu label='File options'>
#       <ActionMenuItem label='Rename'>
#       <ActionMenuItem label='Delete'>
#
#   <ActionMenu size='L' quiet alignment='end'>
#   <ActionMenu store=myStore @select=(do console.log($1.detail.value))>
#
# The popup is a native popover, so the browser puts it in the top layer — above anything on
# the page, with no z-index to pick. It is a `manual` popover, not an `auto` one: an auto
# popover shuts on the very click that opens it, because the browser's own light dismiss sees
# that same click and the button is not recognised as its invoker. So Escape and a click
# elsewhere are ours to answer, and both come back through `open` on the store. The popup is
# placed by hand on each open, because anchor positioning is not in every browser yet.
#
# Keyboard: Enter, Space or Down on the button opens the menu and lands on the first row; the
# arrow keys walk the rows, Home and End jump to the ends, Enter or Space picks one, Escape
# closes and puts focus back on the button.
# how far the menu sits from the button, matching Spectrum's own popover offset
const GAP = 6

export tag ActionMenu
	get items
		Array.from(self.querySelectorAll('.isn-ActionMenuItem'))

	get pickableItems
		items.filter do(item) item.getAttribute('aria-disabled') != 'true'

	def openMenu focusFirst = no
		return if store.disabled
		ensurePopover!
		store.setOpen(yes)
		$popup.showPopover! unless $popup.matches(':popover-open')
		place!
		if focusFirst
			const first = pickableItems[0]
			first and first.focus!

	def closeMenu returnFocus = yes
		store.setOpen(no)
		$popup.hidePopover! if $popup.matches(':popover-open')
		$trigger.focus! if returnFocus

	# for a page that works the menu itself, rather than through the button
	def toggleMenu
		store.open ? closeMenu! : openMenu!

	# The popup is in the top layer, so it is placed against the viewport. It hangs below the
	# button, or above it when there is no room below, and lines up with whichever edge the
	# store's `alignment` names.
	def place
		const button = $trigger.getBoundingClientRect!
		const popup = $popup.getBoundingClientRect!
		const gap = GAP
		const below = window.innerHeight - button.bottom - gap
		const above = button.top - gap
		const drop = below >= popup.height or below >= above
		const top = drop ? button.bottom + gap : Math.max(gap, button.top - gap - popup.height)
		const atStart = store.alignment == 'start'
		const left = atStart ? button.left : button.right - popup.width
		$popup.style.top = "{Math.round(top)}px"
		$popup.style.left = "{Math.round(Math.min(Math.max(gap, left), window.innerWidth - popup.width - gap))}px"
		$popup.style.minWidth = "{Math.round(button.width)}px"

	def moveFocus step
		const list = pickableItems
		return unless list.length
		const at = list.indexOf(document.activeElement)
		list[at < 0 ? 0 : (at + step + list.length) % list.length].focus!

	def handleKeydown e
		if !store.open
			return unless e.key == 'ArrowDown' or e.key == 'ArrowUp'
			e.preventDefault!
			openMenu(yes)
		elif e.key == 'ArrowDown'
			e.preventDefault!
			moveFocus(1)
		elif e.key == 'ArrowUp'
			e.preventDefault!
			moveFocus(-1)
		elif e.key == 'Home' or e.key == 'End'
			e.preventDefault!
			const list = pickableItems
			const edge = e.key == 'Home' ? list[0] : list[list.length - 1]
			edge and edge.focus!
		elif e.key == 'Escape'
			e.preventDefault!
			closeMenu!
		elif e.key == 'Tab'
			# a menu is a trap door, not part of the tab order: tabbing away shuts it
			closeMenu(no)

	# A row was picked: pass it on under the menu's own name, then shut.
	def handleSelect e
		return if e.target == self
		emit('select', e.detail)
		closeMenu!

	# The browser closes a popover on Escape or a click elsewhere without telling the store, so
	# the store follows the popup rather than the other way round. A popover's toggle event
	# does not bubble, so this one is bound on the popup itself.
	def handleToggle e
		const open = e.newState == 'open'
		store.setOpen(open)
		place! if open
		# a page that mirrors `open` somewhere of its own hears it here
		emit('open', open)
		$trigger.focus! if !open and self.contains(document.activeElement)

	# A press anywhere outside the menu shuts it, the way every other menu on a page behaves.
	# It is pointerdown rather than click: a press that starts outside has already left.
	def handleOutside e
		return unless store.open
		closeMenu(no) unless self.contains(e.target)

	# `popover` is an attribute the browser acts on, not a prop of ours, and it has to be set
	# before anything is shown: a menu whose store opens it on the very first render would
	# otherwise call showPopover on an element the browser does not yet count as a popover.
	def ensurePopover
		$popup.setAttribute('popover', 'manual') unless $popup.hasAttribute('popover')

	def mount
		ensurePopover!
		#reposition = do place! if store.open
		window.addEventListener('resize', #reposition)
		# a scroll anywhere can move the button out from under its menu
		window.addEventListener('scroll', #reposition, { capture: yes, passive: yes })
		#outside = do(e) handleOutside(e)
		document.addEventListener('pointerdown', #outside, yes)

	def unmount
		window.removeEventListener('resize', #reposition)
		window.removeEventListener('scroll', #reposition, { capture: yes })
		document.removeEventListener('pointerdown', #outside, yes)

	# The button is a tag of ours, so these go on the element inside it that the screen reader
	# actually reads: set on the tag they would be properties no attribute selector can see.
	def rendered
		const button = $trigger.querySelector('button')
		if button
			button.setAttribute('aria-haspopup', 'true')
			button.setAttribute('aria-expanded', store.open ? 'true' : 'false')
		# a page can open the menu through the store as well as through the button. Not before
		# the menu is in the page, though: a popover that is not in the document cannot be
		# shown, and the first render of a menu whose store already says `open` happens while
		# it is still being built.
		return unless self.isConnected
		if store.open and !$popup.matches(':popover-open') then openMenu!
		elif !store.open and $popup.matches(':popover-open') then $popup.hidePopover!

	def render
		<self.isn-ActionMenu @keydown=handleKeydown @select=handleSelect>
			# the click is taken on a wrapper of ours: @click written on the ActionButton itself
			# would be setting the same handler slot the button already uses for its own
			<span.isn-ActionMenu-trigger @click=toggleMenu>
				<ActionButton$trigger
					icon=store.icon
					label=store.label
					hideLabel=yes
					hold=yes
					toggles=no
					size=store.buttonSize
					treatment=(store.quiet ? 'quiet' : 'standard')
					disabled=store.disabled
					selected=store.open
				>
			<div$popup.isn-ActionMenu-popup @toggle=handleToggle>
				<div.spectrum-Menu.{store.sizeClass}
					role='menu'
					ariaLabel=store.label
				>
					<slot>

connectStore(ActionMenu, ActionMenuStore)
