# Spectrum help text
#
# Every rule this component is drawn with. It started as @spectrum-css/helptext, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/helptext/dist/index.css

global css @media(forced-colors: active)
	.spectrum-HelpText
		--highcontrast-helptext-content-color-default: CanvasText
		--highcontrast-helptext-icon-color-default: CanvasText
	.spectrum-HelpText, .spectrum-HelpText .spectrum-HelpText-text, .spectrum-HelpText .spectrum-HelpText-validationIcon
		forced-color-adjust: none

global css .spectrum-HelpText
	--spectrum-helptext-content-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-helptext-icon-color-default: var(--spectrum-neutral-subdued-content-color-default)
	color: var(--highcontrast-helptext-content-color-default, var(--mod-helptext-content-color-default, var(--spectrum-helptext-content-color-default)))
	display: flex
	font-size: var(--mod-helptext-font-size, var(--spectrum-helptext-font-size))
	min-block-size: var(--mod-helptext-min-height, var(--spectrum-helptext-min-height))

global css .spectrum-HelpText.spectrum-HelpText--sizeS
	--spectrum-helptext-min-height: var(--spectrum-component-height-75)
	--spectrum-helptext-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-helptext-font-size: var(--spectrum-font-size-75)
	--spectrum-helptext-text-to-visual: var(--spectrum-text-to-visual-75)
	--spectrum-helptext-top-to-workflow-icon: var(--spectrum-help-text-top-to-workflow-icon-small)
	--spectrum-helptext-bottom-to-workflow-icon: var(--spectrum-helptext-top-to-workflow-icon)
	--spectrum-helptext-top-to-text: var(--spectrum-component-top-to-text-75)
	--spectrum-helptext-bottom-to-text: var(--spectrum-component-bottom-to-text-75)

global css .spectrum-HelpText, .spectrum-HelpText.spectrum-HelpText--sizeM
	--spectrum-helptext-min-height: var(--spectrum-component-height-75)
	--spectrum-helptext-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-helptext-font-size: var(--spectrum-font-size-75)
	--spectrum-helptext-text-to-visual: var(--spectrum-text-to-visual-75)
	--spectrum-helptext-top-to-workflow-icon: var(--spectrum-help-text-top-to-workflow-icon-medium)
	--spectrum-helptext-bottom-to-workflow-icon: var(--spectrum-helptext-top-to-workflow-icon)
	--spectrum-helptext-top-to-text: var(--spectrum-component-top-to-text-75)
	--spectrum-helptext-bottom-to-text: var(--spectrum-component-bottom-to-text-75)

global css .spectrum-HelpText.spectrum-HelpText--sizeL
	--spectrum-helptext-min-height: var(--spectrum-component-height-100)
	--spectrum-helptext-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-helptext-font-size: var(--spectrum-font-size-100)
	--spectrum-helptext-text-to-visual: var(--spectrum-text-to-visual-100)
	--spectrum-helptext-top-to-workflow-icon: var(--spectrum-help-text-top-to-workflow-icon-large)
	--spectrum-helptext-bottom-to-workflow-icon: var(--spectrum-helptext-top-to-workflow-icon)
	--spectrum-helptext-top-to-text: var(--spectrum-component-top-to-text-100)
	--spectrum-helptext-bottom-to-text: var(--spectrum-component-bottom-to-text-100)

global css .spectrum-HelpText.spectrum-HelpText--sizeXL
	--spectrum-helptext-min-height: var(--spectrum-component-height-200)
	--spectrum-helptext-icon-size: var(--spectrum-workflow-icon-size-300)
	--spectrum-helptext-font-size: var(--spectrum-font-size-200)
	--spectrum-helptext-text-to-visual: var(--spectrum-text-to-visual-200)
	--spectrum-helptext-top-to-workflow-icon: var(--spectrum-help-text-top-to-workflow-icon-extra-large)
	--spectrum-helptext-bottom-to-workflow-icon: var(--spectrum-helptext-top-to-workflow-icon)
	--spectrum-helptext-top-to-text: var(--spectrum-component-top-to-text-200)
	--spectrum-helptext-bottom-to-text: var(--spectrum-component-bottom-to-text-200)

