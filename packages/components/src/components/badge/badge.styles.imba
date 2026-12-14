# Spectrum badge
#
# Copied from @spectrum-css/badge@6.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/badge/dist/index.css

global css .spectrum-Badge
	--spectrum-badge-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-badge-line-height: var(--spectrum-line-height-100)
	--spectrum-badge-line-height-cjk: var(--spectrum-cjk-line-height-100)
	--spectrum-badge-label-icon-color: var(--spectrum-white)
	--spectrum-badge-background-color-default: var(--spectrum-neutral-subdued-background-color-default)
	--spectrum-badge-background-color-accent: var(--spectrum-accent-background-color-default)
	--spectrum-badge-background-color-informative: var(--spectrum-informative-background-color-default)
	--spectrum-badge-background-color-negative: var(--spectrum-negative-background-color-default)
	--spectrum-badge-background-color-positive: var(--spectrum-positive-background-color-default)
	--spectrum-badge-background-color-notice: var(--spectrum-notice-background-color-default)
	--spectrum-badge-background-color-gray: var(--spectrum-gray-background-color-default)
	--spectrum-badge-background-color-red: var(--spectrum-red-background-color-default)
	--spectrum-badge-background-color-orange: var(--spectrum-orange-background-color-default)
	--spectrum-badge-background-color-yellow: var(--spectrum-yellow-background-color-default)
	--spectrum-badge-background-color-chartreuse: var(--spectrum-chartreuse-background-color-default)
	--spectrum-badge-background-color-celery: var(--spectrum-celery-background-color-default)
	--spectrum-badge-background-color-green: var(--spectrum-green-background-color-default)
	--spectrum-badge-background-color-seafoam: var(--spectrum-seafoam-background-color-default)
	--spectrum-badge-background-color-cyan: var(--spectrum-cyan-background-color-default)
	--spectrum-badge-background-color-blue: var(--spectrum-blue-background-color-default)
	--spectrum-badge-background-color-indigo: var(--spectrum-indigo-background-color-default)
	--spectrum-badge-background-color-purple: var(--spectrum-purple-background-color-default)
	--spectrum-badge-background-color-fuchsia: var(--spectrum-fuchsia-background-color-default)
	--spectrum-badge-background-color-magenta: var(--spectrum-magenta-background-color-default)
	--spectrum-badge-height: var(--spectrum-component-height-100)
	--spectrum-badge-font-size: var(--spectrum-font-size-100)
	--spectrum-badge-label-spacing-vertical-top: var(--spectrum-component-top-to-text-100)
	--spectrum-badge-label-spacing-vertical-bottom: var(--spectrum-component-bottom-to-text-100)
	--spectrum-badge-label-spacing-horizontal: var(--spectrum-component-edge-to-text-100)
	--spectrum-badge-workflow-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-badge-icon-text-spacing: var(--spectrum-text-to-visual-100)
	--spectrum-badge-icon-spacing-horizontal: var(--spectrum-component-edge-to-visual-100)
	--spectrum-badge-icon-spacing-vertical-top: var(--spectrum-component-top-to-workflow-icon-100)
	--spectrum-badge-icon-only-spacing-horizontal: var(--spectrum-component-edge-to-visual-only-100)
	--highcontrast-badge-border-color: CanvasText

global css .spectrum-Badge--celery, .spectrum-Badge--chartreuse, .spectrum-Badge--orange, .spectrum-Badge--yellow
	--spectrum-badge-label-icon-color: var(--spectrum-black)

global css .spectrum-Badge--blue, .spectrum-Badge--cyan, .spectrum-Badge--fuchsia, .spectrum-Badge--gray, .spectrum-Badge--green, .spectrum-Badge--indigo, .spectrum-Badge--magenta, .spectrum-Badge--purple, .spectrum-Badge--red, .spectrum-Badge--seafoam
	--spectrum-badge-label-icon-color: var(--spectrum-badge-label-icon-color-primary)

