# Spectrum modal
#
# Copied from @spectrum-css/modal@7.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/modal/dist/index.css

global css .spectrum-Modal
	--spectrum-modal-background-color: var(--spectrum-background-layer-2-color)
	--spectrum-modal-confirm-entry-animation-duration: var(--mod-modal-confirm-entry-animation-duration, var(--spectrum-animation-duration-500))
	--spectrum-modal-confirm-entry-animation-delay: var(--mod-overlay-animation-duration-opened, var(--mod-modal-confirm-entry-animation-delay, var(--spectrum-animation-duration-200)))
	--spectrum-modal-confirm-exit-animation-duration: var(--mod-overlay-animation-duration, var(--mod-modal-confirm-exit-animation-duration, var(--spectrum-animation-duration-100)))
	--spectrum-modal-confirm-exit-animation-delay: var(--mod-modal-confirm-exit-animation-delay, var(--spectrum-animation-duration-0))
	--spectrum-modal-fullscreen-margin: var(--mod-modal-fullscreen-margin, 32px)

global css .spectrum-Modal-wrapper
	position: fixed
	inset-inline-start: 0
	inset-block-start: 0
	display: flex
	align-items: center
	justify-content: center
	box-sizing: border-box
	inline-size: 100vw
	block-size: 100vh
	block-size: -webkit-fill-available
	block-size: stretch
	visibility: hidden
	pointer-events: none
	z-index: 1
	transition-property: visibility
	transition-duration: 0s
	transition-timing-function: linear
	transition-delay: var(--mod-modal-transition-animation-duration, var(--spectrum-animation-duration-100))

global css .spectrum-Modal-wrapper.is-open
	visibility: visible

global css .spectrum-Modal
	visibility: hidden
	opacity: 0
	transform: translateY(var(--mod-modal-confirm-entry-animation-distance, var(--spectrum-dialog-confirm-entry-animation-distance)))
	z-index: 1
	max-block-size: var(--mod-modal-max-height, 90vh)
	max-inline-size: var(--mod-modal-max-width, 90%)
	background: var(--mod-modal-background-color, var(--spectrum-modal-background-color))
	border-radius: var(--mod-modal-confirm-border-radius, var(--spectrum-corner-radius-100))
	overflow: hidden
	outline: none
	pointer-events: auto
	transition-property: opacity, visibility, transform
	transition-duration: var(--spectrum-modal-confirm-exit-animation-duration), var(--spectrum-animation-duration-0), var(--spectrum-animation-duration-0)
	transition-timing-function: ease, ease, ease
	transition-delay: var(--spectrum-modal-confirm-exit-animation-delay), calc(var(--spectrum-modal-confirm-exit-animation-delay) + var(--spectrum-modal-confirm-exit-animation-duration)), calc(var(--spectrum-modal-confirm-exit-animation-delay) + var(--spectrum-modal-confirm-exit-animation-duration))

global css .spectrum-Modal.is-open
	pointer-events: auto
	visibility: visible
	opacity: 1
	transition-property: transform, opacity
	transition-duration: var(--spectrum-modal-confirm-entry-animation-duration), var(--spectrum-modal-confirm-entry-animation-duration)
	transition-timing-function: ease, ease
	transition-delay: var(--spectrum-modal-confirm-entry-animation-delay), var(--spectrum-modal-confirm-entry-animation-delay)
	transform: translateY(0)

global css @media(device-height <= 350px)
	.spectrum-Modal--responsive
		inline-size: 100%
		block-size: 100%
		max-inline-size: 100%
		max-block-size: 100%
		border-radius: 0
	.spectrum-Modal-wrapper .spectrum-Modal--responsive
		margin-block-start: 0
global css @media(device-width <= 400px)
	.spectrum-Modal--responsive
		inline-size: 100%
		block-size: 100%
		max-inline-size: 100%
		max-block-size: 100%
		border-radius: 0
	.spectrum-Modal-wrapper .spectrum-Modal--responsive
		margin-block-start: 0

