# Spectrum date picker
#
# Every rule this component is drawn with. It started as @spectrum-css/datepicker, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/datepicker/dist/index.css

global css .spectrum-DatePicker
	--spectrum-datepicker-initial-height: var(--spectrum-component-height-100)
	--spectrum-datepicker-border-radius: var(--mod-datepicker-border-radius, var(--spectrum-corner-radius-100))
	--spectrum-datepicker-border-radius-quiet: var(--mod-datepicker-border-radius-quiet, 0)
	--spectrum-datepicker-border-width: var(--spectrum-border-width-100)
	--spectrum-datepicker-min-width: var(--mod-datepicker-min-width, var(--spectrum-field-width))
	--spectrum-datepicker-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-datepicker-pickerbutton-border-color: var(--highcontrast-datepicker-pickerbutton-border-color, var(--mod-datepicker-pickerbutton-border-color, var(--spectrum-gray-500)))
	--spectrum-datepicker-pickerbutton-border-color-invalid: var(--highcontrast-datepicker-pickerbutton-border-color, var(--mod-datepicker-pickerbutton-border-color-invalid, var(--spectrum-negative-border-color-default)))
	--spectrum-datepicker-pickerbutton-width: calc(var(--spectrum-field-edge-to-disclosure-icon-100) * 2 + var(--spectrum-workflow-icon-size-100))
	--spectrum-datepicker-quiet-button-offset: var(--mod-datepicker-quiet-button-offset, var(--spectrum-text-to-visual-100))
	--spectrum-datepicker-icon-to-text: var(--spectrum-component-edge-to-text-100)
	--spectrum-datepicker-pickerbutton-width-quiet: calc(var(--spectrum-datepicker-pickerbutton-width) - var(--spectrum-datepicker-quiet-button-offset))
	--spectrum-datepicker-focus-ring-gap: var(--mod-datepicker-focus-ring-gap, var(--spectrum-focus-indicator-gap))
	--spectrum-datepicker-focus-thickness: var(--mod-datepicker-focus-thickness, var(--spectrum-focus-indicator-thickness))
	--spectrum-datepicker-focus-animation: var(--mod-datepicker-focus-animation, var(--spectrum-animation-duration-100))
	--spectrum-datepicker-focus-ring-width: var(--mod-datepicker-focus-ring-width, var(--spectrum-border-width-100))
	--spectrum-datepicker-focus-ring-color: var(--highcontrast-datepicker-focus-ring-color, var(--mod-datepicker-focus-ring-color, var(--spectrum-focus-indicator-color)))
	--spectrum-datepicker-focus-line-gap: var(--mod-datepicker-focus-line-gap, var(--spectrum-spacing-75))
	--spectrum-datepicker-invalid-quiet-color: var(--mod-datepicker-invalid-quiet-color, var(--spectrum-negative-border-color-default))
	--spectrum-datepicker-quiet-border-color-hover: var(--mod-datepicker-quiet-border-color-hover, var(--spectrum-gray-500))
	--spectrum-datepicker-border-color-disabled: var(--mod-datepicker-border-color-disabled, var(--spectrum-disabled-border-color))
	--spectrum-datepicker-dash-font-size: var(--mod-datepicker-dash-font-size, var(--spectrum-font-size-100))
	--spectrum-datepicker-dash-color: var(--highcontrast-datepicker-dash-color, var(--mod-datepicker-dash-color, var(--spectrum-neutral-content-color-default)))
	--spectrum-datepicker-range-dash-padding-top: var(--mod-datepicker-range-dash-padding-top, 0)
	--spectrum-datepicker-range-dash-marin-inline-start: var(--mod-datepicker-range-dash-margin-left, calc(var(--spectrum-datepicker-dash-font-size) * -0.5))
	--spectrum-datepicker-range-input-width-first: var(--mod-datepicker-range-input-width-first, calc(var(--spectrum-datepicker-initial-width) - var(--spectrum-datepicker-generic-padding) * 2))
	--spectrum-datepicker-input-width-base: calc(var(--spectrum-datepicker-range-input-width-first) + var(--spectrum-datepicker-icon-size))
	--spectrum-datepicker-input-width: var(--mod-datepicker-input-width, calc(var(--spectrum-datepicker-input-width-base) + var(--spectrum-datepicker-initial-height)))
	--spectrum-datepicker-range-input-width-quiet-first: var(--mod-datepicker-range-input-width-quiet-first, calc(var(--spectrum-datepicker-width-quiet-first) + var(--spectrum-datepicker-width-quiet-second)))
	--spectrum-datepicker-input-width-quiet: var(--mod-datepicker-input-width-quiet, calc(var(--spectrum-datepicker-range-input-width-quiet-first) + var(--spectrum-datepicker-icon-size) + var(--spectrum-datepicker-initial-height)))
	--spectrum-datepicker-datetime-input-width-first: var(--mod-datepicker-datetime-input-width-first, calc(var(--spectrum-datepicker-input-width-base) + var(--spectrum-datepicker-datetime-width-first)))
	--spectrum-datepicker-datetime-input-width: var(--mod-datepicker-datetime-input-width, calc(var(--spectrum-datepicker-datetime-input-width-first) + var(--spectrum-datepicker-icon-size) + var(--spectrum-datepicker-initial-height)))
	--spectrum-datepicker-datetime-quiet-input-width-first: var(--mod-datepicker-datetime-quiet-input-width-first, calc(var(--spectrum-datepicker-input-width-base) + var(--spectrum-datepicker-input-datetime-width)))
	--spectrum-datepicker-datetime-quiet-input-width: var(--mod-datepicker-datetime-quiet-input-width, calc(var(--spectrum-datepicker-datetime-quiet-input-width-first) + var(--spectrum-datepicker-icon-size) + var(--spectrum-datepicker-initial-height)))
	--spectrum-datepicker-padding-inline-end: var(--mod-datepicker-padding-inline, calc(var(--spectrum-datepicker-pickerbutton-width) + var(--spectrum-component-edge-to-text-100) - var(--spectrum-datepicker-border-width) * 2))
	--spectrum-datepicker-padding-inline-end-quiet: var(--mod-datepicker-padding-inline-quiet, calc(var(--spectrum-datepicker-pickerbutton-width) + var(--spectrum-component-edge-to-text-100) - var(--spectrum-datepicker-quiet-button-offset)))
	--spectrum-datepicker-padding-inline-end-invalid-quiet: var(--mod-datepicker-padding-inline-end-invalid-quiet, calc(var(--spectrum-datepicker-pickerbutton-width-quiet) + var(--spectrum-datepicker-icon-size) + var(--spectrum-datepicker-icon-to-text)))
	position: relative
	display: inline-flex
	flex-direction: row
	flex-wrap: nowrap
	min-inline-size: var(--spectrum-datepicker-min-width)
	border-radius: var(--spectrum-datepicker-border-radius)

