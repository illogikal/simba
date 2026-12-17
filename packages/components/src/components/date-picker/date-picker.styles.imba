# Spectrum date picker
#
# Copied from @spectrum-css/datepicker@4.2.0 (dist/index.css, dist/themes/express.css),
# @spectrum-css/calendar@7.2.0 (dist/index.css, dist/themes/express.css),
# @spectrum-css/textfield@8.2.0 (dist/index.css, dist/themes/express.css),
# @spectrum-css/pickerbutton@6.2.0 (dist/index.css, dist/themes/express.css),
# @spectrum-css/popover@8.3.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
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

global css .spectrum-DatePicker-input
	flex: 1
	inline-size: 100%
	padding-inline-end: var(--spectrum-datepicker-padding-inline-end)

global css .spectrum-DatePicker-input.spectrum-DatePicker-startField
	padding-inline-end: var(--mod-datepicker-generic-padding, var(--spectrum-datepicker-generic-padding))
	border-inline-end: 0
	border-start-end-radius: 0
	border-end-end-radius: 0

global css .spectrum-DatePicker-input.spectrum-DatePicker-endField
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

global css .spectrum-DatePicker--quiet.is-invalid .spectrum-DatePicker-input@not(.spectrum-DatePicker-startField)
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

# ---- @spectrum-css/calendar/dist/index.css

global css .spectrum-Calendar
	--spectrum-calendar-day-background-color-selected-disabled: rgb(var(--spectrum-gray-100-rgb), 0.4)
	--spectrum-calendar-day-width: var(--mod-calendar-day-width, var(--spectrum-component-height-100))
	--spectrum-calendar-day-height: var(--mod-calendar-day-height, var(--spectrum-component-height-100))
	--spectrum-calendar-day-border-size: var(--mod-calendar-day-border-size, var(--spectrum-border-width-200))
	--spectrum-calendar-day-padding: var(--mod-calendar-day-padding, 4px)
	--spectrum-calendar-border-radius-reset: var(--mod-calendar-border-radius-reset, 0)
	--spectrum-calendar-border-width-reset: var(--mod-calendar-border-width-reset, 0)
	--spectrum-calendar-margin-y: var(--mod-calendar-margin-y, 24px)
	--spectrum-calendar-margin-x: var(--mod-calendar-margin-x, 32px)
	--spectrum-calendar-width: var(--mod-calendar-width, calc((var(--spectrum-calendar-day-width) + var(--spectrum-calendar-day-padding) * 2) * 7))
	--spectrum-calendar-title-text-letter-spacing: var(--mod-calendar-title-text-letter-spacing, 0.06em)
	--spectrum-calendar-title-height: var(--mod-calendar-title-height, 32px)
	--spectrum-calendar-title-text-size: var(--mod-calendar-title-text-size, var(--spectrum-font-size-300))
	--spectrum-calendar-title-text-font-weight: var(--mod-calendar-day-title-text-font-weight, var(--spectrum-bold-font-weight))
	--spectrum-calendar-title-text-color: var(--highcontrast-calendar-day-title-text-color, var(--mod-calendar-day-title-text-color, var(--spectrum-neutral-subdued-content-color-default)))
	--spectrum-calendar-heading-text-size: var(--mod-calendar-day-title-text-size, var(--spectrum-font-size-50))
	--spectrum-calendar-button-icon-color: var(--mod-calendar-button-icon-color, var(--spectrum-neutral-subdued-content-color-default))

global css .spectrum-Calendar@dir(rtl), [dir="rtl"] .spectrum-Calendar
	--spectrum-logical-rotation: matrix(-1, 0, 0, 1, 0, 0)

