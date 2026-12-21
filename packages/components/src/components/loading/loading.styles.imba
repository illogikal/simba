# Styles of the Loading tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Loading tag (kept by `bun run styles`) ====
#
# Everything the Loading is drawn with.

global css .spectrum-Loading
	--isn-loading-scrim-color: rgb(var(--spectrum-gray-50-rgb), 0.75)

# In the line: the spinner sits where it is written, with nothing around it.
global css .spectrum-Loading--inline
	display: inline-flex
	vertical-align: middle

# The middle of whatever contains it. The parent keeps whatever height it had: this does not
# give it one, so a panel that is empty while it loads wants a height of its own.
global css .spectrum-Loading--center
	display: flex
	align-items: center
	justify-content: center
	inline-size: 100%

# Over the panel it is in, which needs a position of its own for this to land on it.
global css .spectrum-Loading--fill
	position: absolute
	inset: 0
	display: flex
	align-items: center
	justify-content: center
	background-color: var(--isn-loading-scrim-color)
	z-index: 1

# Over the whole window, wherever the page is scrolled to.
global css .spectrum-Loading--screen
	position: fixed
	inset: 0
	display: flex
	align-items: center
	justify-content: center
	background-color: var(--isn-loading-scrim-color)
	z-index: 1000

# Nothing is drawn before the delay is up, and an empty box should take no room and catch no
# pointer while it waits.
global css .spectrum-Loading@not(.spectrum-Loading--on)
	background-color: transparent
	pointer-events: none

global css .spectrum-Loading-box
	display: flex
	flex-direction: column
	align-items: center
	gap: var(--spectrum-spacing-200)

global css .spectrum-Loading-label
	color: var(--spectrum-neutral-content-color-default)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)
	text-align: center

# An icon in place of the progress circle turns the way the circle does.
global css .spectrum-Loading-icon
	animation: spectrum-loading-turn 1s linear infinite
	color: var(--spectrum-neutral-content-color-default)

global css .spectrum-Loading-icon@media(prefers-reduced-motion: reduce)
	animation-duration: 3s

global css @keyframes spectrum-loading-turn
	from
		transform: rotate(0deg)
	to
		transform: rotate(360deg)
