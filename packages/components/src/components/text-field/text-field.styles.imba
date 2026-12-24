# Spectrum text field
#
# Every rule this component is drawn with. It started as @spectrum-css/textfield, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/textfield/dist/index.css

global css .spectrum-Textfield.spectrum-Textfield--quiet
	--spectrum-textfield-border-color-disabled: var(--spectrum-gray-300)

global css .spectrum-Textfield.spectrum-Textfield--sizeXL
	--spectrum-textfield-icon-spacing-block-invalid: var(--spectrum-component-top-to-workflow-icon-300)

global css .spectrum-Textfield.spectrum-Textfield--sizeL
	--spectrum-textfield-icon-spacing-block-invalid: var(--spectrum-component-top-to-workflow-icon-200)

global css .spectrum-Textfield.spectrum-Textfield--sizeS
	--spectrum-textfield-icon-spacing-block-invalid: var(--spectrum-component-top-to-workflow-icon-75)

global css .spectrum-Textfield
	--spectrum-textfield-background-color: var(--spectrum-gray-25)
	--spectrum-textfield-background-color-disabled: var(--spectrum-gray-25)
	--spectrum-textfield-border-color: var(--spectrum-gray-500)
	--spectrum-textfield-border-color-hover: var(--spectrum-gray-600)
	--spectrum-textfield-border-color-focus: var(--spectrum-gray-800)
	--spectrum-textfield-border-color-focus-hover: var(--spectrum-gray-900)
	--spectrum-textfield-border-color-keyboard-focus: var(--spectrum-gray-800)
	--spectrum-textfield-border-color-disabled: var(--spectrum-gray-300)
	--spectrum-textfield-border-width: var(--spectrum-border-width-100)
	--spectrum-textfield-icon-spacing-block-invalid: var(--spectrum-component-top-to-workflow-icon-100)
	--spectrum-textfield-input-line-height: var(--spectrum-textfield-height)
	--spectrum-textfield-animation-duration: var(--spectrum-animation-duration-100)
	--spectrum-textfield-width: 240px
	--spectrum-textfield-min-width: var(--spectrum-text-field-minimum-width-multiplier)
	--spectrum-textfield-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-textfield-spacing-inline-quiet: var(--spectrum-field-edge-to-text-quiet)
	--spectrum-textfield-spacing-block-start: var(--spectrum-component-top-to-text-100)
	--spectrum-textfield-spacing-block-end: var(--spectrum-component-bottom-to-text-100)
	--spectrum-textfield-spacing-block-quiet: var(--spectrum-field-edge-to-border-quiet)
	--spectrum-textfield-label-spacing-block: var(--spectrum-field-label-to-component)
	--spectrum-textfield-helptext-spacing-block: var(--spectrum-help-text-to-component)
	--spectrum-textfield-icon-spacing-inline-end-quiet-invalid: var(--spectrum-field-edge-to-alert-icon-quiet)
	--spectrum-textfield-icon-spacing-inline-end-quiet-valid: var(--spectrum-field-edge-to-validation-icon-quiet)
	--spectrum-textfield-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-textfield-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-textfield-character-count-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-textfield-character-count-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-textfield-character-count-spacing-inline: var(--spectrum-spacing-200)
	--spectrum-textfield-character-count-spacing-inline-side: var(--spectrum-side-label-character-count-to-field)
	--spectrum-textfield-focus-indicator-width: var(--spectrum-focus-indicator-thickness)
	--spectrum-textfield-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-textfield-text-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-textfield-text-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-textfield-text-color-focus: var(--spectrum-neutral-content-color-focus)
	--spectrum-textfield-text-color-focus-hover: var(--spectrum-neutral-content-color-focus-hover)
	--spectrum-textfield-text-color-keyboard-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-textfield-text-color-readonly: var(--spectrum-neutral-content-color-default)
	--spectrum-textfield-text-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-textfield-border-color-invalid-default: var(--spectrum-negative-border-color-default)
	--spectrum-textfield-border-color-invalid-hover: var(--spectrum-negative-border-color-hover)
	--spectrum-textfield-border-color-invalid-focus: var(--spectrum-negative-border-color-focus)
	--spectrum-textfield-border-color-invalid-focus-hover: var(--spectrum-negative-border-color-focus-hover)
	--spectrum-textfield-border-color-invalid-keyboard-focus: var(--spectrum-negative-border-color-key-focus)
	--spectrum-textfield-icon-color-invalid: var(--spectrum-negative-visual-color)
	--spectrum-textfield-text-color-invalid: var(--spectrum-neutral-content-color-default)
	--spectrum-textfield-text-color-valid: var(--spectrum-neutral-content-color-default)
	--spectrum-textfield-icon-color-valid: var(--spectrum-positive-visual-color)
	--spectrum-textfield-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-text-area-min-inline-size: var(--spectrum-text-area-minimum-width)
	--spectrum-text-area-min-block-size: var(--spectrum-text-area-minimum-height)
	--spectrum-textfield-height: var(--spectrum-component-height-100)
	--spectrum-textfield-label-spacing-block-quiet: var(--spectrum-field-label-to-component-quiet-medium)
	--spectrum-textfield-label-spacing-inline-side-label: var(--spectrum-spacing-200)
	--spectrum-textfield-placeholder-font-size: var(--spectrum-font-size-100)
	--spectrum-textfield-spacing-inline: var(--spectrum-component-edge-to-text-100)
	--spectrum-textfield-icon-size-invalid: var(--spectrum-workflow-icon-size-100)
	--spectrum-textfield-icon-size-valid: var(--spectrum-checkmark-icon-size-100)
	--spectrum-textfield-icon-spacing-inline-end-invalid: var(--spectrum-field-edge-to-alert-icon-medium)
	--spectrum-textfield-icon-spacing-inline-end-valid: var(--spectrum-field-edge-to-validation-icon-medium)
	--spectrum-textfield-icon-spacing-block-valid: var(--spectrum-field-top-to-validation-icon-medium)
	--spectrum-textfield-icon-spacing-inline-start-invalid: var(--spectrum-field-text-to-alert-icon-medium)
	--spectrum-textfield-icon-spacing-inline-start-valid: var(--spectrum-field-text-to-validation-icon-medium)
	--spectrum-textfield-character-count-font-size: var(--spectrum-font-size-75)
	--spectrum-textfield-character-count-spacing-block: var(--spectrum-component-bottom-to-text-75)
	--spectrum-textfield-character-count-spacing-block-quiet: var(--spectrum-character-count-to-field-quiet-medium)
	--spectrum-textfield-character-count-spacing-block-side: var(--spectrum-side-label-character-count-top-margin-medium)
	--spectrum-text-area-min-block-size-quiet: var(--spectrum-component-height-100)

