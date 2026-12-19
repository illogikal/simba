# All of the ActionMenu's styles: the popover it opens in, and the tag's own rules in the
# file's "Local styles" section. The list inside it is a <Menu>, which brings Spectrum's menu
# CSS with it.
import './action-menu.styles'
import '../../lib/popover.styles'
import { ActionMenuStore } from './action-menu.store'
import { connectStore } from '../../lib/store-tag'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'
import { ActionButton } from '../action-button/action-button'
import { Menu, MenuItem } from '../menu/menu'

export * from './action-menu.store'

# One row of an ActionMenu — the Menu's row under its old name, so a page that was written
# against `<ActionMenuItem>` keeps working. Everything it takes is MenuItem's (menu.imba):
#
#   <ActionMenuItem label='Rename'>
#   <ActionMenuItem label='Duplicate' value='copy'>
#   <ActionMenuItem label='Delete' disabled>
#   <ActionMenuItem label='Show rulers' selected>     # a tick, for a setting
#   <ActionMenuItem label='Show grid' checkable>      # the same setting, currently off
export tag ActionMenuItem < MenuItem
	# The row is a MenuItem now, so its own class is `isn-MenuItem`; this keeps the old one on
	# it as well, for a page that styled `.isn-ActionMenuItem` or looks for it.
	def mount
		self.classList.add('isn-ActionMenuItem')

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
		Array.from(self.querySelectorAll('.isn-MenuItem'))

	get pickableItems
		items.filter do(item) item.getAttribute('aria-disabled') != 'true'

	def openMenu focusFirst = no
		return if store.disabled
		store.setOpen(yes)
		openPopover($popup, do place!)
		if focusFirst
			const first = pickableItems[0]
			first and first.focus!

	def closeMenu returnFocus = yes
		store.setOpen(no)
		closePopover($popup)
		$trigger.focus! if returnFocus

	# for a page that works the menu itself, rather than through the button
	def toggleMenu
		store.open ? closeMenu! : openMenu!

	# The menu hangs off its button, lines up with whichever edge `alignment` names, and is
	# never narrower than the button it came from. The rest is lib/popover.ts.
	def place
		return unless $trigger and $popup
		placePopover({ anchor: $trigger, popup: $popup, gap: GAP, align: store.alignment, minWidth: yes })

	def handleKeydown e
		if !store.open
			return unless e.key == 'ArrowDown' or e.key == 'ArrowUp'
			e.preventDefault!
			openMenu(yes)
		elif (e.key == 'ArrowDown' or e.key == 'ArrowUp') and $trigger.contains(e.target)
			# the menu is open but focus is still inside the button — on the <button> element
			# within the ActionButton tag, which is where a press on it leaves focus. Walking the rows from there is the Menu's own job, so this only has to
			# put focus on one: the first going down, the last going up.
			e.preventDefault!
			const list = pickableItems
			const row = e.key == 'ArrowDown' ? list[0] : list[list.length - 1]
			row and row.focus!
		elif e.key == 'Escape'
			e.preventDefault!
			closeMenu!
		elif e.key == 'Tab'
			# a menu is a trap door, not part of the tab order: tabbing away shuts it
			closeMenu(no)

	# A row was picked: pass it on under the menu's own name, then shut.
	def handleSelect e
		# Only the Menu's own `select` counts. A row's `select` passes this same element on its
		# way up to the Menu's handler, and answering that one as well would send a page two
		# events for one press (COMPONENT_NOTES.md, batch 11).
		return unless e.target == $list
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

	def mount
		asPopover($popup)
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
		if store.open and !isPopoverOpen($popup) then openMenu!
		elif !store.open and isPopoverOpen($popup) then closePopover($popup)

	def render
		<self.isn-ActionMenu @keydown=handleKeydown>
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
			<div$popup.isn-Popup.isn-ActionMenu-popup @toggle=handleToggle>
				<Menu$list size=store.menuSize label=store.label @select=handleSelect>
					<slot>

connectStore(ActionMenu, ActionMenuStore)