global css .spectrum-Calendar-date
	--spectrum-calendar-day-background: var(--mod-calendar-day-background-color, rgb(0 0 0 / 0%))
	--spectrum-calendar-day-background-selected: var(--highcontrast-calendar-day-background-selected, var(--mod-calendar-day-background-color-selected, var(--spectrum-calendar-day-background-color-selected)))
	--spectrum-calendar-day-background-selected-hover: var(--highcontrast-calendar-day-background-selected-hover, var(--mod-calendar-day-background-color-selected-hover, var(--spectrum-calendar-day-background-color-selected-hover)))
	--spectrum-calendar-day-background-cap-selected: var(--highcontrast-calendar-day-background-cap-selected, var(--mod-calendar-day-background-color-cap-selected, var(--spectrum-calendar-day-background-color-cap-selected)))
	--spectrum-calendar-day-background-hover: var(--highcontrast-calendar-day-background-hover, var(--mod-calendar-day-background-color-hover, var(--spectrum-calendar-day-background-color-hover)))
	--spectrum-calendar-day-background-focus: var(--highcontrast-calendar-day-background-focus, var(--mod-calendar-day-background-color-key-focus, var(--spectrum-calendar-day-background-color-key-focus)))
	--spectrum-calendar-day-background-down: var(--highcontrast-calendar-day-background-down, var(--mod-calendar-day-background-color-down, var(--spectrum-calendar-day-background-color-down)))
	--spectrum-calendar-day-background-layer-color: var(--mod-calendar-day-background-layer-color, rgb(0 0 0 / 0%))
	--spectrum-calendar-day-border-color: var(--mod-calendar-day-border-color, rgb(0 0 0 / 0%))
	--spectrum-calendar-day-border-color-focus: var(--highcontrast-calendar-day-border-color-focus, var(--mod-calendar-day-border-color-key-focus, var(--spectrum-calendar-day-border-color-key-focus)))
	--spectrum-calendar-day-text-size: var(--mod-calendar-day-text-size, var(--spectrum-font-size-100))
	--spectrum-calendar-day-text-font-weight: var(--mod-calendar-day-text-font-weight, var(--spectrum-regular-font-weight))
	--spectrum-calendar-day-text-font-weight-selected: var(--mod-calendar-day-text-font-weight-selected, var(--spectrum-bold-font-weight))
	--spectrum-calendar-day-text-font-weight-cap-selected: var(--mod-calendar-day-text-font-weight-cap-selected, var(--spectrum-bold-font-weight))
	--spectrum-calendar-day-today-background-selected-hover: var(--highcontrast-calendar-day-today-background-selected-hover, var(--mod-calendar-day-today-background-color-selected-hover, var(--spectrum-calendar-day-today-background-color-selected-hover)))
	--spectrum-calendar-day-today-text-font-weight: var(--mod-calendar-day-today-text-font-weight, var(--spectrum-bold-font-weight))
	--spectrum-calendar-day-today-text-color: var(--highcontrast-calendar-day-today-text-color, var(--mod-calendar-day-today-text-color, var(--spectrum-neutral-content-color-default)))
	--spectrum-calendar-day-today-border-color: var(--highcontrast-calendar-day-today-border-color, var(--mod-calendar-day-today-border-color, var(--spectrum-gray-800)))
	--spectrum-calendar-day-text-color: var(--mod-calendar-day-text-color, var(--spectrum-neutral-subdued-content-color-default))
	--spectrum-calendar-day-text-color-selected: var(--highcontrast-calendar-day-text-color-selected, var(--mod-calendar-day-text-color-selected, var(--spectrum-neutral-content-color-down)))
	--spectrum-calendar-day-text-color-cap-selected: var(--highcontrast-calendar-day-text-color-cap-selected, var(--mod-calendar-day-text-color-cap-selected, var(--spectrum-neutral-content-color-down)))
	--spectrum-calendar-day-text-color-hover: var(--highcontrast-calendar-day-text-color-hover, var(--mod-calendar-day-text-color-hover, var(--spectrum-neutral-content-color-hover)))
	--spectrum-calendar-day-text-color-key-focus: var(--highcontrast-calendar-day-text-color-key-focus, var(--mod-calendar-day-text-color-key-focus, var(--spectrum-neutral-content-color-key-focus)))
	--spectrum-calendar-day-text-color-disabled: var(--mod-calendar-day-text-color-disabled, var(--spectrum-disabled-content-color))
	--spectrum-calendar-day-today-border-color-disabled: var(--mod-calendar-day-today-border-color-disabled, var(--spectrum-disabled-border-color))

global css .spectrum-Calendar-date@lang(ja), .spectrum-Calendar-date@lang(ko), .spectrum-Calendar-date@lang(zh)
	--spectrum-calendar-day-text-size: var(--mod-calendar-day-text-size-han, var(--spectrum-font-size-50))

global css @media(forced-colors: active)
	.spectrum-Calendar-date
		--highcontrast-calendar-day-title-text-color: CanvasText
		--highcontrast-calendar-day-text-color-selected: HighlightText
		--highcontrast-calendar-day-text-color-cap-selected: HighlightText
		--highcontrast-calendar-day-text-color-hover: HighlightText
		--highcontrast-calendar-day-text-color-key-focus: ButtonText
		--highcontrast-calendar-day-background-selected: Highlight
		--highcontrast-calendar-day-background-selected-hover: Highlight
		--highcontrast-calendar-day-background-cap-selected: Highlight
		--highcontrast-calendar-day-background-hover: Highlight
		--highcontrast-calendar-day-background-focus: ButtonFace
		--highcontrast-calendar-day-background-down: ButtonFace
		--highcontrast-calendar-day-today-border-color: ButtonText
		--highcontrast-calendar-day-border-color-focus: ButtonText
		--highcontrast-calendar-day-today-text-color: ButtonText
		--highcontrast-calendar-day-today-background-selected-hover: Highlight
		forced-color-adjust: none
	.spectrum-Calendar-date@before
		background@important: Transparent
	.spectrum-Calendar-date.is-selected
		background: Highlight
	.spectrum-Calendar-date.is-disabled
		--highcontrast-calendar-day-title-text-color: GrayText
		--highcontrast-calendar-day-text-color-hover: GrayText
		--highcontrast-calendar-day-text-color-key-focus: GrayText
		--highcontrast-calendar-day-today-text-color: HighlightText
		--highcontrast-calendar-day-today-border-color: HighlightText
	.spectrum-Calendar-date.is-range-selection.is-selection-end, .spectrum-Calendar-date.is-range-selection.is-selection-start
		--mod-calendar-day-fill-content: none

global css .spectrum-Calendar
	display: inline-block
	inline-size: var(--spectrum-calendar-width)

global css .spectrum-Calendar--padded
	margin: var(--spectrum-calendar-margin-x) var(--spectrum-calendar-margin-y)

global css .spectrum-Calendar-header
	display: flex
	align-items: center
	inline-size: 100%

