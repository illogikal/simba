# Styles of the ScrollArea tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the ScrollArea tag (kept by `bun run styles`) ====

global css .spectrum-ScrollArea
	display: block
	box-sizing: border-box
	min-inline-size: 0
	min-block-size: 0
	max-block-size: var(--spectrum-scroll-area-max-height, none)

global css .spectrum-ScrollArea[hidden]
	display: none

global css .spectrum-ScrollArea--vertical
	overflow-x: hidden
	overflow-y: auto

global css .spectrum-ScrollArea--horizontal
	overflow-x: auto
	overflow-y: hidden

global css .spectrum-ScrollArea--both
	overflow: auto

global css .spectrum-ScrollArea--contain
	overscroll-behavior: contain

# A box that takes focus has to show it has it, as every Spectrum control does.
global css .spectrum-ScrollArea@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: calc(-1 * var(--spectrum-focus-indicator-thickness))
