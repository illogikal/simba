# Styles of the AudioPlayer tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the AudioPlayer tag (kept by `bun run styles`) ====
#
# Everything the AudioPlayer is drawn with.

global css .spectrum-AudioPlayer
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)
	box-sizing: border-box
	min-inline-size: 18rem
	padding: var(--spectrum-spacing-100) var(--spectrum-spacing-200)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-100)
	background-color: var(--spectrum-background-layer-2-color)
	color: var(--spectrum-neutral-content-color-default)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)

global css .spectrum-AudioPlayer.is-disabled
	color: var(--spectrum-gray-600)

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

# The scrubber takes whatever room the rest leaves.
global css .spectrum-AudioPlayer-scrubber
	flex: 1
	min-inline-size: 4rem
	display: flex

# One range input, drawn twice: a filled track behind the thumb, an empty one after it. The
# fill is a gradient rather than a second element, because a range input has nowhere to put
# one. `--mod-audio-player-progress` is how far along it is, set by the tag.
global css .spectrum-AudioPlayer-range
	appearance: none
	inline-size: 100%
	margin: 0
	background: transparent
	cursor: pointer

global css .spectrum-AudioPlayer-range@disabled
	cursor: default

global css .spectrum-AudioPlayer-range::-webkit-slider-runnable-track
	block-size: var(--spectrum-border-width-200)
	border-radius: var(--spectrum-corner-radius-100)
	background: linear-gradient(to right, var(--spectrum-accent-color-900) var(--mod-audio-player-progress, var(--spectrum-audio-player-progress, 0%)), var(--spectrum-gray-300) var(--mod-audio-player-progress, var(--spectrum-audio-player-progress, 0%)))

global css .spectrum-AudioPlayer-range::-moz-range-track
	block-size: var(--spectrum-border-width-200)
	border-radius: var(--spectrum-corner-radius-100)
	background: linear-gradient(to right, var(--spectrum-accent-color-900) var(--mod-audio-player-progress, var(--spectrum-audio-player-progress, 0%)), var(--spectrum-gray-300) var(--mod-audio-player-progress, var(--spectrum-audio-player-progress, 0%)))

global css .spectrum-AudioPlayer-range::-webkit-slider-thumb
	appearance: none
	inline-size: 12px
	block-size: 12px
	margin-block-start: -5px
	border: var(--spectrum-border-width-200) solid var(--spectrum-background-layer-2-color)
	border-radius: 50%
	background: var(--spectrum-accent-color-900)

global css .spectrum-AudioPlayer-range::-moz-range-thumb
	inline-size: 12px
	block-size: 12px
	border: var(--spectrum-border-width-200) solid var(--spectrum-background-layer-2-color)
	border-radius: 50%
	background: var(--spectrum-accent-color-900)

global css .spectrum-AudioPlayer-range@disabled::-webkit-slider-thumb
	background: var(--spectrum-gray-400)

global css .spectrum-AudioPlayer-range@disabled::-moz-range-thumb
	background: var(--spectrum-gray-400)

global css .spectrum-AudioPlayer-range@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)

# The volume is a short run of the same track, so the scrubber keeps the room.
global css .spectrum-AudioPlayer-volume
	flex: none
	inline-size: 4rem

# Tabular figures, so the clock does not jitter as the seconds tick over.
global css .spectrum-AudioPlayer-time
	flex: none
	font-variant-numeric: tabular-nums
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-neutral-content-color-default)

global css .spectrum-AudioPlayer.is-disabled .spectrum-AudioPlayer-time
	color: var(--spectrum-gray-600)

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

global css .spectrum-AudioPlayer-download
	flex: none
	display: flex
	align-items: center
	justify-content: center
	inline-size: 1.5rem
	block-size: 1.5rem
	border-radius: var(--spectrum-corner-radius-100)
	color: inherit

global css .spectrum-AudioPlayer-download@hover
	background: var(--spectrum-gray-200)

global css .spectrum-AudioPlayer-download@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)

global css .spectrum-AudioPlayer-download svg
	inline-size: 12px
	block-size: 12px

global css .spectrum-AudioPlayer-failed
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-negative-content-color-default)

# The three sizes change the type and the room the row takes, not the controls themselves:
# those are action buttons, which carry their own sizes.
global css .spectrum-AudioPlayer--sizeS
	min-inline-size: 15rem
	font-size: var(--spectrum-font-size-75)

global css .spectrum-AudioPlayer--sizeL
	min-inline-size: 22rem
	font-size: var(--spectrum-font-size-200)

global css .spectrum-AudioPlayer--sizeL .spectrum-AudioPlayer-time
	font-size: var(--spectrum-font-size-100)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-audio-player-progress