global css .spectrum-Calendar-title
	color: var(--spectrum-calendar-title-text-color)
	font-size: var(--spectrum-calendar-title-text-size)
	font-weight: var(--spectrum-calendar-title-text-font-weight)
	line-height: var(--spectrum-calendar-title-height)
	margin: 0
	order: 1
	flex-grow: 1
	text-align: center
	overflow: hidden
	white-space: nowrap
	text-overflow: ellipsis

global css .spectrum-Calendar-nextMonth, .spectrum-Calendar-prevMonth
	--mod-actionbutton-edge-to-text: var(--spectrum-calendar-day-padding)
	--mod-actionbutton-min-width: var(--spectrum-calendar-day-width)
	--mod-actionbutton-content-color-default: var(--spectrum-calendar-button-icon-color)
	transform: var(--spectrum-logical-rotation, initial)

global css .spectrum-Calendar-prevMonth
	order: 0

global css .spectrum-Calendar-nextMonth
	order: 2

global css .spectrum-Calendar-dayOfWeek
	display: flex
	flex-direction: column
	justify-content: flex-end
	block-size: 100%
	inline-size: var(--spectrum-calendar-day-width)
	border-block-end@important: none
	color: var(--spectrum-calendar-title-text-color)
	font-size: var(--spectrum-calendar-heading-text-size)
	font-weight: var(--spectrum-calendar-title-text-font-weight)
	text-transform: uppercase
	-webkit-text-decoration@important: none
	text-decoration@important: none
	cursor: default

global css .spectrum-Calendar-dayOfWeek[title]
	border-block-end: none
	text-decoration: underline
	-webkit-text-decoration: underline dotted
	text-decoration: underline dotted
	letter-spacing: var(--spectrum-calendar-title-text-letter-spacing)

global css .spectrum-Calendar-body
	outline: none

global css .spectrum-Calendar-table
	table-layout: fixed
	border-collapse: collapse
	border-spacing: 0
	-webkit-user-select: none
	user-select: none

global css .spectrum-Calendar-tableCell
	text-align: center
	position: relative
	box-sizing: initial
	block-size: var(--spectrum-calendar-day-height)
	inline-size: var(--spectrum-calendar-day-width)
	padding: var(--spectrum-calendar-day-padding)

global css .spectrum-Calendar-tableCell@focus
	outline: 0

global css .spectrum-Calendar-date
	display: var(--mod-calendar-day-visibility, block)
	inset-block-start: 0
	inset-inline-start: 0
	margin: var(--spectrum-calendar-day-padding)
	border-width: var(--spectrum-calendar-day-border-size)
	border-style: solid
	border-color: var(--spectrum-calendar-day-border-color)
	border-radius: var(--spectrum-calendar-day-width)
	font-size: var(--spectrum-calendar-day-text-size)
	font-weight: var(--spectrum-calendar-day-text-font-weight)
	line-height: calc(var(--spectrum-calendar-day-width) - var(--spectrum-calendar-day-border-size) * 2)
	white-space: nowrap
	color: var(--spectrum-calendar-day-text-color)
	background: var(--spectrum-calendar-day-background-layer-color)
	cursor: pointer

global css .spectrum-Calendar-date, .spectrum-Calendar-date@before
	position: absolute
	box-sizing: border-box
	block-size: var(--spectrum-calendar-day-height)
	inline-size: var(--spectrum-calendar-day-width)

global css .spectrum-Calendar-date@before
	content: ""
	inset-block-start: calc(50% - var(--spectrum-calendar-day-width) / 2)
	inset-inline-start: calc(50% - var(--spectrum-calendar-day-width) / 2)
	background: var(--spectrum-calendar-day-background)
	border-width: var(--spectrum-calendar-day-border-size)
	border-style: solid
	border-color: var(--mod-calendar-day-border-color, rgb(0 0 0 / 0%))
	border-radius: var(--spectrum-calendar-day-width)

global css .spectrum-Calendar-date@after
	position: absolute
	inset-block-start: 0
	display: var(--mod-calendar-day-fill-display, none)
	block-size: var(--spectrum-calendar-day-height)
	inline-size: var(--spectrum-calendar-day-width)
	border-radius: var(--spectrum-calendar-day-width)
	background: rgb(0 0 0 / 0%)
	content: var(--mod-calendar-day-fill-content, "")

global css @media(hover: hover)
	.spectrum-Calendar-date@hover
		--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-hover)
	.spectrum-Calendar-date@hover@not(.is-selection-end)@not(.is-selection-start)
		--mod-calendar-day-background-color: var(--spectrum-calendar-day-background-hover)
	.spectrum-Calendar-date.is-range-selection@hover, .spectrum-Calendar-date.is-selected@hover@not(.is-selection-end)@not(.is-selection-start)
		--mod-calendar-day-background-color: var(--spectrum-calendar-day-background-selected-hover)

global css .spectrum-Calendar-date@active
	--mod-calendar-day-background-layer-color: var(--spectrum-calendar-day-background-down)

global css .spectrum-Calendar-date.is-focused
	--mod-calendar-day-border-color: var(--spectrum-calendar-day-border-color-focus)

global css .spectrum-Calendar-date.is-focused.is-range-selection, .spectrum-Calendar-date.is-focused.is-selected
	--mod-calendar-day-background-color: var(--spectrum-calendar-day-background-selected)

global css .spectrum-Calendar-date.is-outsideMonth
	--mod-calendar-day-visibility: none

