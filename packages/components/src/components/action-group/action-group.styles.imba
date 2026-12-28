# Spectrum action group
#
# Every rule this component is drawn with. It started as @spectrum-css/actiongroup, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/actiongroup/dist/index.css

global css .spectrum-ActionGroup
	--spectrum-actiongroup-gap-size-compact: 0
	--spectrum-actiongroup-horizontal-spacing-compact: -1px
	--spectrum-actiongroup-vertical-spacing-compact: -1px
	--spectrum-actiongroup-button-spacing-reset: 0
	--spectrum-actiongroup-border-radius-reset: 0
	--spectrum-actiongroup-border-radius: var(--spectrum-corner-radius-100)

global css .spectrum-ActionGroup--sizeS, .spectrum-ActionGroup--sizeXS
	--spectrum-actiongroup-horizontal-spacing-regular: var(--spectrum-spacing-75)
	--spectrum-actiongroup-vertical-spacing-regular: var(--spectrum-spacing-75)

global css .spectrum-ActionGroup--sizeL, .spectrum-ActionGroup--sizeM, .spectrum-ActionGroup--sizeXL
	--spectrum-actiongroup-horizontal-spacing-regular: var(--spectrum-spacing-100)
	--spectrum-actiongroup-vertical-spacing-regular: var(--spectrum-spacing-100)

global css .spectrum-ActionGroup
	display: flex
	flex-wrap: wrap
	gap: var(--mod-actiongroup-horizontal-spacing-regular, var(--spectrum-actiongroup-horizontal-spacing-regular))

global css .spectrum-ActionGroup .spectrum-ActionGroup-item
	flex-shrink: 0

global css .spectrum-ActionGroup .spectrum-ActionGroup-item@focus-visible
	z-index: 3

global css .spectrum-ActionGroup@not(.spectrum-ActionGroup--vertical)@not(.spectrum-ActionGroup--compact) .spectrum-ActionGroup-item
	flex-shrink: 0

global css .spectrum-ActionGroup--vertical
	gap: var(--mod-actiongroup-vertical-spacing-regular, var(--spectrum-actiongroup-vertical-spacing-regular))
	display: inline-flex
	flex-direction: column

global css .spectrum-ActionGroup--compact
	gap: var(--mod-actiongroup-gap-size-compact, var(--spectrum-actiongroup-gap-size-compact))

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet)
	flex-wrap: nowrap

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item
	position: relative
	border-radius: var(--mod-actiongroup-border-radius-reset, var(--spectrum-actiongroup-border-radius-reset))
	z-index: 0

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item@first-child
	--mod-actionbutton-focus-indicator-border-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius)) 0px 0px var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	border-start-start-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	border-end-start-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	margin-inline-start: var(--mod-actiongroup-button-spacing-reset, var(--spectrum-actiongroup-button-spacing-reset))

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item + .spectrum-ActionGroup-item
	--mod-actionbutton-focus-indicator-border-radius: 0px
	margin-inline-start: var(--mod-actiongroup-horizontal-spacing-compact, var(--spectrum-actiongroup-horizontal-spacing-compact))
	margin-inline-end: var(--mod-actiongroup-horizontal-spacing-compact, var(--spectrum-actiongroup-horizontal-spacing-compact))

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item@last-child
	--mod-actionbutton-focus-indicator-border-radius: 0px var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius)) var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius)) 0px
	border-start-end-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	border-end-end-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	margin-inline-start: var(--mod-actiongroup-horizontal-spacing-compact, var(--spectrum-actiongroup-horizontal-spacing-compact))
	margin-inline-end: var(--mod-actiongroup-border-radius-reset, var(--spectrum-actiongroup-border-radius-reset))

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item.is-selected
	z-index: 1

global css @media(hover: hover)
	.spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item@hover
		z-index: 2

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item@focus-visible
	z-index: 3

global css .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item .spectrum-ActionButton-label
	inline-size: auto

global css .spectrum-ActionGroup--compact.spectrum-ActionGroup--vertical@not(.spectrum-ActionGroup--quiet)
	gap: var(--mod-actiongroup-gap-size-compact, var(--spectrum-actiongroup-gap-size-compact))

global css .spectrum-ActionGroup--compact.spectrum-ActionGroup--vertical@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item
	border-radius: var(--mod-actiongroup-border-radius-reset, var(--spectrum-actiongroup-border-radius-reset))

