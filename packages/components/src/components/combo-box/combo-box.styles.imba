# Spectrum combo box
#
# Every rule this component is drawn with. It started as @spectrum-css/combobox and @spectrum-css/menu and @spectrum-css/pickerbutton and @spectrum-css/popover and @spectrum-css/textfield, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/combobox/dist/index.css

global css .spectrum-Combobox
	--spectrum-combobox-border-color-default: var(--spectrum-gray-500)
	--spectrum-combobox-border-color-hover: var(--spectrum-gray-600)
	--spectrum-combobox-border-color-focus: var(--spectrum-gray-800)
	--spectrum-combobox-border-color-focus-hover: var(--spectrum-gray-900)
	--spectrum-combobox-border-color-key-focus: var(--spectrum-gray-800)
	--spectrum-combobox-readonly-input-border-color: var(--spectrum-gray-500)
	--spectrum-combobox-background-color-disabled: var(--spectrum-gray-25)
	--spectrum-combobox-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-combobox-inline-size: var(--spectrum-field-width)
	--spectrum-combobox-block-size: var(--spectrum-component-height-100)
	--spectrum-combobox-min-inline-size: calc(var(--spectrum-combo-box-minimum-width-multiplier) * var(--spectrum-combobox-block-size))
	--spectrum-combobox-button-width: var(--spectrum-combobox-block-size)
	--spectrum-combobox-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-combobox-font-size: var(--spectrum-font-size-100)
	--spectrum-combobox-spacing-inline-icon-to-button: var(--spectrum-combo-box-visual-to-field-button-medium)
	--spectrum-combobox-block-spacing-edge-to-progress-circle: var(--spectrum-field-top-to-progress-circle-medium)
	--spectrum-combobox-block-spacing-edge-to-alert: var(--spectrum-field-top-to-alert-icon-medium)
	--spectrum-combobox-spacing-edge-to-menu: var(--spectrum-component-to-menu-medium)
	--spectrum-combobox-spacing-block-start-edge-to-text: var(--spectrum-component-top-to-text-100)
	--spectrum-combobox-spacing-block-end-edge-to-text: var(--spectrum-component-bottom-to-text-100)
	--spectrum-combobox-spacing-inline-start-edge-to-text: var(--spectrum-component-edge-to-text-100)
	--spectrum-combobox-spacing-inline-end-edge-to-text: var(--spectrum-component-edge-to-text-100)
	--spectrum-combobox-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-combobox-focus-indicator-gap: var(--spectrum-focus-indicator-gap)
	--spectrum-combobox-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-combobox-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-combobox-border-width: var(--spectrum-border-width-100)
	--spectrum-combobox-spacing-label-to-combobox: var(--spectrum-field-label-to-component)
	--spectrum-combobox-font-style: var(--spectrum-default-font-style)
	--spectrum-combobox-line-height: var(--spectrum-line-height-100)
	--spectrum-combobox-border-color-invalid-default: var(--spectrum-negative-border-color-default)
	--spectrum-combobox-border-color-invalid-hover: var(--spectrum-negative-border-color-hover)
	--spectrum-combobox-border-color-invalid-focus: var(--spectrum-negative-border-color-focus)
	--spectrum-combobox-border-color-invalid-focus-hover: var(--spectrum-negative-border-color-focus-hover)
	--spectrum-combobox-border-color-invalid-key-focus: var(--spectrum-negative-border-color-key-focus)
	--mod-textfield-focus-indicator-gap: var(--mod-combobox-focus-indicator-gap, var(--spectrum-combobox-focus-indicator-gap))
	--mod-textfield-focus-indicator-width: var(--mod-combobox-focus-indicator-thickness, var(--spectrum-combobox-focus-indicator-thickness))
	--mod-textfield-focus-indicator-color: var(--mod-combobox-focus-indicator-color, var(--spectrum-combobox-focus-indicator-color))
	--mod-textfield-background-color: var(--mod-combobox-background-color-default)
	--mod-textfield-background-color-disabled: var(--mod-combobox-background-color-disabled, var(--spectrum-combobox-background-color-disabled))
	--mod-textfield-font-family: var(--mod-combobox-font-family)
	--mod-textfield-font-weight: var(--mod-combobox-font-weight)
	--mod-textfield-text-color-default: var(--mod-combobox-font-color-default)
	--mod-textfield-text-color-hover: var(--mod-combobox-font-color-hover)
	--mod-textfield-text-color-focus: var(--mod-combobox-font-color-focus)
	--mod-textfield-text-color-focus-hover: var(--mod-combobox-font-color-focus-hover)
	--mod-textfield-text-color-keyboard-focus: var(--mod-combobox-font-color-key-focus)
	--mod-textfield-text-color-disabled: var(--mod-combobox-font-color-disabled)
	--mod-textfield-border-width: var(--mod-combobox-border-width, var(--spectrum-combobox-border-width))
	--mod-textfield-border-color: var(--mod-combobox-border-color-default, var(--spectrum-combobox-border-color-default))
	--mod-textfield-border-color-disabled: var(--mod-combobox-border-color-disabled, var(--spectrum-combobox-border-color-disabled))
	--mod-textfield-border-color-focus: var(--mod-combobox-border-color-focus, var(--spectrum-combobox-border-color-focus))
	--mod-textfield-border-color-focus-hover: var(--mod-combobox-border-color-focus-hover, var(--spectrum-combobox-border-color-focus-hover))
	--mod-textfield-border-color-hover: var(--mod-combobox-border-color-hover, var(--spectrum-combobox-border-color-hover))
	--mod-textfield-border-color-keyboard-focus: var(--mod-combobox-border-color-key-focus, var(--spectrum-combobox-border-color-key-focus))
	--mod-textfield-border-color-invalid-default: var(--mod-combobox-border-color-invalid-default, var(--spectrum-combobox-border-color-invalid-default))
	--mod-textfield-border-color-invalid-hover: var(--mod-combobox-border-color-invalid-hover, var(--spectrum-combobox-border-color-invalid-hover))
	--mod-textfield-border-color-invalid-focus: var(--mod-combobox-border-color-invalid-focus, var(--spectrum-combobox-border-color-invalid-focus))
	--mod-textfield-border-color-invalid-focus-hover: var(--mod-combobox-border-color-invalid-focus-hover, var(--spectrum-combobox-border-color-invalid-focus-hover))
	--mod-textfield-border-color-invalid-keyboard-focus: var(--mod-combobox-border-color-invalid-key-focus, var(--spectrum-combobox-border-color-invalid-key-focus))
	--mod-textfield-icon-color-invalid: var(--mod-combobox-alert-icon-color)
	--mod-picker-button-border-width: var(--mod-combobox-border-width, var(--spectrum-combobox-border-width))
	--mod-picker-button-border-color: var(--mod-combobox-border-color-default, var(--spectrum-combobox-border-color-default))
	--mod-picker-button-background-color: var(--mod-combobox-background-color-default)
	--mod-picker-button-background-color-disabled: var(--mod-combobox-background-color-disabled)
	--mod-picker-button-font-color-disabled: var(--mod-combobox-font-color-disabled)
	--mod-picker-button-border-color-disabled: var(--mod-combobox-border-color-disabled, var(--spectrum-combobox-border-color-disabled))
	--spectrum-combobox-readonly-input-background-color: var(--spectrum-gray-50)
	--spectrum-combobox-readonly-border-color-invalid-default: var(--spectrum-negative-border-color-default)
	--spectrum-combobox-readonly-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-combobox-readonly-text-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-combobox-readonly-border-color-disabled: var(--spectrum-disabled-border-color)

global css .spectrum-Combobox, .spectrum-Combobox--sizeM
	--spectrum-combobox-block-size: var(--spectrum-component-height-100)
	--spectrum-combobox-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-combobox-font-size: var(--spectrum-font-size-100)
	--spectrum-combobox-spacing-inline-icon-to-button: var(--spectrum-combo-box-visual-to-field-button-medium)
	--spectrum-combobox-block-spacing-edge-to-progress-circle: var(--spectrum-field-top-to-progress-circle-medium)
	--spectrum-combobox-block-spacing-edge-to-alert: var(--spectrum-field-top-to-alert-icon-medium)
	--spectrum-combobox-spacing-edge-to-menu: var(--spectrum-component-to-menu-medium)
	--spectrum-combobox-spacing-block-start-edge-to-text: var(--spectrum-component-top-to-text-100)
	--spectrum-combobox-spacing-block-end-edge-to-text: var(--spectrum-component-bottom-to-text-100)
	--spectrum-combobox-spacing-inline-start-edge-to-text: var(--spectrum-component-edge-to-text-100)
	--spectrum-combobox-spacing-inline-end-edge-to-text: var(--spectrum-component-edge-to-text-100)

global css .spectrum-Combobox--sizeS
	--spectrum-combobox-block-size: var(--spectrum-component-height-75)
	--spectrum-combobox-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-combobox-font-size: var(--spectrum-font-size-75)
	--spectrum-combobox-spacing-inline-icon-to-button: var(--spectrum-combo-box-visual-to-field-button-small)
	--spectrum-combobox-block-spacing-edge-to-progress-circle: var(--spectrum-field-top-to-progress-circle-small)
	--spectrum-combobox-block-spacing-edge-to-alert: var(--spectrum-field-top-to-alert-icon-small)
	--spectrum-combobox-spacing-edge-to-menu: var(--spectrum-component-to-menu-small)
	--spectrum-combobox-spacing-block-start-edge-to-text: var(--spectrum-component-top-to-text-75)
	--spectrum-combobox-spacing-block-end-edge-to-text: var(--spectrum-component-bottom-to-text-75)
	--spectrum-combobox-spacing-inline-start-edge-to-text: var(--spectrum-component-edge-to-text-75)
	--spectrum-combobox-spacing-inline-end-edge-to-text: var(--spectrum-component-edge-to-text-75)

global css .spectrum-Combobox--sizeL
	--spectrum-combobox-block-size: var(--spectrum-component-height-200)
	--spectrum-combobox-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-combobox-font-size: var(--spectrum-font-size-200)
	--spectrum-combobox-spacing-inline-icon-to-button: var(--spectrum-combo-box-visual-to-field-button-large)
	--spectrum-combobox-block-spacing-edge-to-progress-circle: var(--spectrum-field-top-to-progress-circle-large)
	--spectrum-combobox-block-spacing-edge-to-alert: var(--spectrum-field-top-to-alert-icon-large)
	--spectrum-combobox-spacing-edge-to-menu: var(--spectrum-component-to-menu-large)
	--spectrum-combobox-spacing-block-start-edge-to-text: var(--spectrum-component-top-to-text-200)
	--spectrum-combobox-spacing-block-end-edge-to-text: var(--spectrum-component-bottom-to-text-200)
	--spectrum-combobox-spacing-inline-start-edge-to-text: var(--spectrum-component-edge-to-text-200)
	--spectrum-combobox-spacing-inline-end-edge-to-text: var(--spectrum-component-edge-to-text-200)

global css .spectrum-Combobox--sizeXL
	--spectrum-combobox-block-size: var(--spectrum-component-height-300)
	--spectrum-combobox-icon-size: var(--spectrum-workflow-icon-size-300)
	--spectrum-combobox-font-size: var(--spectrum-font-size-300)
	--spectrum-combobox-spacing-inline-icon-to-button: var(--spectrum-combo-box-visual-to-field-button-extra-large)
	--spectrum-combobox-block-spacing-edge-to-progress-circle: var(--spectrum-field-top-to-progress-circle-extra-large)
	--spectrum-combobox-block-spacing-edge-to-alert: var(--spectrum-field-top-to-alert-icon-extra-large)
	--spectrum-combobox-spacing-edge-to-menu: var(--spectrum-component-to-menu-extra-large)
	--spectrum-combobox-spacing-block-start-edge-to-text: var(--spectrum-component-top-to-text-300)
	--spectrum-combobox-spacing-block-end-edge-to-text: var(--spectrum-component-bottom-to-text-300)
	--spectrum-combobox-spacing-inline-start-edge-to-text: var(--spectrum-component-edge-to-text-300)
	--spectrum-combobox-spacing-inline-end-edge-to-text: var(--spectrum-component-edge-to-text-300)

