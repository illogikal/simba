# Styles of the AudioPlayer tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the AudioPlayer tag (kept by `bun run styles`) ====
#
# Everything the AudioPlayer is drawn with.

# The player is a group; the frame round it is a Well (simba/well), which is the box Spectrum
# draws round a thing set apart from the page.
global css .spectrum-AudioPlayer
	display: inline-flex
	flex-direction: column
	box-sizing: border-box
	min-inline-size: 22rem
	color: var(--spectrum-neutral-content-color-default)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)

global css .spectrum-AudioPlayer-frame.spectrum-Well
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)
	min-inline-size: 0
	margin: 0
	padding: var(--spectrum-spacing-100) var(--spectrum-spacing-200)

# A step darker than Spectrum's disabled grey: on the Well's background gray-600 comes out at
# 4.4:1, under the floor for text that is still worth reading (the time, the label).
global css .spectrum-AudioPlayer.is-disabled
	color: var(--spectrum-gray-700)

# The sound itself is not seen: the controls above are what a person works with, and the
# browser's own player would be a second set of them.
global css .spectrum-AudioPlayer-audio
	display: none

global css .spectrum-AudioPlayer-label
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap
	font-weight: var(--spectrum-bold-font-weight)

global css .spectrum-AudioPlayer-controls
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-100)

# The scrubber, a Slider, takes whatever room the rest leaves; a Slider sets a width of its own
# otherwise.
global css .spectrum-AudioPlayer-scrubber.spectrum-Slider
	flex: 1
	inline-size: auto
	min-inline-size: 6rem

# The volume, a Dial, a small one: the knob, with nothing drawn above or below it.
global css .spectrum-AudioPlayer-volume
	flex: none

# Tabular figures, so the clock does not jitter as the seconds tick over.
global css .spectrum-AudioPlayer-time
	flex: none
	font-variant-numeric: tabular-nums
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-content-color-default)

global css .spectrum-AudioPlayer.is-disabled .spectrum-AudioPlayer-time
	color: var(--spectrum-gray-700)

# The speed button says what it does in words rather than an icon, because no icon says 1.5×.
global css .spectrum-AudioPlayer-rate
	flex: none
	min-inline-size: 3em
	padding: var(--spectrum-spacing-50) var(--spectrum-spacing-75)
	border: none
	border-radius: var(--spectrum-corner-radius-100)
	background: transparent
	color: inherit
	font: inherit
	font-size: var(--spectrum-font-size-75)
	font-variant-numeric: tabular-nums
	cursor: pointer

global css .spectrum-AudioPlayer-rate@hover
	background: var(--spectrum-gray-200)

global css .spectrum-AudioPlayer-rate@disabled
	color: var(--spectrum-gray-600)
	cursor: default

global css .spectrum-AudioPlayer-rate@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)

# The download is a Link holding an icon: the box round it is the size of a quiet button, so
# it lines up with the buttons beside it.
global css .spectrum-AudioPlayer-download
	flex: none

global css .spectrum-AudioPlayer-download .spectrum-Link
	display: flex
	align-items: center
	justify-content: center
	inline-size: 1.5rem
	block-size: 1.5rem
	border-radius: var(--spectrum-corner-radius-100)
	color: inherit

global css .spectrum-AudioPlayer-download .spectrum-Link@hover
	background: var(--spectrum-gray-200)

global css .spectrum-AudioPlayer-failed
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-negative-content-color-default)

# The three sizes change the type and the room the row takes, not the controls themselves:
# those are action buttons, which carry their own sizes.
global css .spectrum-AudioPlayer--sizeS
	min-inline-size: 19rem
	font-size: var(--spectrum-font-size-75)

global css .spectrum-AudioPlayer--sizeL
	min-inline-size: 26rem
	font-size: var(--spectrum-font-size-200)

global css .spectrum-AudioPlayer--sizeL .spectrum-AudioPlayer-time
	font-size: var(--spectrum-font-size-100)
