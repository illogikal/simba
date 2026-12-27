# Styles of the AppFrame tag.
#
# Spectrum ships no CSS for an app's shell, so every rule here is ours, written from its tokens.

# ==== Local styles of the AppFrame tag (kept by `bun run styles`) ====
#
# A column: header, then the body (navigation, page, aside side by side), then the footer. The
# page is what scrolls — the window's own scroll, which anchors, `scroll-margin` and every
# popover's placement are written against — so the header and the navigation are made to stay
# with `position: sticky` rather than by making the page a second scroller.

global css .spectrum-AppFrame
	display: flex
	flex-direction: column
	min-block-size: 100dvh
	box-sizing: border-box
	background-color: var(--mod-app-frame-background-color, var(--spectrum-background-base-color))
	color: var(--spectrum-neutral-content-color-default)

global css .spectrum-AppFrame-header
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-200)
	box-sizing: border-box
	padding: var(--mod-app-frame-header-padding, var(--spectrum-spacing-200) var(--spectrum-spacing-400))
	border-block-end: var(--spectrum-border-width-100) solid var(--spectrum-gray-200)
	background-color: var(--mod-app-frame-header-background-color, var(--spectrum-background-layer-2-color))

global css .spectrum-AppFrame--sticky > .spectrum-AppFrame-header
	position: sticky
	inset-block-start: 0
	z-index: 3

global css .spectrum-AppFrame-headerContent
	display: flex
	flex: 1 1 auto
	align-items: center
	flex-wrap: wrap
	gap: var(--spectrum-spacing-200)
	min-inline-size: 0

global css .spectrum-AppFrame-body
	display: flex
	flex: 1 1 auto
	min-block-size: 0

global css .spectrum-AppFrame-nav
	flex: 0 0 var(--spectrum-app-frame-nav-width, 220px)
	box-sizing: border-box
	inline-size: var(--spectrum-app-frame-nav-width, 220px)
	padding: var(--mod-app-frame-nav-padding, var(--spectrum-spacing-300) var(--spectrum-spacing-200))
	border-inline-end: var(--spectrum-border-width-100) solid var(--spectrum-gray-200)
	overflow-y: auto
	overscroll-behavior: contain

# beside the page, the navigation stays put under the header and scrolls on its own
global css .spectrum-AppFrame--sticky@not(.is-narrow) .spectrum-AppFrame-nav
	position: sticky
	inset-block-start: var(--spectrum-app-frame-header-height, 0px)
	block-size: calc(100dvh - var(--spectrum-app-frame-header-height, 0px))

global css .spectrum-AppFrame-main
	display: block
	flex: 1 1 auto
	min-inline-size: 0

global css .spectrum-AppFrame-aside
	flex: 0 0 var(--spectrum-app-frame-aside-width, 280px)
	box-sizing: border-box
	padding: var(--spectrum-spacing-300)
	border-inline-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-200)

global css .spectrum-AppFrame-footer
	box-sizing: border-box
	padding: var(--spectrum-spacing-300) var(--spectrum-spacing-400)
	border-block-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-200)

global css .spectrum-AppFrame-header[hidden], .spectrum-AppFrame-headerContent[hidden], .spectrum-AppFrame-nav[hidden], .spectrum-AppFrame-aside[hidden], .spectrum-AppFrame-footer[hidden]
	display: none

# Narrow: the navigation is a panel over the page from the start edge, shut until the menu
# button opens it. Shut, it is moved out of view and made inert (in the tag), so it is neither
# seen nor reached; the aside goes under the page.
global css .spectrum-AppFrame.is-narrow .spectrum-AppFrame-nav
	position: fixed
	inset-block: 0
	inset-inline-start: 0
	z-index: 5
	inline-size: min(calc(var(--spectrum-app-frame-nav-width, 220px) + 60px), 85vw)
	max-inline-size: 85vw
	background-color: var(--spectrum-background-layer-2-color)
	box-shadow: var(--spectrum-drop-shadow-x, 0) var(--spectrum-drop-shadow-y, 1px) var(--spectrum-drop-shadow-blur, 4px) var(--spectrum-drop-shadow-color, rgb(0 0 0 / 15%))
	transform: translateX(-100%)
	visibility: hidden
	# longhands: Imba rewrites the `transition` shorthand into its own easing variables
	transition-property: transform, visibility
	transition-duration: var(--spectrum-animation-duration-200, 130ms), 0s
	transition-timing-function: ease-out, linear
	transition-delay: 0s, var(--spectrum-animation-duration-200, 130ms)

global css [dir="rtl"] .spectrum-AppFrame.is-narrow .spectrum-AppFrame-nav
	transform: translateX(100%)

global css .spectrum-AppFrame.is-narrow.is-navOpen .spectrum-AppFrame-nav
	transform: none
	visibility: visible
	transition-delay: 0s, 0s

global css .spectrum-AppFrame.is-narrow .spectrum-AppFrame-body
	flex-direction: column

global css .spectrum-AppFrame.is-narrow .spectrum-AppFrame-aside
	flex-basis: auto
	border-inline-start: 0
	border-block-start: var(--spectrum-border-width-100) solid var(--spectrum-gray-200)

# above the sticky header (3), under the panel (5); spelled out, as the Underlay's own z-index
# rule weighs the same and would otherwise win by coming later
global css .spectrum-AppFrame > .spectrum-AppFrame-underlay
	z-index: 4

# a page heading given focus after a link in the panel shows no ring of its own: it is a place,
# not a control, and the reader's next Tab goes on from it
global css .spectrum-AppFrame-main [tabindex="-1"]@focus
	outline: none

# Contained: as tall as what holds it, and the panel slides over the frame alone.
global css .spectrum-AppFrame--contained
	position: relative
	min-block-size: 100%
	overflow: hidden

global css .spectrum-AppFrame--contained.is-narrow .spectrum-AppFrame-nav
	position: absolute
	max-inline-size: 85%

global css @media(prefers-reduced-motion: reduce)
	.spectrum-AppFrame.is-narrow .spectrum-AppFrame-nav
		transition-duration: 0s, 0s
		transition-delay: 0s, 0s

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-app-frame-background-color
#   --mod-app-frame-header-background-color
#   --mod-app-frame-header-padding
#   --mod-app-frame-nav-padding