global css .spectrum-Badge--sizeS
	--spectrum-badge-height: var(--spectrum-component-height-75)
	--spectrum-badge-font-size: var(--spectrum-font-size-75)
	--spectrum-badge-label-spacing-vertical-top: var(--spectrum-component-top-to-text-75)
	--spectrum-badge-label-spacing-vertical-bottom: var(--spectrum-component-bottom-to-text-75)
	--spectrum-badge-label-spacing-horizontal: var(--spectrum-component-edge-to-text-75)
	--spectrum-badge-workflow-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-badge-icon-text-spacing: var(--spectrum-text-to-visual-75)
	--spectrum-badge-icon-spacing-horizontal: var(--spectrum-component-edge-to-visual-75)
	--spectrum-badge-icon-spacing-vertical-top: var(--spectrum-component-top-to-workflow-icon-75)
	--spectrum-badge-icon-only-spacing-horizontal: var(--spectrum-component-edge-to-visual-only-75)

global css .spectrum-Badge--sizeL
	--spectrum-badge-height: var(--spectrum-component-height-100)
	--spectrum-badge-font-size: var(--spectrum-font-size-200)
	--spectrum-badge-label-spacing-vertical-top: var(--spectrum-component-top-to-text-200)
	--spectrum-badge-label-spacing-vertical-bottom: var(--spectrum-component-bottom-to-text-200)
	--spectrum-badge-label-spacing-horizontal: var(--spectrum-component-edge-to-text-200)
	--spectrum-badge-workflow-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-badge-icon-text-spacing: var(--spectrum-text-to-visual-200)
	--spectrum-badge-icon-spacing-horizontal: var(--spectrum-component-edge-to-visual-200)
	--spectrum-badge-icon-spacing-vertical-top: var(--spectrum-component-top-to-workflow-icon-200)
	--spectrum-badge-icon-only-spacing-horizontal: var(--spectrum-component-edge-to-visual-only-200)

global css .spectrum-Badge--sizeXL
	--spectrum-badge-height: var(--spectrum-component-height-100)
	--spectrum-badge-font-size: var(--spectrum-font-size-300)
	--spectrum-badge-label-spacing-vertical-top: var(--spectrum-component-top-to-text-300)
	--spectrum-badge-label-spacing-vertical-bottom: var(--spectrum-component-bottom-to-text-300)
	--spectrum-badge-label-spacing-horizontal: var(--spectrum-component-edge-to-text-300)
	--spectrum-badge-workflow-icon-size: var(--spectrum-workflow-icon-size-300)
	--spectrum-badge-icon-text-spacing: var(--spectrum-text-to-visual-300)
	--spectrum-badge-icon-spacing-horizontal: var(--spectrum-component-edge-to-visual-300)
	--spectrum-badge-icon-spacing-vertical-top: var(--spectrum-component-top-to-workflow-icon-300)
	--spectrum-badge-icon-only-spacing-horizontal: var(--spectrum-component-edge-to-visual-only-300)

global css @media(forced-colors: active)
	.spectrum-Badge
		border-color: var(--highcontrast-badge-border-color)

global css .spectrum-Badge
	min-block-size: var(--mod-badge-height, var(--spectrum-badge-height))
	inline-size: auto
	display: inline-flex
	vertical-align: middle
	position: relative
	cursor: default
	-webkit-font-smoothing: subpixel-antialiased
	-moz-osx-font-smoothing: auto
	border-radius: var(--mod-badge-corner-radius, var(--spectrum-badge-corner-radius))
	border: 1px solid rgb(0 0 0 / 0%)
	color: var(--mod-badge-label-icon-color, var(--spectrum-badge-label-icon-color))

global css .spectrum-Badge, .spectrum-Badge--neutral
	background: var(--mod-badge-background-color-default, var(--spectrum-badge-background-color-default))

global css .spectrum-Badge--accent
	background: var(--mod-badge-background-color-accent, var(--spectrum-badge-background-color-accent))

global css .spectrum-Badge--informative
	background: var(--mod-badge-background-color-informative, var(--spectrum-badge-background-color-informative))

global css .spectrum-Badge--negative
	background: var(--mod-badge-background-color-negative, var(--spectrum-badge-background-color-negative))

global css .spectrum-Badge--positive
	background: var(--mod-badge-background-color-positive, var(--spectrum-badge-background-color-positive))

