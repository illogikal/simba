# Spectrum toast
#
# Copied from @spectrum-css/toast@11.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/toast/dist/index.css

global css .spectrum-Toast
	--spectrum-toast-background-color-default: var(--spectrum-neutral-subdued-background-color-default)
	--spectrum-toast-divider-color: var(--spectrum-transparent-white-400)
	--spectrum-toast-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-toast-font-size: var(--spectrum-font-size-100)
	--spectrum-toast-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-toast-block-size: var(--spectrum-toast-height)
	--spectrum-toast-max-inline-size: var(--spectrum-toast-maximum-width)
	--spectrum-toast-border-width: var(--spectrum-border-width-100)
	--spectrum-toast-line-height: var(--spectrum-line-height-100)
	--spectrum-toast-line-height-cjk: var(--spectrum-cjk-line-height-100)
	--spectrum-toast-spacing-icon-to-text: var(--spectrum-text-to-visual-100)
	--spectrum-toast-spacing-start-edge-to-text-and-icon: var(--spectrum-spacing-300)
	--spectrum-toast-spacing-text-and-action-button-to-divider: var(--spectrum-spacing-300)
	--spectrum-toast-spacing-top-edge-to-divider: var(--spectrum-spacing-100)
	--spectrum-toast-spacing-bottom-edge-to-divider: var(--spectrum-spacing-100)
	--spectrum-toast-spacing-top-edge-to-icon: var(--spectrum-toast-top-to-workflow-icon)
	--spectrum-toast-spacing-text-to-action-button-horizontal: var(--spectrum-spacing-300)
	--spectrum-toast-spacing-close-button: var(--spectrum-spacing-100)
	--spectrum-toast-spacing-block-start: var(--spectrum-spacing-100)
	--spectrum-toast-spacing-block-end: var(--spectrum-spacing-100)
	--spectrum-toast-spacing-top-edge-to-text: var(--spectrum-toast-top-to-text)
	--spectrum-toast-spacing-bottom-edge-to-text: var(--spectrum-toast-bottom-to-text)
	--spectrum-toast-negative-background-color-default: var(--spectrum-negative-background-color-default)
	--spectrum-toast-positive-background-color-default: var(--spectrum-positive-background-color-default)
	--spectrum-toast-informative-background-color-default: var(--spectrum-informative-background-color-default)
	--spectrum-toast-text-and-icon-color: var(--spectrum-white)

global css @media(forced-colors: active)
	.spectrum-Toast
		--highcontrast-toast-border-color: ButtonText
		border: var(--mod-toast-border-width, var(--spectrum-toast-border-width)) solid var(--highcontrast-toast-border-color, rgb(0 0 0 / 0%))

global css .spectrum-Toast
	box-sizing: border-box
	display: inline-flex
	flex-direction: row
	align-items: stretch
	min-block-size: var(--mod-toast-block-size, var(--spectrum-toast-block-size))
	max-inline-size: var(--mod-toast-max-inline-size, var(--spectrum-toast-max-inline-size))
	border-radius: var(--mod-toast-corner-radius, var(--spectrum-toast-corner-radius))
	padding-inline-start: var(--mod-toast-spacing-start-edge-to-text-and-icon, var(--spectrum-toast-spacing-start-edge-to-text-and-icon))
	font-size: var(--mod-toast-font-size, var(--spectrum-toast-font-size))
	font-weight: var(--mod-toast-font-weight, var(--spectrum-toast-font-weight))
	-webkit-font-smoothing: antialiased
	background-color: var(--mod-toast-background-color-default, var(--spectrum-toast-background-color-default))
	color: var(--mod-toast-background-color-default, var(--spectrum-toast-background-color-default))
	overflow-wrap: anywhere

global css .spectrum-Toast--negative
	background-color: var(--mod-toast-negative-background-color-default, var(--spectrum-toast-negative-background-color-default))

global css .spectrum-Toast--negative, .spectrum-Toast--negative .spectrum-Toast-closeButton@focus-visible@not(@active)
	color: var(--mod-toast-negative-background-color-default, var(--spectrum-toast-negative-background-color-default))

global css .spectrum-Toast--info
	background-color: var(--mod-toast-informative-background-color-default, var(--spectrum-toast-informative-background-color-default))

global css .spectrum-Toast--info, .spectrum-Toast--info .spectrum-Toast-closeButton@focus-visible@not(@active)
	color: var(--mod-toast-informative-background-color-default, var(--spectrum-toast-informative-background-color-default))

global css .spectrum-Toast--positive
	background-color: var(--mod-toast-positive-background-color-default, var(--spectrum-toast-positive-background-color-default))