global css .spectrum-Combobox--quiet
	--spectrum-combobox-min-inline-size: calc(var(--spectrum-combo-box-quiet-minimum-width-multiplier) * var(--spectrum-combobox-block-size))
	--spectrum-combobox-spacing-inline-icon-to-button: var(--spectrum-combo-box-visual-to-field-button-quiet)
	--spectrum-combobox-spacing-inline-start-edge-to-text: var(--spectrum-field-edge-to-text-quiet)
	--spectrum-combobox-spacing-label-to-combobox: var(--spectrum-field-label-to-component-quiet-medium)
	--spectrum-combobox-button-inline-offset: calc(var(--mod-combobox-block-size, var(--spectrum-combobox-block-size)) / 2 - var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size)) / 2)
	--mod-textfield-border-color-disabled: var(--mod-combobox-border-color-disabled, initial)
	--mod-picker-button-background-color-quiet: rgb(0 0 0 / 0%)
	--mod-picker-button-border-color-quiet: rgb(0 0 0 / 0%)

global css .spectrum-Combobox--quiet.spectrum-Combobox--sizeS
	--spectrum-combobox-spacing-label-to-combobox: var(--spectrum-field-label-to-component-quiet-small)

global css .spectrum-Combobox--quiet.spectrum-Combobox--sizeM
	--spectrum-combobox-spacing-label-to-combobox: var(--spectrum-field-label-to-component-quiet-medium)

global css .spectrum-Combobox--quiet.spectrum-Combobox--sizeL
	--spectrum-combobox-spacing-label-to-combobox: var(--spectrum-field-label-to-component-quiet-large)

global css .spectrum-Combobox--quiet.spectrum-Combobox--sizeXL
	--spectrum-combobox-spacing-label-to-combobox: var(--spectrum-field-label-to-component-quiet-extra-large)

global css @media(forced-colors: active)
	.spectrum-Combobox
		--highcontrast-combobox-border-color-highlight: Highlight
		--highcontrast-combobox-border-color-invalid: Highlight
	.spectrum-Combobox .spectrum-Combobox-button.spectrum-PickerButton--quiet .spectrum-PickerButton-fill
		forced-color-adjust: none
	.spectrum-Combobox .spectrum-Combobox-button.spectrum-PickerButton--quiet .spectrum-PickerButton-icon
		color: initial

global css .spectrum-Combobox
	position: relative
	display: inline-flex
	flex-flow: row nowrap
	inline-size: var(--mod-combobox-inline-size, var(--spectrum-combobox-inline-size))
	min-inline-size: var(--mod-combobox-min-inline-size, var(--spectrum-combobox-min-inline-size))
	block-size: var(--mod-combobox-block-size, var(--spectrum-combobox-block-size))
	margin-block-start: var(--mod-combobox-spacing-label-to-combobox, var(--spectrum-combobox-spacing-label-to-combobox))
	border-radius: var(--mod-combobox-border-radius, var(--spectrum-combobox-border-radius))

global css .spectrum-Combobox .spectrum-Popover.is-open
	transform: translateY(var(--mod-combobox-spacing-edge-to-menu, var(--spectrum-combobox-spacing-edge-to-menu)))

global css .spectrum-Combobox.is-readOnly@not(.spectrum-Combobox--quiet) .spectrum-Combobox-textfield.is-keyboardFocused .spectrum-Combobox-input
	outline-offset: var(--mod-textfield-focus-indicator-gap)
	outline: var(--mod-textfield-focus-indicator-width) solid
	outline-color: var(--mod-textfield-focus-indicator-color)

global css .spectrum-Combobox.is-readOnly@not(.spectrum-Combobox--quiet) .spectrum-Combobox-input@read-only
	background-color: var(--spectrum-combobox-readonly-input-background-color)
	border-color: var(--spectrum-combobox-readonly-input-border-color)

global css .spectrum-Combobox.is-readOnly.is-invalid@not(.spectrum-Combobox--quiet) .spectrum-Combobox-input@read-only
	border-color: var(--highcontrast-textfield-border-color-invalid-default, var(--mod-textfield-border-color-invalid-default, var(--spectrum-combobox-readonly-border-color-invalid-default)))

global css .spectrum-Combobox.is-readOnly.is-disabled@not(.spectrum-Combobox--quiet) .spectrum-Combobox-input@read-only
	background-color: var(--mod-textfield-background-color-disabled, var(--spectrum-combobox-readonly-background-color-disabled))
	border-color: var(--mod-combobox-readonly-border-color-disabled, var(--spectrum-combobox-readonly-border-color-disabled, rgb(0 0 0 / 0%)))
	color: var(--highcontrast-textfield-text-color-disabled, var(--mod-textfield-text-color-disabled, var(--spectrum-combobox-readonly-text-color-disabled)))

global css .spectrum-Combobox-progress-circle
	position: absolute
	inset-inline-end: calc(var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)))
	inset-block-start: var(--mod-combobox-block-spacing-edge-to-progress-circle, var(--spectrum-combobox-block-spacing-edge-to-progress-circle))
	inset-block-end: var(--mod-combobox-block-spacing-edge-to-alert, var(--spectrum-combobox-block-spacing-edge-to-alert))

global css .spectrum-Combobox-progress-circle@dir(rtl), [dir="rtl"] .spectrum-Combobox-progress-circle
	inset-inline-end: inherit
	inset-inline-start: calc(var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)))

global css .spectrum-Combobox-button
	position: absolute
	inset-inline-end: calc(var(--mod-combobox-button-inline-offset, var(--spectrum-combobox-button-inline-offset, 0px)) * -1)

global css .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--mod-combobox-border-color-default, var(--spectrum-combobox-border-color-default))

global css .spectrum-Combobox-button.is-focused@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)@focus, .spectrum-Combobox.is-focused .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox@has(@focus) .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-highlight, var(--mod-combobox-border-color-focus, var(--spectrum-combobox-border-color-focus)))

global css .spectrum-Combobox-button.is-keyboardFocused@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)@focus-visible, .spectrum-Combobox.is-keyboardFocused .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--mod-combobox-border-color-key-focus, var(--spectrum-combobox-border-color-key-focus))

global css .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)@active, .spectrum-Combobox@has(@active) .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-highlight, var(--mod-combobox-border-color-hover, var(--spectrum-combobox-border-color-hover)))

global css .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-invalid, var(--mod-combobox-border-color-invalid-default, var(--spectrum-combobox-border-color-invalid-default)))

global css .spectrum-Combobox-button.is-invalid.is-focused@not(@disabled)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)@focus, .spectrum-Combobox.is-focused .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox@has(@focus) .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-invalid, var(--mod-combobox-border-color-invalid-focus, var(--spectrum-combobox-border-color-invalid-focus)))

global css .spectrum-Combobox-button.is-invalid.is-keyboardFocused@not(@disabled)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)@focus-visible, .spectrum-Combobox.is-keyboardFocused .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-invalid, var(--mod-combobox-border-color-invalid-key-focus, var(--spectrum-combobox-border-color-invalid-key-focus)))

global css .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)@active, .spectrum-Combobox@has(@active) .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)
	--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-invalid, var(--mod-combobox-border-color-invalid-hover, var(--spectrum-combobox-border-color-invalid-hover)))

global css .spectrum-Combobox-textfield
	inline-size: 100%

global css .spectrum-Combobox-input
	padding-block-start: calc(var(--mod-combobox-spacing-block-start-edge-to-text, var(--spectrum-combobox-spacing-block-start-edge-to-text)) - var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)))
	padding-block-end: calc(var(--mod-combobox-spacing-block-end-edge-to-text, var(--spectrum-combobox-spacing-block-end-edge-to-text)) - var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)))
	padding-inline-start: calc(var(--mod-combobox-spacing-inline-start-edge-to-text, var(--spectrum-combobox-spacing-inline-start-edge-to-text)) - var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)))
	padding-inline-end: calc(var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)) + var(--mod-combobox-spacing-inline-end-edge-to-text, var(--spectrum-combobox-spacing-inline-end-edge-to-text)) - var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)) * 2)
	backface-visibility: hidden
	line-height: var(--mod-combobox-line-height, var(--spectrum-combobox-line-height))
	font-size: var(--mod-combobox-font-size, var(--spectrum-combobox-font-size))
	font-style: var(--mod-combobox-font-style, var(--spectrum-combobox-font-style))

global css .spectrum-Combobox-input@placeholder
	--mod-textfield-text-color-default: var(--mod-combobox-font-color-placeholder)

global css .spectrum-Combobox-input@active
	--mod-textfield-background-color: var(--mod-combobox-background-color-hover)

global css .spectrum-Combobox-input@focus, .spectrum-Combobox-textfield.is-focused .spectrum-Combobox-input
	--mod-combobox-border-color-default: var(--spectrum-combobox-border-color-focus)
	--mod-textfield-background-color: var(--mod-combobox-background-color-focus)

global css @media(hover: hover)
	.spectrum-Combobox.is-readOnly@not(.spectrum-Combobox--quiet) .spectrum-Combobox-input@read-only@hover
		background-color: revert
	.spectrum-Combobox.is-readOnly.is-disabled@not(.spectrum-Combobox--quiet) .spectrum-Combobox-input@read-only@hover
		background-color: var(--mod-textfield-background-color-disabled, var(--spectrum-combobox-readonly-background-color-disabled))
	.spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)@hover, .spectrum-Combobox@hover .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)
		--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-highlight, var(--mod-combobox-border-color-hover, var(--spectrum-combobox-border-color-hover)))
	.spectrum-Combobox-button.is-focused@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)@hover, .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)@focus@hover, .spectrum-Combobox.is-focused@hover .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox@hover@has(@focus) .spectrum-Combobox-button@not(@disabled)@not(.is-invalid)@not(.spectrum-PickerButton--quiet)
		--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-highlight, var(--mod-combobox-border-color-focus-hover, var(--spectrum-combobox-border-color-focus-hover)))
	.spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)@hover, .spectrum-Combobox@hover .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)
		--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-invalid, var(--mod-combobox-border-color-invalid-hover, var(--spectrum-combobox-border-color-invalid-hover)))
	.spectrum-Combobox-button.is-invalid.is-focused@not(@disabled)@not(.spectrum-PickerButton--quiet)@hover, .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)@focus@hover, .spectrum-Combobox.is-focused@hover .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet), .spectrum-Combobox@hover@has(@focus) .spectrum-Combobox-button.is-invalid@not(@disabled)@not(.spectrum-PickerButton--quiet)
		--mod-picker-button-border-color: var(--highcontrast-combobox-border-color-invalid, var(--mod-combobox-border-color-invalid-focus-hover, var(--spectrum-combobox-border-color-invalid-focus-hover)))
	.spectrum-Combobox-input@hover, .spectrum-Combobox-textfield@hover .spectrum-Combobox-input
		--mod-textfield-background-color: var(--mod-combobox-background-color-hover)
	.spectrum-Combobox-input@focus@hover, .spectrum-Combobox-textfield.is-focused .spectrum-Combobox-input@hover
		--mod-combobox-border-color-default: var(--spectrum-combobox-border-color-focus-hover)
		--mod-textfield-background-color: var(--mod-combobox-background-color-focus-hover)

global css .spectrum-Combobox-textfield.is-keyboardFocused .spectrum-Combobox-input
	--mod-combobox-border-color-default: var(--spectrum-combobox-border-color-key-focus)
	--mod-textfield-background-color: var(--mod-combobox-background-color-key-focus)

