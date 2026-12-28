# All of the ActionGroup's styles: Spectrum's action group CSS, copied into Imba by `bun run styles`,
# and the tag's own rules in the file's "Local styles" section.
import './action-group.styles'
import { ActionGroupStore } from './action-group.store'
import { connectStore } from '../../lib/store-tag'
import { unwatchWidth, watchWidth } from '../../lib/layout'
import { ActionMenu, ActionMenuItem } from '../action-menu/action-menu'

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
#   <ActionGroup overflow label='Edit'>      # what doesn't fit goes into a "More" menu
#
# **Overflow.** With `overflow`, a row too narrow for its buttons folds them from the end into a
# "More" menu at the end, measuring rather than guessing (a button's words depend on the
# language), and unfolds them as the row widens. A folded button is still pressed from the menu,
# and a toggle keeps saying whether it is on. The same as a Toolbar's.
#
# Each button keeps its own state, including `selected`: the group arranges them and names the
# set, it does not decide which one is on.
#
# Keyboard: in a toolbar the arrow keys move between the buttons, with Home and End for the
# ends. Every button also stays reachable with Tab — the group does not take over the tab
# order, so a button is never skipped by someone who tabs through the page.
export tag ActionGroup
	# the buttons folded into the "More" menu, in their order: { el, label, disabled }
	#moved = []
	#fitting = no

	# The group's buttons, in document order, skipping any that are disabled or folded away.
	get buttons
		Array.from(self.querySelectorAll('.spectrum-ActionButton')).filter do(button)
			!button.disabled and button.getAttribute('aria-disabled') != 'true' and button.getClientRects!.length > 0

	def mount
		watchWidth(self) do fit!

	def unmount
		unwatchWidth(self)

	def rendered
		# a change of `overflow`, of size or of the buttons themselves can change what fits
		fit! unless #fitting

	# The group's own buttons that can fold: its items, not the More menu's own button.
	get foldable
		Array.from(self.querySelectorAll('.spectrum-ActionButton-host')).filter do(el)
			!el.closest('.spectrum-ActionGroup-more') and el.closest('.spectrum-ActionGroup-host') == self

	# Puts every button back, then folds them from the end until the row fits.
	def fit
		return if #fitting
		#fitting = yes
		const before = #moved.map(do $1.el)
		for el in foldable when el.hasAttribute('data-simba-moved')
			el.removeAttribute('data-simba-moved')
			el.style.removeProperty('display')
		const moved = []
		if store.folds
			$more.style.removeProperty('display') if $more
			const list = foldable
			let at = list.length - 1
			while overflowing! and at >= 0
				const el = list[at]
				el.setAttribute('data-simba-moved', '')
				el.style.setProperty('display', 'none')
				moved.unshift({ el: el, label: nameOf(el), disabled: !!el.querySelector('button[disabled], [aria-disabled="true"]') })
				at -= 1
			$more.style.setProperty('display', 'none') if $more and !moved.length
		#fitting = no
		const changed = moved.length != before.length or moved.some(do(item, i) item.el != before[i])
		#moved = moved
		imba.commit! if changed

	# Whether a button sticks out past the group's edge: their edges, not `scrollWidth`, which
	# rounding made read a pixel or two wide on a row that fits.
	def overflowing
		return no unless $row
		const box = self.getBoundingClientRect!
		Array.from($row.children).some do(el)
			const r = el.getBoundingClientRect!
			r.width > 0 and (r.right > box.right + 1 or r.left < box.left - 1)

	# What a folded button is called in the menu: its label, or its accessible name.
	def nameOf el
		const own = el.store
		return own.label if own and own.label
		const button = el.querySelector('button, a')
		(button and button.getAttribute('aria-label')) or el.textContent.trim!

	def isToggle el
		const own = el and el.store
		!!(own and own.toggles and own.selected !== undefined)

	# A row chosen in the menu presses the button it stands for.
	def pickMoved e
		const item = #moved[Number(e.detail and e.detail.value)]
		return unless item
		item.el.querySelector('button, a')..click!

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

	<self.spectrum-ActionGroup-host .is-overflow=store.folds>
		# the group is an element of its own rather than the tag's own: on <self>, Imba sets
		# `role` as a property, which ARIA reflection exposes but no attribute selector or test
		# can see
		<div$row.spectrum-ActionGroup.{store.sizeClass}
			.spectrum-ActionGroup--overflow=store.folds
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
			if store.folds
				<ActionMenu$more.spectrum-ActionGroup-more
					label=store.moreName
					quiet=store.quiet
					alignment='end'
					size=store.size
					disabled=store.disabled
					@select=pickMoved
				>
					for item, i in #moved
						<ActionMenuItem
							label=item.label
							value=String(i)
							disabled=item.disabled
							checkable=isToggle(item.el)
							selected=(isToggle(item.el) and !!item.el.store.selected)
						>

connectStore(ActionGroup, ActionGroupStore)
