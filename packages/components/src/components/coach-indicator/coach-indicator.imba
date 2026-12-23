# All of the CoachIndicator's styles: Spectrum's coach indicator CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './coach-indicator.styles'
import { CoachIndicatorStore } from './coach-indicator.store'
import { connectStore } from '../../lib/store-tag'

export * from './coach-indicator.store'

# Spectrum coach indicator: the pulsing rings that point at the thing a coach mark is talking
# about. Its own data lives in a CoachIndicatorStore (coach-indicator.store.imba).
#
#   <CoachIndicator>
#   <CoachIndicator variant='light'>              # on a photograph or a dark panel
#   <CoachIndicator quiet label='New: filters'>   # one still ring, and it says what it marks
#
# The rings are empty elements: Spectrum animates them, and three of them staggered is what
# makes the pulse. With no `label` the whole thing is hidden from a screen reader — a ring that
# says nothing is decoration, and the tour's own words are what carry the meaning.
export tag CoachIndicator
	<self.spectrum-CoachIndicator
		.spectrum-CoachIndicator
		.{store.variantClass}
		.spectrum-CoachIndicator--quiet=store.quiet
		role=(store.label ? 'img' : null)
		ariaLabel=(store.label or null)
		ariaHidden=(store.label ? null : 'true')
		style=store.ownColorStyle
	>
		for ring in store.rings
			<div.spectrum-CoachIndicator-ring key=ring>

connectStore(CoachIndicator, CoachIndicatorStore)