global css .spectrum-DatePicker.is-disabled
	--mod-datepicker-dash-color: var(--mod-datepicker-dash-color-disabled, var(--spectrum-disabled-content-color))
	--mod-textfield-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-DatePicker.is-invalid
	--mod-textfield-icon-spacing-inline-end-invalid: calc(var(--spectrum-datepicker-pickerbutton-width) + var(--spectrum-datepicker-invalid-icon-to-button))
	--mod-textfield-icon-spacing-inline-end-quiet-invalid: calc(var(--spectrum-datepicker-pickerbutton-width-quiet) + var(--spectrum-datepicker-invalid-icon-to-button-quiet))

global css .spectrum-DatePicker@not(.spectrum-DatePicker--quiet)@not(.is-disabled)
	--mod-picker-button-border-color: var(--spectrum-datepicker-pickerbutton-border-color)

global css .spectrum-DatePicker.is-invalid@not(.spectrum-DatePicker--quiet)@not(.is-disabled)
	--mod-picker-button-border-color: var(--spectrum-datepicker-pickerbutton-border-color-invalid)

global css .spectrum-Textfield-input.spectrum-DatePicker-input
	flex: 1
	inline-size: 100%
	padding-inline-end: var(--spectrum-datepicker-padding-inline-end)

global css .spectrum-Textfield-input.spectrum-DatePicker-input.spectrum-DatePicker-startField
	padding-inline-end: var(--mod-datepicker-generic-padding, var(--spectrum-datepicker-generic-padding))
	border-inline-end: 0
	border-start-end-radius: 0
	border-end-end-radius: 0

