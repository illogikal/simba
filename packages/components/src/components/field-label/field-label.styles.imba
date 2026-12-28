# Spectrum field label
#
# Every rule this component is drawn with. It started as @spectrum-css/fieldlabel, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/fieldlabel/dist/index.css

global css .spectrum-FieldLabel, .spectrum-FieldLabel--sizeM
	--spectrum-field-label-min-height: var(--spectrum-component-height-75)
	--spectrum-field-label-top-to-text: var(--spectrum-component-top-to-text-75)
	--spectrum-field-label-bottom-to-text: var(--spectrum-component-bottom-to-text-75)
	--spectrum-field-label-font-size: var(--spectrum-font-size-75)
	--spectrum-field-label-side-margin-block-start: var(--spectrum-field-label-top-margin-medium)
	--spectrum-field-label-side-padding-right: var(--spectrum-spacing-200)
	--spectrum-field-label-text-to-asterisk: var(--spectrum-field-label-text-to-asterisk-medium)

global css .spectrum-FieldLabel--sizeS
	--spectrum-field-label-min-height: var(--spectrum-component-height-75)
	--spectrum-field-label-top-to-text: var(--spectrum-component-top-to-text-75)
	--spectrum-field-label-bottom-to-text: var(--spectrum-component-bottom-to-text-75)
	--spectrum-field-label-font-size: var(--spectrum-font-size-75)
	--spectrum-field-label-side-margin-block-start: var(--spectrum-field-label-top-margin-small)
	--spectrum-field-label-side-padding-right: var(--spectrum-spacing-100)
	--spectrum-field-label-text-to-asterisk: var(--spectrum-field-label-text-to-asterisk-small)

global css .spectrum-FieldLabel--sizeL
	--spectrum-field-label-min-height: var(--spectrum-component-height-100)
	--spectrum-field-label-top-to-text: var(--spectrum-component-top-to-text-100)
	--spectrum-field-label-bottom-to-text: var(--spectrum-component-bottom-to-text-100)
	--spectrum-field-label-font-size: var(--spectrum-font-size-100)
	--spectrum-field-label-side-margin-block-start: var(--spectrum-field-label-top-margin-large)
	--spectrum-field-label-side-padding-right: var(--spectrum-spacing-200)
	--spectrum-field-label-text-to-asterisk: var(--spectrum-field-label-text-to-asterisk-large)

global css .spectrum-FieldLabel--sizeXL
	--spectrum-field-label-min-height: var(--spectrum-component-height-200)
	--spectrum-field-label-top-to-text: var(--spectrum-component-top-to-text-200)
	--spectrum-field-label-bottom-to-text: var(--spectrum-component-bottom-to-text-200)
	--spectrum-field-label-font-size: var(--spectrum-font-size-200)
	--spectrum-field-label-side-margin-block-start: var(--spectrum-field-label-top-margin-extra-large)
	--spectrum-field-label-side-padding-right: var(--spectrum-spacing-200)
	--spectrum-field-label-text-to-asterisk: var(--spectrum-field-label-text-to-asterisk-extra-large)

global css .spectrum-FieldLabel
	display: block
	box-sizing: border-box
	min-block-size: var(--mod-fieldlabel-min-height, var(--spectrum-field-label-min-height))
	padding-block: var(--mod-fieldlabel-padding-block, var(--mod-field-label-top-to-text, var(--spectrum-field-label-top-to-text)) var(--mod-field-label-bottom-to-text, var(--spectrum-field-label-bottom-to-text)))
	padding-inline: var(--mod-fieldlabel-padding-inline, 0)
	margin-block: var(--mod-fieldlabel-margin-block, var(--mod-fieldlabel-margin-block-start, 0) var(--mod-fieldlabel-margin-block-end, 0))
	margin-inline: var(--mod-fieldlabel-margin-inline, var(--mod-fieldlabel-margin-inline-start, 0) var(--mod-fieldlabel-margin-inline-end, 0))
	font-size: var(--mod-fieldlabel-font-size, var(--spectrum-field-label-font-size))
	font-weight: var(--mod-fieldlabel-font-weight, var(--spectrum-regular-font-weight))
	line-height: var(--mod-fieldlabel-line-height, var(--spectrum-line-height-100))
	-webkit-font-smoothing: subpixel-antialiased
	-moz-osx-font-smoothing: auto
	color: var(--highcontrast-field-label-content-color, var(--mod-fieldlabel-color, var(--spectrum-neutral-subdued-content-color-default)))