global css .spectrum-HelpText.spectrum-HelpText--neutral
	--spectrum-helptext-content-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-helptext-icon-color-default: var(--spectrum-neutral-subdued-content-color-default)

global css .spectrum-HelpText.spectrum-HelpText--negative
	--spectrum-helptext-content-color-default: var(--spectrum-negative-color-900)
	--spectrum-helptext-icon-color-default: var(--spectrum-negative-color-900)

global css .spectrum-HelpText.is-disabled
	--spectrum-helptext-content-color-default: var(--spectrum-disabled-content-color)
	--spectrum-helptext-icon-color-default: var(--spectrum-disabled-content-color)

global css .spectrum-HelpText@lang(ja), .spectrum-HelpText@lang(ko), .spectrum-HelpText@lang(zh)
	--mod-helptext-line-height: var(--mod-helptext-line-height-cjk, var(--spectrum-cjk-line-height-100))

global css .spectrum-HelpText .spectrum-HelpText-validationIcon
	margin-inline-end: var(--mod-helptext-text-to-visual, var(--spectrum-helptext-text-to-visual))
	padding-block-start: var(--mod-helptext-top-to-workflow-icon, var(--spectrum-helptext-top-to-workflow-icon))
	padding-block-end: var(--mod-helptext-bottom-to-workflow-icon, var(--spectrum-helptext-bottom-to-workflow-icon))
	flex-shrink: 0
	block-size: var(--mod-helptext-icon-size, var(--spectrum-helptext-icon-size))
	inline-size: var(--mod-helptext-icon-size, var(--spectrum-helptext-icon-size))

global css .spectrum-HelpText .spectrum-HelpText-text
	padding-block-start: var(--mod-helptext-top-to-text, var(--spectrum-helptext-top-to-text))
	padding-block-end: var(--mod-helptext-bottom-to-text, var(--spectrum-helptext-bottom-to-text))
	line-height: var(--mod-helptext-line-height, var(--spectrum-line-height-100))

global css .spectrum-HelpText.spectrum-HelpText--neutral .spectrum-HelpText-text
	color: var(--highcontrast-helptext-content-color-default, var(--mod-helptext-content-color-default, var(--spectrum-helptext-content-color-default)))

global css .spectrum-HelpText.spectrum-HelpText--neutral .spectrum-HelpText-validationIcon
	color: var(--highcontrast-helptext-icon-color-default, var(--mod-helptext-icon-color-default, var(--spectrum-helptext-icon-color-default)))

global css .spectrum-HelpText.spectrum-HelpText--negative .spectrum-HelpText-text
	color: var(--highcontrast-helptext-content-color-default, var(--mod-helptext-content-color-default, var(--spectrum-helptext-content-color-default)))

global css .spectrum-HelpText.spectrum-HelpText--negative .spectrum-HelpText-validationIcon
	color: var(--highcontrast-helptext-icon-color-default, var(--mod-helptext-icon-color-default, var(--spectrum-helptext-icon-color-default)))

global css .spectrum-HelpText.is-disabled .spectrum-HelpText-text
	color: var(--highcontrast-helptext-content-color-default, var(--mod-helptext-content-color-default, var(--spectrum-helptext-content-color-default)))

global css .spectrum-HelpText.is-disabled .spectrum-HelpText-validationIcon
	color: var(--highcontrast-helptext-icon-color-default, var(--mod-helptext-icon-color-default, var(--spectrum-helptext-icon-color-default)))

#
# Everything the HelpText adds to Spectrum. Spectrum's own rules are above.

# Inline so it can sit in a form row, but still a flex row: Spectrum's own rule above sets
# `display: flex` and writes the icon's placement against it, so `inline-block` here stacked the
# icon above the message instead of putting it beside.
global css .spectrum-HelpText
	display: inline-flex

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-helptext-bottom-to-text
#   --mod-helptext-bottom-to-workflow-icon
#   --mod-helptext-content-color-default
#   --mod-helptext-font-size
#   --mod-helptext-icon-color-default
#   --mod-helptext-icon-size
#   --mod-helptext-line-height
#   --mod-helptext-line-height-cjk
#   --mod-helptext-min-height
#   --mod-helptext-text-to-visual
#   --mod-helptext-top-to-text
#   --mod-helptext-top-to-workflow-icon
