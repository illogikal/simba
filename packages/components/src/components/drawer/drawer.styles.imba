# Styles of the Drawer tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Drawer tag (kept by `bun run styles`) ====
#
# Everything the Drawer is drawn with.

# The tag holds a dialog element, which lives in the top layer rather than in the flow, so the
# tag takes up no room on the page.
global css .spectrum-Drawer
	display: contents

# The dialog element is stretched over the whole window and the panel is placed inside it, so
# the panel can sit against any edge without four sets of positioning rules. The browser's own
# border, background and size are taken off first.
global css .spectrum-Drawer-element
	position: fixed
	inset: 0
	inline-size: 100%
	block-size: 100%
	max-inline-size: 100%
	max-block-size: 100%
	padding: 0
	border: 0
	margin: 0
	background: none
	overflow: hidden
	color: inherit
	display: flex

global css .spectrum-Drawer-element@backdrop
	background: var(--mod-drawer-backdrop-color, rgb(0 0 0 / 40%))

# A drawer that is not modal is shown with `show()` rather than `showModal()`, which leaves it
# in the top layer but lets the page behind stay live. Stretching it over the window would
# then swallow every press meant for the page, so it only covers what the panel covers.
global css .spectrum-Drawer-element@not([open])
	display: none

global css .spectrum-Drawer-panel
	display: flex
	flex-direction: column
	background: var(--mod-drawer-background-color, var(--spectrum-background-layer-2-color))
	color: var(--spectrum-neutral-content-color-default)
	box-shadow: var(--mod-drawer-shadow, 0 1px 12px rgb(0 0 0 / 22%))
	max-inline-size: 100%
	max-block-size: 100%
	overflow: auto

# Which edge it sits against, and which way it arrives. `start` and `end` are written with
# `margin-inline-*: auto`, so they follow the reading direction rather than naming left or
# right, and an Arabic page gets the mirror of an English one for free.
global css .spectrum-Drawer-panel--start
	block-size: 100%
	margin-inline-end: auto

global css .spectrum-Drawer-panel--end
	block-size: 100%
	margin-inline-start: auto

global css .spectrum-Drawer-panel--top
	inline-size: 100%
	margin-block-end: auto

global css .spectrum-Drawer-panel--bottom
	inline-size: 100%
	margin-block-start: auto

# The sizes are the measurement across the panel — its width at the sides, its height at the
# top and bottom — and each is capped so a drawer never covers the whole window on a phone.
global css .spectrum-Drawer-panel--start.spectrum-Drawer-panel--sizeS, .spectrum-Drawer-panel--end.spectrum-Drawer-panel--sizeS
	inline-size: var(--mod-drawer-size-s, 256px)

global css .spectrum-Drawer-panel--start.spectrum-Drawer-panel--sizeM, .spectrum-Drawer-panel--end.spectrum-Drawer-panel--sizeM
	inline-size: var(--mod-drawer-size-m, 360px)

global css .spectrum-Drawer-panel--start.spectrum-Drawer-panel--sizeL, .spectrum-Drawer-panel--end.spectrum-Drawer-panel--sizeL
	inline-size: var(--mod-drawer-size-l, 480px)

global css .spectrum-Drawer-panel--top.spectrum-Drawer-panel--sizeS, .spectrum-Drawer-panel--bottom.spectrum-Drawer-panel--sizeS
	block-size: var(--mod-drawer-size-s, 200px)

global css .spectrum-Drawer-panel--top.spectrum-Drawer-panel--sizeM, .spectrum-Drawer-panel--bottom.spectrum-Drawer-panel--sizeM
	block-size: var(--mod-drawer-size-m, 320px)

global css .spectrum-Drawer-panel--top.spectrum-Drawer-panel--sizeL, .spectrum-Drawer-panel--bottom.spectrum-Drawer-panel--sizeL
	block-size: var(--mod-drawer-size-l, 60vh)

global css .spectrum-Drawer-header
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-200)
	padding: var(--mod-drawer-padding, var(--spectrum-spacing-300))
	padding-block-end: var(--spectrum-spacing-200)

global css .spectrum-Drawer-heading
	flex: 1
	margin: 0
	font-size: var(--spectrum-font-size-200)
	font-weight: var(--spectrum-heading-sans-serif-font-weight)
	line-height: var(--spectrum-line-height-100)

global css .spectrum-Drawer-content
	flex: 1
	padding: var(--mod-drawer-padding, var(--spectrum-spacing-300))
	padding-block-start: 0
	overflow: auto

# It slides in from the edge it belongs to, over the same duration the overlays use, and it
# slides out again — `openDrawer` adds the class after the element is shown, and `closeDrawer`
# waits out the duration before hiding it, the same dance lib/popover.ts does.
global css .spectrum-Drawer-panel
	transition-property: translate
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 130ms))
	transition-timing-function: ease-out

global css .spectrum-Drawer-element@not(.is-open) .spectrum-Drawer-panel--start
	translate: -100% 0

global css .spectrum-Drawer-element@not(.is-open) .spectrum-Drawer-panel--end
	translate: 100% 0

global css .spectrum-Drawer-element@not(.is-open) .spectrum-Drawer-panel--top
	translate: 0 -100%

global css .spectrum-Drawer-element@not(.is-open) .spectrum-Drawer-panel--bottom
	translate: 0 100%

# Reduced motion keeps the arrival but takes the travel out of it: a duration under a frame
# is a panel that is simply there. The closed offsets are left alone on purpose — they are
# written at three classes, so overriding them here would take more specificity than it is
# worth, and at 1ms there is nothing to see anyway.
global css @media(prefers-reduced-motion: reduce)
	.spectrum-Drawer-panel
		transition-duration: 1ms

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-drawer-backdrop-color
#   --mod-drawer-background-color
#   --mod-drawer-padding
#   --mod-drawer-shadow
#   --mod-drawer-size-l
#   --mod-drawer-size-m
#   --mod-drawer-size-s
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
