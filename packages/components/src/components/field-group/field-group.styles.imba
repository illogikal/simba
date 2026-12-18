# Spectrum field group
#
# Copied from @spectrum-css/fieldgroup@7.2.0 (dist/index.css),
# @spectrum-css/helptext@7.2.0 (dist/index.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/fieldgroup/dist/index.css

global css .spectrum-FieldGroup
	display: flex
	flex-flow: column wrap

global css .spectrum-FieldGroup--toplabel
	flex-direction: column

global css .spectrum-FieldGroup--sidelabel
	flex-direction: row

global css .spectrum-FieldGroupInputLayout
	display: flex
	flex-flow: column wrap

global css .spectrum-FieldGroup--vertical .spectrum-FieldGroupInputLayout
	flex-direction: column

global css .spectrum-FieldGroup--horizontal .spectrum-FieldGroupInputLayout
	flex-direction: row

global css .spectrum-FieldGroup--horizontal .spectrum-FieldGroupInputLayout .spectrum-FieldGroup-item@not(@last-child)
	margin-inline-end: var(--spectrum-spacing-300)

global css .spectrum-FieldGroup--horizontal .spectrum-FieldGroupInputLayout .spectrum-HelpText
	flex-basis: 100%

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

# ==== Local styles of the FieldGroup tag (kept by `bun run styles`) ====
#
# Everything the FieldGroup adds to Spectrum. Spectrum's own rules are above.

global css .isn-FieldGroup
	display: block

# Spectrum's `.spectrum-FieldGroup-item` is the class each field in the group is supposed to
# carry, which would mean a page remembering to put it on every child. The gap is the only
# thing it is used for here, so the group spaces its own children instead and a page can drop
# any field in without decorating it.
global css .isn-FieldGroup-items
	display: flex
	flex-direction: column
	gap: var(--mod-field-group-gap, var(--spectrum-spacing-100))

global css .spectrum-FieldGroup--horizontal .isn-FieldGroup-items
	flex-direction: row
	flex-wrap: wrap
	gap: var(--mod-field-group-gap-horizontal, var(--spectrum-spacing-300))

# The words underneath belong to the whole group, so they sit under everything rather than
# under the fields' own column when the label is beside them.
global css .isn-FieldGroup-help
	margin-block-start: var(--spectrum-spacing-100)

global css .spectrum-FieldGroup--sidelabel .isn-FieldGroup-help
	grid-column: 2

global css .isn-FieldGroup--disabled
	opacity: var(--mod-field-group-disabled-opacity, 1)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-field-group-disabled-opacity
#   --mod-field-group-gap
#   --mod-field-group-gap-horizontal
#
# Another component's, read through this one:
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