global css .spectrum-Combobox-textfield.is-invalid .spectrum-Combobox-input, .spectrum-Combobox-textfield.is-loading .spectrum-Combobox-input
	padding-inline-end: calc( var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)) + var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size)) + var(--mod-combobox-spacing-inline-end-edge-to-text, var(--spectrum-combobox-spacing-inline-end-edge-to-text)) - var(--mod-combobox-button-inline-offset, var(--spectrum-combobox-button-inline-offset, 0px)) - var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)) * 2 )

global css .spectrum-Combobox-textfield.is-invalid .spectrum-Textfield-validationIcon
	inline-size: var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size))
	block-size: var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size))
	inset-block-start: var(--mod-combobox-block-spacing-edge-to-alert, var(--spectrum-combobox-block-spacing-edge-to-alert))
	inset-block-end: var(--mod-combobox-block-spacing-edge-to-alert, var(--spectrum-combobox-block-spacing-edge-to-alert))
	inset-inline-end: calc(var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)))

global css .spectrum-Textfield.is-disabled .spectrum-Textfield-validationIcon, .spectrum-Textfield.is-loading .spectrum-Textfield-validationIcon, .spectrum-Textfield.is-readOnly .spectrum-Textfield-validationIcon
	display: none

global css .spectrum-Combobox--quiet
	border-radius: 0

global css .spectrum-Combobox--quiet .spectrum-Combobox-textfield.is-invalid .spectrum-Textfield-validationIcon
	inset-inline-end: var(--mod-combobox-button-width, var(--spectrum-combobox-button-width))

global css .spectrum-Combobox--quiet .spectrum-Combobox-textfield.is-readOnly .spectrum-Combobox-input@read-only
	border-block-end: var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)) solid var(--mod-combobox-readonly-input-border-color, var(--spectrum-combobox-readonly-input-border-color))

global css .spectrum-Combobox--quiet .spectrum-Combobox-textfield.is-readOnly.is-invalid > .spectrum-Combobox-input@read-only
	border-color: var(--highcontrast-textfield-border-color-invalid-default, var(--mod-textfield-border-color-invalid-default, var(--spectrum-combobox-readonly-border-color-invalid-default)))

global css .spectrum-Combobox--quiet .spectrum-Combobox-textfield.is-readOnly.is-disabled .spectrum-Combobox-input@read-only
	color: var(--highcontrast-textfield-text-color-disabled, var(--mod-textfield-text-color-disabled, var(--spectrum-combobox-readonly-text-color-disabled)))
	border-color: var(--mod-textfield-border-color-disabled, var(--spectrum-combobox-readonly-border-color-disabled))

global css .spectrum-Combobox--quiet .spectrum-Combobox-input
	border-block-end-width: var(--mod-combobox-border-width, var(--spectrum-combobox-border-width))
	padding-block-start: var(--mod-combobox-spacing-block-start-edge-to-text, var(--spectrum-combobox-spacing-block-start-edge-to-text))
	padding-block-end: calc(var(--mod-combobox-spacing-block-end-edge-to-text, var(--spectrum-combobox-spacing-block-end-edge-to-text)) - var(--mod-combobox-border-width, var(--spectrum-combobox-border-width)))
	padding-inline-start: var(--mod-combobox-spacing-inline-start-edge-to-text, var(--spectrum-combobox-spacing-inline-start-edge-to-text))
	padding-inline-end: calc(var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)) + var(--mod-combobox-spacing-inline-end-edge-to-text, var(--spectrum-combobox-spacing-inline-end-edge-to-text)) - var(--mod-combobox-button-inline-offset, var(--spectrum-combobox-button-inline-offset, 0px)))

global css .spectrum-Combobox--quiet .spectrum-Combobox-textfield.is-invalid .spectrum-Combobox-input, .spectrum-Combobox--quiet .spectrum-Combobox-textfield.is-loading .spectrum-Combobox-input
	padding-inline-end: calc(var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)) + var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size)) + var(--mod-combobox-spacing-inline-end-edge-to-text, var(--spectrum-combobox-spacing-inline-end-edge-to-text)) - var(--mod-combobox-button-inline-offset, var(--spectrum-combobox-button-inline-offset, 0px)))

# ---- @spectrum-css/combobox/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-combobox-border-color-default: var(--spectrum-gray-400)
	--system-combobox-border-color-hover: var(--spectrum-gray-500)
	--system-combobox-border-color-focus: var(--spectrum-gray-900)
	--system-combobox-border-color-focus-hover: var(--spectrum-gray-800)
	--system-combobox-border-color-key-focus: var(--spectrum-gray-900)
	--system-combobox-readonly-input-border-color: var(--spectrum-gray-400)
	--system-combobox-background-color-disabled: var(--spectrum-disabled-background-color)
	--system-combobox-border-color-disabled: rgb(0 0 0 / 0%)

# ---- @spectrum-css/textfield and @spectrum-css/pickerbutton
# Not copied here any more: they come from the TextField's and the PickerButton's own styles,
# which this component imports (text-field.styles.imba, picker-button.styles.imba). This file
# carried a copy of each, the same rules twice. Their hooks are still listed for this component
# in the docs (tools/spectrum-to-imba.ts reads the line below).
# Draws with the rules of: text-field, picker-button

# ---- @spectrum-css/menu/dist/index.css

global css .spectrum-Menu
	--spectrum-menu-item-background-color-hover: rgb(var(--spectrum-gray-1000-rgb), var(--spectrum-transparent-black-200-opacity))
	--spectrum-menu-item-background-color-down: rgb(var(--spectrum-gray-1000-rgb), var(--spectrum-transparent-black-200-opacity))
	--spectrum-menu-item-background-color-key-focus: rgb(var(--spectrum-gray-1000-rgb), var(--spectrum-transparent-black-200-opacity))
	--spectrum-menu-item-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-menu-item-focus-indicator-shadow: none
	--spectrum-menu-item-focus-indicator-offset: var(--spectrum-spacing-50)
	--spectrum-menu-item-spacing-multiplier: 1
	--spectrum-menu-item-focus-indicator-outline-style: solid

global css @media(forced-colors: active)
	.spectrum-Menu
		--highcontrast-menu-item-background-color-default: ButtonFace
		--highcontrast-menu-item-color-default: ButtonText
		--highcontrast-menu-item-background-color-focus: Highlight
		--highcontrast-menu-item-color-focus: HighlightText
		--highcontrast-menu-checkmark-icon-color-default: Highlight
		--highcontrast-menu-item-color-disabled: GrayText
		--highcontrast-menu-item-focus-indicator-color: Highlight
		--highcontrast-menu-item-selected-background-color: Highlight
		--highcontrast-menu-item-selected-color: HighlightText
	.spectrum-Menu
		--highcontrast-menu-item-selected-background-color: SelectedItem
		--highcontrast-menu-item-selected-color: SelectedItemText
	.spectrum-Menu .spectrum-Menu-item
		forced-color-adjust: none
	.spectrum-Menu .spectrum-Menu-item@focus .spectrum-Menu-itemCheckbox
		--highcontrast-checkbox-highlight-color-hover: ButtonText
		--highcontrast-checkbox-highlight-color-default: ButtonText
	.spectrum-Menu .spectrum-Menu-item@focus .spectrum-Menu-itemSwitch
		--highcontrast-switch-handle-border-color-hover: ButtonText
		--highcontrast-switch-handle-border-color-selected-default: ButtonText
		--highcontrast-switch-handle-border-color-selected-hover: ButtonText
		--highcontrast-switch-background-color-selected-default: ButtonText
		--highcontrast-switch-background-color-selected-hover: ButtonText
	.spectrum-Menu .spectrum-Menu-item--drillIn.is-open
		--highcontrast-menu-item-background-color-default: var(--highcontrast-menu-item-selected-background-color)
		--highcontrast-menu-item-color-default: var(--highcontrast-menu-item-selected-color)
	.spectrum-Menu .spectrum-Menu-item--collapsible.is-open@focus-within
		box-shadow: var(--spectrum-menu-item-focus-indicator-shadow) var(--spectrum-menu-item-focus-indicator-border-width) 0 0 0 var(--spectrum-menu-item-focus-indicator-color-default)
	.spectrum-Menu .spectrum-Menu-item--collapsible.is-open.is-focused, .spectrum-Menu .spectrum-Menu-item--collapsible.is-open@active, .spectrum-Menu .spectrum-Menu-item--collapsible.is-open@focus
		--highcontrast-menu-item-color-focus: var(--highcontrast-menu-item-color-default)
	.spectrum-Menu .spectrum-Menu-item@hover .spectrum-Menu-itemCheckbox
		--highcontrast-checkbox-highlight-color-hover: ButtonText
		--highcontrast-checkbox-highlight-color-default: ButtonText
	.spectrum-Menu .spectrum-Menu-item@hover .spectrum-Menu-itemSwitch
		--highcontrast-switch-handle-border-color-hover: ButtonText
		--highcontrast-switch-handle-border-color-selected-default: ButtonText
		--highcontrast-switch-handle-border-color-selected-hover: ButtonText
		--highcontrast-switch-background-color-selected-default: ButtonText
		--highcontrast-switch-background-color-selected-hover: ButtonText
	.spectrum-Menu .spectrum-Menu-item--collapsible.is-open@hover
		box-shadow: var(--spectrum-menu-item-focus-indicator-shadow) var(--spectrum-menu-item-focus-indicator-border-width) 0 0 0 var(--spectrum-menu-item-focus-indicator-color-default)
		--highcontrast-menu-item-color-focus: var(--highcontrast-menu-item-color-default)