global css .spectrum-Toast--positive, .spectrum-Toast--positive .spectrum-Toast-closeButton@focus-visible@not(@active)
	color: var(--mod-toast-positive-background-color-default, var(--spectrum-toast-positive-background-color-default))

global css .spectrum-Toast-typeIcon
	flex-shrink: 0
	flex-grow: 0
	margin-block-start: var(--mod-toast-spacing-top-edge-to-icon, var(--spectrum-toast-spacing-top-edge-to-icon))
	margin-inline-end: var(--mod-toast-spacing-icon-to-text, var(--spectrum-toast-spacing-icon-to-text))
	margin-inline-start: 0

global css .spectrum-Toast-content, .spectrum-Toast-typeIcon
	color: var(--mod-toast-text-and-icon-color, var(--spectrum-toast-text-and-icon-color))

global css .spectrum-Toast-content
	flex: 1 1 auto
	display: inline-block
	box-sizing: border-box
	padding-block-start: calc(var(--mod-toast-spacing-top-edge-to-text, var(--spectrum-toast-spacing-top-edge-to-text)) - var(--mod-toast-spacing-block-start, var(--spectrum-toast-spacing-block-start)))
	padding-block-end: calc(var(--mod-toast-spacing-bottom-edge-to-text, var(--spectrum-toast-spacing-bottom-edge-to-text)) - var(--mod-toast-spacing-block-end, var(--spectrum-toast-spacing-block-end)))
	padding-inline-end: var(--mod-toast-spacing-text-to-action-button-horizontal, var(--spectrum-toast-spacing-text-to-action-button-horizontal))
	padding-inline-start: 0
	line-height: var(--mod-toast-line-height, var(--spectrum-toast-line-height))
	text-align: start

global css .spectrum-Toast-content@lang(ja), .spectrum-Toast-content@lang(ko), .spectrum-Toast-content@lang(zh)
	line-height: var(--mod-toast-line-height-cjk, var(--spectrum-toast-line-height-cjk))

global css .spectrum-Toast-buttons
	display: flex
	flex: 0 0 auto
	align-items: flex-start
	margin-block-start: var(--mod-toast-spacing-top-edge-to-divider, var(--spectrum-toast-spacing-top-edge-to-divider))
	margin-block-end: var(--mod-toast-spacing-bottom-edge-to-divider, var(--spectrum-toast-spacing-bottom-edge-to-divider))
	border-inline-start-color: var(--mod-toast-divider-color, var(--spectrum-toast-divider-color))
	padding-inline-end: var(--mod-toast-spacing-close-button, var(--spectrum-toast-spacing-close-button))

global css .spectrum-Toast-buttons .spectrum-CloseButton
	align-self: flex-start

global css .spectrum-Toast-body
	display: flex
	flex-wrap: wrap
	align-items: center
	flex: 1 1 auto
	align-self: center
	padding-block-start: var(--mod-toast-spacing-block-start, var(--spectrum-toast-spacing-block-start))
	padding-block-end: var(--mod-toast-spacing-block-end, var(--spectrum-toast-spacing-block-end))

global css .spectrum-Toast-body .spectrum-Button
	margin-inline-start: auto
	margin-inline-end: var(--mod-toast-spacing-text-and-action-button-to-divider, var(--spectrum-toast-spacing-text-and-action-button-to-divider))

global css .spectrum-Toast-body .spectrum-Button@dir(rtl), [dir="rtl"] .spectrum-Toast-body .spectrum-Button
	margin-inline-end: auto
	margin-inline-end: var(--mod-toast-spacing-text-and-action-button-to-divider, var(--spectrum-toast-spacing-text-and-action-button-to-divider))

global css .spectrum-Toast-body + .spectrum-Toast-buttons
	padding-inline-start: var(--mod-toast-spacing-close-button, var(--spectrum-toast-spacing-close-button))
	border-inline-start-width: 1px
	border-inline-start-style: solid

# ---- @spectrum-css/toast/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-toast-background-color-default: var(--spectrum-neutral-background-color-default)
	--system-toast-divider-color: var(--spectrum-transparent-white-300)

# ==== Local styles of the Toast tag (kept by `bun run styles`) ====
#
# Everything the Toast adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Toast-host
	display: block