global css .spectrum-Calendar-date.is-range-selection
	inline-size: calc(var(--spectrum-calendar-day-width) + var(--spectrum-calendar-day-padding) * 2)
	margin: var(--spectrum-calendar-day-padding) 0
	border-width: var(--spectrum-calendar-border-width-reset)
	border-radius: var(--spectrum-calendar-border-radius-reset)
	line-height: var(--spectrum-calendar-day-height)

global css .spectrum-Calendar-date.is-range-selection.is-range-start, .spectrum-Calendar-date.is-range-selection.is-selection-end, .spectrum-Calendar-date.is-range-selection.is-selection-start
	inline-size: calc(var(--spectrum-calendar-day-width) + var(--spectrum-calendar-day-padding))

global css .spectrum-Calendar-date.is-range-selection.is-selection-end, .spectrum-Calendar-date.is-range-selection.is-selection-start
	--mod-calendar-day-fill-display: block
	--mod-calendar-day-text-font-weight: var(--spectrum-calendar-day-text-font-weight-selected)
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-cap-selected)

global css .spectrum-Calendar-date.is-range-selection.is-range-start, .spectrum-Calendar-date.is-range-selection.is-selection-start
	padding-inline-end: var(--spectrum-calendar-day-padding)
	margin-inline-start: var(--spectrum-calendar-day-padding)
	border-start-start-radius: var(--spectrum-calendar-day-width)
	border-end-start-radius: var(--spectrum-calendar-day-width)

global css .spectrum-Calendar-date.is-range-selection.is-range-start@after, .spectrum-Calendar-date.is-range-selection.is-range-start@before, .spectrum-Calendar-date.is-range-selection.is-selection-start@after, .spectrum-Calendar-date.is-range-selection.is-selection-start@before
	inset-inline-start: 0

global css .spectrum-Calendar-date.is-range-selection.is-range-end, .spectrum-Calendar-date.is-range-selection.is-selection-end
	inline-size: calc(var(--spectrum-calendar-day-width) + var(--spectrum-calendar-day-padding))
	padding-inline-start: var(--spectrum-calendar-day-padding)
	margin-inline-end: var(--spectrum-calendar-day-padding)
	border-start-end-radius: var(--spectrum-calendar-day-width)
	border-end-end-radius: var(--spectrum-calendar-day-width)

global css .spectrum-Calendar-date.is-range-selection.is-range-end@after, .spectrum-Calendar-date.is-range-selection.is-range-end@before, .spectrum-Calendar-date.is-range-selection.is-selection-end@after, .spectrum-Calendar-date.is-range-selection.is-selection-end@before
	inset-inline-start: auto
	inset-inline-end: 0

global css .spectrum-Calendar-date.is-range-selection.is-range-start.is-range-end, .spectrum-Calendar-date.is-range-selection.is-selection-end.is-range-start, .spectrum-Calendar-date.is-range-selection.is-selection-start.is-range-end, .spectrum-Calendar-date.is-range-selection.is-selection-start.is-selection-end
	inline-size: var(--spectrum-calendar-day-width)
	border-radius: var(--spectrum-calendar-day-width)

global css .spectrum-Calendar-date.is-focused.is-selected@not(.is-range-selection), .spectrum-Calendar-date.is-focused@not(.is-range-selection)@active
	--mod-calendar-day-text-color-key-focus: var(--spectrum-calendar-day-text-color-cap-selected)
	--mod-calendar-day-background-color-key-focus: var(--spectrum-calendar-day-background-cap-selected)

global css .spectrum-Calendar-date.is-focused@not(.is-range-selection)
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-key-focus)
	--mod-calendar-day-background-color: var(--spectrum-calendar-day-background-focus)
	--mod-calendar-day-border-color: var(--spectrum-calendar-day-border-color-focus)

global css .spectrum-Calendar-date.is-today.is-selected@not(.is-range-selection)
	--mod-calendar-day-background-color-hover: var(--spectrum-calendar-day-today-background-selected-hover)

global css .spectrum-Calendar-date.is-selected@not(.is-range-selection)
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-cap-selected)
	--mod-calendar-day-background-color: var(--spectrum-calendar-day-background-cap-selected)
	--mod-calendar-day-background-layer-color: rgb(0 0 0 / 0%)
	--mod-calendar-day-text-font-weight: var(--spectrum-calendar-day-text-font-weight-cap-selected)

global css .spectrum-Calendar-date.is-selected
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-selected)
	--mod-calendar-day-background-color: var(--spectrum-calendar-day-background-cap-selected)
	--mod-calendar-day-background-layer-color: var(--spectrum-calendar-day-background-selected)

global css .spectrum-Calendar-date.is-today
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-today-text-color)
	--mod-calendar-day-border-color: var(--spectrum-calendar-day-today-border-color)
	--mod-calendar-day-text-font-weight: var(--spectrum-calendar-day-today-text-font-weight)