global css .spectrum-Textfield--sizeS
	--spectrum-textfield-height: var(--spectrum-component-height-75)
	--spectrum-textfield-label-spacing-block-quiet: var(--spectrum-field-label-to-component-quiet-small)
	--spectrum-textfield-label-spacing-inline-side-label: var(--spectrum-spacing-100)
	--spectrum-textfield-placeholder-font-size: var(--spectrum-font-size-75)
	--spectrum-textfield-spacing-inline: var(--spectrum-component-edge-to-text-75)
	--spectrum-textfield-icon-size-invalid: var(--spectrum-workflow-icon-size-75)
	--spectrum-textfield-icon-size-valid: var(--spectrum-checkmark-icon-size-75)
	--spectrum-textfield-icon-spacing-inline-end-invalid: var(--spectrum-field-edge-to-alert-icon-small)
	--spectrum-textfield-icon-spacing-inline-end-valid: var(--spectrum-field-edge-to-validation-icon-small)
	--spectrum-textfield-icon-spacing-block-valid: var(--spectrum-field-top-to-validation-icon-small)
	--spectrum-textfield-icon-spacing-inline-start-invalid: var(--spectrum-field-text-to-alert-icon-small)
	--spectrum-textfield-icon-spacing-inline-start-valid: var(--spectrum-field-text-to-validation-icon-small)
	--spectrum-textfield-character-count-font-size: var(--spectrum-font-size-75)
	--spectrum-textfield-character-count-spacing-block: var(--spectrum-component-bottom-to-text-75)
	--spectrum-textfield-character-count-spacing-block-quiet: var(--spectrum-character-count-to-field-quiet-small)
	--spectrum-textfield-character-count-spacing-block-side: var(--spectrum-side-label-character-count-top-margin-small)
	--spectrum-text-area-min-block-size-quiet: var(--spectrum-component-height-75)

global css .spectrum-Textfield--sizeL
	--spectrum-textfield-height: var(--spectrum-component-height-200)
	--spectrum-textfield-label-spacing-block-quiet: var(--spectrum-field-label-to-component-quiet-large)
	--spectrum-textfield-label-spacing-inline-side-label: var(--spectrum-spacing-200)
	--spectrum-textfield-placeholder-font-size: var(--spectrum-font-size-200)
	--spectrum-textfield-spacing-inline: var(--spectrum-component-edge-to-text-200)
	--spectrum-textfield-icon-size-invalid: var(--spectrum-workflow-icon-size-200)
	--spectrum-textfield-icon-size-valid: var(--spectrum-checkmark-icon-size-200)
	--spectrum-textfield-icon-spacing-inline-end-invalid: var(--spectrum-field-edge-to-alert-icon-large)
	--spectrum-textfield-icon-spacing-inline-end-valid: var(--spectrum-field-edge-to-validation-icon-large)
	--spectrum-textfield-icon-spacing-block-valid: var(--spectrum-field-top-to-validation-icon-large)
	--spectrum-textfield-icon-spacing-inline-start-invalid: var(--spectrum-field-text-to-alert-icon-large)
	--spectrum-textfield-icon-spacing-inline-start-valid: var(--spectrum-field-text-to-validation-icon-large)
	--spectrum-textfield-character-count-font-size: var(--spectrum-font-size-100)
	--spectrum-textfield-character-count-spacing-block: var(--spectrum-component-bottom-to-text-100)
	--spectrum-textfield-character-count-spacing-block-quiet: var(--spectrum-character-count-to-field-quiet-large)
	--spectrum-textfield-character-count-spacing-block-side: var(--spectrum-side-label-character-count-top-margin-large)
	--spectrum-text-area-min-block-size-quiet: var(--spectrum-component-height-200)

global css .spectrum-Textfield--sizeXL
	--spectrum-textfield-height: var(--spectrum-component-height-300)
	--spectrum-textfield-label-spacing-block-quiet: var(--spectrum-field-label-to-component-quiet-extra-large)
	--spectrum-textfield-label-spacing-inline-side-label: var(--spectrum-spacing-200)
	--spectrum-textfield-placeholder-font-size: var(--spectrum-font-size-300)
	--spectrum-textfield-spacing-inline: var(--spectrum-component-edge-to-text-200)
	--spectrum-textfield-icon-size-invalid: var(--spectrum-workflow-icon-size-300)
	--spectrum-textfield-icon-size-valid: var(--spectrum-checkmark-icon-size-300)
	--spectrum-textfield-icon-spacing-inline-end-invalid: var(--spectrum-field-edge-to-alert-icon-extra-large)
	--spectrum-textfield-icon-spacing-inline-end-valid: var(--spectrum-field-edge-to-validation-icon-extra-large)
	--spectrum-textfield-icon-spacing-block-valid: var(--spectrum-field-top-to-validation-icon-extra-large)
	--spectrum-textfield-icon-spacing-inline-start-invalid: var(--spectrum-field-text-to-alert-icon-extra-large)
	--spectrum-textfield-icon-spacing-inline-start-valid: var(--spectrum-field-text-to-validation-icon-extra-large)
	--spectrum-textfield-character-count-font-size: var(--spectrum-font-size-200)
	--spectrum-textfield-character-count-spacing-block: var(--spectrum-component-bottom-to-text-200)
	--spectrum-textfield-character-count-spacing-block-quiet: var(--spectrum-character-count-to-field-quiet-extra-large)
	--spectrum-textfield-character-count-spacing-block-side: var(--spectrum-side-label-character-count-top-margin-extra-large)
	--spectrum-text-area-min-block-size-quiet: var(--spectrum-component-height-300)