global css .spectrum-FieldLabel@lang(ja), .spectrum-FieldLabel@lang(ko), .spectrum-FieldLabel@lang(zh)
	--mod-fieldlabel-line-height: var(--mod-fieldlabel-line-height-cjk, var(--spectrum-cjk-line-height-100))

global css .spectrum-FieldLabel.is-disabled
	--mod-fieldlabel-color: var(--mod-disabled-content-color, var(--spectrum-disabled-content-color))

global css .spectrum-FieldLabel-requiredIcon
	color: inherit
	margin-block: 0
	margin-inline: var(--mod-field-label-text-to-asterisk, var(--spectrum-field-label-text-to-asterisk)) 0
	vertical-align: var(--mod-field-label-asterisk-vertical-align, baseline)

global css .spectrum-FieldLabel--left, .spectrum-FieldLabel--right
	display: inline-block
	margin-block-start: var(--mod-fieldlabel-side-margin-block-start, var(--spectrum-field-label-side-margin-block-start))
	margin-block-end: 0
	margin-inline-end: var(--mod-fieldlabel-side-padding-right, var(--spectrum-field-label-side-padding-right))
	vertical-align: top

global css .spectrum-FieldLabel--right
	text-align: end

global css @media(forced-colors: active)
	.spectrum-FieldLabel.is-disabled
		--highcontrast-field-label-content-color: GrayText

#
# Everything the FieldLabel adds to Spectrum. Spectrum's own rules are above.

# The wrapper takes the display the label itself wants: a side label is inline-block so it can
# sit beside its field, a label above its field is a block of its own.
global css .spectrum-FieldLabel-host
	display: contents

# An Imba tag is a custom element, and a custom element is display: block until something says
# otherwise — which put the required asterisk on a line of its own under the label's text.
global css .spectrum-FieldLabel-required
	display: inline

# Spectrum dims a disabled label to gray-400, which is 2.5:1 on the page and fails WCAG's
# contrast rule. The rule exempts text that belongs to an inactive control, but a label is not
# itself a control — a screen reader and a checker both see ordinary text — so the dimming here
# stops one step earlier, at a color that can still be read.
global css .spectrum-FieldLabel-host .spectrum-FieldLabel.is-disabled
	--mod-fieldlabel-color: var(--spectrum-gray-600)

# A field's contextual help (the `contextualHelp` slot): after the label, on its line, a small
# gap away. Hidden while the slot is empty, so a label without one is drawn as before; the
# field marks it filled (lib/field.ts, markFieldHelp) and the label then shares its line.
global css .isn-FieldLabel-help
	display: none

global css .isn-FieldLabel-help.is-filled
	display: inline-flex
	align-items: center

# The label and its help share a row. Until there is help the row has no box of its own
# (display: contents), so a field without help is laid out exactly as before, and the label
# keeps its place in its field's grid or column.
global css .isn-FieldLabel-row
	display: contents

global css .isn-FieldLabel-row.isn-FieldLabel--withHelp, .spectrum-FieldLabel-host.isn-FieldLabel--withHelp
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-75)

global css .isn-FieldLabel-row.isn-FieldLabel--withHelp > .spectrum-FieldLabel, .spectrum-FieldLabel-host.isn-FieldLabel--withHelp > .spectrum-FieldLabel
	inline-size: auto
	flex: 0 1 auto

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-field-label-asterisk-vertical-align
#   --mod-field-label-bottom-to-text
#   --mod-field-label-text-to-asterisk
#   --mod-field-label-top-to-text
#   --mod-fieldlabel-color
#   --mod-fieldlabel-font-size
#   --mod-fieldlabel-font-weight
#   --mod-fieldlabel-line-height
#   --mod-fieldlabel-line-height-cjk
#   --mod-fieldlabel-margin-block
#   --mod-fieldlabel-margin-block-end
#   --mod-fieldlabel-margin-block-start
#   --mod-fieldlabel-margin-inline
#   --mod-fieldlabel-margin-inline-end
#   --mod-fieldlabel-margin-inline-start
#   --mod-fieldlabel-min-height
#   --mod-fieldlabel-padding-block
#   --mod-fieldlabel-padding-inline
#   --mod-fieldlabel-side-margin-block-start
#   --mod-fieldlabel-side-padding-right
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-disabled-content-color
