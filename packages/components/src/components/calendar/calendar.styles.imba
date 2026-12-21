# Spectrum calendar
#
# Every rule this component is drawn with. It started as @spectrum-css/calendar, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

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

# ---- What the Calendar tag adds to the rules above ----
#
# Everything the Calendar adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Calendar-host
	display: inline-block

# Spectrum lays each weekday heading out as a flex column, which takes the `th` out of the
# table: the headings then stack down the left instead of running across the week. They are
# table cells here, bottom-aligned as Spectrum wants them.
global css .spectrum-Calendar-host .spectrum-Calendar-dayOfWeek
	display: table-cell
	vertical-align: bottom
	text-align: center

# The strip between the two ends of a range. Spectrum paints a day's bar from
# `--mod-calendar-day-background-layer-color` and its circle from
# `--mod-calendar-day-background-color`, and sets both on `.is-selected` — which, applied to
# every day of a range, draws a circle on each one. The days between the ends get the bar
# alone, so a range reads as one stretch with a cap at each end.
global css .spectrum-Calendar-host .spectrum-Calendar-date.is-range-selection@not(.is-selection-start)@not(.is-selection-end)
	--mod-calendar-day-background-layer-color: var(--spectrum-calendar-day-background-selected)
	--mod-calendar-day-text-color: var(--spectrum-calendar-day-text-color-selected)

# A day is a button inside its cell: it takes the keyboard, so it shows where the keyboard is.
global css .spectrum-Calendar-day
	cursor: pointer

global css .spectrum-Calendar-day.is-disabled
	cursor: default

global css .spectrum-Calendar-day@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--mod-calendar-focus-color, var(--spectrum-focus-indicator-color))
	outline-offset: var(--spectrum-focus-indicator-gap)

# Spectrum's header is a three-column grid: chevron, title, chevron, each placed with `order`.
# With the year chevrons there are five things in it, so the header lays itself out in source
# order and the title takes what is left. Spectrum's own `order` rules are undone here rather
# than commented out of the generated part of this file, which `bun run styles` would write
# straight back.
global css .spectrum-Calendar-host .spectrum-Calendar-header
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-75)

global css .spectrum-Calendar-host .spectrum-Calendar-title, .spectrum-Calendar-host .spectrum-Calendar-prevMonth, .spectrum-Calendar-host .spectrum-Calendar-nextMonth
	order: unset

global css .spectrum-Calendar-host .spectrum-Calendar-title
	flex: 1
	text-align: center
	# order: unset

# Spectrum's action button keeps a minimum width that suits a button with a word in it. Four
# chevrons of that width leave the month with nothing: with the year steps on, the title came
# out as "Marc…". They are sized to their chevrons instead.
global css .spectrum-Calendar-step
	# order: unset
	flex: none
	display: inline-flex
	align-items: center
	justify-content: center
	min-inline-size: 0
	padding-inline: var(--spectrum-spacing-50)

# and the title takes what is left, rather than its own content width
global css .spectrum-Calendar-host .spectrum-Calendar-title
	min-inline-size: 0

# The two chevrons of a year step sit together, so it reads as one control that moves further
# rather than two that each move a month.
global css .spectrum-Calendar-step .spectrum-Calendar-chevron + .spectrum-Calendar-chevron
	margin-inline-start: -4px

global css .spectrum-Calendar-chevron
	inline-size: var(--spectrum-workflow-icon-size-75)
	block-size: var(--spectrum-workflow-icon-size-75)

global css .spectrum-Calendar-buttons
	display: flex
	justify-content: center
	flex-wrap: wrap
	gap: var(--spectrum-spacing-75)
	margin-block-start: var(--spectrum-spacing-100)

# A calendar out of use is read, not answered: it keeps its month and its marks, and says so
# rather than only looking it (`aria-disabled` on the group).
global css .spectrum-Calendar-host--disabled
	opacity: var(--mod-calendar-disabled-opacity, 0.4)

global css .spectrum-Calendar-host--disabled .spectrum-Calendar-day
	cursor: default
	pointer-events: none

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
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
#   --mod-calendar-disabled-opacity
#   --mod-calendar-focus-color
#   --mod-calendar-margin-x
#   --mod-calendar-margin-y
#   --mod-calendar-title-height
#   --mod-calendar-title-text-letter-spacing
#   --mod-calendar-title-text-size
#   --mod-calendar-width