global css .spectrum-Textfield
	position: relative
	text-overflow: ellipsis
	inline-size: var(--mod-textfield-width, var(--spectrum-textfield-width))
	display: inline-grid
	grid-template-columns: auto auto
	grid-template-rows: auto auto auto
	overflow: visible
	margin: 0

global css .spectrum-Textfield.is-invalid .spectrum-Textfield-validationIcon, .spectrum-Textfield.is-valid .spectrum-Textfield-validationIcon
	position: absolute
	pointer-events: all
	inset-block-start: 0
	margin-inline-start: auto
	grid-row: 2
	grid-column: 2

global css .spectrum-Textfield.spectrum-Textfield--sideLabel .spectrum-Textfield-validationIcon
	grid-row: 1 / span 1
	grid-column: 2 / span 1

global css .spectrum-Textfield.is-valid .spectrum-Textfield-validationIcon
	inset-block-start: var(--mod-textfield-icon-spacing-block-valid, var(--spectrum-textfield-icon-spacing-block-valid))
	inset-block-end: var(--mod-textfield-icon-spacing-block-valid, var(--spectrum-textfield-icon-spacing-block-valid))
	inset-inline-end: var(--mod-textfield-icon-spacing-inline-end-valid, var(--spectrum-textfield-icon-spacing-inline-end-valid))
	color: var(--mod-textfield-icon-color-valid, var(--spectrum-textfield-icon-color-valid))

global css .spectrum-Textfield.is-invalid .spectrum-Textfield-validationIcon
	block-size: var(--mod-textfield-icon-size-invalid, var(--spectrum-textfield-icon-size-invalid))
	inline-size: var(--mod-textfield-icon-size-invalid, var(--spectrum-textfield-icon-size-invalid))
	inset-block-start: var(--mod-textfield-icon-spacing-block-invalid, var(--spectrum-textfield-icon-spacing-block-invalid))
	inset-block-end: var(--mod-textfield-icon-spacing-block-invalid, var(--spectrum-textfield-icon-spacing-block-invalid))
	inset-inline-end: var(--mod-textfield-icon-spacing-inline-end-invalid, var(--spectrum-textfield-icon-spacing-inline-end-invalid))
	color: var(--mod-textfield-icon-color-invalid, var(--spectrum-textfield-icon-color-invalid))

global css .spectrum-Textfield.is-disabled .spectrum-Textfield-validationIcon, .spectrum-Textfield.is-readOnly .spectrum-Textfield-validationIcon
	color: rgb(0 0 0 / 0%)

global css .spectrum-Textfield--quiet .spectrum-Textfield-validationIcon
	padding-inline-end: 0

global css .spectrum-Textfield--quiet.is-valid .spectrum-Textfield-validationIcon
	inset-inline-end: var(--mod-textfield-icon-spacing-inline-end-quiet-valid, var(--spectrum-textfield-icon-spacing-inline-end-quiet-valid))

global css .spectrum-Textfield--quiet.is-invalid .spectrum-Textfield-validationIcon
	inset-inline-end: var(--mod-textfield-icon-spacing-inline-end-quiet-invalid, var(--spectrum-textfield-icon-spacing-inline-end-quiet-invalid))

# The row at the end of the field: the cross that empties it, then whatever a component built on
# this one slots in. It steps inward by the room a validation mark takes, so the two sit side by
# side rather than one under the other; with no mark the offset is 0px and the row sits at the
# field's own edge gap. Empty — no cross, nothing slotted — it is a zero-sized box that draws
# nothing, so a plain field is laid out exactly as it was.
global css .spectrum-TextField-end
	position: absolute
	inset-block-start: 50%
	inset-inline-end: calc(var(--spectrum-spacing-75) + var(--mod-textfield-end-offset, var(--spectrum-textfield-end-offset, 0px)))
	translate: 0 -50%
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-75)

# The writing is kept clear of the cross — out of flow, the field reserves it no room — and only
# while there is a cross to keep clear of. A component that slots its own controls in works out
# its own padding, which replaces this one.
global css .spectrum-Textfield.has-clear .spectrum-Textfield-input.spectrum-TextField-input
	padding-inline-end: calc(var(--mod-textfield-clear-size, var(--spectrum-component-height-75)) + var(--spectrum-spacing-100) + var(--mod-textfield-end-offset, var(--spectrum-textfield-end-offset, 0px)))