global css .spectrum-Badge--notice
	background: var(--mod-badge-background-color-notice, var(--spectrum-badge-background-color-notice))

global css .spectrum-Badge--gray
	background: var(--mod-badge-background-color-gray, var(--spectrum-badge-background-color-gray))

global css .spectrum-Badge--red
	background: var(--mod-badge-background-color-red, var(--spectrum-badge-background-color-red))

global css .spectrum-Badge--orange
	background: var(--mod-badge-background-color-orange, var(--spectrum-badge-background-color-orange))

global css .spectrum-Badge--yellow
	background: var(--mod-badge-background-color-yellow, var(--spectrum-badge-background-color-yellow))

global css .spectrum-Badge--chartreuse
	background: var(--mod-badge-background-color-chartreuse, var(--spectrum-badge-background-color-chartreuse))

global css .spectrum-Badge--celery
	background: var(--mod-badge-background-color-celery, var(--spectrum-badge-background-color-celery))

global css .spectrum-Badge--green
	background: var(--mod-badge-background-color-green, var(--spectrum-badge-background-color-green))

global css .spectrum-Badge--seafoam
	background: var(--mod-badge-background-color-seafoam, var(--spectrum-badge-background-color-seafoam))

global css .spectrum-Badge--cyan
	background: var(--mod-badge-background-color-cyan, var(--spectrum-badge-background-color-cyan))

global css .spectrum-Badge--blue
	background: var(--mod-badge-background-color-blue, var(--spectrum-badge-background-color-blue))

global css .spectrum-Badge--indigo
	background: var(--mod-badge-background-color-indigo, var(--spectrum-badge-background-color-indigo))

global css .spectrum-Badge--purple
	background: var(--mod-badge-background-color-purple, var(--spectrum-badge-background-color-purple))

global css .spectrum-Badge--fuchsia
	background: var(--mod-badge-background-color-fuchsia, var(--spectrum-badge-background-color-fuchsia))

global css .spectrum-Badge--magenta
	background: var(--mod-badge-background-color-magenta, var(--spectrum-badge-background-color-magenta))

global css .spectrum-Badge--fixed-inline-start
	border-start-start-radius: 0
	border-end-start-radius: 0

global css .spectrum-Badge--fixed-inline-end
	border-start-end-radius: 0
	border-end-end-radius: 0

global css .spectrum-Badge--fixed-block-start
	border-start-start-radius: 0
	border-start-end-radius: 0

global css .spectrum-Badge--fixed-block-end
	border-end-start-radius: 0
	border-end-end-radius: 0

global css .spectrum-Badge-label
	font-size: var(--mod-badge-font-size, var(--spectrum-badge-font-size))
	line-height: var(--mod-badge-line-height, var(--spectrum-badge-line-height))
	padding-inline-end: var(--mod-badge-label-spacing-horizontal, var(--spectrum-badge-label-spacing-horizontal))
	padding-inline-start: var(--mod-badge-label-spacing-horizontal, var(--spectrum-badge-label-spacing-horizontal))
	padding-block-start: var(--mod-badge-label-spacing-vertical-top, var(--spectrum-badge-label-spacing-vertical-top))
	padding-block-end: var(--mod-badge-label-spacing-vertical-bottom, var(--spectrum-badge-label-spacing-vertical-bottom))
	color: var(--mod-badge-label-icon-color, var(--spectrum-badge-label-icon-color))

global css .spectrum-Badge-label@lang(ja), .spectrum-Badge-label@lang(ko), .spectrum-Badge-label@lang(zh)
	line-height: var(--mod-badge-line-height-cjk, var(--spectrum-badge-line-height-cjk))

global css .spectrum-Badge-icon + .spectrum-Badge-label
	padding-inline-start: 0

