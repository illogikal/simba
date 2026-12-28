# All of the CoachMark's styles: Spectrum's coach mark CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './coach-mark.styles'
import '../../lib/popover.styles'
import { CoachMarkStore } from './coach-mark.store'
import { connectStore } from '../../lib/store-tag'
import { asPopover, closePopover, isPopoverOpen, openPopover, placePopover } from '../../lib/popover'

export * from './coach-mark.store'

# Spectrum coach mark: the card a product tour stops at — a heading, a picture, a few words
# about one thing on the page, and the buttons that move the tour along. Its own data lives in
# a CoachMarkStore (coach-mark.store.imba).
#
#   <CoachMark title='Filters' step=2 steps=5 open>
#       "Narrow a long list down to what you were looking for."
#       <div slot='footer'> <Button variant='accent'> "Next"
#
#   <CoachMark title='Crop' image='/images/crop.png' imageAlt='The crop tool in use'>
#   <CoachMark title='Filters' mobile>    # wide buttons, as on a phone
#
# Slots rather than fields: a tour's buttons are the page's own buttons, and its menu its own
# menu, so the mark holds places for them instead of describing them. `menu` sits beside the
# title, `footer` holds the buttons, and anything else is the words in the middle.
#
# `open` puts it up and takes it down, with the short fade Spectrum gives a popover and none
# at all for anyone who has asked for less motion. Shut, it is out of the page: `visibility`
# takes it out of the tab order too, so a tour's buttons are not reachable before the tour has
# got to them.
#
#   <Checkbox label='Show the tip' @change=(mark.toggle!)>
#
# The card sits in a popover, which is the shape Spectrum draws it in — it sets the popover's
# own border and radius for it. On its own it is a card that sits where you put it.
#
# **Pointing at something.** Given an `anchor` — the element it is about, `{ el }` from a ref,
# or a CSS selector — it goes into the top layer beside that element, the side `placement`
# says, placed by lib/popover.ts like every other popover here: flipping when there is no room,
# and following the element as the page scrolls or the window changes size.
#
#   <CoachIndicator$dot>
#   <CoachMark title='Filters' anchor=$dot placement='end' open>
#
# The mark itself is a `dialog` to a screen reader, named by its own heading, because a tour
# stop is something that has just appeared and asks to be read.
export tag CoachMark
	prop anchor = null

	# What it points at: an element, a ref's `{ el }`, or a selector; null when it points at nothing.
	get anchorElement
		const given = anchor
		return null unless given
		if typeof given == 'string'
			return globalThis.document..querySelector(given) or null
		given.nodeType ? given : (given.el or null)

	get anchored
		!!anchor

	def place
		const target = anchorElement
		return unless target and $popup
		placePopover({ anchor: target, popup: $popup, side: store.placement, align: 'center', centered: yes })

	# The top layer is kept in step with the store: up when `open`, down otherwise. A mark with no
	# anchor never uses it.
	def reconcile
		return unless self.isConnected and $popup
		if store.open and !isPopoverOpen($popup)
			openPopover($popup, do place!)
		elif !store.open and isPopoverOpen($popup)
			closePopover($popup)
		elif store.open
			place!

	def mount
		#reposition = do place! if store.open and anchored
		window.addEventListener('resize', #reposition)
		window.addEventListener('scroll', #reposition, { capture: yes, passive: yes })

	def unmount
		window.removeEventListener('resize', #reposition)
		window.removeEventListener('scroll', #reposition, { capture: yes })
		closePopover($popup) if $popup

	def rendered
		return unless $popup
		if anchored
			asPopover($popup)
			reconcile!
		elif $popup.hasAttribute('popover')
			# it stopped pointing at anything: back into the page where it was put
			$popup.hidePopover! if isPopoverOpen($popup)
			$popup.removeAttribute('popover')
			$popup.classList.remove('is-open')

	<self.spectrum-CoachMark-host .is-open=store.open .is-anchored=anchored>
		# The wrapper is the popover only while the mark points at something: then it is in the top
		# layer, and its own coming and going shows and hides the card, which is drawn open inside.
		<div$popup.spectrum-CoachMark-popup
			.spectrum-Popup=anchored
			.spectrum-Popup--bare=anchored
		>
			<div.spectrum-CoachMark-popover
				.is-open=(anchored or store.open)
				role='dialog'
				ariaLabel=(store.title or 'Tour step')
				ariaHidden=(anchored ? 'false' : store.accessibleHidden)
			>
				<div.spectrum-CoachMark>
					if store.image
						<div.spectrum-CoachMark-image-wrapper>
							<img.spectrum-CoachMark-image src=store.image alt=store.imageAlt>
					if store.hasHeader
						<div.spectrum-CoachMark-header>
							<div.spectrum-CoachMark-title> store.title
							<div.spectrum-CoachMark-action-menu
								.spectrum-CoachMark-menu
								.spectrum-CoachMark-menu--mobile=store.mobile
							> <slot name='menu'>
					<div.spectrum-CoachMark-content> <slot>
					<div.spectrum-CoachMark-footer>
						if store.hasFooter
							<div.spectrum-CoachMark-step> store.stepLabel
						<div.spectrum-CoachMark-buttongroup
							.spectrum-CoachMark-buttongroup--mobile=store.mobile
						> <slot name='footer'>

connectStore(CoachMark, CoachMarkStore)