# A field can hold two things at its inline end: Spectrum's own validation mark, and whatever a
# component built on this one puts in the `end` slot — a clear button, a swatch, a control that
# opens a list. Both are taken out of flow, so left alone they come to rest on the same spot and
# the mark ends up under the button.
#
# The mark keeps the place Spectrum gives it, and the row steps inward by the room the mark takes:
# its own width, plus the gap it keeps from the field's edge. A component reads that distance from
# here rather than working it out again, so the two stay in step at every size and in both states.
# Undeclared it is 0px, which is what a field with no mark wants, so the row needs no condition of
# its own.
global css .spectrum-Textfield.is-invalid
	--spectrum-textfield-end-offset: calc(var(--mod-textfield-icon-size-invalid, var(--spectrum-textfield-icon-size-invalid)) + var(--mod-textfield-icon-spacing-inline-end-invalid, var(--spectrum-textfield-icon-spacing-inline-end-invalid)))

global css .spectrum-Textfield.is-valid
	--spectrum-textfield-end-offset: calc(var(--mod-textfield-icon-size-valid, var(--spectrum-textfield-icon-size-valid)) + var(--mod-textfield-icon-spacing-inline-end-valid, var(--spectrum-textfield-icon-spacing-inline-end-valid)))

# Quiet fields hold their mark at a gap of their own, so the distance is worked out from that one.
global css .spectrum-Textfield--quiet.is-invalid
	--spectrum-textfield-end-offset: calc(var(--mod-textfield-icon-size-invalid, var(--spectrum-textfield-icon-size-invalid)) + var(--mod-textfield-icon-spacing-inline-end-quiet-invalid, var(--spectrum-textfield-icon-spacing-inline-end-quiet-invalid)))

global css .spectrum-Textfield--quiet.is-valid
	--spectrum-textfield-end-offset: calc(var(--mod-textfield-icon-size-valid, var(--spectrum-textfield-icon-size-valid)) + var(--mod-textfield-icon-spacing-inline-end-quiet-valid, var(--spectrum-textfield-icon-spacing-inline-end-quiet-valid)))

global css .spectrum-Textfield .spectrum-FieldLabel
	margin-block-end: var(--mod-textfield-label-spacing-block, var(--spectrum-textfield-label-spacing-block))
	grid-row: 1
	grid-column: 1 / span 1

global css .spectrum-Textfield--quiet .spectrum-FieldLabel
	margin-block-end: var(--mod-textfield-label-spacing-block-quiet, var(--spectrum-textfield-label-spacing-block-quiet))

global css .spectrum-Textfield.is-disabled .spectrum-FieldLabel
	color: var(--spectrum-textfield-text-color-disabled)

global css .spectrum-Textfield .spectrum-HelpText
	margin-block-start: var(--mod-textfield-helptext-spacing-block, var(--spectrum-textfield-helptext-spacing-block))
	grid-row: 3
	grid-column: 1 / span 2

global css .spectrum-Textfield-characterCount
	display: inline-flex
	align-items: flex-end
	justify-content: flex-end
	inline-size: auto
	margin-block-end: var(--mod-textfield-character-count-spacing-block, var(--spectrum-textfield-character-count-spacing-block))
	margin-inline-start: var(--mod-textfield-character-count-spacing-inline, var(--spectrum-textfield-character-count-spacing-inline))
	margin-inline-end: 0
	font-size: var(--mod-textfield-character-count-font-size, var(--spectrum-textfield-character-count-font-size))
	font-family: var(--mod-textfield-character-count-font-family, var(--spectrum-textfield-character-count-font-family))
	font-weight: var(--mod-textfield-character-count-font-weight, var(--spectrum-textfield-character-count-font-weight))
	grid-row: 1
	grid-column: 2 / span 1
	padding-inline-end: calc(var(--mod-textfield-corner-radius, var(--spectrum-textfield-corner-radius)) / 2)

global css .spectrum-Textfield--quiet .spectrum-Textfield-characterCount
	margin-block-end: var(--mod-textfield-character-count-spacing-block-quiet, var(--spectrum-textfield-character-count-spacing-block-quiet))