# The action and close buttons are Button's and CloseButton's, told what to look like here
# through their own hooks, the way Spectrum composes one component inside another (its alert
# banner sets `--mod-button-margin-block` the same way). Each goes through a toast hook first,
# so a page can still restyle them. The words and edge are solid white: the static white
# button draws them at 85%, which on the blue and red toasts is under 4.5:1.
global css .spectrum-Toast
	--mod-button-content-color-default: var(--mod-toast-button-content-color, var(--spectrum-white))
	--mod-button-content-color-hover: var(--mod-toast-button-content-color, var(--spectrum-white))
	--mod-button-content-color-down: var(--mod-toast-button-content-color, var(--spectrum-white))
	--mod-button-content-color-focus: var(--mod-toast-button-content-color, var(--spectrum-white))
	--mod-button-border-color-default: var(--mod-toast-button-border-color, var(--spectrum-white))

# Coming and going, the way a Popover does (lib/popover.styles.imba): a fade and a short slide
# from the edge it is on, driven by `.is-open`, which the tag puts on a frame after the toast
# appears and takes off before it goes. The duration is Spectrum's overlay hook, so
# `--mod-overlay-animation-duration` retunes toasts with every other overlay; the distance is
# the toast's own, named as Popover's is (`--mod-popover-animation-distance`). A toast rises
# from below, or drops from above in a region at the top of the window.
global css .spectrum-Toast
	--spectrum-toast-slide: var(--mod-toast-animation-distance, var(--spectrum-toast-animation-distance, var(--spectrum-spacing-100)))
	opacity: 0
	translate: 0 var(--spectrum-toast-slide)
	transition-property: opacity, translate
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100))
	transition-timing-function: ease-out

global css .spectrum-ToastRegion.-top .spectrum-Toast
	--spectrum-toast-slide: calc(var(--mod-toast-animation-distance, var(--spectrum-toast-animation-distance, var(--spectrum-spacing-100))) * -1)

global css .spectrum-Toast.is-open
	opacity: 1
	translate: 0 0

# less motion: no travel, and a duration short enough that a closing toast goes on the next
# frame (as a Popover does)
global css @media(prefers-reduced-motion: reduce)
	.spectrum-Toast
		--spectrum-toast-slide: 0px
		transition-duration: 1ms

# The region: fixed to an edge of the viewport, clear of it by Spectrum's toast spacing. It
# lets clicks through between toasts, so it never covers the page.
global css .spectrum-ToastRegion
	position: fixed
	inset-inline: 0
	z-index: 1000
	display: flex
	padding: var(--spectrum-spacing-400)
	pointer-events: none

global css .spectrum-ToastRegion.-bottom
	inset-block-end: 0

global css .spectrum-ToastRegion.-top
	inset-block-start: 0

global css .spectrum-ToastRegion.-center
	justify-content: center

global css .spectrum-ToastRegion.-start
	justify-content: flex-start

global css .spectrum-ToastRegion.-end
	justify-content: flex-end

# oldest nearest the edge, so a new toast never moves the ones already up: at the bottom the
# list grows upward
global css .spectrum-ToastRegion-list
	display: flex
	flex-direction: column
	align-items: inherit
	gap: var(--spectrum-spacing-200)

global css .spectrum-ToastRegion.-bottom .spectrum-ToastRegion-list
	flex-direction: column-reverse

global css .spectrum-ToastRegion.-center .spectrum-ToastRegion-list
	align-items: center

global css .spectrum-ToastRegion.-end .spectrum-ToastRegion-list
	align-items: flex-end

global css .spectrum-ToastRegion-list .spectrum-Toast
	pointer-events: auto

# the live regions: read out, never seen
global css .spectrum-ToastRegion-live
	position: absolute
	inline-size: 1px
	block-size: 1px
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-toast-animation-distance
#   --mod-toast-background-color-default
#   --mod-toast-block-size
#   --mod-toast-border-width
#   --mod-toast-button-border-color
#   --mod-toast-button-content-color
#   --mod-toast-corner-radius
#   --mod-toast-divider-color
#   --mod-toast-font-size
#   --mod-toast-font-weight
#   --mod-toast-informative-background-color-default
#   --mod-toast-line-height
#   --mod-toast-line-height-cjk
#   --mod-toast-max-inline-size
#   --mod-toast-negative-background-color-default
#   --mod-toast-positive-background-color-default
#   --mod-toast-spacing-block-end
#   --mod-toast-spacing-block-start
#   --mod-toast-spacing-bottom-edge-to-divider
#   --mod-toast-spacing-bottom-edge-to-text
#   --mod-toast-spacing-close-button
#   --mod-toast-spacing-icon-to-text
#   --mod-toast-spacing-start-edge-to-text-and-icon
#   --mod-toast-spacing-text-and-action-button-to-divider
#   --mod-toast-spacing-text-to-action-button-horizontal
#   --mod-toast-spacing-top-edge-to-divider
#   --mod-toast-spacing-top-edge-to-icon
#   --mod-toast-spacing-top-edge-to-text
#   --mod-toast-text-and-icon-color
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
