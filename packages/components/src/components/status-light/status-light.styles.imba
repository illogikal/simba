# Spectrum status light
#
# Copied from @spectrum-css/statuslight@9.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/statuslight/dist/index.css

global css .spectrum-StatusLight, .spectrum-StatusLight--sizeM
	--spectrum-statuslight-height: var(--spectrum-component-height-100)
	--spectrum-statuslight-dot-size: var(--spectrum-status-light-dot-size-medium)
	--spectrum-statuslight-font-size: var(--spectrum-font-size-100)
	--spectrum-statuslight-spacing-dot-to-label: var(--spectrum-text-to-visual-100)
	--spectrum-statuslight-spacing-top-to-dot: var(--spectrum-status-light-top-to-dot-medium)
	--spectrum-statuslight-spacing-top-to-label: var(--spectrum-component-top-to-text-100)
	--spectrum-statuslight-spacing-bottom-to-label: var(--spectrum-component-bottom-to-text-100)

global css .spectrum-StatusLight--sizeS
	--spectrum-statuslight-height: var(--spectrum-component-height-75)
	--spectrum-statuslight-dot-size: var(--spectrum-status-light-dot-size-small)
	--spectrum-statuslight-font-size: var(--spectrum-font-size-75)
	--spectrum-statuslight-spacing-dot-to-label: var(--spectrum-text-to-visual-75)
	--spectrum-statuslight-spacing-top-to-dot: var(--spectrum-status-light-top-to-dot-small)
	--spectrum-statuslight-spacing-top-to-label: var(--spectrum-component-top-to-text-75)
	--spectrum-statuslight-spacing-bottom-to-label: var(--spectrum-component-bottom-to-text-75)

global css .spectrum-StatusLight--sizeL
	--spectrum-statuslight-height: var(--spectrum-component-height-200)
	--spectrum-statuslight-dot-size: var(--spectrum-status-light-dot-size-large)
	--spectrum-statuslight-font-size: var(--spectrum-font-size-200)
	--spectrum-statuslight-spacing-dot-to-label: var(--spectrum-text-to-visual-200)
	--spectrum-statuslight-spacing-top-to-dot: var(--spectrum-status-light-top-to-dot-large)
	--spectrum-statuslight-spacing-top-to-label: var(--spectrum-component-top-to-text-200)
	--spectrum-statuslight-spacing-bottom-to-label: var(--spectrum-component-bottom-to-text-200)

global css .spectrum-StatusLight--sizeXL
	--spectrum-statuslight-height: var(--spectrum-component-height-300)
	--spectrum-statuslight-dot-size: var(--spectrum-status-light-dot-size-extra-large)
	--spectrum-statuslight-font-size: var(--spectrum-font-size-300)
	--spectrum-statuslight-spacing-dot-to-label: var(--spectrum-text-to-visual-300)
	--spectrum-statuslight-spacing-top-to-dot: var(--spectrum-status-light-top-to-dot-extra-large)
	--spectrum-statuslight-spacing-top-to-label: var(--spectrum-component-top-to-text-300)
	--spectrum-statuslight-spacing-bottom-to-label: var(--spectrum-component-bottom-to-text-300)