global css .spectrum-Textfield-input.spectrum-DatePicker-input.spectrum-DatePicker-endField
	border-inline-start: 0
	border-start-start-radius: 0
	border-end-start-radius: 0
	padding-inline-start: var(--mod-datepicker-generic-padding, var(--spectrum-datepicker-generic-padding))

global css .spectrum-DatePicker-button
	position: absolute
	inset-inline-end: 0

global css .spectrum-DatePicker-rangeDash
	color: var(--spectrum-datepicker-dash-color)
	line-height: var(--mod-datepicker-dash-line-height, var(--spectrum-datepicker-dash-line-height))
	padding-block-start: var(--spectrum-datepicker-range-dash-padding-top)
	flex: initial
	inline-size: 0
	z-index: 1

global css .spectrum-DatePicker-rangeDash@before
	content: "–"
	display: inline-block
	margin-block: 0
	margin-inline: var(--spectrum-datepicker-range-dash-marin-inline-start)
	overflow: hidden
	text-align: center
	vertical-align: middle
	inline-size: var(--spectrum-datepicker-dash-font-size)

global css .spectrum-DatePicker--quiet
	--mod-datepicker-border-radius: var(--spectrum-datepicker-border-radius-quiet)
	--mod-datepicker-padding-inline: var(--spectrum-datepicker-padding-inline-end-quiet)
	--mod-picker-button-border-color-disabled: var(--spectrum-datepicker-border-color-disabled)
	--mod-picker-button-background-color-hover-disabled: var(--spectrum-datepicker-border-color-disabled)

global css .spectrum-DatePicker--quiet.is-disabled
	--mod-textfield-border-color-disabled: var(--spectrum-datepicker-border-color-disabled)

global css .spectrum-DatePicker--quiet.is-invalid .spectrum-Textfield-input.spectrum-DatePicker-input@not(.spectrum-DatePicker-startField)
	padding-inline-end: var(--spectrum-datepicker-padding-inline-end-invalid-quiet)

global css @media(hover: hover)
	.spectrum-DatePicker--quiet@hover@not(.is-focused)@not(.is-keyboardFocused)@not(.is-disabled)@not(.is-invalid)
		--mod-picker-button-border-color: var(--spectrum-datepicker-quiet-border-color-hover)

global css .spectrum-DatePicker--quiet.is-invalid
	--mod-picker-button-border-color: var(--spectrum-datepicker-invalid-quiet-color)

global css .spectrum-DatePicker--quiet .spectrum-DatePicker-button
	inline-size: auto
	inset-inline-end: calc(var(--spectrum-datepicker-quiet-button-offset) * -1)

global css .spectrum-DatePicker--quiet .spectrum-DatePicker-button@not(.is-open)
	--mod-picker-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-DatePicker--quiet .spectrum-DatePicker-button@not(@disabled)@not(.is-open)
	--mod-picker-button-background-color: rgb(0 0 0 / 0%)

global css .spectrum-DatePicker--range
	--mod-datepicker-border-radius: var(--spectrum-datepicker-border-radius)

