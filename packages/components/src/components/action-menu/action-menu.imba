# All of the ActionMenu's styles: the popover it opens in, and the tag's own rules in the
# file's "Local styles" section. The list inside it is a <Menu>, which brings Spectrum's menu
# CSS with it.
import './action-menu.styles'
import { ActionMenuStore } from './action-menu.store'
import { connectStore } from '../../lib/store-tag'
import { ActionButton } from '../action-button/action-button'
import { Popover } from '../popover/popover'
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
	# The row is a MenuItem now, so its own class is `spectrum-Menu-item`; this keeps the old one on
	# it as well, for a page that styled `.spectrum-ActionMenu-item` or looks for it.
	def mount
		self.classList.add('spectrum-ActionMenu-item')

# Spectrum action menu: an action button that opens a menu of things to do. Its own data lives
# in an ActionMenuStore (action-menu.store.imba); the rows are its children.
#
#   <ActionMenu label='File options'>
#       <ActionMenuItem label='Rename'>
#       <ActionMenuItem label='Delete'>
#
#   <ActionMenu size='L' quiet alignment='end'>
#   <ActionMenu placement='end' alignment='center' tip>      # beside the button, with a tip
#   <ActionMenu store=myStore @select=(do console.log($1.detail.value))>
#
# The list opens in a <Popover>, which is where the top layer, the placement, and the Escape
# and press-outside that put it away all live — one copy of that for every overlay in the
# library (COMPONENT_NOTES.md, batch 12). What is left here is the menu's own part: the button,
# the keyboard, and passing on the row that was picked.
#
# Keyboard: Enter, Space or Down on the button opens the menu and lands on the first row; the
# arrow keys walk the rows, Home and End jump to the ends, Enter or Space picks one, Escape
# closes and puts focus back on the button.
# Nothing on top of Spectrum's own offset: an open Spectrum popover already slides its
# `--spectrum-popover-animation-distance` (8px) away from what it hangs off, and a tipped one
# moves out by the tip's height too, so the tip's point lands that 8px from the button. A gap
# here as well left the tip hanging in the air, pointing at nothing.
const GAP = 0

export tag ActionMenu
	get items
		Array.from(self.querySelectorAll('.spectrum-Menu-item'))

	get pickableItems
		items.filter do(item) item.getAttribute('aria-disabled') != 'true'

	def openMenu focusFirst = no
		return if store.disabled
		# The rows cannot be focused yet: the popover is shown by the render this very call
		# sets off, and a row inside a popover that is still `display: none` takes no focus. So
		# the wish is remembered and granted in `handlePopover`, which the popover's own toggle
		# event drives — the one moment the rows are both drawn and in the top layer.
		#focusFirst = focusFirst
		store.setOpen(yes)

	def closeMenu returnFocus = yes
		store.setOpen(no)
		$trigger.focus! if returnFocus

	# for a page that works the menu itself, rather than through the button
	def toggleMenu
		store.open ? closeMenu! : openMenu!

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

	# A row was picked: pass it on under the menu's own name, then shut.
	def handleSelect e
		# Only the Menu's own `select` counts. A row's `select` passes this same element on its
		# way up to the Menu's handler, and answering that one as well would send a page two
		# events for one press (COMPONENT_NOTES.md, batch 11).
		return unless e.target == $list
		emit('select', e.detail)
		closeMenu!

	# The popover went up or came down by any route, its own Escape and press-outside included,
	# so the store follows it and a page that mirrors `open` hears it here.
	def handlePopover e
		const open = !!e.detail
		if open and #focusFirst
			#focusFirst = no
			const first = pickableItems[0]
			first and first.focus!
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	# The reader put it away: hand the button back, but only if the keyboard was inside the menu
	# — a press elsewhere on the page has already put focus where the reader wanted it.
	def handleDismiss
		$trigger.focus! if self.contains(document.activeElement)

	# The button is a tag of ours, so these go on the element inside it that the screen reader
	# actually reads: set on the tag they would be properties no attribute selector can see.
	def rendered
		const button = $trigger.querySelector('button')
		if button
			button.setAttribute('aria-haspopup', 'true')
			button.setAttribute('aria-expanded', store.open ? 'true' : 'false')

	def render
		<self.spectrum-ActionMenu-host @keydown=handleKeydown>
			# the click is taken on a wrapper of ours: @click written on the ActionButton itself
			# would be setting the same handler slot the button already uses for its own
			<span.spectrum-ActionMenu-trigger @click=toggleMenu>
				<ActionButton$trigger
					icon=store.icon
					label=store.label
					hideLabel=yes
					hold=yes
					toggles=no
					size=store.buttonSize
					quiet=store.quiet
					disabled=store.disabled
					selected=store.open
				>
			# The card is the Popover's: Spectrum's own popover — its border, background, corner
			# radius and drop shadow — which is what Spectrum's action menu opens in, and the
			# only card a tip can hang from. The menu inside paints no card of its own. It is
			# never narrower than the button it came from.
			<Popover$popup
				popupClass='spectrum-ActionMenu-popup'
				anchor=$trigger
				gap=GAP
				placement=store.placement
				alignment=store.alignment
				minWidth=yes
				card=yes
				tip=store.tip
				open=store.open
				@open=handlePopover
				@dismiss=handleDismiss
			>
				<Menu$list size=store.menuSize label=store.label @select=handleSelect>
					<slot>

connectStore(ActionMenu, ActionMenuStore)