global css .spectrum-Calendar-date.is-disabled
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-disabled)
	--mod-calendar-day-text-color-selected: var(--spectrum-calendar-day-text-color-disabled)
	--mod-calendar-day-text-color-cap-selected: var(--spectrum-calendar-day-text-color-disabled)
	--mod-calendar-day-text-color-hover: var(--spectrum-calendar-day-text-color-disabled)
	--mod-calendar-day-text-color-key-focus: var(--spectrum-calendar-day-text-color-disabled)
	--mod-calendar-day-today-border-color: var(--spectrum-calendar-day-today-border-color-disabled)
	--mod-calendar-day-border-color-key-focus: rgb(0 0 0 / 0%)
	--mod-calendar-day-background-color-selected: var(--spectrum-calendar-day-background-color-selected-disabled)
	--mod-calendar-day-background-color-selected-hover: rgb(0 0 0 / 0%)
	--mod-calendar-day-background-color-cap-selected: rgb(0 0 0 / 0%)
	--mod-calendar-day-background-color-hover: rgb(0 0 0 / 0%)
	--mod-calendar-day-background-color-focus: rgb(0 0 0 / 0%)
	--mod-calendar-day-background-color-down: rgb(0 0 0 / 0%)
	--mod-calendar-day-text-font-weight: normal
	--mod-calendar-day-text-font-weight-selected: normal
	--mod-calendar-day-text-font-weight-cap-selected: normal
	pointer-events: none

global css .spectrum-Calendar-date.is-disabled.is-selected
	--mod-calendar-day-background-layer-color: var(--spectrum-calendar-day-background-selected)

# ---- @spectrum-css/calendar/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-calendar-day-background-color-selected-disabled: rgb(var(--spectrum-gray-200-rgb), 0.4)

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
	--spectrum-texfield-animation-duration: var(--spectrum-animation-duration-100)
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
	transition-duration: var(--mod-texfield-animation-duration, var(--spectrum-texfield-animation-duration))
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
	transition-duration: var(--mod-texfield-animation-duration, var(--spectrum-texfield-animation-duration))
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

# ---- @spectrum-css/pickerbutton/dist/index.css

global css .spectrum-PickerButton
	--spectrum-picker-button-background-color: var(--spectrum-gray-100)
	--spectrum-picker-button-background-color-hover: var(--spectrum-gray-200)
	--spectrum-picker-button-background-color-down: var(--spectrum-gray-200)
	--spectrum-picker-button-background-color-key-focus: var(--spectrum-gray-200)
	--spectrum-picker-button-border-color: none
	--spectrum-picker-button-border-radius: var(--spectrum-corner-radius-75)
	--spectrum-picker-button-border-radius-rounded-sided: var(--spectrum-corner-radius-200)
	--spectrum-picker-button-border-radius-sided: var(--spectrum-corner-radius-75)
	--spectrum-picker-button-border-width: 0px
	--spectrum-picker-button-padding: 4px
	--spectrum-picker-button-height: var(--spectrum-component-height-100)
	--spectrum-picker-button-width: var(--spectrum-component-height-100)
	--spectrum-picker-button-gap: var(--spectrum-text-to-visual-50)
	--spectrum-picker-button-label-padding: var(--spectrum-text-to-visual-50)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-100)
	--spectrum-picker-button-icon-color: var(--spectrum-neutral-content-color-default)
	--spectrum-picker-button-icon-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-picker-button-icon-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-picker-button-icon-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-picker-button-font-color: var(--spectrum-neutral-content-color-default)
	--spectrum-picker-button-font-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-picker-button-font-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-picker-button-font-color-key-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-picker-button-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-picker-button-font-style: var(--spectrum-default-font-style)
	--spectrum-picker-button-font-weight: var(--spectrum-body-sans-serif-font-weight)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-100)
	--spectrum-picker-button-border-radius-rounded: var(--spectrum-corner-radius-200)
	--spectrum-picker-button-background-animation-duration: var(--spectrum-animation-duration-100)

global css @media(hover: hover)
	.spectrum-PickerButton@hover
		--mod-picker-button-background-color: var(--mod-picker-button-background-color-hover, var(--spectrum-picker-button-background-color-hover))
		--mod-picker-button-font-color: var(--mod-picker-button-font-color-hover, var(--spectrum-picker-button-font-color-hover))
		--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-hover, var(--spectrum-picker-button-icon-color-hover))

global css .spectrum-PickerButton.is-open, .spectrum-PickerButton@active
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-down, var(--spectrum-picker-button-background-color-down))
	--mod-picker-button-font-color: var(--mod-picker-button-font-color-down, var(--spectrum-picker-button-font-color-down))
	--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-down, var(--spectrum-picker-button-icon-color-down))

global css .spectrum-PickerButton.is-focused, .spectrum-PickerButton.is-keyboardFocused, .spectrum-PickerButton@focus, .spectrum-PickerButton@focus-visible
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-key-focus, var(--spectrum-picker-button-background-color-key-focus))
	--mod-picker-button-font-color: var(--mod-picker-button-font-color-key-focus, var(--spectrum-picker-button-font-color-key-focus))
	--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-key-focus, var(--spectrum-picker-button-icon-color-key-focus))

