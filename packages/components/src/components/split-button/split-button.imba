# All of the SplitButton's styles. Spectrum's own package for this one is from before its
# tokens — it reads `--spectrum-global-*` and `--spectrum-alias-*`, which nothing in this
# library declares — so the join between the two halves is drawn here from the tokens the rest
# of simba uses, in the file's "Local styles" section (COMPONENT_NOTES.md, batch 13). The
# halves themselves are <Button>s and the list a <Popover>, which bring their own CSS.
import './split-button.styles'
import { SplitButtonStore } from './split-button.store'
import { connectStore } from '../../lib/store-tag'
import { Button } from '../button/button'
import { Popover } from '../popover/popover'
import { uiIcon, uiIconBox } from '../../lib/ui-icons.generated'
import '../../lib/chevron.styles'

export * from './split-button.store'

# Spectrum split button: one button that does the usual thing, joined to a smaller one that
# opens the rest. Its own data lives in a SplitButtonStore (split-button.store.imba); what the
# chevron opens is its children.
#
#   <SplitButton label='Save' @action=save>
#       <Menu>
#           <MenuItem label='Save a copy' value='copy'>
#           <MenuItem label='Save as template' value='template'>
#
#   <SplitButton store=publish variant='accent' side='left'>…
#
# Two buttons, not one with two jobs: the main half fires `action` and the chevron half opens
# the list, which is what a reader expects and what a screen reader needs — one button cannot
# be both "Save" and "show more ways to save". `actionDisabled` turns the main half off while
# leaving the list open for business.
export tag SplitButton
	# how far the list sits from the button, matching Spectrum's own popover offset
	static GAP = 6

	def openMenu
		return if store.disabled
		return if store.open
		store.setOpen(yes)
		emit('open', yes)

	def closeMenu returnFocus = yes
		return unless store.open
		store.setOpen(no)
		emit('open', no)
		$trigger.focus! if returnFocus and $trigger

	def toggleMenu
		store.open ? closeMenu! : openMenu!

	def handleAction e
		return if store.isActionDisabled
		emit('action', { label: store.label })

	def handlePopover e
		const open = !!e.detail
		return if open == store.open
		store.setOpen(open)
		emit('open', open)

	def handleDismiss
		$trigger.focus! if self.contains(document.activeElement) and $trigger

	# A row picked in whatever the page put in the list: the split button passes it on and
	# shuts, so a page listens in one place rather than on both the menu and the button.
	def handleSelect e
		return if e.target == self
		emit('select', e.detail)
		closeMenu!

	def render
		<self.spectrum-SplitButton.{store.sideClass} @select=handleSelect>
			<Button$action.spectrum-SplitButton-action
				label=store.label
				icon=store.icon
				variant=store.variant
				treatment=store.treatment
				size=store.size
				disabled=store.isActionDisabled
				@click=handleAction
			>
			# The chevron is the Button's own `uiIcon`, not a child: a Button renders its slot only
			# inside the label, which `hideLabel` skips, so the svg that used to sit here was never
			# drawn — which is why nobody saw the 270-degree turn it was given. It is a UI icon
			# rather than a workflow one, so `icon` would fetch a name the loader does not have and
			# leave an empty box. `spectrum-Chevron--flips` turns it, from lib/chevron.styles.imba.
			<Button$trigger.spectrum-SplitButton-trigger.spectrum-Chevron.spectrum-Chevron--flips
				label=store.menuLabel
				hideLabel=yes
				uiIcon='ChevronDown100'
				variant=store.variant
				treatment=store.treatment
				size=store.size
				disabled=store.disabled
				ariaHasPopup='true'
				ariaExpanded=(store.open ? 'true' : 'false')
				@click=toggleMenu
			>
			# `card=no`: a menu paints its own card, and the page may put something else in
			# here that paints its own too. The list is never narrower than the button.
			<Popover$popup
				popupClass='spectrum-SplitButton-popup'
				anchor=self
				gap=SplitButton.GAP
				alignment=(store.side == 'left' ? 'end' : 'start')
				minWidth=yes
				card=no
				open=store.open
				@open=handlePopover
				@dismiss=handleDismiss
			>
				<slot>

connectStore(SplitButton, SplitButtonStore)