global css .spectrum-DatePicker--range@after
	pointer-events: none
	content: ""
	position: absolute
	inset-block: 0
	inset-inline: 0
	margin: calc(var(--spectrum-datepicker-focus-ring-gap) * -1)
	border-radius: calc(var(--spectrum-datepicker-border-radius) + var(--spectrum-datepicker-focus-ring-gap))
	border-color: rgb(0 0 0 / 0%)
	transition-property: box-shadow, border-color
	transition-duration: var(--spectrum-datepicker-focus-animation), var(--spectrum-datepicker-focus-animation)
	transition-timing-function: ease-in-out, ease-in-out
	transition-delay: 0s, 0s

global css .spectrum-DatePicker--range.is-keyboardFocused@not(.spectrum-DatePicker--quiet)@after
	box-shadow: 0 0 0 var(--spectrum-datepicker-focus-ring-width) var(--spectrum-datepicker-focus-ring-color)

global css .spectrum-DatePicker--range.is-keyboardFocused@not(.spectrum-DatePicker--quiet) .spectrum-DatePicker-textfield@after
	display: none

global css .spectrum-DatePicker--range.spectrum-DatePicker--quiet
	--mod-datepicker-border-radius: var(--spectrum-datepicker-border-radius-quiet)

global css .spectrum-DatePicker--range.spectrum-DatePicker--quiet.is-keyboardFocused@after
	margin: 0
	box-shadow: none
	border-radius: 0
	border-block-end: var(--spectrum-datepicker-focus-thickness) solid var(--spectrum-datepicker-focus-ring-color)
	inset-block-end: calc(var(--spectrum-datepicker-focus-line-gap) * -1)

global css .spectrum-DatePicker--range.spectrum-DatePicker--quiet .spectrum-DatePicker-textfield
	min-inline-size: 0
	inline-size: var(--spectrum-datepicker-input-width-quiet)

global css .spectrum-DatePicker--range.spectrum-DatePicker--quiet .spectrum-DatePicker-textfield@first-of-type
	inline-size: var(--spectrum-datepicker-range-input-width-quiet-first)

global css .spectrum-DatePicker--range.spectrum-DatePicker--datetimeRange .spectrum-DatePicker-textfield
	inline-size: var(--spectrum-datepicker-datetime-input-width)
	min-inline-size: 0

global css .spectrum-DatePicker--range.spectrum-DatePicker--datetimeRange .spectrum-DatePicker-textfield@first-of-type
	inline-size: var(--spectrum-datepicker-datetime-input-width-first)

global css .spectrum-DatePicker--range.spectrum-DatePicker--datetimeRange.spectrum-DatePicker--quiet .spectrum-DatePicker-textfield
	inline-size: var(--spectrum-datepicker-datetime-quiet-input-width)

global css .spectrum-DatePicker--range.spectrum-DatePicker--datetimeRange.spectrum-DatePicker--quiet .spectrum-DatePicker-textfield@first-of-type
	inline-size: var(--spectrum-datepicker-datetime-quiet-input-width-first)

global css .spectrum-DatePicker--range .spectrum-DatePicker-textfield
	flex: initial
	min-inline-size: 0
	inline-size: var(--spectrum-datepicker-input-width)

global css .spectrum-DatePicker--range .spectrum-DatePicker-textfield@first-of-type
	inline-size: var(--spectrum-datepicker-range-input-width-first)

global css @media(forced-colors: active)
	.spectrum-DatePicker
		--highcontrast-datepicker-dash-color: CanvasText
		--highcontrast-datepicker-focus-ring-color: Highlight
		--highcontrast-datepicker-pickerbutton-border-color: Highlight
	.spectrum-DatePicker.is-disabled
		--highcontrast-datepicker-dash-color: GrayText
	.spectrum-DatePicker.spectrum-DatePicker--quiet.is-invalid
		--highcontrast-datepicker-pickerbutton-border-color: Highlight

# ---- @spectrum-css/datepicker/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-date-picker-initial-height: var(--spectrum-component-height-75)