global css .spectrum-Badge-icon
	block-size: var(--mod-badge-workflow-icon-size, var(--spectrum-badge-workflow-icon-size))
	inline-size: var(--mod-badge-workflow-icon-size, var(--spectrum-badge-workflow-icon-size))
	flex: 0 0 var(--mod-badge-workflow-icon-size, var(--spectrum-badge-workflow-icon-size))
	padding-inline-start: var(--mod-badge-icon-spacing-horizontal, var(--spectrum-badge-icon-spacing-horizontal))
	padding-inline-end: var(--mod-badge-icon-text-spacing, var(--spectrum-badge-icon-text-spacing))
	padding-block-start: var(--mod-badge-icon-spacing-vertical-top, var(--spectrum-badge-icon-spacing-vertical-top))
	padding-block-end: var(--mod-badge-icon-spacing-vertical-top, var(--spectrum-badge-icon-spacing-vertical-top))
	color: var(--mod-badge-label-icon-color, var(--spectrum-badge-label-icon-color))

global css .spectrum-Badge-icon--no-label
	padding-inline-start: var(--mod-badge-icon-only-spacing-horizontal, var(--spectrum-badge-icon-only-spacing-horizontal))
	padding-inline-end: var(--mod-badge-icon-only-spacing-horizontal, var(--spectrum-badge-icon-only-spacing-horizontal))

# ==== Local styles of the Badge tag (kept by `bun run styles`) ====
#
# Everything the Badge adds to Spectrum. Spectrum's own rules are above.

# Spectrum lays the badge out as a centred flex row; the scaffold's `display: inline-block`
# came later in the cascade and won, which left the icon and the label on different baselines.
global css .isn-Badge
	display: inline-flex

# The icon carries both .spectrum-Badge-icon and the Icon's own .spectrum-Icon--size*, which
# are the same weight — so whichever file loads last decides how big it is. The badge's own
# size wins here on purpose: a badge sizes its icon, not the other way round.
global css .spectrum-Badge > .spectrum-Badge-icon
	inline-size: var(--mod-badge-workflow-icon-size, var(--spectrum-badge-workflow-icon-size))
	block-size: var(--mod-badge-workflow-icon-size, var(--spectrum-badge-workflow-icon-size))

# Spectrum turns the label black on the light backgrounds — orange, yellow, chartreuse,
# celery — but leaves `notice` out of that list, although it is the same orange. White text
# on it reads at about 2.6:1, which fails WCAG AA; axe catches it on the docs' preset page.
# Spectrum's own comment says "New in S2, not supporting in Foundations yet!".
global css .spectrum-Badge--notice
	--spectrum-badge-label-icon-color: var(--spectrum-black)

# In the dark theme Spectrum paints every non-semantic badge's label black. On the gray badge
# that lands at 4.1:1 — under AA for text this size — while white on the same background is
# 5.2:1. The other colours are light enough for black to pass, so only gray changes.
global css .spectrum--dark .spectrum-Badge--gray
	--spectrum-badge-label-icon-color: var(--spectrum-white)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-badge-background-color-accent
#   --mod-badge-background-color-blue
#   --mod-badge-background-color-celery
#   --mod-badge-background-color-chartreuse
#   --mod-badge-background-color-cyan
#   --mod-badge-background-color-default
#   --mod-badge-background-color-fuchsia
#   --mod-badge-background-color-gray
#   --mod-badge-background-color-green
#   --mod-badge-background-color-indigo
#   --mod-badge-background-color-informative
#   --mod-badge-background-color-magenta
#   --mod-badge-background-color-negative
#   --mod-badge-background-color-notice
#   --mod-badge-background-color-orange
#   --mod-badge-background-color-positive
#   --mod-badge-background-color-purple
#   --mod-badge-background-color-red
#   --mod-badge-background-color-seafoam
#   --mod-badge-background-color-yellow
#   --mod-badge-corner-radius
#   --mod-badge-font-size
#   --mod-badge-height
#   --mod-badge-icon-only-spacing-horizontal
#   --mod-badge-icon-spacing-horizontal
#   --mod-badge-icon-spacing-vertical-top
#   --mod-badge-icon-text-spacing
#   --mod-badge-label-icon-color
#   --mod-badge-label-spacing-horizontal
#   --mod-badge-label-spacing-vertical-bottom
#   --mod-badge-label-spacing-vertical-top
#   --mod-badge-line-height
#   --mod-badge-line-height-cjk
#   --mod-badge-workflow-icon-size