global css .spectrum-Textfield-input
	line-height: var(--spectrum-textfield-input-line-height)
	box-sizing: border-box
	inline-size: 100%
	min-inline-size: var(--mod-textfield-min-width, var(--spectrum-textfield-min-width))
	block-size: var(--mod-textfield-height, var(--spectrum-textfield-height))
	padding-block-start: calc(var(--mod-textfield-spacing-block-start, var(--spectrum-textfield-spacing-block-start)) - var(--mod-textfield-border-width, var(--spectrum-textfield-border-width)))
	padding-block-end: calc(var(--mod-textfield-spacing-block-end, var(--spectrum-textfield-spacing-block-end)) - var(--mod-textfield-border-width, var(--spectrum-textfield-border-width)))
	padding-inline: calc(var(--mod-textfield-spacing-inline, var(--spectrum-textfield-spacing-inline)) - var(--mod-textfield-border-width, var(--spectrum-textfield-border-width)))
	vertical-align: top
	outline: none
	background-color: var(--mod-textfield-background-color, var(--spectrum-textfield-background-color))
	border-width: var(--mod-textfield-border-width, var(--spectrum-textfield-border-width))
	border-style: solid
	border-color: var(--highcontrast-textfield-border-color, var(--mod-textfield-border-color, var(--spectrum-textfield-border-color)))
	border-radius: var(--mod-textfield-corner-radius, var(--spectrum-textfield-corner-radius))
	transition-property: border-color
	transition-duration: var(--mod-textfield-animation-duration, var(--spectrum-textfield-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	font-size: var(--mod-textfield-placeholder-font-size, var(--spectrum-textfield-placeholder-font-size))
	font-family: var(--mod-textfield-font-family, var(--spectrum-textfield-font-family))
	font-weight: var(--mod-textfield-font-weight, var(--spectrum-textfield-font-weight))
	color: var(--highcontrast-textfield-text-color-default, var(--mod-textfield-text-color-default, var(--spectrum-textfield-text-color-default)))
	text-overflow: ellipsis
	grid-row: 2
	grid-column: 1 / span 2
	margin: 0
	appearance: none

global css .spectrum-Textfield-input[type="number"]
	-moz-appearance: textfield

global css .spectrum-Textfield-input[type="number"]::-webkit-inner-spin-button, .spectrum-Textfield-input[type="number"]::-webkit-outer-spin-button
	-webkit-appearance: none
	margin: 0

global css .spectrum-Textfield-input@placeholder
	opacity: 1
	font-size: var(--mod-textfield-placeholder-font-size, var(--spectrum-textfield-placeholder-font-size))
	font-family: var(--mod-textfield-font-family, var(--spectrum-textfield-font-family))
	font-weight: var(--mod-textfield-font-weight, var(--spectrum-textfield-font-weight))
	color: var(--highcontrast-textfield-text-color-default, var(--mod-textfield-text-color-default, var(--spectrum-textfield-text-color-default)))
	transition-property: color
	transition-duration: var(--mod-textfield-animation-duration, var(--spectrum-textfield-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-Textfield-input@lang(ja)@placeholder, .spectrum-Textfield-input@lang(ko)@placeholder, .spectrum-Textfield-input@lang(zh)@placeholder
	font-style: normal

global css .is-focused .spectrum-Textfield-input, .spectrum-Textfield-input@focus
	border-color: var(--highcontrast-textfield-border-color-focus, var(--mod-textfield-border-color-focus, var(--spectrum-textfield-border-color-focus)))

global css .is-focused .spectrum-Textfield-input, .is-focused .spectrum-Textfield-input@placeholder, .spectrum-Textfield-input@focus, .spectrum-Textfield-input@focus@placeholder
	color: var(--mod-textfield-text-color-focus, var(--spectrum-textfield-text-color-focus))

global css .is-keyboardFocused .spectrum-Textfield-input
	border-color: var(--highcontrast-textfield-border-color-keyboard-focus, var(--mod-textfield-border-color-keyboard-focus, var(--spectrum-textfield-border-color-keyboard-focus)))
	outline: var(--mod-textfield-focus-indicator-width, var(--spectrum-textfield-focus-indicator-width)) solid
	outline-color: var(--highcontrast-textfield-focus-indicator-color, var(--mod-textfield-focus-indicator-color, var(--spectrum-textfield-focus-indicator-color)))
	outline-offset: var(--mod-textfield-focus-indicator-gap, var(--spectrum-textfield-focus-indicator-gap))

global css .is-keyboardFocused .spectrum-Textfield-input, .is-keyboardFocused .spectrum-Textfield-input@placeholder
	color: var(--highcontrast-textfield-text-color-keyboard-focus, var(--mod-textfield-text-color-keyboard-focus, var(--spectrum-textfield-text-color-keyboard-focus)))

global css .is-valid .spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-textfield-icon-spacing-inline-start-valid, var(--spectrum-textfield-icon-spacing-inline-start-valid)) + var(--mod-textfield-icon-size-valid, var(--spectrum-textfield-icon-size-valid)) + var(--mod-textfield-icon-spacing-inline-end-valid, var(--spectrum-textfield-icon-spacing-inline-end-valid)) - var(--mod-textfield-border-width, var(--spectrum-textfield-border-width)))
	color: var(--highcontrast-textfield-text-color-valid, var(--mod-textfield-text-color-valid, var(--spectrum-textfield-text-color-valid)))

global css .is-invalid .spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-textfield-icon-spacing-inline-start-invalid, var(--spectrum-textfield-icon-spacing-inline-start-invalid)) + var(--mod-textfield-icon-size-invalid, var(--spectrum-textfield-icon-size-invalid)) + var(--mod-textfield-icon-spacing-inline-end-invalid, var(--spectrum-textfield-icon-spacing-inline-end-invalid)) - var(--mod-textfield-border-width, var(--spectrum-textfield-border-width)))
	color: var(--highcontrast-textfield-text-color-invalid, var(--mod-textfield-text-color-invalid, var(--spectrum-textfield-text-color-invalid)))
	border-color: var(--highcontrast-textfield-border-color-invalid-default, var(--mod-textfield-border-color-invalid-default, var(--spectrum-textfield-border-color-invalid-default)))

global css .is-invalid .spectrum-Textfield-input@focus, .is-invalid.is-focused .spectrum-Textfield-input, .is-invalid@focus .spectrum-Textfield-input
	border-color: var(--highcontrast-textfield-border-color-invalid-focus, var(--mod-textfield-border-color-invalid-focus, var(--spectrum-textfield-border-color-invalid-focus)))

global css .is-invalid .spectrum-Textfield-input@focus-visible, .is-invalid.is-keyboardFocused .spectrum-Textfield-input
	border-color: var(--highcontrast-textfield-border-color-invalid-keyboard-focus, var(--mod-textfield-border-color-invalid-keyboard-focus, var(--spectrum-textfield-border-color-invalid-keyboard-focus)))

global css .spectrum-Textfield-input@disabled, .spectrum-Textfield.is-disabled .spectrum-Textfield-input
	background-color: var(--mod-textfield-background-color-disabled, var(--spectrum-textfield-background-color-disabled))
	border-color: var(--mod-textfield-border-color-disabled, var(--spectrum-textfield-border-color-disabled))
	resize: none
	opacity: 1

global css .spectrum-Textfield-input@disabled, .spectrum-Textfield-input@disabled@placeholder, .spectrum-Textfield.is-disabled .spectrum-Textfield-input, .spectrum-Textfield.is-disabled .spectrum-Textfield-input@placeholder
	color: var(--highcontrast-textfield-text-color-disabled, var(--mod-textfield-text-color-disabled, var(--spectrum-textfield-text-color-disabled)))