global css .spectrum-Menu
	--spectrum-menu-item-top-to-action: var(--spectrum-spacing-50)
	--spectrum-menu-item-top-to-checkbox: var(--spectrum-spacing-50)
	--spectrum-menu-item-label-line-height: var(--spectrum-line-height-100)
	--spectrum-menu-item-label-line-height-cjk: var(--spectrum-cjk-line-height-100)
	--spectrum-menu-item-label-to-description-spacing: var(--spectrum-menu-item-label-to-description)
	--spectrum-menu-item-focus-indicator-width: var(--mod-menu-item-focus-indicator-width, var(--spectrum-border-width-200))
	--spectrum-menu-item-focus-indicator-color: var(--spectrum-blue-800)
	--spectrum-menu-item-label-to-value-area-min-spacing: var(--spectrum-spacing-100)
	--spectrum-menu-item-label-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-menu-item-label-content-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-menu-item-label-content-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-menu-item-label-content-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-menu-item-label-icon-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-menu-item-label-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-menu-item-label-icon-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-menu-item-label-icon-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-menu-item-label-content-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-menu-item-label-icon-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-menu-item-description-line-height: var(--spectrum-line-height-100)
	--spectrum-menu-item-description-line-height-cjk: var(--spectrum-cjk-line-height-100)
	--spectrum-menu-item-description-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-menu-item-description-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-menu-item-description-color-down: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-menu-item-description-color-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-menu-item-description-color-disabled: var(--spectrum-disabled-content-color)
	--spectrum-menu-section-header-line-height: var(--spectrum-line-height-100)
	--spectrum-menu-section-header-line-height-cjk: var(--spectrum-cjk-line-height-100)
	--spectrum-menu-section-header-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-menu-section-header-color: var(--spectrum-gray-900)
	--spectrum-menu-collapsible-icon-color: var(--spectrum-gray-900)
	--spectrum-menu-checkmark-icon-color-default: var(--spectrum-accent-color-900)
	--spectrum-menu-checkmark-icon-color-hover: var(--spectrum-accent-color-1000)
	--spectrum-menu-checkmark-icon-color-down: var(--spectrum-accent-color-1100)
	--spectrum-menu-checkmark-icon-color-focus: var(--spectrum-accent-color-1000)
	--spectrum-menu-drillin-icon-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-menu-drillin-icon-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-menu-drillin-icon-color-down: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-menu-drillin-icon-color-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-menu-item-value-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-menu-item-value-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-menu-item-value-color-down: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-menu-item-value-color-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-menu-checkmark-display-hidden: none
	--spectrum-menu-checkmark-display-shown: block
	--spectrum-menu-checkmark-display: var(--spectrum-menu-checkmark-display-shown)
	--spectrum-menu-item-min-height: var(--spectrum-component-height-100)
	--spectrum-menu-item-icon-height: var(--spectrum-workflow-icon-size-100)
	--spectrum-menu-item-icon-width: var(--spectrum-workflow-icon-size-100)
	--spectrum-menu-item-label-font-size: var(--spectrum-font-size-100)
	--spectrum-menu-item-label-text-to-visual: var(--spectrum-text-to-visual-100)
	--spectrum-menu-item-label-inline-edge-to-content: var(--spectrum-component-edge-to-text-100)
	--spectrum-menu-item-top-edge-to-text: var(--spectrum-component-top-to-text-100)
	--spectrum-menu-item-bottom-edge-to-text: var(--spectrum-component-bottom-to-text-100)
	--spectrum-menu-item-text-to-control: var(--spectrum-text-to-control-100)
	--spectrum-menu-item-description-font-size: var(--spectrum-font-size-75)
	--spectrum-menu-section-header-font-size: var(--spectrum-font-size-100)
	--spectrum-menu-section-header-min-width: var(--spectrum-component-height-100)
	--spectrum-menu-item-selectable-edge-to-text-not-selected: var(--spectrum-menu-item-selectable-edge-to-text-not-selected-medium)
	--spectrum-menu-item-checkmark-height: var(--spectrum-menu-item-checkmark-height-medium)
	--spectrum-menu-item-checkmark-width: var(--spectrum-menu-item-checkmark-width-medium)
	--spectrum-menu-item-top-to-checkmark: var(--spectrum-menu-item-top-to-selected-icon-medium)
	--spectrum-menu-back-icon-margin: var(--spectrum-navigational-indicator-top-to-back-icon-medium)
	--spectrum-menu-item-collapsible-no-icon-submenu-item-padding-x-start: calc(var(--spectrum-menu-item-label-inline-edge-to-content) + var(--spectrum-menu-item-checkmark-width) + var(--spectrum-menu-item-label-text-to-visual) + var(--spectrum-menu-item-focus-indicator-width))
	--spectrum-menu-item-focus-indicator-color-default: var(--highcontrast-menu-item-focus-indicator-color, var(--mod-menu-item-focus-indicator-color, var(--spectrum-menu-item-focus-indicator-color)))
	--spectrum-menu-item-focus-indicator-border-width: calc(var(--spectrum-menu-item-focus-indicator-width) * var(--spectrum-menu-item-focus-indicator-direction-scalar, 1))

global css .spectrum-Menu.spectrum-Menu--sizeS
	--spectrum-menu-item-min-height: var(--spectrum-component-height-75)
	--spectrum-menu-item-icon-height: var(--spectrum-workflow-icon-size-75)
	--spectrum-menu-item-icon-width: var(--spectrum-workflow-icon-size-75)
	--spectrum-menu-item-label-font-size: var(--spectrum-font-size-75)
	--spectrum-menu-item-label-text-to-visual: var(--spectrum-text-to-visual-75)
	--spectrum-menu-item-label-inline-edge-to-content: var(--spectrum-component-edge-to-text-75)
	--spectrum-menu-item-top-edge-to-text: var(--spectrum-component-top-to-text-75)
	--spectrum-menu-item-bottom-edge-to-text: var(--spectrum-component-bottom-to-text-75)
	--spectrum-menu-item-text-to-control: var(--spectrum-text-to-control-75)
	--spectrum-menu-item-description-font-size: var(--spectrum-font-size-50)
	--spectrum-menu-section-header-font-size: var(--spectrum-font-size-75)
	--spectrum-menu-section-header-min-width: var(--spectrum-component-height-75)
	--spectrum-menu-item-selectable-edge-to-text-not-selected: var(--spectrum-menu-item-selectable-edge-to-text-not-selected-small)
	--spectrum-menu-item-checkmark-height: var(--spectrum-menu-item-checkmark-height-small)
	--spectrum-menu-item-checkmark-width: var(--spectrum-menu-item-checkmark-width-small)
	--spectrum-menu-item-top-to-checkmark: var(--spectrum-menu-item-top-to-selected-icon-small)
	--spectrum-menu-back-icon-margin: var(--spectrum-navigational-indicator-top-to-back-icon-small)

global css .spectrum-Menu.spectrum-Menu--sizeL
	--spectrum-menu-item-min-height: var(--spectrum-component-height-200)
	--spectrum-menu-item-icon-height: var(--spectrum-workflow-icon-size-200)
	--spectrum-menu-item-icon-width: var(--spectrum-workflow-icon-size-200)
	--spectrum-menu-item-label-font-size: var(--spectrum-font-size-200)
	--spectrum-menu-item-label-text-to-visual: var(--spectrum-text-to-visual-200)
	--spectrum-menu-item-label-inline-edge-to-content: var(--spectrum-component-edge-to-text-200)
	--spectrum-menu-item-top-edge-to-text: var(--spectrum-component-top-to-text-200)
	--spectrum-menu-item-bottom-edge-to-text: var(--spectrum-component-bottom-to-text-200)
	--spectrum-menu-item-text-to-control: var(--spectrum-text-to-control-200)
	--spectrum-menu-item-description-font-size: var(--spectrum-font-size-100)
	--spectrum-menu-section-header-font-size: var(--spectrum-font-size-200)
	--spectrum-menu-section-header-min-width: var(--spectrum-component-height-200)
	--spectrum-menu-item-selectable-edge-to-text-not-selected: var(--spectrum-menu-item-selectable-edge-to-text-not-selected-large)
	--spectrum-menu-item-checkmark-height: var(--spectrum-menu-item-checkmark-height-large)
	--spectrum-menu-item-checkmark-width: var(--spectrum-menu-item-checkmark-width-large)
	--spectrum-menu-item-top-to-checkmark: var(--spectrum-menu-item-top-to-selected-icon-large)
	--spectrum-menu-back-icon-margin: var(--spectrum-navigational-indicator-top-to-back-icon-large)

global css .spectrum-Menu.spectrum-Menu--sizeXL
	--spectrum-menu-item-min-height: var(--spectrum-component-height-300)
	--spectrum-menu-item-icon-height: var(--spectrum-workflow-icon-size-300)
	--spectrum-menu-item-icon-width: var(--spectrum-workflow-icon-size-300)
	--spectrum-menu-item-label-font-size: var(--spectrum-font-size-300)
	--spectrum-menu-item-label-text-to-visual: var(--spectrum-text-to-visual-300)
	--spectrum-menu-item-label-inline-edge-to-content: var(--spectrum-component-edge-to-text-300)
	--spectrum-menu-item-top-edge-to-text: var(--spectrum-component-top-to-text-300)
	--spectrum-menu-item-bottom-edge-to-text: var(--spectrum-component-bottom-to-text-300)
	--spectrum-menu-item-text-to-control: var(--spectrum-text-to-control-300)
	--spectrum-menu-item-description-font-size: var(--spectrum-font-size-200)
	--spectrum-menu-section-header-font-size: var(--spectrum-font-size-300)
	--spectrum-menu-section-header-min-width: var(--spectrum-component-height-300)
	--spectrum-menu-item-selectable-edge-to-text-not-selected: var(--spectrum-menu-item-selectable-edge-to-text-not-selected-extra-large)
	--spectrum-menu-item-checkmark-height: var(--spectrum-menu-item-checkmark-height-extra-large)
	--spectrum-menu-item-checkmark-width: var(--spectrum-menu-item-checkmark-width-extra-large)
	--spectrum-menu-item-top-to-checkmark: var(--spectrum-menu-item-top-to-selected-icon-extra-large)
	--spectrum-menu-back-icon-margin: var(--spectrum-navigational-indicator-top-to-back-icon-extra-large)

global css .spectrum-Menu@dir(rtl), [dir="rtl"] .spectrum-Menu
	--spectrum-menu-item-focus-indicator-direction-scalar: -1

global css .spectrum-Menu
	display: inline-block
	inline-size: var(--mod-menu-inline-size, auto)
	box-sizing: border-box
	margin: 0
	padding: 0
	list-style-type: none
	overflow: auto

global css .spectrum-Menu@lang(ja), .spectrum-Menu@lang(ko), .spectrum-Menu@lang(zh)
	--spectrum-menu-item-label-line-height: var(--mod-menu-item-label-line-height-cjk, var(--spectrum-menu-item-label-line-height-cjk))
	--spectrum-menu-item-description-line-height: var(--mod-menu-item-description-line-height-cjk, var(--spectrum-menu-item-description-line-height-cjk))
	--spectrum-menu-section-header-line-height: var(--mod-menu-section-header-line-height-cjk, var(--spectrum-menu-section-header-line-height-cjk))

global css .spectrum-Menu.is-selectable .spectrum-Menu-item
	--spectrum-menu-checkmark-display: var(--spectrum-menu-checkmark-display-hidden)
	padding-inline-start: var(--mod-menu-item-selectable-edge-to-text-not-selected, var(--spectrum-menu-item-selectable-edge-to-text-not-selected))

global css .spectrum-Menu.is-selectable .spectrum-Menu-item.is-selected
	--spectrum-menu-checkmark-display: var(--spectrum-menu-checkmark-display-shown)
	padding-inline-start: var(--mod-menu-item-label-inline-edge-to-content, var(--spectrum-menu-item-label-inline-edge-to-content))

global css .spectrum-Menu.is-selectableMultiple .spectrum-Menu-item
	align-items: start

global css .spectrum-Menu.is-selectableMultiple .spectrum-Menu-itemCheckbox
	grid-area: checkmarkArea

global css .spectrum-Menu .spectrum-Menu-divider
	--spectrum-menu-divider-thickness: var(--spectrum-divider-thickness-medium)
	overflow: visible
	inline-size: auto
	margin-block: var(--mod-menu-section-divider-margin-block, max(0px, (var(--spectrum-menu-item-section-divider-height) - var(--spectrum-menu-divider-thickness)) / 2))
	margin-inline: var(--mod-menu-item-label-inline-edge-to-content, var(--spectrum-menu-item-label-inline-edge-to-content))

global css .spectrum-Menu .spectrum-Menu-divider.spectrum-Divider--sizeS
	--spectrum-menu-divider-thickness: var(--spectrum-divider-thickness-small)

global css .spectrum-Menu .spectrum-Menu-itemIcon
	fill: var(--highcontrast-menu-item-color-default, var(--mod-menu-item-label-icon-color-default, var(--spectrum-menu-item-label-icon-color-default)))
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-item-label-icon-color-default, var(--spectrum-menu-item-label-icon-color-default)))
	grid-area: iconArea
	align-self: start

global css .spectrum-Menu .spectrum-Menu-checkmark
	display: var(--mod-menu-checkmark-display, var(--spectrum-menu-checkmark-display))
	block-size: var(--mod-menu-item-checkmark-height, var(--spectrum-menu-item-checkmark-height))
	inline-size: var(--mod-menu-item-checkmark-width, var(--spectrum-menu-item-checkmark-width))
	fill: var(--highcontrast-menu-checkmark-icon-color-default, var(--mod-menu-checkmark-icon-color-default, var(--spectrum-menu-checkmark-icon-color-default)))
	color: var(--highcontrast-menu-checkmark-icon-color-default, var(--mod-menu-checkmark-icon-color-default, var(--spectrum-menu-checkmark-icon-color-default)))
	opacity: 1
	margin-block-start: calc(var(--mod-menu-item-top-to-checkmark, var(--spectrum-menu-item-top-to-checkmark)) - var(--mod-menu-item-top-edge-to-text, var(--spectrum-menu-item-top-edge-to-text)))
	grid-area: checkmarkArea
	align-self: start

