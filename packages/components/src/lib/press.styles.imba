# The press animation every button shares.
#
# A button that moves under the finger feels like a button. Spectrum already changes a
# button's colour while it is held, but on a phone the finger covers the colour it changes —
# a small scale is visible around the edges, where the finger isn't.
#
# `:active` is what both a mouse press and a touch press set, so there is no JavaScript here
# and no event to miss. It ends the moment the pointer is released or dragged away, which is
# exactly when the button should spring back.
#
# Any component with a real <button> or <a> inside adds `spectrum-Pressable` to that element and
# imports this file; a test in component-css.test.ts fails if a new one forgets.

global css .spectrum-Pressable
	transition-property: transform
	# springing back is slower than going down: the press should feel immediate, the release
	# should be seen
	transition-duration: 160ms
	transition-timing-function: cubic-bezier(0.2, 0, 0, 1)

global css .spectrum-Pressable@active@not(@disabled)@not(.is-disabled)
	transform: scale(0.96)
	transition-duration: 80ms

# A button already pressed down shouldn't jump when the pointer moves over it
global css .spectrum-Pressable@active@not(@disabled)@not(.is-disabled)@hover
	transform: scale(0.96)

# Some people get motion sick from movement, and some simply don't want it. The colour change
# Spectrum does by itself is still there.
#
# The selector repeats the @not()s above on purpose: each one adds specificity, so a shorter
# selector here would lose to the rule it is meant to cancel, and the button would still move.
global css @media(prefers-reduced-motion: reduce)
	.spectrum-Pressable
		transition-duration: 0s
	.spectrum-Pressable@active@not(@disabled)@not(.is-disabled)
		transform: none
	.spectrum-Pressable@active@not(@disabled)@not(.is-disabled)@hover
		transform: none

# A button that failed, or finished with a warning, shakes once.
#
# The movement is small — 3px either way over a fifth of a second — and happens once, on the
# frame the outcome appears. It is a second channel for the same news: the button has already
# turned red and swapped its icon, and its live region has said so out loud. Nobody learns
# anything from the shake alone, which is why it can be switched off below without taking
# meaning with it.
#
# `transform` is the press animation's property too, so the keyframes end at scale(1) rather
# than `none`: a button released mid-shake should land where the press rule expects it.
global css @keyframes spectrum-shake
	0%
		transform: translateX(0)
	15%
		transform: translateX(-3px)
	30%
		transform: translateX(3px)
	45%
		transform: translateX(-2px)
	60%
		transform: translateX(2px)
	75%
		transform: translateX(-1px)
	100%
		transform: translateX(0)

global css .spectrum-Alarmed
	animation-name: spectrum-shake
	animation-duration: 220ms
	animation-timing-function: ease-in-out

# Press still wins while the button is held: a shake that keeps running under the finger
# would fight the press, and the press is the one the hand is asking for.
global css .spectrum-Alarmed@active@not(@disabled)@not(.is-disabled)
	animation-name: none

global css @media(prefers-reduced-motion: reduce)
	.spectrum-Alarmed
		animation-name: none