# ---- @spectrum-css/textfield and @spectrum-css/pickerbutton
# Not copied here any more: they come from the TextField's and the PickerButton's own styles,
# which this component imports (text-field.styles.imba, picker-button.styles.imba). This file
# carried a copy of each, the same rules twice. Their hooks are still listed for this component
# in the docs (tools/spectrum-to-imba.ts reads the line below).
# Draws with the rules of: text-field, picker-button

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

#
# Everything the DatePicker adds to Spectrum. Spectrum's own rules are above.
#
# The calendar inside the popover is the Calendar component, so its rules — the weekday
# headings, the range strip, the day's cursor and focus ring — live in calendar.styles.imba
# and are not repeated here.

global css .spectrum-DatePicker-host
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)

global css .spectrum-DatePicker-label
	display: block

# The calendar is a native popover. Everything that makes the popup element itself invisible
# is shared, on `.spectrum-Popup` in lib/popover.styles.imba, which this carries as well; what is
# left here is the calendar's own.

global css .spectrum-DatePicker-card
	position: static

# The month's two steps are Spectrum action buttons with a drawn chevron rather than an icon
# font, so they take their size from the button around them.
global css .spectrum-DatePicker-step
	display: inline-flex
	align-items: center
	justify-content: center

global css .spectrum-DatePicker-stepMark
	inline-size: var(--mod-date-picker-step-size, var(--spectrum-workflow-icon-size-100))
	block-size: var(--mod-date-picker-step-size, var(--spectrum-workflow-icon-size-100))

global css .spectrum-DatePicker-calendarMark
	inline-size: var(--mod-date-picker-icon-size, var(--spectrum-workflow-icon-size-100))
	block-size: var(--mod-date-picker-icon-size, var(--spectrum-workflow-icon-size-100))

# The field is `readonly` because the calendar does the typing — but Spectrum draws a
# read-only text field with no border at all, which left the date picker as a date floating on
# the page. The border comes back here, and goes away again only when the page itself says the
# field is read-only, which is what Spectrum's look is for.
#
# Both classes of the input are named, rather than only the one, so that this outweighs
# Spectrum's own `.spectrum-Textfield-input:read-only` rather than tying with it. The tie used
# to fall this way by the order the files happened to load in, and adding another component
# that carries the same Spectrum CSS — the TextField — turned the border off again.
global css .spectrum-DatePicker-host .spectrum-DatePicker-input.spectrum-Textfield-input
	border-color: var(--highcontrast-textfield-border-color, var(--mod-textfield-border-color, var(--spectrum-textfield-border-color)))

global css .spectrum-DatePicker-host.is-read-only .spectrum-DatePicker-input.spectrum-Textfield-input
	border-color: rgb(0 0 0 / 0%)

# One field with a time in it as well as a day. Spectrum only draws a day-and-time width for a
# range (`--datetimeRange`), so a single field takes the same width as that range's first
# field plus the button, from Spectrum's own tokens.
global css .spectrum-DatePicker.is-with-time@not(.spectrum-DatePicker--range) .spectrum-DatePicker-textfield
	inline-size: var(--spectrum-datepicker-datetime-input-width)

global css .spectrum-DatePicker.is-with-time.spectrum-DatePicker--quiet@not(.spectrum-DatePicker--range) .spectrum-DatePicker-textfield
	inline-size: var(--spectrum-datepicker-datetime-quiet-input-width)

# The time fields under the calendar: one, or the two ends of a range side by side, as wide as
# the calendar between them.
global css .spectrum-DatePicker-times
	display: flex
	gap: var(--spectrum-spacing-100)
	# the card has no padding at its sides (the calendar brings its own room), so the fields
	# bring theirs
	padding: var(--spectrum-spacing-200) var(--spectrum-spacing-100) var(--spectrum-spacing-100)

global css .spectrum-DatePicker-time
	flex: 1
	min-inline-size: 0
	inline-size: auto

# A field asked to fill its column takes the width it is given, rather than Spectrum's own.
global css .spectrum-DatePicker-host.is-full-width
	display: flex
	inline-size: 100%