global css .spectrum-Menu .spectrum-Menu-checkmark, .spectrum-Menu .spectrum-Menu-chevron
	margin-inline-end: var(--mod-menu-item-text-to-control, var(--spectrum-menu-item-text-to-control))

global css .spectrum-Menu .spectrum-Menu-chevron
	block-size: var(--spectrum-menu-item-checkmark-height)
	inline-size: var(--spectrum-menu-item-checkmark-width)
	grid-area: chevronArea
	align-self: center

global css .spectrum-Menu .spectrum-Menu-chevron@dir(rtl), [dir="rtl"] .spectrum-Menu .spectrum-Menu-chevron
	transform: rotate(-180deg)

global css .spectrum-Menu .spectrum-Menu-backIcon
	margin-block: var(--mod-menu-back-icon-margin-block, var(--spectrum-menu-back-icon-margin))
	margin-inline: var(--mod-menu-back-icon-margin-inline, var(--spectrum-menu-back-icon-margin))
	fill: var(--highcontrast-menu-item-color-default, var(--mod-menu-back-icon-color-default, var(--spectrum-menu-section-header-color)))
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-back-icon-color-default, var(--spectrum-menu-section-header-color)))

global css .spectrum-Menu .spectrum-Menu-itemIcon--workflowIcon
	margin-inline-end: var(--mod-menu-item-label-text-to-visual, var(--spectrum-menu-item-label-text-to-visual))

global css .spectrum-Menu .spectrum-Menu-itemIcon@not(.spectrum-Menu-chevron)@not(.spectrum-Menu-checkmark)
	block-size: var(--mod-menu-item-icon-height, var(--spectrum-menu-item-icon-height))
	inline-size: var(--mod-menu-item-icon-width, var(--spectrum-menu-item-icon-width))

global css .spectrum-Menu li@not(.spectrum-Menu-item)@not(.spectrum-Menu-divider)
	display: block
	position: relative
	box-sizing: border-box
	margin: 0
	padding: 0

global css .spectrum-Menu-item
	cursor: pointer
	position: relative
	align-items: center
	border-radius: var(--spectrum-menu-item-corner-radius)
	box-sizing: border-box
	background-color: var(--highcontrast-menu-item-background-color-default, var(--mod-menu-item-background-color-default, var(--spectrum-menu-item-background-color-default)))
	line-height: var(--mod-menu-item-label-line-height, var(--spectrum-menu-item-label-line-height))
	min-block-size: var(--mod-menu-item-min-height, var(--spectrum-menu-item-min-height))
	padding-block-start: var(--mod-menu-item-top-edge-to-text, var(--spectrum-menu-item-top-edge-to-text))
	padding-block-end: var(--mod-menu-item-bottom-edge-to-text, var(--spectrum-menu-item-bottom-edge-to-text))
	padding-inline: var(--mod-menu-item-label-inline-edge-to-content, var(--spectrum-menu-item-label-inline-edge-to-content))
	margin: calc((var(--spectrum-menu-item-focus-indicator-offset) + var(--spectrum-menu-item-focus-indicator-width)) * var(--spectrum-menu-item-spacing-multiplier))
	-webkit-text-decoration: none
	text-decoration: none
	display: grid
	grid-template-areas: ". chevronAreaCollapsible . headingIconArea sectionHeadingArea . . . " "selectedArea chevronAreaCollapsible checkmarkArea iconArea labelArea valueArea actionsArea chevronAreaDrillIn" ". . . . descriptionArea . . . " ". . . . submenuArea . . . "
	grid-template-columns: auto auto auto auto 1fr auto auto auto
	grid-template-rows: 1fr auto

global css .spectrum-Menu-item .spectrum-Menu-itemCheckbox
	--mod-checkbox-top-to-text: 0
	--mod-checkbox-text-to-control: 0
	min-block-size: 0

global css .spectrum-Menu-item .spectrum-Menu-itemCheckbox .spectrum-Checkbox-box
	margin-inline-end: var(--mod-menu-item-text-to-control, var(--spectrum-menu-item-text-to-control))
	margin-block-start: var(--mod-menu-item-top-to-checkbox, var(--spectrum-menu-item-top-to-checkbox))
	margin-block-end: 0

global css .spectrum-Menu-item .spectrum-Menu-itemSwitch
	min-block-size: 0

global css .spectrum-Menu-item .spectrum-Menu-itemSwitch .spectrum-Switch-switch
	margin-block-start: var(--mod-menu-item-top-to-action, var(--spectrum-menu-item-top-to-action))
	margin-block-end: 0

global css .spectrum-Menu-item .spectrum-Menu-item
	display: grid
	grid-template-areas: "submenuItemLabelArea submenuItemValueArea"
	grid-template-columns: auto auto
	grid-template-rows: 1fr auto

global css .spectrum-Menu-item .spectrum-Menu-item .spectrum-Menu-itemLabel
	grid-area: submenuItemLabelArea

global css .spectrum-Menu-item .spectrum-Menu-item .spectrum-Menu-itemValue
	grid-area: submenuItemValueArea

global css .spectrum-Menu-item.is-focused, .spectrum-Menu-item@focus
	background-color: var(--highcontrast-menu-item-background-color-focus, var(--mod-menu-item-background-color-key-focus, var(--spectrum-menu-item-background-color-key-focus)))
	outline: none

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-itemLabel, .spectrum-Menu-item@focus > .spectrum-Menu-itemLabel
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-content-color-focus, var(--spectrum-menu-item-label-content-color-focus)))

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-sectionHeading, .spectrum-Menu-item@focus > .spectrum-Menu-sectionHeading
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-section-header-color, var(--spectrum-menu-section-header-color)))

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-itemDescription, .spectrum-Menu-item@focus > .spectrum-Menu-itemDescription
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-description-color-focus, var(--spectrum-menu-item-description-color-focus)))

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-itemValue, .spectrum-Menu-item@focus > .spectrum-Menu-itemValue
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-value-color-focus, var(--spectrum-menu-item-value-color-focus)))

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-itemIcon@not(.spectrum-Menu-chevron)@not(.spectrum-Menu-checkmark), .spectrum-Menu-item@focus > .spectrum-Menu-itemIcon@not(.spectrum-Menu-chevron)@not(.spectrum-Menu-checkmark)
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-focus, var(--spectrum-menu-item-label-icon-color-focus)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-focus, var(--spectrum-menu-item-label-icon-color-focus)))

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-chevron, .spectrum-Menu-item@focus > .spectrum-Menu-chevron
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-collapsible-icon-color, var(--spectrum-menu-collapsible-icon-color)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-collapsible-icon-color, var(--spectrum-menu-collapsible-icon-color)))

global css .spectrum-Menu-item.is-focused > .spectrum-Menu-checkmark, .spectrum-Menu-item@focus > .spectrum-Menu-checkmark
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-checkmark-icon-color-focus, var(--spectrum-menu-checkmark-icon-color-focus)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-checkmark-icon-color-focus, var(--spectrum-menu-checkmark-icon-color-focus)))

global css .spectrum-Menu-item@active
	background-color: var(--highcontrast-menu-item-background-color-focus, var(--mod-menu-item-background-color-down, var(--spectrum-menu-item-background-color-down)))

global css .spectrum-Menu-item@active > .spectrum-Menu-itemLabel
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-content-color-down, var(--spectrum-menu-item-label-content-color-down)))

global css .spectrum-Menu-item@active > .spectrum-Menu-sectionHeading
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-section-header-color, var(--spectrum-menu-section-header-color)))

global css .spectrum-Menu-item@active > .spectrum-Menu-itemDescription
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-description-color-down, var(--spectrum-menu-item-description-color-down)))

global css .spectrum-Menu-item@active > .spectrum-Menu-itemValue
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-value-color-down, var(--spectrum-menu-item-value-color-down)))

global css .spectrum-Menu-item@active > .spectrum-Menu-itemIcon@not(.spectrum-Menu-chevron)@not(.spectrum-Menu-checkmark)
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-down, var(--spectrum-menu-item-label-icon-color-down)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-down, var(--spectrum-menu-item-label-icon-color-down)))

global css .spectrum-Menu-item@active > .spectrum-Menu-chevron
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-collapsible-icon-color, var(--spectrum-menu-collapsible-icon-color)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-collapsible-icon-color, var(--spectrum-menu-collapsible-icon-color)))

global css .spectrum-Menu-item@active > .spectrum-Menu-checkmark
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-checkmark-icon-color-down, var(--spectrum-menu-checkmark-icon-color-down)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-checkmark-icon-color-down, var(--spectrum-menu-checkmark-icon-color-down)))

global css .spectrum-Menu-item.is-disabled, .spectrum-Menu-item[aria-disabled="true"]
	background-color: initial

global css .spectrum-Menu-item.is-disabled .spectrum-Menu-itemLabel, .spectrum-Menu-item.is-disabled .spectrum-Menu-itemValue, .spectrum-Menu-item.is-disabled .spectrum-Menu-sectionHeading, .spectrum-Menu-item[aria-disabled="true"] .spectrum-Menu-itemLabel, .spectrum-Menu-item[aria-disabled="true"] .spectrum-Menu-itemValue, .spectrum-Menu-item[aria-disabled="true"] .spectrum-Menu-sectionHeading
	color: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-label-content-color-disabled, var(--spectrum-menu-item-label-content-color-disabled)))

global css .spectrum-Menu-item.is-disabled .spectrum-Menu-itemDescription, .spectrum-Menu-item[aria-disabled="true"] .spectrum-Menu-itemDescription
	color: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-description-color-disabled, var(--spectrum-menu-item-description-color-disabled)))

global css .spectrum-Menu-item.is-disabled .spectrum-Menu-itemIcon, .spectrum-Menu-item[aria-disabled="true"] .spectrum-Menu-itemIcon
	color: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-label-icon-color-disabled, var(--spectrum-menu-item-label-icon-color-disabled)))
	fill: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-label-icon-color-disabled, var(--spectrum-menu-item-label-icon-color-disabled)))

global css .spectrum-Menu-back@focus-visible, .spectrum-Menu-item@focus-visible
	box-shadow: var(--spectrum-menu-item-focus-indicator-shadow) var(--spectrum-menu-item-focus-indicator-border-width) 0 0 0 var(--spectrum-menu-item-focus-indicator-color-default)
	outline: var(--spectrum-menu-item-focus-indicator-width) var(--spectrum-menu-item-focus-indicator-outline-style) var(--spectrum-menu-item-focus-indicator-color-default)
	outline-offset: var(--spectrum-menu-item-focus-indicator-offset)
	border-radius: var(--spectrum-menu-item-corner-radius)

global css .spectrum-Menu-itemSelection
	grid-area: selectedArea

global css .spectrum-Menu-itemLabel
	--mod-switch-control-label-spacing: 0
	--mod-switch-spacing-top-to-label: 0
	grid-area: labelArea
	font-size: var(--mod-menu-item-label-font-size, var(--spectrum-menu-item-label-font-size))
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-item-label-content-color-default, var(--spectrum-menu-item-label-content-color-default)))
	hyphens: auto
	overflow-wrap: break-word

global css .spectrum-Menu-itemValue
	grid-area: valueArea
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-item-value-color-default, var(--spectrum-menu-item-value-color-default)))
	font-size: var(--mod-menu-item-label-font-size, var(--spectrum-menu-item-label-font-size))
	justify-self: end

global css .spectrum-Menu-itemActions, .spectrum-Menu-itemValue
	align-self: start
	margin-inline-start: var(--mod-menu-item-label-to-value-area-min-spacing, var(--spectrum-menu-item-label-to-value-area-min-spacing))

global css .spectrum-Menu-itemActions
	grid-area: actionsArea