global css .spectrum-PickerButton@disabled
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-background-color-hover: var(--mod-picker-button-background-color-hover-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-background-color-down: var(--mod-picker-button-background-color-down-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-border-color: var(--mod-picker-button-border-color-disabled, var(--spectrum-disabled-background-color))
	--mod-picker-button-font-color: var(--mod-picker-button-font-color-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-font-color-hover: var(--mod-picker-button-font-color-hover-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-font-color-down: var(--mod-picker-button-font-color-down-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-icon-color: var(--mod-picker-button-icon-color-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-icon-color-hover: var(--mod-picker-button-icon-color-hover-disabled, var(--spectrum-disabled-content-color))
	--mod-picker-button-icon-color-down: var(--mod-picker-button-icon-color-down-disabled, var(--spectrum-disabled-content-color))

global css .spectrum-PickerButton.spectrum-PickerButton--quiet
	--mod-picker-button-background-color: var(--mod-picker-button-background-color-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-background-color-hover: var(--mod-picker-button-background-color-hover-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-background-color-down: var(--mod-picker-button-background-color-down-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-background-color-key-focus: var(--mod-picker-button-background-color-key-focus-quiet, rgb(0 0 0 / 0%))
	--mod-picker-button-border-color: var(--mod-picker-button-border-color-quiet, rgb(0 0 0 / 0%))

global css .spectrum-PickerButton.spectrum-PickerButton--sizeS
	--spectrum-picker-button-height: var(--spectrum-component-height-75)
	--spectrum-picker-button-width: var(--spectrum-component-height-75)
	--spectrum-picker-button-label-padding: var(--spectrum-spacing-75)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-75)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-75)

global css .spectrum-PickerButton.spectrum-PickerButton--sizeL
	--spectrum-picker-button-height: var(--spectrum-component-height-200)
	--spectrum-picker-button-width: var(--spectrum-component-height-200)
	--spectrum-picker-button-label-padding: var(--spectrum-text-to-visual-200)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-200)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-200)

global css .spectrum-PickerButton.spectrum-PickerButton--sizeXL
	--spectrum-picker-button-height: var(--spectrum-component-height-300)
	--spectrum-picker-button-width: var(--spectrum-component-height-300)
	--spectrum-picker-button-label-padding: var(--spectrum-text-to-visual-300)
	--spectrum-picker-button-font-size: var(--spectrum-font-size-300)
	--spectrum-picker-button-fill-padding: var(--spectrum-field-edge-to-disclosure-icon-300)

global css .spectrum-PickerButton
	border-style: none
	background-color: initial
	block-size: var(--mod-picker-button-width, var(--spectrum-picker-button-width))
	display: flex
	justify-content: center
	align-items: center
	box-sizing: border-box
	padding: var(--mod-picker-button-padding, var(--spectrum-picker-button-padding))

global css .spectrum-PickerButton.spectrum-PickerButton--uiicononly
	inline-size: var(--mod-picker-button-height, var(--spectrum-picker-button-height))

global css .spectrum-PickerButton-label
	flex: 1 1 auto
	color: var(--mod-picker-button-font-color, var(--spectrum-picker-button-font-color))
	white-space: nowrap
	overflow: hidden
	padding-block-end: var(--mod-picker-button-label-padding, var(--spectrum-picker-button-label-padding))
	padding-block-start: var(--mod-picker-button-label-padding, var(--spectrum-picker-button-label-padding))
	font-family: var(--mod-picker-button-font-family, var(--spectrum-picker-button-font-family))
	font-style: var(--mod-picker-button-font-style, var(--spectrum-picker-button-font-style))
	font-weight: var(--mod-picker-button-font-weight, var(--spectrum-picker-button-font-weight))
	font-size: var(--mod-picker-button-font-size, var(--spectrum-picker-button-font-size))

global css .spectrum-PickerButton--uiicononly .spectrum-PickerButton-label
	display: none

global css .spectrum-PickerButton-fill
	display: flex
	align-items: center
	justify-content: center
	box-sizing: border-box
	block-size: 100%
	inline-size: 100%
	gap: var(--mod-picker-button-gap, var(--spectrum-picker-button-gap))
	background-color: var(--mod-picker-button-background-color, var(--spectrum-picker-button-background-color))
	border-color: var(--mod-picker-button-border-color, var(--spectrum-picker-button-border-color))
	border-width: var(--mod-picker-button-border-width, var(--spectrum-picker-button-border-width))
	border-style: solid
	padding: calc(var(--mod-picker-button-fill-padding, var(--spectrum-picker-button-fill-padding)) - var(--mod-picker-button-padding, var(--spectrum-picker-button-padding)) - var(--mod-picker-button-border-width, var(--spectrum-picker-button-border-width)))
	border-end-end-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	border-end-start-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	border-start-end-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	border-start-start-radius: var(--mod-picker-button-border-radius, var(--spectrum-picker-button-border-radius))
	transition-property: border-color
	transition-duration: var(--mod-picker-button-background-animation-duration, var(--spectrum-picker-button-background-animation-duration))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-PickerButton--right .spectrum-PickerButton-fill
	border-end-start-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))
	border-start-start-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))

global css .spectrum-PickerButton--right.spectrum-PickerButton--rounded .spectrum-PickerButton-fill
	border-end-start-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))
	border-start-start-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))

global css .spectrum-PickerButton--left .spectrum-PickerButton-fill
	border-end-end-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))
	border-start-end-radius: var(--mod-picker-button-border-radius-sided, var(--spectrum-picker-button-border-radius-sided))

global css .spectrum-PickerButton--left.spectrum-PickerButton--rounded .spectrum-PickerButton-fill
	border-end-end-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))
	border-start-end-radius: var(--mod-picker-button-border-radius-rounded-sided, var(--spectrum-picker-button-border-radius-rounded-sided))