global css .spectrum-DatePicker-host.is-full-width .spectrum-DatePicker
	inline-size: 100%
	max-inline-size: none

# A range is two fields and a dash. Spectrum gives each a width of its own; a picker told to
# fill its column shares what it is given between them instead.
global css .spectrum-DatePicker-host.is-full-width.is-range .spectrum-DatePicker-textfield
	flex: 1
	inline-size: auto
	min-inline-size: 0

# The field is read by the calendar rather than typed in, so it keeps a pointer cursor: it is
# a thing to press, not a thing to write in.
global css .spectrum-DatePicker-host .spectrum-Textfield-input.spectrum-DatePicker-input
	cursor: pointer

global css .spectrum-DatePicker-host .spectrum-Textfield-input.spectrum-DatePicker-input@disabled
	cursor: default

# A range's two values need room either side of the dash between them, and a quiet picker had
# none. Spectrum gives each field that room — `padding-inline-end` on the start field,
# `padding-inline-start` on the end one — but a quiet text field sets the `padding-inline`
# shorthand to zero on its input, and that rule comes later in Spectrum's own sheet at the same
# specificity, so it wipes both out. The dash itself lives in a zero-width element whose glyph
# overhangs the boundary between the fields, so with the padding gone the end value starts
# directly underneath it. These put the same room back for a quiet range, at a higher
# specificity so the shorthand no longer wins.
global css .spectrum-DatePicker-host .spectrum-DatePicker--quiet .spectrum-Textfield-input.spectrum-DatePicker-input.spectrum-DatePicker-startField
	padding-inline-end: var(--mod-datepicker-range-dash-spacing, var(--spectrum-datepicker-generic-padding))

global css .spectrum-DatePicker-host .spectrum-DatePicker--quiet .spectrum-Textfield-input.spectrum-DatePicker-input.spectrum-DatePicker-endField
	padding-inline-start: var(--mod-datepicker-range-dash-spacing, var(--spectrum-datepicker-generic-padding))

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-date-picker-icon-size
#   --mod-date-picker-step-size
#   --mod-datepicker-border-color-disabled
#   --mod-datepicker-border-radius
#   --mod-datepicker-border-radius-quiet
#   --mod-datepicker-dash-color
#   --mod-datepicker-dash-color-disabled
#   --mod-datepicker-dash-font-size
#   --mod-datepicker-dash-line-height
#   --mod-datepicker-datetime-input-width
#   --mod-datepicker-datetime-input-width-first
#   --mod-datepicker-datetime-quiet-input-width
#   --mod-datepicker-datetime-quiet-input-width-first
#   --mod-datepicker-focus-animation
#   --mod-datepicker-focus-line-gap
#   --mod-datepicker-focus-ring-color
#   --mod-datepicker-focus-ring-gap
#   --mod-datepicker-focus-ring-width
#   --mod-datepicker-focus-thickness
#   --mod-datepicker-generic-padding
#   --mod-datepicker-input-width
#   --mod-datepicker-input-width-quiet
#   --mod-datepicker-invalid-quiet-color
#   --mod-datepicker-min-width
#   --mod-datepicker-padding-inline
#   --mod-datepicker-padding-inline-end-invalid-quiet
#   --mod-datepicker-padding-inline-quiet
#   --mod-datepicker-pickerbutton-border-color
#   --mod-datepicker-pickerbutton-border-color-invalid
#   --mod-datepicker-quiet-border-color-hover
#   --mod-datepicker-quiet-button-offset
#   --mod-datepicker-range-dash-margin-left
#   --mod-datepicker-range-dash-padding-top
#   --mod-datepicker-range-dash-spacing
#   --mod-datepicker-range-input-width-first
#   --mod-datepicker-range-input-width-quiet-first
#
# Another component's, read through this one:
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
#   --mod-textfield-border-color
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
#   --mod-overlay-animation-duration-opened