global css .spectrum-Modal--fullscreen
	position: fixed
	inset-inline-start: var(--spectrum-modal-fullscreen-margin)
	inset-block-start: var(--spectrum-modal-fullscreen-margin)
	inset-inline-end: var(--spectrum-modal-fullscreen-margin)
	inset-block-end: var(--spectrum-modal-fullscreen-margin)
	max-inline-size: none
	max-block-size: none

global css .spectrum-Modal--fullscreenTakeover
	position: fixed
	inset-block: 0
	inset-inline: 0
	max-inline-size: none
	max-block-size: none
	box-sizing: border-box
	border: none
	border-radius: 0

global css .spectrum-Modal--fullscreenTakeover, .spectrum-Modal--fullscreenTakeover.is-open
	transform: none

# ---- @spectrum-css/modal/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-modal-background-color: var(--spectrum-gray-100)

# ==== Local styles of the Modal tag (kept by `bun run styles`) ====
#
# Everything the Modal adds to Spectrum. Spectrum's own rules are above.

# The tag holds the dialog element, which lives in the top layer rather than in the flow, so
# the tag itself takes up no room on the page.
global css .isn-Modal
	display: contents

# The dialog element itself: the browser draws it with a border, a background and a width of
# its own, all of which Spectrum's box inside it already has. What is left to say is where it
# sits and what is behind it.
global css .isn-Modal-element
	padding: 0
	border: 0
	background: none
	max-inline-size: none
	max-block-size: none
	overflow: visible
	color: inherit

# The dimmed page behind, which only a real dialog element is given.
global css .isn-Modal-element@backdrop
	background: var(--mod-modal-backdrop-color, rgb(0 0 0 / 40%))

# A takeover fills the window to the edges; everything else is a box in the middle of it.
global css .isn-Modal-element--takeover
	inline-size: 100%
	block-size: 100%
	max-inline-size: 100%
	max-block-size: 100%
	margin: 0

# Spectrum's modal package draws the animation and the sizes that fill the window, and leaves
# the look of the box to whatever is put in it. A Modal holds content of its own rather than a
# Dialog, so the background, the corners and the shadow are here.
global css .isn-Modal-panel
	background: var(--mod-modal-background-color, var(--spectrum-background-layer-2-color))
	border-radius: var(--mod-modal-corner-radius, var(--spectrum-corner-radius-large-default))
	box-shadow: 0 var(--spectrum-drop-shadow-y) var(--spectrum-drop-shadow-blur) var(--spectrum-drop-shadow-color)
	color: var(--spectrum-neutral-content-color-default)
	overflow: auto

# A box in the middle of the page is as wide as its size says and no wider than the window.
global css .isn-Modal--sizeS
	inline-size: 400px

global css .isn-Modal--sizeM
	inline-size: 480px

global css .isn-Modal--sizeL
	inline-size: 640px

global css .isn-Modal-panel@not(.spectrum-Modal--fullscreen)@not(.spectrum-Modal--fullscreenTakeover)
	max-inline-size: calc(100vw - var(--spectrum-spacing-800))
	max-block-size: calc(100vh - var(--spectrum-spacing-800))

# One that fills the window has nothing to sit on, so it drops the corners and the shadow.
global css .isn-Modal-element--takeover .isn-Modal-panel
	border-radius: 0
	box-shadow: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-modal-backdrop-color
#   --mod-modal-background-color
#   --mod-modal-confirm-border-radius
#   --mod-modal-confirm-entry-animation-delay
#   --mod-modal-confirm-entry-animation-distance
#   --mod-modal-confirm-entry-animation-duration
#   --mod-modal-confirm-exit-animation-delay
#   --mod-modal-confirm-exit-animation-duration
#   --mod-modal-corner-radius
#   --mod-modal-fullscreen-margin
#   --mod-modal-max-height
#   --mod-modal-max-width
#   --mod-modal-transition-animation-duration
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
#   --mod-overlay-animation-duration-opened
