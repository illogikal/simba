# All of the CoachMark's styles: Spectrum's coach mark CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './coach-mark.styles'
import { CoachMarkStore } from './coach-mark.store'
import { connectStore } from '../../lib/store-tag'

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
# own border and radius for it. Place it with Overlay once that is here; on its own it is a
# card that sits where you put it.
#
# The mark itself is a `dialog` to a screen reader, named by its own heading, because a tour
# stop is something that has just appeared and asks to be read.
export tag CoachMark
	<self.spectrum-CoachMark-host .is-open=store.open>
		<div.spectrum-CoachMark-popover
			.is-open=store.open
			role='dialog'
			ariaLabel=(store.title or 'Tour step')
			ariaHidden=store.accessibleHidden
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