global css .spectrum-Textfield--quiet .spectrum-Textfield-input
	outline: none
	border-block-start-width: 0
	border-inline-width: 0
	margin-block-end: var(--mod-textfield-spacing-block-quiet, var(--spectrum-textfield-spacing-block-quiet))
	padding-block-start: var(--mod-textfield-spacing-block-start, var(--spectrum-textfield-spacing-block-start))
	padding-inline: var(--mod-textfield-spacing-inline-quiet, var(--spectrum-textfield-spacing-inline-quiet))
	background-color: initial
	border-radius: 0
	resize: none
	overflow-y: hidden

global css .spectrum-Textfield--quiet.is-disabled .spectrum-Textfield-input, .spectrum-Textfield-input@disabled
	background-color: initial
	border-color: var(--mod-textfield-border-color-disabled, var(--spectrum-textfield-border-color-disabled))

global css .spectrum-Textfield--quiet.is-disabled .spectrum-Textfield-input, .spectrum-Textfield--quiet.is-disabled .spectrum-Textfield-input@placeholder, .spectrum-Textfield-input@disabled, .spectrum-Textfield-input@disabled@placeholder
	color: var(--highcontrast-textfield-text-color-disabled, var(--mod-textfield-text-color-disabled, var(--spectrum-textfield-text-color-disabled)))

global css .spectrum-Textfield-input@read-only, .spectrum-Textfield.is-readOnly .spectrum-Textfield-input
	background-color: initial
	border-color: rgb(0 0 0 / 0%)
	color: var(--highcontrast-textfield-text-color-readonly, var(--mod-textfield-text-color-readonly, var(--spectrum-textfield-text-color-readonly)))
	outline: none

global css .spectrum-Textfield-input@read-only@placeholder, .spectrum-Textfield.is-readOnly .spectrum-Textfield-input@placeholder
	color: var(--highcontrast-textfield-text-color-readonly, var(--mod-textfield-text-color-readonly, var(--spectrum-textfield-text-color-readonly)))
	background-color: initial

global css @media(hover: hover)
	.spectrum-Textfield-input@hover, .spectrum-Textfield@hover .spectrum-Textfield-input
		border-color: var(--highcontrast-textfield-border-color-hover, var(--mod-textfield-border-color-hover, var(--spectrum-textfield-border-color-hover)))
	.spectrum-Textfield-input@hover, .spectrum-Textfield-input@hover@placeholder, .spectrum-Textfield@hover .spectrum-Textfield-input, .spectrum-Textfield@hover .spectrum-Textfield-input@placeholder
		color: var(--highcontrast-textfield-text-color-hover, var(--mod-textfield-text-color-hover, var(--spectrum-textfield-text-color-hover)))
	.is-focused .spectrum-Textfield-input@hover, .spectrum-Textfield-input@focus@hover
		border-color: var(--mod-textfield-border-color-focus-hover, var(--spectrum-textfield-border-color-focus-hover))
	.is-focused .spectrum-Textfield-input@hover, .is-focused .spectrum-Textfield-input@hover@placeholder, .spectrum-Textfield-input@focus@hover, .spectrum-Textfield-input@focus@hover@placeholder
		color: var(--mod-textfield-text-color-focus-hover, var(--spectrum-textfield-text-color-focus-hover))
	.is-invalid .spectrum-Textfield-input@hover@not(.is-disabled), .is-invalid@hover@not(.is-disabled) .spectrum-Textfield-input
		border-color: var(--highcontrast-textfield-border-color-invalid-hover, var(--mod-textfield-border-color-invalid-hover, var(--spectrum-textfield-border-color-invalid-hover)))
	.is-invalid .spectrum-Textfield-input@focus@hover, .is-invalid.is-focused .spectrum-Textfield-input@hover, .is-invalid@focus .spectrum-Textfield-input@hover
		border-color: var(--mod-textfield-border-color-invalid-focus-hover, var(--spectrum-textfield-border-color-invalid-focus-hover))
	.spectrum-Textfield.is-disabled@hover .spectrum-Textfield-input
		background-color: var(--mod-textfield-background-color-disabled, var(--spectrum-textfield-background-color-disabled))
		border-color: var(--mod-textfield-border-color-disabled, var(--spectrum-textfield-border-color-disabled))
		resize: none
		opacity: 1
	.spectrum-Textfield--quiet.is-disabled@hover .spectrum-Textfield-input, .spectrum-Textfield.is-disabled@hover .spectrum-Textfield-input, .spectrum-Textfield.is-disabled@hover .spectrum-Textfield-input@placeholder
		color: var(--highcontrast-textfield-text-color-disabled, var(--mod-textfield-text-color-disabled, var(--spectrum-textfield-text-color-disabled)))
	.spectrum-Textfield--quiet.is-disabled@hover .spectrum-Textfield-input
		background-color: initial
		border-color: var(--mod-textfield-border-color-disabled, var(--spectrum-textfield-border-color-disabled))
	.spectrum-Textfield--quiet.is-disabled@hover .spectrum-Textfield-input@placeholder
		color: var(--highcontrast-textfield-text-color-disabled, var(--mod-textfield-text-color-disabled, var(--spectrum-textfield-text-color-disabled)))
	.spectrum-Textfield.is-readOnly@hover .spectrum-Textfield-input
		border-color: rgb(0 0 0 / 0%)
		outline: none
	.spectrum-Textfield.is-readOnly@hover .spectrum-Textfield-input, .spectrum-Textfield.is-readOnly@hover .spectrum-Textfield-input@placeholder
		background-color: initial
		color: var(--highcontrast-textfield-text-color-readonly, var(--mod-textfield-text-color-readonly, var(--spectrum-textfield-text-color-readonly)))