global css .spectrum-Menu-sectionHeading
	grid-area: sectionHeadingArea
	grid-column: 1/-1
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-section-header-color, var(--spectrum-menu-section-header-color)))
	display: block
	font-size: var(--mod-menu-section-header-font-size, var(--spectrum-menu-section-header-font-size))
	font-weight: var(--mod-menu-section-header-font-weight, var(--spectrum-menu-section-header-font-weight))
	line-height: var(--mod-menu-section-header-line-height, var(--spectrum-menu-section-header-line-height))
	min-inline-size: var(--mod-menu-section-header-min-width, var(--spectrum-menu-section-header-min-width))
	padding-block-start: var(--mod-menu-section-header-top-edge-to-text, var(--mod-menu-item-top-edge-to-text, var(--spectrum-menu-item-top-edge-to-text)))
	padding-block-end: var(--mod-menu-section-header-bottom-edge-to-text, var(--mod-menu-item-bottom-edge-to-text, var(--spectrum-menu-item-bottom-edge-to-text)))
	padding-inline: var(--mod-menu-item-label-inline-edge-to-content, var(--spectrum-menu-item-label-inline-edge-to-content))

global css .spectrum-Menu-itemDescription
	grid-area: descriptionArea
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-item-description-color-default, var(--spectrum-menu-item-description-color-default)))
	font-size: var(--mod-menu-item-description-font-size, var(--spectrum-menu-item-description-font-size))
	hyphens: auto
	overflow-wrap: break-word
	margin-block-start: var(--mod-menu-item-label-to-description-spacing, var(--spectrum-menu-item-label-to-description-spacing))
	line-height: var(--mod-menu-item-description-line-height, var(--spectrum-menu-item-description-line-height))

global css .spectrum-Menu-itemLabel--truncate
	text-overflow: ellipsis
	white-space: nowrap
	overflow: hidden

global css .spectrum-Menu-item--collapsible .spectrum-Menu-sectionHeading
	grid-column: 5/-1
	padding-inline: 0

global css .spectrum-Menu-item--collapsible.is-open
	padding-block-end: 0

global css .spectrum-Menu-item--collapsible.is-open .spectrum-Menu-chevron
	transform: rotate(90deg)

global css .spectrum-Menu-item--collapsible.is-open.is-focused, .spectrum-Menu-item--collapsible.is-open@active, .spectrum-Menu-item--collapsible.is-open@focus
	background-color: var(--highcontrast-menu-item-background-color-default, var(--mod-menu-item-background-color-default, var(--spectrum-menu-item-background-color-default)))

global css .spectrum-Menu-item--collapsible .spectrum-Menu-itemIcon
	grid-area: headingIconArea

global css .spectrum-Menu-item--collapsible > .spectrum-Menu-itemIcon
	padding-block-start: var(--mod-menu-section-header-top-edge-to-text, var(--mod-menu-item-top-edge-to-text, var(--spectrum-menu-item-top-edge-to-text)))
	padding-block-end: var(--mod-menu-section-header-bottom-edge-to-text, var(--mod-menu-item-bottom-edge-to-text, var(--spectrum-menu-item-bottom-edge-to-text)))

global css .spectrum-Menu-item--collapsible .spectrum-Menu-chevron
	grid-area: chevronAreaCollapsible

global css .spectrum-Menu-item--collapsible .spectrum-Menu
	display: none
	margin-inline: calc(var(--mod-menu-item-label-inline-edge-to-content, var(--spectrum-menu-item-label-inline-edge-to-content)) * -1)

global css .spectrum-Menu-item--collapsible .spectrum-Menu.is-open
	display: block

global css .spectrum-Menu-item--collapsible .spectrum-Menu .spectrum-Menu-item
	padding-inline-start: var(--mod-menu-item-collapsible-no-icon-submenu-item-padding-x-start, var(--spectrum-menu-item-collapsible-no-icon-submenu-item-padding-x-start))

global css .spectrum-Menu-item .spectrum-Menu, .spectrum-Menu-item--collapsible .spectrum-Menu
	grid-area: submenuArea
	grid-column: 1/-1

global css .spectrum-Menu-item--drillIn .spectrum-Menu-chevron
	grid-area: chevronAreaDrillIn
	fill: var(--highcontrast-menu-item-color-default, var(--mod-menu-drillin-icon-color-default, var(--spectrum-menu-drillin-icon-color-default)))
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-drillin-icon-color-default, var(--spectrum-menu-drillin-icon-color-default)))
	margin-inline-start: var(--mod-menu-item-label-to-value-area-min-spacing, var(--spectrum-menu-item-label-to-value-area-min-spacing))
	margin-inline-end: 0

global css .spectrum-Menu-item--drillIn.is-open
	--spectrum-menu-item-background-color-default: var(--highcontrast-menu-item-selected-background-color, var(--mod-menu-item-background-color-hover, var(--spectrum-menu-item-background-color-hover)))

global css .spectrum-Menu-item--drillIn.is-open .spectrum-Menu-itemIcon@not(.spectrum-Menu-chevron)@not(.spectrum-Menu-checkmark)
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-hover, var(--spectrum-menu-item-label-icon-color-hover)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-hover, var(--spectrum-menu-item-label-icon-color-hover)))

global css .spectrum-Menu-item--drillIn.is-open .spectrum-Menu-chevron
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-hover, var(--spectrum-menu-drillin-icon-color-hover)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-hover, var(--spectrum-menu-drillin-icon-color-hover)))

global css .spectrum-Menu-item--drillIn.is-open .spectrum-Menu-checkmark
	fill: var(--highcontrast-menu-checkmark-icon-color-default, var(--mod-menu-checkmark-icon-color-hover, var(--spectrum-menu-checkmark-icon-color-hover)))
	color: var(--highcontrast-menu-checkmark-icon-color-default, var(--mod-menu-checkmark-icon-color-hover, var(--spectrum-menu-checkmark-icon-color-hover)))

global css @media(hover: hover)
	.spectrum-Menu-item@hover
		background-color: var(--highcontrast-menu-item-background-color-focus, var(--mod-menu-item-background-color-hover, var(--spectrum-menu-item-background-color-hover)))
	.spectrum-Menu-item@hover > .spectrum-Menu-itemLabel
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-content-color-hover, var(--spectrum-menu-item-label-content-color-hover)))
	.spectrum-Menu-item@hover > .spectrum-Menu-sectionHeading
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-section-header-color, var(--spectrum-menu-section-header-color)))
	.spectrum-Menu-item@hover > .spectrum-Menu-itemDescription
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-description-color-hover, var(--spectrum-menu-item-description-color-hover)))
	.spectrum-Menu-item@hover > .spectrum-Menu-itemValue
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-value-color-hover, var(--spectrum-menu-item-value-color-hover)))
	.spectrum-Menu-item@hover > .spectrum-Menu-itemIcon@not(.spectrum-Menu-chevron)@not(.spectrum-Menu-checkmark)
		fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-hover, var(--spectrum-menu-item-label-icon-color-hover)))
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-item-label-icon-color-hover, var(--spectrum-menu-item-label-icon-color-hover)))
	.spectrum-Menu-item@hover > .spectrum-Menu-chevron
		fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-collapsible-icon-color, var(--spectrum-menu-collapsible-icon-color)))
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-collapsible-icon-color, var(--spectrum-menu-collapsible-icon-color)))
	.spectrum-Menu-item@hover > .spectrum-Menu-checkmark
		fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-checkmark-icon-color-hover, var(--spectrum-menu-checkmark-icon-color-hover)))
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-checkmark-icon-color-hover, var(--spectrum-menu-checkmark-icon-color-hover)))
	.spectrum-Menu-item.is-disabled@hover, .spectrum-Menu-item[aria-disabled="true"]@hover
		cursor: default
		background-color: initial
	.spectrum-Menu-item.is-disabled@hover .spectrum-Menu-itemLabel, .spectrum-Menu-item.is-disabled@hover .spectrum-Menu-itemValue, .spectrum-Menu-item.is-disabled@hover .spectrum-Menu-sectionHeading, .spectrum-Menu-item[aria-disabled="true"]@hover .spectrum-Menu-itemLabel, .spectrum-Menu-item[aria-disabled="true"]@hover .spectrum-Menu-itemValue, .spectrum-Menu-item[aria-disabled="true"]@hover .spectrum-Menu-sectionHeading
		color: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-label-content-color-disabled, var(--spectrum-menu-item-label-content-color-disabled)))
	.spectrum-Menu-item.is-disabled@hover .spectrum-Menu-itemDescription, .spectrum-Menu-item[aria-disabled="true"]@hover .spectrum-Menu-itemDescription
		color: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-description-color-disabled, var(--spectrum-menu-item-description-color-disabled)))
	.spectrum-Menu-item.is-disabled@hover .spectrum-Menu-itemIcon, .spectrum-Menu-item[aria-disabled="true"]@hover .spectrum-Menu-itemIcon
		color: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-label-icon-color-disabled, var(--spectrum-menu-item-label-icon-color-disabled)))
		fill: var(--highcontrast-menu-item-color-disabled, var(--mod-menu-item-label-icon-color-disabled, var(--spectrum-menu-item-label-icon-color-disabled)))
	.spectrum-Menu-item--collapsible.is-open@hover
		background-color: var(--highcontrast-menu-item-background-color-default, var(--mod-menu-item-background-color-default, var(--spectrum-menu-item-background-color-default)))
	.spectrum-Menu-item--drillIn@hover .spectrum-Menu-chevron
		fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-hover, var(--spectrum-menu-drillin-icon-color-hover)))
		color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-hover, var(--spectrum-menu-drillin-icon-color-hover)))

global css .spectrum-Menu-item--drillIn.is-focused .spectrum-Menu-chevron, .spectrum-Menu-item--drillIn@focus .spectrum-Menu-chevron
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-focus, var(--spectrum-menu-drillin-icon-color-focus)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-focus, var(--spectrum-menu-drillin-icon-color-focus)))

global css .spectrum-Menu-item--drillIn@active .spectrum-Menu-chevron
	fill: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-down, var(--spectrum-menu-drillin-icon-color-down)))
	color: var(--highcontrast-menu-item-color-focus, var(--mod-menu-drillin-icon-color-down, var(--spectrum-menu-drillin-icon-color-down)))

global css .spectrum-Menu-back
	display: flex
	flex-flow: row wrap
	align-items: center
	padding-inline: var(--mod-menu-back-padding-inline-start, 0) var(--mod-menu-back-padding-inline-end, var(--spectrum-menu-item-label-inline-edge-to-content))
	padding-block: var(--mod-menu-back-padding-block-start, 0) var(--mod-menu-back-padding-block-end, 0)

global css .spectrum-Menu-back .spectrum-Menu-sectionHeading
	padding: 0

global css .spectrum-Menu-backButton
	padding: 0
	margin: 0
	background: rgb(0 0 0 / 0%)
	border: 0
	display: inline-flex
	cursor: pointer

global css .spectrum-Menu-backButton@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: calc((var(--spectrum-focus-indicator-thickness) + 1px) * -1)

global css .spectrum-Menu-backHeading
	display: block
	color: var(--highcontrast-menu-item-color-default, var(--mod-menu-back-heading-color, var(--spectrum-menu-section-header-color)))
	font-size: var(--mod-menu-section-header-font-size, var(--spectrum-menu-section-header-font-size))
	font-weight: var(--mod-menu-section-header-font-weight, var(--spectrum-menu-section-header-font-weight))
	line-height: var(--mod-menu-section-header-line-height, var(--spectrum-menu-section-header-line-height))

# ---- @spectrum-css/menu/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-menu-item-background-color-hover: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-transparent-black-200-opacity))
	--system-menu-item-background-color-down: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-transparent-black-200-opacity))
	--system-menu-item-background-color-key-focus: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-transparent-black-200-opacity))
	--system-menu-item-corner-radius: 0
	--system-menu-item-focus-indicator-shadow: inset
	--system-menu-item-focus-indicator-offset: 0
	--system-menu-item-spacing-multiplier: 0
	--system-menu-item-focus-indicator-outline-style: none

# ---- @spectrum-css/popover/dist/index.css