global css .spectrum-PickerButton--rounded .spectrum-PickerButton-fill
	border-end-end-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))
	border-end-start-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))
	border-start-end-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))
	border-start-start-radius: var(--mod-picker-button-border-radius-rounded, var(--spectrum-picker-button-border-radius-rounded))

global css .spectrum-PickerButton--uiicononly .spectrum-PickerButton-fill
	padding: 0

global css .spectrum-PickerButton--textuiicon .spectrum-PickerButton-fill
	inline-size: auto

global css .spectrum-PickerButton-icon
	flex-shrink: 0
	color: var(--mod-picker-button-icon-color, var(--spectrum-picker-button-icon-color))

# ---- @spectrum-css/pickerbutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-picker-button-background-color: var(--spectrum-gray-200)
	--system-picker-button-background-color-hover: var(--spectrum-gray-300)
	--system-picker-button-background-color-down: var(--spectrum-gray-400)
	--system-picker-button-background-color-key-focus: var(--spectrum-gray-300)
	--system-picker-button-border-color: none
	--system-picker-button-border-radius: var(--spectrum-corner-radius-75)
	--system-picker-button-border-radius-rounded-sided: var(--spectrum-corner-radius-200)
	--system-picker-button-border-radius-sided: var(--spectrum-corner-radius-75)
	--system-picker-button-border-width: 0px
	--system-picker-button-padding: var(--spectrum-in-field-button-edge-to-fill)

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

# ==== Local styles of the DatePicker tag (kept by `bun run styles`) ====
#
# Everything the DatePicker adds to Spectrum. Spectrum's own rules are above.

global css .isn-DatePicker
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)

global css .isn-DatePicker-label
	display: block

# The calendar is a native popover. Everything that makes the popup element itself invisible
# is shared, on `.isn-Popup` in lib/popover.styles.imba, which this carries as well; what is
# left here is the calendar's own.

global css .isn-DatePicker-card
	position: static

# The month's two steps are Spectrum action buttons with a drawn chevron rather than an icon
# font, so they take their size from the button around them.
global css .isn-DatePicker-step
	display: inline-flex
	align-items: center
	justify-content: center

global css .isn-DatePicker-stepMark
	inline-size: var(--mod-date-picker-step-size, var(--spectrum-workflow-icon-size-100))
	block-size: var(--mod-date-picker-step-size, var(--spectrum-workflow-icon-size-100))

global css .isn-DatePicker-calendarMark
	inline-size: var(--mod-date-picker-icon-size, var(--spectrum-workflow-icon-size-100))
	block-size: var(--mod-date-picker-icon-size, var(--spectrum-workflow-icon-size-100))

# Spectrum lays each weekday heading out as a flex column, which takes the `th` out of the
# table: the headings then stack down the left instead of running across the week. They are
# table cells here, bottom-aligned as Spectrum wants them.
global css .isn-DatePicker .spectrum-Calendar-dayOfWeek
	display: table-cell
	vertical-align: bottom
	text-align: center

# The strip between the two ends of a range. Spectrum paints a day's bar from
# `--mod-calendar-day-background-layer-color` and its circle from
# `--mod-calendar-day-background-color`, and sets both on `.is-selected` — which, applied to
# every day of a range, draws a circle on each one. The days between the ends get the bar
# alone, so a range reads as one stretch with a cap at each end.
global css .isn-DatePicker .spectrum-Calendar-date.is-range-selection@not(.is-selection-start)@not(.is-selection-end)
	--mod-calendar-day-background-layer-color: var(--spectrum-calendar-day-background-selected)
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-selected)

# The field is `readonly` because the calendar does the typing — but Spectrum draws a
# read-only text field with no border at all, which left the date picker as a date floating on
# the page. The border comes back here, and goes away again only when the page itself says the
# field is read-only, which is what Spectrum's look is for.
global css .isn-DatePicker .spectrum-DatePicker-input
	border-color: var(--highcontrast-textfield-border-color, var(--mod-textfield-border-color, var(--spectrum-textfield-border-color)))

global css .isn-DatePicker.is-read-only .spectrum-DatePicker-input
	border-color: rgb(0 0 0 / 0%)

# A field asked to fill its column takes the width it is given, rather than Spectrum's own.
global css .isn-DatePicker.is-full-width
	display: flex
	inline-size: 100%

global css .isn-DatePicker.is-full-width .spectrum-DatePicker
	inline-size: 100%
	max-inline-size: none

# A range is two fields and a dash. Spectrum gives each a width of its own; a picker told to
# fill its column shares what it is given between them instead.
global css .isn-DatePicker.is-full-width.is-range .spectrum-DatePicker-textfield
	flex: 1
	inline-size: auto
	min-inline-size: 0

# A day is a button inside its cell: it takes the keyboard, so it shows where the keyboard is.
global css .isn-DatePicker-day
	cursor: pointer

global css .isn-DatePicker-day.is-disabled
	cursor: default

global css .isn-DatePicker-day@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--highcontrast-date-picker-focus-color, var(--mod-date-picker-focus-color, var(--spectrum-focus-indicator-color)))
	outline-offset: var(--spectrum-focus-indicator-gap)

# The field is read by the calendar rather than typed in, so it keeps a pointer cursor: it is
# a thing to press, not a thing to write in.
global css .isn-DatePicker .spectrum-DatePicker-input
	cursor: pointer

global css .isn-DatePicker .spectrum-DatePicker-input@disabled
	cursor: default