global css .spectrum-Textfield--sideLabel
	grid-template-columns: auto auto auto
	grid-template-rows: auto auto

global css .spectrum-Textfield--sideLabel@after
	grid-row: 1 / span 1
	grid-column: 2 / span 1

global css .spectrum-Textfield--sideLabel .spectrum-FieldLabel
	margin-inline-end: var(--mod-textfield-label-spacing-inline-side-label, var(--spectrum-textfield-label-spacing-inline-side-label))
	grid-row: 1 / span 2
	grid-column: 1 / span 1

global css .spectrum-Textfield--sideLabel .spectrum-Textfield-characterCount
	align-items: flex-start
	margin-block-start: var(--mod-textfield-character-count-spacing-block-side, var(--spectrum-textfield-character-count-spacing-block-side))
	margin-inline-start: var(--mod-textfield-character-count-spacing-inline-side, var(--spectrum-textfield-character-count-spacing-inline-side))
	grid-row: 1
	grid-column: 3 / span 1

global css .spectrum-Textfield--sideLabel .spectrum-HelpText
	grid-row: 2
	grid-column: 2 / span 1

global css .spectrum-Textfield--sideLabel .spectrum-Textfield-input, .spectrum-Textfield--sideLabel .spectrum-Textfield-validationIcon
	grid-row: 1 / span 1
	grid-column: 2 / span 1

global css .spectrum-Textfield--multiline
	--spectrum-textfield-input-line-height: normal

global css .spectrum-Textfield--multiline .spectrum-Textfield-input
	min-inline-size: var(--mod-text-area-min-inline-size, var(--spectrum-text-area-min-inline-size))
	min-block-size: var(--mod-text-area-min-block-size, var(--spectrum-text-area-min-block-size))
	resize: inherit

global css .spectrum-Textfield--multiline.spectrum-Textfield--grows .spectrum-Textfield-input
	grid-row: 2 / auto

global css .spectrum-Textfield--multiline.spectrum-Textfield--grows.spectrum-Textfield--sideLabel .spectrum-Textfield-input
	grid-row: 1 / auto

global css .spectrum-Textfield--multiline.spectrum-Textfield--quiet .spectrum-Textfield-input
	min-block-size: var(--mod-text-area-min-block-size-quiet, var(--spectrum-text-area-min-block-size-quiet))
	resize: none
	overflow-y: hidden

global css .spectrum-Textfield--quiet@after
	content: ""
	pointer-events: none
	position: absolute
	inset-block-end: calc((var(--mod-textfield-focus-indicator-gap, var(--spectrum-textfield-focus-indicator-gap)) + var(--mod-textfield-focus-indicator-width, var(--spectrum-textfield-focus-indicator-width))) * -1)
	inset-inline-start: 0
	inline-size: 100%
	block-size: var(--mod-textfield-focus-indicator-width, var(--spectrum-textfield-focus-indicator-width))

global css .spectrum-Textfield--quiet.is-keyboardFocused@after
	background-color: var(--highcontrast-textfield-focus-indicator-color, var(--mod-textfield-focus-indicator-color, var(--spectrum-textfield-focus-indicator-color)))

global css .spectrum-Textfield--quiet.is-invalid .spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-textfield-icon-spacing-inline-start-invalid, var(--spectrum-textfield-icon-spacing-inline-start-invalid)) + var(--mod-textfield-icon-size-invalid, var(--spectrum-textfield-icon-size-invalid)))

global css .spectrum-Textfield--quiet.is-valid .spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-textfield-icon-spacing-inline-start-valid, var(--spectrum-textfield-icon-spacing-inline-start-valid)) + var(--mod-textfield-icon-size-valid, var(--spectrum-textfield-icon-size-valid)))

global css @media(forced-colors: active)
	.spectrum-Textfield
		--highcontrast-textfield-border-color: CanvasText
		--highcontrast-textfield-border-color-hover: Highlight
		--highcontrast-textfield-border-color-focus: Highlight
		--highcontrast-textfield-border-color-keyboard-focus: CanvasText
		--highcontrast-textfield-focus-indicator-color: Highlight
		--highcontrast-textfield-border-color-invalid-default: Highlight
		--highcontrast-textfield-border-color-invalid-hover: Highlight
		--highcontrast-textfield-border-color-invalid-focus: Highlight
		--highcontrast-textfield-border-color-invalid-keyboard-focus: Highlight
		--highcontrast-textfield-text-color-valid: CanvasText
		--highcontrast-textfield-text-color-invalid: CanvasText
	.spectrum-Textfield .spectrum-Textfield-input
		--highcontrast-textfield-text-color-default: CanvasText
		--highcontrast-textfield-text-color-hover: CanvasText
		--highcontrast-textfield-text-color-keyboard-focus: CanvasText
		--highcontrast-textfield-text-color-disabled: GrayText
		--highcontrast-textfield-text-color-readonly: CanvasText
	.spectrum-Textfield .spectrum-Textfield-input@placeholder
		--highcontrast-textfield-text-color-default: GrayText
		--highcontrast-textfield-text-color-hover: GrayText
		--highcontrast-textfield-text-color-keyboard-focus: GrayText
		--highcontrast-textfield-text-color-disabled: GrayText
		--highcontrast-textfield-text-color-readonly: CanvasText