global css .spectrum-Popover
	--spectrum-popover-border-width: var(--spectrum-border-width-100)
	pointer-events: none
	visibility: hidden
	opacity: 0
	transition-property: transform, opacity, visibility
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), 0s
	transition-timing-function: ease-in-out, ease-in-out, linear
	transition-delay: 0s, 0s, var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s))

global css .spectrum-Popover.is-open
	pointer-events: auto
	visibility: visible
	opacity: 1
	transition-delay: var(--mod-overlay-animation-duration-opened, var(--spectrum-animation-duration-0, 0s))

global css .spectrum-Popover
	--spectrum-popover-animation-distance: var(--spectrum-spacing-100)
	--spectrum-popover-background-color: var(--spectrum-background-layer-2-color)
	--spectrum-popover-border-color: var(--spectrum-gray-400)
	--spectrum-popover-content-area-spacing-vertical: var(--spectrum-popover-top-to-content-area)
	--spectrum-popover-shadow-horizontal: var(--spectrum-drop-shadow-x)
	--spectrum-popover-shadow-vertical: var(--spectrum-drop-shadow-y)
	--spectrum-popover-shadow-blur: var(--spectrum-drop-shadow-blur)
	--spectrum-popover-shadow-color: var(--spectrum-drop-shadow-color)
	--spectrum-popover-corner-radius: var(--spectrum-corner-radius-100)
	--spectrum-popover-pointer-width: var(--spectrum-popover-tip-width)
	--spectrum-popover-pointer-height: var(--spectrum-popover-tip-height)
	--spectrum-popover-pointer-edge-offset: calc(var(--spectrum-corner-radius-100) + var(--spectrum-popover-tip-width) / 2)
	--spectrum-popover-pointer-edge-spacing: calc(var(--spectrum-popover-pointer-edge-offset) - var(--spectrum-popover-tip-width) / 2)

global css @media(forced-colors: active)
	.spectrum-Popover
		--highcontrast-popover-border-color: CanvasText

global css .spectrum-Popover
	--spectrum-popover-filter: drop-shadow(var(--mod-popover-shadow-horizontal, var(--spectrum-popover-shadow-horizontal)) var(--mod-popover-shadow-vertical, var(--spectrum-popover-shadow-vertical)) var(--mod-popover-shadow-blur, var(--spectrum-popover-shadow-blur)) var(--mod-popover-shadow-color, var(--spectrum-popover-shadow-color)))
	box-sizing: border-box
	position: absolute
	outline: none
	padding: var(--mod-popover-content-area-spacing-vertical, var(--spectrum-popover-content-area-spacing-vertical)) 0
	display: inline-flex
	flex-direction: column
	border-style: solid
	border-radius: var(--mod-popover-corner-radius, var(--spectrum-popover-corner-radius))
	border-color: var(--highcontrast-popover-border-color, var(--mod-popover-border-color, var(--spectrum-popover-border-color)))
	border-width: var(--mod-popover-border-width, var(--spectrum-popover-border-width))
	background-color: var(--mod-popover-background-color, var(--spectrum-popover-background-color))
	filter: var(--mod-popover-filter, var(--spectrum-popover-filter))

global css .spectrum-Popover.spectrum-Popover--withTip
	overflow: visible

global css .spectrum-Popover.spectrum-Popover--withTip .spectrum-Popover-tip .spectrum-Popover-tip-triangle
	stroke-linecap: square
	stroke-linejoin: miter
	fill: var(--mod-popover-background-color, var(--spectrum-popover-background-color))
	stroke: var(--highcontrast-popover-border-color, var(--mod-popover-border-color, var(--spectrum-popover-border-color)))
	stroke-width: var(--mod-popover-border-width, var(--spectrum-popover-border-width))

global css .spectrum-Popover *
	--mod-popover-filter: none

global css .spectrum-Popover--top-end.spectrum-Popover--withTip, .spectrum-Popover--top-left.spectrum-Popover--withTip, .spectrum-Popover--top-right.spectrum-Popover--withTip, .spectrum-Popover--top-start.spectrum-Popover--withTip, .spectrum-Popover--top.spectrum-Popover--withTip
	margin-block-end: calc(var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--top-end.is-open, .spectrum-Popover--top-left.is-open, .spectrum-Popover--top-right.is-open, .spectrum-Popover--top-start.is-open, .spectrum-Popover--top.is-open
	transform: translateY(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--bottom-end.spectrum-Popover--withTip, .spectrum-Popover--bottom-left.spectrum-Popover--withTip, .spectrum-Popover--bottom-right.spectrum-Popover--withTip, .spectrum-Popover--bottom-start.spectrum-Popover--withTip, .spectrum-Popover--bottom.spectrum-Popover--withTip
	margin-block-start: calc(var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--bottom-end.is-open, .spectrum-Popover--bottom-left.is-open, .spectrum-Popover--bottom-right.is-open, .spectrum-Popover--bottom-start.is-open, .spectrum-Popover--bottom.is-open
	transform: translateY(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--right-bottom.spectrum-Popover--withTip, .spectrum-Popover--right-top.spectrum-Popover--withTip, .spectrum-Popover--right.spectrum-Popover--withTip
	margin-left: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--right-bottom.is-open, .spectrum-Popover--right-top.is-open, .spectrum-Popover--right.is-open
	transform: translateX(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--left-bottom.spectrum-Popover--withTip, .spectrum-Popover--left-top.spectrum-Popover--withTip, .spectrum-Popover--left.spectrum-Popover--withTip
	margin-right: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--left-bottom.is-open, .spectrum-Popover--left-top.is-open, .spectrum-Popover--left.is-open
	transform: translateX(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--start-bottom.spectrum-Popover--withTip, .spectrum-Popover--start-top.spectrum-Popover--withTip, .spectrum-Popover--start.spectrum-Popover--withTip
	margin-inline-end: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--start-bottom.is-open, .spectrum-Popover--start-top.is-open, .spectrum-Popover--start.is-open
	transform: translateX(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--start-bottom.is-open@dir(rtl), .spectrum-Popover--start-top.is-open@dir(rtl), .spectrum-Popover--start.is-open@dir(rtl), [dir="rtl"] .spectrum-Popover--start-bottom.is-open, [dir="rtl"] .spectrum-Popover--start-top.is-open, [dir="rtl"] .spectrum-Popover--start.is-open
	transform: translateX(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--end-bottom.spectrum-Popover--withTip, .spectrum-Popover--end-top.spectrum-Popover--withTip, .spectrum-Popover--end.spectrum-Popover--withTip
	margin-inline-start: calc(var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width)) - var(--mod-popover-border-width, var(--spectrum-popover-border-width)))

global css .spectrum-Popover--end-bottom.is-open, .spectrum-Popover--end-top.is-open, .spectrum-Popover--end.is-open
	transform: translateX(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance))) translateZ(0)

global css .spectrum-Popover--end-bottom.is-open@dir(rtl), .spectrum-Popover--end-top.is-open@dir(rtl), .spectrum-Popover--end.is-open@dir(rtl), [dir="rtl"] .spectrum-Popover--end-bottom.is-open, [dir="rtl"] .spectrum-Popover--end-top.is-open, [dir="rtl"] .spectrum-Popover--end.is-open
	transform: translateX(calc(var(--mod-popover-animation-distance, var(--spectrum-popover-animation-distance)) * -1)) translateZ(0)

global css .spectrum-Popover--withTip.spectrum-Popover .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-start .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--top-start .spectrum-Popover-tip
	inline-size: var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width))
	block-size: var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height))
	position: absolute
	inset-block-start: 100%
	inset-inline: 0
	margin: auto
	transform: translate(0)

global css .spectrum-Popover--withTip.spectrum-Popover--top-left .spectrum-Popover-tip
	inset-inline: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing)) auto

global css .spectrum-Popover--withTip.spectrum-Popover--top-right .spectrum-Popover-tip
	inset-inline: auto var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--top-start .spectrum-Popover-tip
	margin-inline-start: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--top-end .spectrum-Popover-tip
	margin-inline-end: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--bottom-start .spectrum-Popover-tip
	inset-block: auto 100%
	transform: scaleY(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-left .spectrum-Popover-tip
	inset-inline: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing)) auto

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-right .spectrum-Popover-tip
	inset-inline: auto var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-start .spectrum-Popover-tip
	margin-inline-start: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--bottom-end .spectrum-Popover-tip
	margin-inline-end: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	inline-size: var(--mod-popover-pointer-height, var(--spectrum-popover-pointer-height))
	block-size: var(--mod-popover-pointer-width, var(--spectrum-popover-pointer-width))
	inset-block: 0

global css .spectrum-Popover--withTip.spectrum-Popover--left .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-top .spectrum-Popover-tip
	left: 100%
	right: auto

global css .spectrum-Popover--withTip.spectrum-Popover--right .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-top .spectrum-Popover-tip
	right: 100%
	left: auto
	transform: scaleX(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-top .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	inset-block: var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing)) auto

global css .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--left-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--right-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip
	inset-block: auto var(--mod-popover-pointer-edge-spacing, var(--spectrum-popover-pointer-edge-spacing))

global css .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	margin-inline-start: 100%

global css .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip@dir(rtl), [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--start .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--start-bottom .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--start-top .spectrum-Popover-tip
	transform: none
	transform: scaleX(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip
	margin-inline-end: 100%
	transform: scaleX(-1)

global css .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip@dir(rtl), .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip@dir(rtl), [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--end .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--end-bottom .spectrum-Popover-tip, [dir="rtl"] .spectrum-Popover--withTip.spectrum-Popover--end-top .spectrum-Popover-tip
	transform: scaleX(1)

# ---- @spectrum-css/popover/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-popover-border-width: 0

# ---- What the ComboBox tag adds to the rules above ----
#
# Everything the ComboBox adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-ComboBox-host
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)

global css .spectrum-ComboBox-label
	display: block

# A side label is a column of its own, and the field and the words under it share the other
# one, so the help text lines up with the field rather than going under the label. Spectrum's
# `FieldLabel--left` gives the label its own inline-end padding and top margin; the label sits
# on the field's first line of text (`baseline`), as the Picker's side label does.
global css .spectrum-ComboBox-host.is-side-label
	display: inline-grid
	grid-template-columns: auto auto
	align-items: baseline
	column-gap: var(--spectrum-spacing-100)

global css .spectrum-ComboBox-host.is-side-label .spectrum-ComboBox-label
	grid-row: 1

global css .spectrum-ComboBox-host.is-side-label > *@not(.spectrum-ComboBox-label)
	grid-column: 2

global css .spectrum-ComboBox-host.is-side-label.is-full-width
	display: grid
	grid-template-columns: auto 1fr

# The list is a native popover, so the browser puts it in the top layer, where no parent's
# overflow can cut it off — and gives it a border, a background and padding of its own, which
# Spectrum's popover inside it already draws. Both of those — where the popup is, and taking
# the browser's own chrome back off — are shared, on `.spectrum-Popup` and `.spectrum-Popup--bare` in
# lib/popover.styles.imba, which the popup carries as well.
global css .spectrum-ComboBox-card
	position: static
	inline-size: 100%
	max-block-size: var(--mod-combo-box-popup-max-height, 16rem)
	overflow-y: auto
	box-sizing: border-box

# The row the arrow keys are on is named by aria-activedescendant rather than focused, so it
# is marked here the way Spectrum marks a focused row.
global css .spectrum-ComboBox-host .spectrum-Menu-item.is-focused
	background-color: var(--highcontrast-menu-item-background-color-hover, var(--mod-menu-item-background-color-hover, var(--spectrum-menu-item-background-color-hover)))
	color: var(--highcontrast-menu-item-label-content-color-hover, var(--mod-menu-item-label-content-color-hover, var(--spectrum-menu-item-label-content-color-hover)))

# The spinner's own box: Spectrum places this one, and the ProgressCircle inside it is left
# to be a progress circle.
global css .spectrum-ComboBox-spinner
	display: flex
	align-items: center

# A field asked to fill its column takes the width it is given, rather than Spectrum's own.
global css .spectrum-ComboBox-host.is-full-width
	display: flex
	inline-size: 100%

global css .spectrum-ComboBox-host.is-full-width .spectrum-Combobox
	inline-size: 100%
	max-inline-size: none

# Spectrum places the field's mark only for the invalid state — its combo box has no valid
# one. The checkmark is put in the same place, clear of the button, and the text makes room
# for it the way it does for the alert.
global css .spectrum-ComboBox-host .spectrum-Combobox-textfield.is-valid .spectrum-Textfield-validationIcon
	inline-size: var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size))
	block-size: var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size))
	inset-block-start: var(--mod-combobox-block-spacing-edge-to-alert, var(--spectrum-combobox-block-spacing-edge-to-alert))
	inset-block-end: var(--mod-combobox-block-spacing-edge-to-alert, var(--spectrum-combobox-block-spacing-edge-to-alert))
	inset-inline-end: calc(var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)))