global css .spectrum-ActionGroup--compact.spectrum-ActionGroup--vertical@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item@first-child
	--mod-actionbutton-focus-indicator-border-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius)) var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius)) 0px 0px
	border-start-start-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	border-start-end-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	margin-inline-end: var(--mod-actiongroup-button-spacing-reset, var(--spectrum-actiongroup-button-spacing-reset))
	margin-block-start: var(--mod-actiongroup-vertical-spacing-compact, var(--spectrum-actiongroup-vertical-spacing-compact))
	margin-block-end: var(--mod-actiongroup-vertical-spacing-compact, var(--spectrum-actiongroup-vertical-spacing-compact))

global css .spectrum-ActionGroup--compact.spectrum-ActionGroup--vertical@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item + .spectrum-ActionGroup-item
	margin-inline-start: var(--mod-actiongroup-button-spacing-reset, var(--spectrum-actiongroup-button-spacing-reset))
	margin-inline-end: var(--mod-actiongroup-button-spacing-reset, var(--spectrum-actiongroup-button-spacing-reset))
	margin-block-start: var(--mod-actiongroup-button-spacing-reset, var(--spectrum-actiongroup-button-spacing-reset))
	margin-block-end: var(--mod-actiongroup-vertical-spacing-compact, var(--spectrum-actiongroup-vertical-spacing-compact))

global css .spectrum-ActionGroup--compact.spectrum-ActionGroup--vertical@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item@last-child
	--mod-actionbutton-focus-indicator-border-radius: 0px 0px var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius)) var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	border-end-start-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	border-end-end-radius: var(--mod-actiongroup-border-radius, var(--spectrum-actiongroup-border-radius))
	margin-block-start: var(--mod-actiongroup-vertical-spacing-compact, var(--spectrum-actiongroup-vertical-spacing-compact))
	margin-block-end: var(--mod-actiongroup-button-spacing-reset, var(--spectrum-actiongroup-button-spacing-reset))

global css .spectrum-ActionGroup--justified .spectrum-ActionGroup-item
	flex-grow: 1

# ---- @spectrum-css/actiongroup/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-action-group-gap-size-compact: var(--spectrum-spacing-50)
	--system-action-group-horizontal-spacing-compact: calc(-1px * var(--spectrum-spacing-50))
	--system-action-group-vertical-spacing-compact: calc(-1px * var(--spectrum-spacing-50))

# ---- What the ActionGroup tag adds to the rules above ----
#
# Everything the ActionGroup adds to Spectrum. Spectrum's own rules are above.

# Spectrum lays a group out as a flex row whose items are its own children, and styles those
# items with :first-child, :last-child and + — which only match real siblings. An Imba tag is a
# custom element, so an <ActionButton> inside a group is a wrapper around the button Spectrum
# is looking for. The item class therefore goes on that wrapper (ActionButton's `item`), which
# is a real sibling, and these rules carry what the wrapper is given down to the button.

# The wrapper is only as big as its button, and holds it in the middle if the row is taller
# than it is. It must not hand the button a size of its own: the wrapper's height comes from
# the row, so `block-size: 100%` squashed a medium button from 32px to 24px and left its icon
# looking far too big for it.
global css .spectrum-ActionGroup-host .spectrum-ActionGroup-item
	display: inline-flex
	align-items: center

# Justified is the one case where the wrapper does decide the width: Spectrum grows the item to
# fill the row, and the button has to grow with it.
global css .spectrum-ActionGroup-host .spectrum-ActionGroup--justified .spectrum-ActionGroup-item > .spectrum-ActionButton
	inline-size: 100%

global css .spectrum-ActionGroup-host .spectrum-ActionGroup--compact@not(.spectrum-ActionGroup--quiet) .spectrum-ActionGroup-item > .spectrum-ActionButton
	border-radius: inherit

# A group that folds into a "More" menu keeps to one line and to the width it is given, so a
# button past the edge can be measured and folded away rather than wrapping.
global css .spectrum-ActionGroup-host.is-overflow
	display: block
	min-inline-size: 0

global css .spectrum-ActionGroup--overflow
	flex-wrap: nowrap

global css .spectrum-ActionGroup-more
	flex: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-actiongroup-border-radius
#   --mod-actiongroup-border-radius-reset
#   --mod-actiongroup-button-spacing-reset
#   --mod-actiongroup-gap-size-compact
#   --mod-actiongroup-horizontal-spacing-compact
#   --mod-actiongroup-horizontal-spacing-regular
#   --mod-actiongroup-vertical-spacing-compact
#   --mod-actiongroup-vertical-spacing-regular