# ---- @spectrum-css/textfield/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-textfield-background-color: var(--spectrum-gray-50)
	--system-textfield-background-color-disabled: var(--spectrum-disabled-background-color)
	--system-textfield-border-color: var(--spectrum-gray-400)
	--system-textfield-border-color-hover: var(--spectrum-gray-500)
	--system-textfield-border-color-focus: var(--spectrum-gray-800)
	--system-textfield-border-color-focus-hover: var(--spectrum-gray-900)
	--system-textfield-border-color-keyboard-focus: var(--spectrum-gray-900)
	--system-textfield-border-color-disabled: var(--spectrum-gray-200)
	--system-textfield-border-width: var(--spectrum-border-width-200)
	--system-textfield-icon-spacing-block-invalid: var(--spectrum-field-top-to-alert-icon-medium)
	--system-textfield-size-s-icon-spacing-block-invalid: var(--spectrum-field-top-to-alert-icon-small)
	--system-textfield-size-l-icon-spacing-block-invalid: var(--spectrum-field-top-to-alert-icon-large)
	--system-textfield-size-xl-icon-spacing-block-invalid: var(--spectrum-field-top-to-alert-icon-extra-large)
	--system-textfield-quiet-border-color-disabled: var(--spectrum-gray-300)

#
# Everything the TextField adds to Spectrum. Spectrum's own rules are above.

# The label row, the field and the help text sit one under the other; the field takes the
# width it is given.
global css .spectrum-TextField
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)

global css .spectrum-TextField.is-full-width
	display: flex
	inline-size: 100%

# The name and what is left of the character limit share a row, the limit at the end.
global css .spectrum-TextField-labelRow
	display: flex
	align-items: flex-end
	justify-content: space-between
	gap: var(--spectrum-spacing-100)

global css .spectrum-TextField-field
	inline-size: 100%

global css .spectrum-Textfield-input.spectrum-TextField-input
	inline-size: 100%

# Past the limit the count says so in the color an error is written in. The field itself
# stops the writing, so this only shows where a page set a longer value than it allows.
global css .spectrum-Textfield-characterCount.spectrum-TextField-count.is-over
	color: var(--spectrum-negative-content-color-default)

# With the label beside the field, the row is the label, then the field and its help.
global css .spectrum-TextField--sideLabel
	display: grid
	grid-template-columns: auto 1fr
	align-items: start
	gap: var(--spectrum-spacing-100)

global css .spectrum-TextField--sideLabel .spectrum-TextField-labelRow
	grid-column: 1
	grid-row: 1
	padding-block-start: var(--spectrum-spacing-75)

global css .spectrum-TextField--sideLabel .spectrum-TextField-field
	grid-column: 2
	grid-row: 1

global css .spectrum-TextField--sideLabel .spectrum-TextField-help
	grid-column: 2
	grid-row: 2

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-textfield-animation-duration
#   --mod-textfield-background-color
#   --mod-textfield-background-color-disabled
#   --mod-textfield-border-color
#   --mod-textfield-border-color-disabled
#   --mod-textfield-border-color-focus
#   --mod-textfield-border-color-focus-hover
#   --mod-textfield-border-color-hover
#   --mod-textfield-border-color-invalid-default
#   --mod-textfield-border-color-invalid-focus
#   --mod-textfield-border-color-invalid-focus-hover
#   --mod-textfield-border-color-invalid-hover
#   --mod-textfield-border-color-invalid-keyboard-focus
#   --mod-textfield-border-color-keyboard-focus
#   --mod-textfield-border-width
#   --mod-textfield-character-count-font-family
#   --mod-textfield-character-count-font-size
#   --mod-textfield-character-count-font-weight
#   --mod-textfield-character-count-spacing-block
#   --mod-textfield-character-count-spacing-block-quiet
#   --mod-textfield-character-count-spacing-block-side
#   --mod-textfield-character-count-spacing-inline
#   --mod-textfield-character-count-spacing-inline-side
#   --mod-textfield-clear-size
#   --mod-textfield-corner-radius
#   --mod-textfield-end-offset
#   --mod-textfield-focus-indicator-color
#   --mod-textfield-focus-indicator-gap
#   --mod-textfield-focus-indicator-width
#   --mod-textfield-font-family
#   --mod-textfield-font-weight
#   --mod-textfield-height
#   --mod-textfield-helptext-spacing-block
#   --mod-textfield-icon-color-invalid
#   --mod-textfield-icon-color-valid
#   --mod-textfield-icon-size-invalid
#   --mod-textfield-icon-size-valid
#   --mod-textfield-icon-spacing-block-invalid
#   --mod-textfield-icon-spacing-block-valid
#   --mod-textfield-icon-spacing-inline-end-invalid
#   --mod-textfield-icon-spacing-inline-end-quiet-invalid
#   --mod-textfield-icon-spacing-inline-end-quiet-valid
#   --mod-textfield-icon-spacing-inline-end-valid
#   --mod-textfield-icon-spacing-inline-start-invalid
#   --mod-textfield-icon-spacing-inline-start-valid
#   --mod-textfield-label-spacing-block
#   --mod-textfield-label-spacing-block-quiet
#   --mod-textfield-label-spacing-inline-side-label
#   --mod-textfield-min-width
#   --mod-textfield-placeholder-font-size
#   --mod-textfield-spacing-block-end
#   --mod-textfield-spacing-block-quiet
#   --mod-textfield-spacing-block-start
#   --mod-textfield-spacing-inline
#   --mod-textfield-spacing-inline-quiet
#   --mod-textfield-text-color-default
#   --mod-textfield-text-color-disabled
#   --mod-textfield-text-color-focus
#   --mod-textfield-text-color-focus-hover
#   --mod-textfield-text-color-hover
#   --mod-textfield-text-color-invalid
#   --mod-textfield-text-color-keyboard-focus
#   --mod-textfield-text-color-readonly
#   --mod-textfield-text-color-valid
#   --mod-textfield-width
#
# Another component's, read through this one:
#   --mod-text-area-min-block-size
#   --mod-text-area-min-block-size-quiet
#   --mod-text-area-min-inline-size