global css .spectrum-ComboBox-host .spectrum-Combobox-textfield.is-valid .spectrum-Combobox-input
	padding-inline-end: calc(var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size)) + var(--mod-combobox-spacing-inline-icon-to-button, var(--spectrum-combobox-spacing-inline-icon-to-button)) + var(--mod-combobox-button-width, var(--spectrum-combobox-button-width)))

# The valid and invalid marks, drawn rather than fetched: Spectrum positions the box they sit
# in, and they take their color from the state it sets.
global css .spectrum-Textfield-validationIcon.spectrum-ComboBox-validationIcon
	inline-size: var(--mod-combo-box-validation-icon-size, var(--spectrum-workflow-icon-size-100))
	block-size: var(--mod-combo-box-validation-icon-size, var(--spectrum-workflow-icon-size-100))

# The tick on a row that has been picked, in a list you can pick multiple from.
# The tick on a picked row sits at the right end of it, in line with the label.
#
# Spectrum lays a row out as a grid and puts a `.spectrum-Menu-checkmark` in `checkmarkArea`,
# a column to the *left* of the label — and gives it a top margin (for aligning to the first
# line of a wrapping label) and an inline-end margin (for a chevron after it). So the
# `margin-inline-start: auto` this used to push the tick right did nothing at all: `auto`
# margins move a flex item, not a grid one. The tick was drawn on the left of every picked row
# with Spectrum's two margins still on it.
#
# Three classes, because Spectrum's own rule carries the weight of two and is in the bundle
# twice — this file and the ActionMenu's both ship the menu CSS — so source order cannot
# settle it.
global css .spectrum-ComboBox-popup .spectrum-Menu-item .spectrum-ComboBox-tick
	grid-area: actionsArea
	justify-self: end
	align-self: center
	margin: 0
	inline-size: var(--mod-combo-box-tick-size, var(--spectrum-workflow-icon-size-75))
	block-size: var(--mod-combo-box-tick-size, var(--spectrum-workflow-icon-size-75))

# Spectrum's picker button draws its own chevron from an icon font-sized box; ours is drawn
# as a path, so it takes the size from the button.
global css .spectrum-ComboBox-chevron
	inline-size: var(--mod-combo-box-chevron-size, var(--spectrum-workflow-icon-size-100))
	block-size: var(--mod-combo-box-chevron-size, var(--spectrum-workflow-icon-size-100))

# The field's own icon (`icon`), inside it before the text, placed the way Spectrum's Search
# places its magnifier: the textfield's edge-to-text spacing, then the icon, then the text's own
# gap to it. The text makes room for it.
global css .spectrum-ComboBox-host .spectrum-Combobox-textfield
	position: relative

global css .spectrum-ComboBox-host .spectrum-ComboBox-icon
	position: absolute
	inset-block: 0
	margin-block: auto
	inset-inline-start: var(--mod-combobox-spacing-inline-start-edge-to-text, var(--spectrum-combobox-spacing-inline-start-edge-to-text, var(--spectrum-spacing-200)))
	inline-size: var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size))
	block-size: var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size))
	color: var(--spectrum-neutral-content-color-default)
	pointer-events: none

global css .spectrum-ComboBox-host .spectrum-ComboBox-icon svg
	inline-size: 100%
	block-size: 100%

global css .spectrum-ComboBox-host .spectrum-ComboBox-textfield--icon .spectrum-Combobox-input
	padding-inline-start: calc(var(--mod-combobox-spacing-inline-start-edge-to-text, var(--spectrum-combobox-spacing-inline-start-edge-to-text, var(--spectrum-spacing-200))) + var(--mod-combobox-icon-size, var(--spectrum-combobox-icon-size)) + var(--spectrum-text-to-visual-100))

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-combo-box-chevron-size
#   --mod-combo-box-popup-max-height
#   --mod-combo-box-tick-size
#   --mod-combo-box-validation-icon-size
#   --mod-combobox-alert-icon-color
#   --mod-combobox-background-color-default
#   --mod-combobox-background-color-disabled
#   --mod-combobox-background-color-focus
#   --mod-combobox-background-color-focus-hover
#   --mod-combobox-background-color-hover
#   --mod-combobox-background-color-key-focus
#   --mod-combobox-block-size
#   --mod-combobox-block-spacing-edge-to-alert
#   --mod-combobox-block-spacing-edge-to-progress-circle
#   --mod-combobox-border-color-default
#   --mod-combobox-border-color-disabled
#   --mod-combobox-border-color-focus
#   --mod-combobox-border-color-focus-hover
#   --mod-combobox-border-color-hover
#   --mod-combobox-border-color-invalid-default
#   --mod-combobox-border-color-invalid-focus
#   --mod-combobox-border-color-invalid-focus-hover
#   --mod-combobox-border-color-invalid-hover
#   --mod-combobox-border-color-invalid-key-focus
#   --mod-combobox-border-color-key-focus
#   --mod-combobox-border-radius
#   --mod-combobox-border-width
#   --mod-combobox-button-inline-offset
#   --mod-combobox-button-width
#   --mod-combobox-focus-indicator-color
#   --mod-combobox-focus-indicator-gap
#   --mod-combobox-focus-indicator-thickness
#   --mod-combobox-font-color-default
#   --mod-combobox-font-color-disabled
#   --mod-combobox-font-color-focus
#   --mod-combobox-font-color-focus-hover
#   --mod-combobox-font-color-hover
#   --mod-combobox-font-color-key-focus
#   --mod-combobox-font-color-placeholder
#   --mod-combobox-font-family
#   --mod-combobox-font-size
#   --mod-combobox-font-style
#   --mod-combobox-font-weight
#   --mod-combobox-icon-size
#   --mod-combobox-inline-size
#   --mod-combobox-line-height
#   --mod-combobox-min-inline-size
#   --mod-combobox-readonly-border-color-disabled
#   --mod-combobox-readonly-input-border-color
#   --mod-combobox-spacing-block-end-edge-to-text
#   --mod-combobox-spacing-block-start-edge-to-text
#   --mod-combobox-spacing-edge-to-menu
#   --mod-combobox-spacing-inline-end-edge-to-text
#   --mod-combobox-spacing-inline-icon-to-button
#   --mod-combobox-spacing-inline-start-edge-to-text
#   --mod-combobox-spacing-label-to-combobox
#
# Another component's, read through this one:
#   --mod-menu-back-heading-color
#   --mod-menu-back-icon-color-default
#   --mod-menu-back-icon-margin-block
#   --mod-menu-back-icon-margin-inline
#   --mod-menu-back-padding-block-end
#   --mod-menu-back-padding-block-start
#   --mod-menu-back-padding-inline-end
#   --mod-menu-back-padding-inline-start
#   --mod-menu-checkmark-display
#   --mod-menu-checkmark-icon-color-default
#   --mod-menu-checkmark-icon-color-down
#   --mod-menu-checkmark-icon-color-focus
#   --mod-menu-checkmark-icon-color-hover
#   --mod-menu-collapsible-icon-color
#   --mod-menu-drillin-icon-color-default
#   --mod-menu-drillin-icon-color-down
#   --mod-menu-drillin-icon-color-focus
#   --mod-menu-drillin-icon-color-hover
#   --mod-menu-inline-size
#   --mod-menu-item-background-color-default
#   --mod-menu-item-background-color-down
#   --mod-menu-item-background-color-hover
#   --mod-menu-item-background-color-key-focus
#   --mod-menu-item-bottom-edge-to-text
#   --mod-menu-item-checkmark-height
#   --mod-menu-item-checkmark-width
#   --mod-menu-item-collapsible-no-icon-submenu-item-padding-x-start
#   --mod-menu-item-description-color-default
#   --mod-menu-item-description-color-disabled
#   --mod-menu-item-description-color-down
#   --mod-menu-item-description-color-focus
#   --mod-menu-item-description-color-hover
#   --mod-menu-item-description-font-size
#   --mod-menu-item-description-line-height
#   --mod-menu-item-description-line-height-cjk
#   --mod-menu-item-focus-indicator-color
#   --mod-menu-item-focus-indicator-width
#   --mod-menu-item-icon-height
#   --mod-menu-item-icon-width
#   --mod-menu-item-label-content-color-default
#   --mod-menu-item-label-content-color-disabled
#   --mod-menu-item-label-content-color-down
#   --mod-menu-item-label-content-color-focus
#   --mod-menu-item-label-content-color-hover
#   --mod-menu-item-label-font-size
#   --mod-menu-item-label-icon-color-default
#   --mod-menu-item-label-icon-color-disabled
#   --mod-menu-item-label-icon-color-down
#   --mod-menu-item-label-icon-color-focus
#   --mod-menu-item-label-icon-color-hover
#   --mod-menu-item-label-inline-edge-to-content
#   --mod-menu-item-label-line-height
#   --mod-menu-item-label-line-height-cjk
#   --mod-menu-item-label-text-to-visual
#   --mod-menu-item-label-to-description-spacing
#   --mod-menu-item-label-to-value-area-min-spacing
#   --mod-menu-item-min-height
#   --mod-menu-item-selectable-edge-to-text-not-selected
#   --mod-menu-item-text-to-control
#   --mod-menu-item-top-edge-to-text
#   --mod-menu-item-top-to-action
#   --mod-menu-item-top-to-checkbox
#   --mod-menu-item-top-to-checkmark
#   --mod-menu-item-value-color-default
#   --mod-menu-item-value-color-down
#   --mod-menu-item-value-color-focus
#   --mod-menu-item-value-color-hover
#   --mod-menu-section-divider-margin-block
#   --mod-menu-section-header-bottom-edge-to-text
#   --mod-menu-section-header-color
#   --mod-menu-section-header-font-size
#   --mod-menu-section-header-font-weight
#   --mod-menu-section-header-line-height
#   --mod-menu-section-header-line-height-cjk
#   --mod-menu-section-header-min-width
#   --mod-menu-section-header-top-edge-to-text
#   --mod-popover-animation-distance
#   --mod-popover-background-color
#   --mod-popover-border-color
#   --mod-popover-border-width
#   --mod-popover-content-area-spacing-vertical
#   --mod-popover-corner-radius
#   --mod-popover-filter
#   --mod-popover-pointer-edge-spacing
#   --mod-popover-pointer-height
#   --mod-popover-pointer-width
#   --mod-popover-shadow-blur
#   --mod-popover-shadow-color
#   --mod-popover-shadow-horizontal
#   --mod-popover-shadow-vertical
#   --mod-textfield-background-color-disabled
#   --mod-textfield-border-color-disabled
#   --mod-textfield-border-color-invalid-default
#   --mod-textfield-focus-indicator-color
#   --mod-textfield-focus-indicator-gap
#   --mod-textfield-focus-indicator-width
#   --mod-textfield-text-color-disabled
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
#   --mod-overlay-animation-duration-opened