# A range's two values need room either side of the dash between them, and a quiet picker had
# none. Spectrum gives each field that room — `padding-inline-end` on the start field,
# `padding-inline-start` on the end one — but a quiet text field sets the `padding-inline`
# shorthand to zero on its input, and that rule comes later in Spectrum's own sheet at the same
# specificity, so it wipes both out. The dash itself lives in a zero-width element whose glyph
# overhangs the boundary between the fields, so with the padding gone the end value starts
# directly underneath it. These put the same room back for a quiet range, at a higher
# specificity so the shorthand no longer wins.
global css .isn-DatePicker .spectrum-DatePicker--quiet .spectrum-DatePicker-input.spectrum-DatePicker-startField
	padding-inline-end: var(--mod-datepicker-range-dash-spacing, var(--spectrum-datepicker-generic-padding))

global css .isn-DatePicker .spectrum-DatePicker--quiet .spectrum-DatePicker-input.spectrum-DatePicker-endField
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
#   --mod-date-picker-focus-color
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
#   --mod-calendar-border-radius-reset
#   --mod-calendar-border-width-reset
#   --mod-calendar-button-icon-color
#   --mod-calendar-day-background-color
#   --mod-calendar-day-background-color-cap-selected
#   --mod-calendar-day-background-color-down
#   --mod-calendar-day-background-color-hover
#   --mod-calendar-day-background-color-key-focus
#   --mod-calendar-day-background-color-selected
#   --mod-calendar-day-background-color-selected-hover
#   --mod-calendar-day-background-layer-color
#   --mod-calendar-day-border-color
#   --mod-calendar-day-border-color-key-focus
#   --mod-calendar-day-border-size
#   --mod-calendar-day-fill-content
#   --mod-calendar-day-fill-display
#   --mod-calendar-day-height
#   --mod-calendar-day-padding
#   --mod-calendar-day-text-color
#   --mod-calendar-day-text-color-cap-selected
#   --mod-calendar-day-text-color-disabled
#   --mod-calendar-day-text-color-hover
#   --mod-calendar-day-text-color-key-focus
#   --mod-calendar-day-text-color-selected
#   --mod-calendar-day-text-font-weight
#   --mod-calendar-day-text-font-weight-cap-selected
#   --mod-calendar-day-text-font-weight-selected
#   --mod-calendar-day-text-size
#   --mod-calendar-day-text-size-han
#   --mod-calendar-day-title-text-color
#   --mod-calendar-day-title-text-font-weight
#   --mod-calendar-day-title-text-size
#   --mod-calendar-day-today-background-color-selected-hover
#   --mod-calendar-day-today-border-color
#   --mod-calendar-day-today-border-color-disabled
#   --mod-calendar-day-today-text-color
#   --mod-calendar-day-today-text-font-weight
#   --mod-calendar-day-visibility
#   --mod-calendar-day-width
#   --mod-calendar-margin-x
#   --mod-calendar-margin-y
#   --mod-calendar-title-height
#   --mod-calendar-title-text-letter-spacing
#   --mod-calendar-title-text-size
#   --mod-calendar-width
#   --mod-picker-button-background-animation-duration
#   --mod-picker-button-background-color
#   --mod-picker-button-background-color-disabled
#   --mod-picker-button-background-color-down
#   --mod-picker-button-background-color-down-disabled
#   --mod-picker-button-background-color-down-quiet
#   --mod-picker-button-background-color-hover
#   --mod-picker-button-background-color-hover-disabled
#   --mod-picker-button-background-color-hover-quiet
#   --mod-picker-button-background-color-key-focus
#   --mod-picker-button-background-color-key-focus-quiet
#   --mod-picker-button-background-color-quiet
#   --mod-picker-button-border-color
#   --mod-picker-button-border-color-disabled
#   --mod-picker-button-border-color-quiet
#   --mod-picker-button-border-radius
#   --mod-picker-button-border-radius-rounded
#   --mod-picker-button-border-radius-rounded-sided
#   --mod-picker-button-border-radius-sided
#   --mod-picker-button-border-width
#   --mod-picker-button-fill-padding
#   --mod-picker-button-font-color
#   --mod-picker-button-font-color-disabled
#   --mod-picker-button-font-color-down
#   --mod-picker-button-font-color-down-disabled
#   --mod-picker-button-font-color-hover
#   --mod-picker-button-font-color-hover-disabled
#   --mod-picker-button-font-color-key-focus
#   --mod-picker-button-font-family
#   --mod-picker-button-font-size
#   --mod-picker-button-font-style
#   --mod-picker-button-font-weight
#   --mod-picker-button-gap
#   --mod-picker-button-height
#   --mod-picker-button-icon-color
#   --mod-picker-button-icon-color-disabled
#   --mod-picker-button-icon-color-down
#   --mod-picker-button-icon-color-down-disabled
#   --mod-picker-button-icon-color-hover
#   --mod-picker-button-icon-color-hover-disabled
#   --mod-picker-button-icon-color-key-focus
#   --mod-picker-button-label-padding
#   --mod-picker-button-padding
#   --mod-picker-button-width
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
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
#   --mod-overlay-animation-duration-opened
#   --mod-texfield-animation-duration
#   --mod-text-area-min-block-size
#   --mod-text-area-min-block-size-quiet
#   --mod-text-area-min-inline-size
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
#   --mod-textfield-corner-radius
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