global css .spectrum-StatusLight
	--spectrum-statuslight-corner-radius: 50%
	--spectrum-statuslight-font-weight: 400
	--spectrum-statuslight-border-width: var(--spectrum-border-width-100)
	--spectrum-statuslight-line-height: var(--spectrum-line-height-100)
	--spectrum-statuslight-line-height-cjk: var(--spectrum-cjk-line-height-100)
	--spectrum-statuslight-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-statuslight-subdued-content-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-statuslight-semantic-neutral-color: var(--spectrum-neutral-visual-color)
	--spectrum-statuslight-semantic-accent-color: var(--spectrum-accent-visual-color)
	--spectrum-statuslight-semantic-negative-color: var(--spectrum-negative-visual-color)
	--spectrum-statuslight-semantic-info-color: var(--spectrum-informative-visual-color)
	--spectrum-statuslight-semantic-notice-color: var(--spectrum-notice-visual-color)
	--spectrum-statuslight-semantic-positive-color: var(--spectrum-positive-visual-color)
	--spectrum-statuslight-nonsemantic-gray-color: var(--spectrum-gray-visual-color)
	--spectrum-statuslight-nonsemantic-red-color: var(--spectrum-red-visual-color)
	--spectrum-statuslight-nonsemantic-orange-color: var(--spectrum-orange-visual-color)
	--spectrum-statuslight-nonsemantic-yellow-color: var(--spectrum-yellow-visual-color)
	--spectrum-statuslight-nonsemantic-chartreuse-color: var(--spectrum-chartreuse-visual-color)
	--spectrum-statuslight-nonsemantic-celery-color: var(--spectrum-celery-visual-color)
	--spectrum-statuslight-nonsemantic-green-color: var(--spectrum-green-visual-color)
	--spectrum-statuslight-nonsemantic-seafoam-color: var(--spectrum-seafoam-visual-color)
	--spectrum-statuslight-nonsemantic-cyan-color: var(--spectrum-cyan-visual-color)
	--spectrum-statuslight-nonsemantic-blue-color: var(--spectrum-blue-visual-color)
	--spectrum-statuslight-nonsemantic-indigo-color: var(--spectrum-indigo-visual-color)
	--spectrum-statuslight-nonsemantic-purple-color: var(--spectrum-purple-visual-color)
	--spectrum-statuslight-nonsemantic-fuchsia-color: var(--spectrum-fuchsia-visual-color)
	--spectrum-statuslight-nonsemantic-magenta-color: var(--spectrum-magenta-visual-color)
	display: flex
	flex-direction: row
	align-items: flex-start
	min-block-size: var(--mod-statuslight-height, var(--spectrum-statuslight-height))
	padding-block-start: var(--mod-statuslight-spacing-top-to-label, var(--spectrum-statuslight-spacing-top-to-label))
	padding-block-end: var(--mod-statuslight-spacing-bottom-to-label, var(--spectrum-statuslight-spacing-bottom-to-label))
	padding-inline: 0
	box-sizing: border-box
	font-size: var(--mod-statuslight-font-size, var(--spectrum-statuslight-font-size))
	font-weight: var(--mod-statuslight-font-weight, var(--spectrum-statuslight-font-weight))
	line-height: var(--mod-statuslight-line-height, var(--spectrum-statuslight-line-height))
	color: var(--highcontrast-statuslight-content-color-default, var(--mod-statuslight-content-color-default, var(--spectrum-statuslight-content-color-default)))

global css .spectrum-StatusLight@lang(ja), .spectrum-StatusLight@lang(ko), .spectrum-StatusLight@lang(zh)
	line-height: var(--mod-statuslight-line-height-cjk, var(--spectrum-statuslight-line-height-cjk))

global css .spectrum-StatusLight@before
	--spectrum-statuslight-spacing-computed-top-to-dot: calc(var(--mod-statuslight-spacing-top-to-dot, var(--spectrum-statuslight-spacing-top-to-dot)) - var(--mod-statuslight-spacing-top-to-label, var(--spectrum-statuslight-spacing-top-to-label)))
	content: ""
	flex-grow: 0
	flex-shrink: 0
	display: inline-block
	inline-size: var(--mod-statuslight-dot-size, var(--spectrum-statuslight-dot-size))
	block-size: var(--mod-statuslight-dot-size, var(--spectrum-statuslight-dot-size))
	border-radius: var(--mod-statuslight-corner-radius, var(--spectrum-statuslight-corner-radius))
	margin-block-start: var(--spectrum-statuslight-spacing-computed-top-to-dot)
	margin-inline-end: var(--mod-statuslight-spacing-dot-to-label, var(--spectrum-statuslight-spacing-dot-to-label))

global css .spectrum-StatusLight--neutral
	font-style: italic
	color: var(--highcontrast-statuslight-subdued-content-color-default, var(--mod-statuslight-subdued-content-color-default, var(--spectrum-statuslight-subdued-content-color-default)))

global css .spectrum-StatusLight--neutral@before
	background-color: var(--mod-statuslight-semantic-neutral-color, var(--spectrum-statuslight-semantic-neutral-color))

global css .spectrum-StatusLight--accent@before
	background-color: var(--mod-statuslight-semantic-accent-color, var(--spectrum-statuslight-semantic-accent-color))

global css .spectrum-StatusLight--info@before
	background-color: var(--mod-statuslight-semantic-info-color, var(--spectrum-statuslight-semantic-info-color))

global css .spectrum-StatusLight--negative@before
	background-color: var(--mod-statuslight-semantic-negative-color, var(--spectrum-statuslight-semantic-negative-color))

global css .spectrum-StatusLight--notice@before
	background-color: var(--mod-statuslight-semantic-notice-color, var(--spectrum-statuslight-semantic-notice-color))

global css .spectrum-StatusLight--positive@before
	background-color: var(--mod-statuslight-semantic-positive-color, var(--spectrum-statuslight-semantic-positive-color))

global css .spectrum-StatusLight--gray@before
	background-color: var(--mod-statuslight-nonsemantic-gray-color, var(--spectrum-statuslight-nonsemantic-gray-color))

global css .spectrum-StatusLight--red@before
	background-color: var(--mod-statuslight-nonsemantic-red-color, var(--spectrum-statuslight-nonsemantic-red-color))

global css .spectrum-StatusLight--orange@before
	background-color: var(--mod-statuslight-nonsemantic-orange-color, var(--spectrum-statuslight-nonsemantic-orange-color))

global css .spectrum-StatusLight--yellow@before
	background-color: var(--mod-statuslight-nonsemantic-yellow-color, var(--spectrum-statuslight-nonsemantic-yellow-color))

global css .spectrum-StatusLight--chartreuse@before
	background-color: var(--mod-statuslight-nonsemantic-chartreuse-color, var(--spectrum-statuslight-nonsemantic-chartreuse-color))

global css .spectrum-StatusLight--celery@before
	background-color: var(--mod-statuslight-nonsemantic-celery-color, var(--spectrum-statuslight-nonsemantic-celery-color))

global css .spectrum-StatusLight--green@before
	background-color: var(--mod-statuslight-nonsemantic-green-color, var(--spectrum-statuslight-nonsemantic-green-color))

global css .spectrum-StatusLight--seafoam@before
	background-color: var(--mod-statuslight-nonsemantic-seafoam-color, var(--spectrum-statuslight-nonsemantic-seafoam-color))

global css .spectrum-StatusLight--cyan@before
	background-color: var(--mod-statuslight-nonsemantic-cyan-color, var(--spectrum-statuslight-nonsemantic-cyan-color))

global css .spectrum-StatusLight--blue@before
	background-color: var(--mod-statuslight-nonsemantic-blue-color, var(--spectrum-statuslight-nonsemantic-blue-color))

global css .spectrum-StatusLight--indigo@before
	background-color: var(--mod-statuslight-nonsemantic-indigo-color, var(--spectrum-statuslight-nonsemantic-indigo-color))

global css .spectrum-StatusLight--purple@before
	background-color: var(--mod-statuslight-nonsemantic-purple-color, var(--spectrum-statuslight-nonsemantic-purple-color))

global css .spectrum-StatusLight--fuchsia@before
	background-color: var(--mod-statuslight-nonsemantic-fuchsia-color, var(--spectrum-statuslight-nonsemantic-fuchsia-color))

global css .spectrum-StatusLight--magenta@before
	background-color: var(--mod-statuslight-nonsemantic-magenta-color, var(--spectrum-statuslight-nonsemantic-magenta-color))

global css @media(forced-colors: active)
	.spectrum-StatusLight
		--highcontrast-statuslight-content-color-default: CanvasText
		--highcontrast-statuslight-subdued-content-color-default: CanvasText
		forced-color-adjust: none
	.spectrum-StatusLight@before
		forced-color-adjust: none
		border: var(--mod-statuslight-border-width, var(--spectrum-statuslight-border-width)) solid ButtonText

# ==== Local styles of the StatusLight tag (kept by `bun run styles`) ====
#
# Everything the StatusLight adds to Spectrum. Spectrum's own rules are above.

global css .isn-StatusLight
	display: inline-block

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-statuslight-border-width
#   --mod-statuslight-content-color-default
#   --mod-statuslight-corner-radius
#   --mod-statuslight-dot-size
#   --mod-statuslight-font-size
#   --mod-statuslight-font-weight
#   --mod-statuslight-height
#   --mod-statuslight-line-height
#   --mod-statuslight-line-height-cjk
#   --mod-statuslight-nonsemantic-blue-color
#   --mod-statuslight-nonsemantic-celery-color
#   --mod-statuslight-nonsemantic-chartreuse-color
#   --mod-statuslight-nonsemantic-cyan-color
#   --mod-statuslight-nonsemantic-fuchsia-color
#   --mod-statuslight-nonsemantic-gray-color
#   --mod-statuslight-nonsemantic-green-color
#   --mod-statuslight-nonsemantic-indigo-color
#   --mod-statuslight-nonsemantic-magenta-color
#   --mod-statuslight-nonsemantic-orange-color
#   --mod-statuslight-nonsemantic-purple-color
#   --mod-statuslight-nonsemantic-red-color
#   --mod-statuslight-nonsemantic-seafoam-color
#   --mod-statuslight-nonsemantic-yellow-color
#   --mod-statuslight-semantic-accent-color
#   --mod-statuslight-semantic-info-color
#   --mod-statuslight-semantic-negative-color
#   --mod-statuslight-semantic-neutral-color
#   --mod-statuslight-semantic-notice-color
#   --mod-statuslight-semantic-positive-color
#   --mod-statuslight-spacing-bottom-to-label
#   --mod-statuslight-spacing-dot-to-label
#   --mod-statuslight-spacing-top-to-dot
#   --mod-statuslight-spacing-top-to-label
#   --mod-statuslight-subdued-content-color-default
