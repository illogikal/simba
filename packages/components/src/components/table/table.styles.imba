# Spectrum table
#
# Every rule this component is drawn with. It started as @spectrum-css/table, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/table/dist/index.css

global css .spectrum-Table--quiet
	--spectrum-table-header-background-color: var(--spectrum-transparent-white-25)
	--spectrum-table-row-background-color: var(--spectrum-transparent-white-25)

global css .spectrum-Table
	--spectrum-table-header-background-color: var(--spectrum-transparent-white-25)
	--spectrum-table-border-color: var(--spectrum-gray-200)
	--spectrum-table-divider-color: var(--spectrum-gray-200)
	--spectrum-table-row-background-color: var(--spectrum-gray-25)
	--spectrum-table-summary-row-background-color: var(--spectrum-gray-100)
	--spectrum-table-section-header-background-color: var(--spectrum-gray-100)
	--spectrum-table-icon-color-focus-hover: var(--spectrum-neutral-subdued-content-color-hover)

global css @media(forced-colors: active)
	.spectrum-Table
		--highcontrast-table-row-background-color: Canvas
		--highcontrast-table-row-text-color: CanvasText
		--highcontrast-table-divider-color: CanvasText
		--highcontrast-table-border-color: CanvasText
		--highcontrast-table-icon-color: CanvasText
		--highcontrast-table-icon-color-focus: Highlight
		--highcontrast-table-selected-row-background-color: Highlight
		--highcontrast-table-selected-row-text-color: HighlightText
		--highcontrast-table-selected-row-background-color-focus: Highlight
		--highcontrast-table-selected-row-text-color-focus: HighlightText
		--highcontrast-table-row-background-color-hover: Highlight
		--highcontrast-table-row-text-color-hover: HighlightText
		--highcontrast-table-section-header-text-color: Canvas
		--highcontrast-table-section-header-background-color: CanvasText
		--highcontrast-table-focus-indicator-color: Highlight
		--highcontrast-table-transition-duration: 0
	.spectrum-Table
		--highcontrast-table-selected-row-background-color: SelectedItem
		--highcontrast-table-selected-row-text-color: SelectedItemText
	.spectrum-Table-cell
		forced-color-adjust: none
	.spectrum-Table-row.is-focused .spectrum-Table-checkbox .spectrum-Checkbox-box@before, .spectrum-Table-row@focus-visible .spectrum-Table-checkbox .spectrum-Checkbox-box@before
		outline: var(--highcontrast-table-row-text-color-hover) 1px solid
	.spectrum-Table-row@hover .spectrum-Table-checkbox .spectrum-Checkbox-box@before
		outline: var(--highcontrast-table-row-text-color-hover) 1px solid
	.spectrum-Table-body.is-drop-target .spectrum-Table-row, .spectrum-Table-row.is-drop-target, .spectrum-Table-row.is-selected
		--highcontrast-table-cell-focus-indicator-color: var(--highcontrast-table-selected-row-text-color)
		--highcontrast-table-cell-focus-extra-offset: 1px
	.spectrum-Table-body.is-drop-target .spectrum-Table-row .spectrum-Table-checkbox .spectrum-Checkbox-box@before, .spectrum-Table-row.is-drop-target .spectrum-Table-checkbox .spectrum-Checkbox-box@before, .spectrum-Table-row.is-selected .spectrum-Table-checkbox .spectrum-Checkbox-box@before
		outline: var(--highcontrast-table-selected-row-text-color) 1px solid

global css .spectrum-Table
	--spectrum-table-cell-inline-spacing: var(--spectrum-table-edge-to-content)
	--spectrum-table-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-table-border-width: var(--spectrum-table-border-divider-width)
	--spectrum-table-outer-border-inline-width: var(--spectrum-table-border-divider-width)
	--spectrum-table-default-vertical-align: top
	--spectrum-table-header-vertical-align: middle
	--spectrum-table-header-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-table-row-font-family: var(--spectrum-sans-font-family-stack)
	--spectrum-table-row-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-table-row-font-style: var(--spectrum-default-font-style)
	--spectrum-table-row-line-height: var(--spectrum-line-height-100)
	--spectrum-table-border-color: var(--spectrum-gray-300)
	--spectrum-table-divider-color: var(--spectrum-gray-300)
	--spectrum-table-header-background-color: var(--spectrum-transparent-white-100)
	--spectrum-table-header-text-color: var(--spectrum-body-color)
	--spectrum-table-row-background-color: var(--spectrum-gray-50)
	--spectrum-table-row-text-color: var(--spectrum-neutral-content-color-default)
	--spectrum-table-selected-row-background-color: rgb(var(--spectrum-blue-900-rgb), var(--spectrum-table-selected-row-background-opacity))
	--spectrum-table-selected-row-background-color-non-emphasized: rgb(var(--spectrum-gray-700-rgb), var(--spectrum-table-selected-row-background-opacity-non-emphasized))
	--spectrum-table-row-background-color-hover: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-table-row-hover-opacity))
	--spectrum-table-row-active-color: rgb(var(--spectrum-gray-900-rgb), var(--spectrum-table-row-down-opacity))
	--spectrum-table-selected-row-background-color-focus: rgb(var(--spectrum-blue-900-rgb), var(--spectrum-table-selected-row-background-opacity-hover))
	--spectrum-table-selected-row-background-color-non-emphasized-focus: rgb(var(--spectrum-gray-700-rgb), var(--spectrum-table-selected-row-background-opacity-non-emphasized-hover))
	--spectrum-table-icon-color-default: var(--spectrum-neutral-subdued-content-color-default)
	--spectrum-table-icon-color-hover: var(--spectrum-neutral-subdued-content-color-hover)
	--spectrum-table-icon-color-active: var(--spectrum-neutral-subdued-content-color-down)
	--spectrum-table-icon-color-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-table-icon-color-focus-hover: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-table-icon-color-key-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--spectrum-table-focus-indicator-thickness: var(--spectrum-focus-indicator-thickness)
	--spectrum-table-focus-indicator-color: var(--spectrum-focus-indicator-color)
	--spectrum-table-drop-zone-background-color: rgb(var(--spectrum-drop-zone-background-color-rgb), var(--spectrum-drop-zone-background-color-opacity))
	--spectrum-table-drop-zone-outline-color: var(--spectrum-accent-visual-color)
	--spectrum-table-transition-duration: var(--spectrum-animation-duration-100)
	--spectrum-table-summary-row-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-table-summary-row-background-color: var(--spectrum-gray-200)
	--spectrum-table-section-header-font-weight: var(--spectrum-bold-font-weight)
	--spectrum-table-section-header-background-color: var(--spectrum-gray-200)
	--spectrum-table-collapsible-tier-indent: var(--spectrum-spacing-300)
	--spectrum-table-collapsible-disclosure-inline-spacing: 0px
	--spectrum-table-collapsible-icon-animation-duration: var(--spectrum-animation-duration-100)
	--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color, var(--mod-table-row-background-color, var(--spectrum-table-row-background-color)))
	--spectrum-table-selected-cell-background-color: var(--highcontrast-table-selected-row-background-color, var(--mod-table-selected-row-background-color-non-emphasized, var(--spectrum-table-selected-row-background-color-non-emphasized)))
	--spectrum-table-selected-cell-background-color-focus: var(--highcontrast-table-selected-row-background-color-focus, var(--mod-table-selected-row-background-color-non-emphasized-focus, var(--spectrum-table-selected-row-background-color-non-emphasized-focus)))
	--mod-thumbnail-size: var(--mod-table-thumbnail-size, var(--spectrum-table-thumbnail-size))

global css .spectrum-Table@dir(rtl), [dir="rtl"] .spectrum-Table
	--spectrum-logical-rotation: matrix(-1, 0, 0, 1, 0, 0)

global css .spectrum-Table, .spectrum-Table--sizeM
	--spectrum-table-min-header-height: var(--spectrum-component-height-100)
	--spectrum-table-header-top-to-text: var(--spectrum-table-column-header-row-top-to-text-medium)
	--spectrum-table-header-bottom-to-text: var(--spectrum-table-column-header-row-bottom-to-text-medium)
	--spectrum-table-min-row-height: var(--spectrum-table-row-height-medium-regular)
	--spectrum-table-row-top-to-text: var(--spectrum-table-row-top-to-text-medium-regular)
	--spectrum-table-row-bottom-to-text: var(--spectrum-table-row-bottom-to-text-medium-regular)
	--spectrum-table-icon-to-text: var(--spectrum-text-to-visual-100)
	--spectrum-table-row-font-size: var(--spectrum-font-size-100)
	--spectrum-table-header-checkbox-block-spacing: var(--spectrum-table-header-row-checkbox-to-top-medium)
	--spectrum-table-row-checkbox-block-spacing: var(--spectrum-table-row-checkbox-to-top-medium-regular)
	--spectrum-table-section-header-min-height: var(--spectrum-table-section-header-row-height-medium)
	--spectrum-table-section-header-block-start-spacing: var(--spectrum-component-top-to-text-100)
	--spectrum-table-section-header-block-end-spacing: var(--spectrum-component-bottom-to-text-100)
	--spectrum-table-disclosure-icon-size: var(--spectrum-component-height-100)
	--spectrum-table-thumbnail-block-spacing: var(--spectrum-table-thumbnail-to-top-minimum-medium-regular)
	--spectrum-table-thumbnail-to-text: var(--spectrum-text-to-visual-100)
	--spectrum-table-thumbnail-size: var(--spectrum-thumbnail-size-300)

global css .spectrum-Table--sizeS
	--spectrum-table-min-header-height: var(--spectrum-component-height-100)
	--spectrum-table-header-top-to-text: var(--spectrum-table-column-header-row-top-to-text-small)
	--spectrum-table-header-bottom-to-text: var(--spectrum-table-column-header-row-bottom-to-text-small)
	--spectrum-table-min-row-height: var(--spectrum-table-row-height-small-regular)
	--spectrum-table-row-top-to-text: var(--spectrum-table-row-top-to-text-small-regular)
	--spectrum-table-row-bottom-to-text: var(--spectrum-table-row-bottom-to-text-small-regular)
	--spectrum-table-icon-to-text: var(--spectrum-text-to-visual-100)
	--spectrum-table-row-font-size: var(--spectrum-font-size-75)
	--spectrum-table-header-checkbox-block-spacing: var(--spectrum-table-header-row-checkbox-to-top-small)
	--spectrum-table-row-checkbox-block-spacing: var(--spectrum-table-row-checkbox-to-top-small-regular)
	--spectrum-table-section-header-min-height: var(--spectrum-table-section-header-row-height-small)
	--spectrum-table-section-header-block-start-spacing: var(--spectrum-component-top-to-text-75)
	--spectrum-table-section-header-block-end-spacing: var(--spectrum-component-bottom-to-text-75)
	--spectrum-table-disclosure-icon-size: var(--spectrum-component-height-75)
	--spectrum-table-thumbnail-block-spacing: var(--spectrum-table-thumbnail-to-top-minimum-small-regular)
	--spectrum-table-thumbnail-to-text: var(--spectrum-text-to-visual-100)
	--spectrum-table-thumbnail-size: var(--spectrum-thumbnail-size-200)

global css .spectrum-Table--sizeL
	--spectrum-table-min-header-height: var(--spectrum-component-height-200)
	--spectrum-table-header-top-to-text: var(--spectrum-table-column-header-row-top-to-text-large)
	--spectrum-table-header-bottom-to-text: var(--spectrum-table-column-header-row-bottom-to-text-large)
	--spectrum-table-min-row-height: var(--spectrum-table-row-height-large-regular)
	--spectrum-table-row-top-to-text: var(--spectrum-table-row-top-to-text-large-regular)
	--spectrum-table-row-bottom-to-text: var(--spectrum-table-row-bottom-to-text-large-regular)
	--spectrum-table-icon-to-text: var(--spectrum-text-to-visual-200)
	--spectrum-table-row-font-size: var(--spectrum-font-size-200)
	--spectrum-table-header-checkbox-block-spacing: var(--spectrum-table-header-row-checkbox-to-top-large)
	--spectrum-table-row-checkbox-block-spacing: var(--spectrum-table-row-checkbox-to-top-large-regular)
	--spectrum-table-section-header-min-height: var(--spectrum-table-section-header-row-height-large)
	--spectrum-table-section-header-block-start-spacing: var(--spectrum-component-top-to-text-200)
	--spectrum-table-section-header-block-end-spacing: var(--spectrum-component-bottom-to-text-200)
	--spectrum-table-disclosure-icon-size: var(--spectrum-component-height-200)
	--spectrum-table-thumbnail-block-spacing: var(--spectrum-table-thumbnail-to-top-minimum-large-regular)
	--spectrum-table-thumbnail-to-text: var(--spectrum-text-to-visual-200)
	--spectrum-table-thumbnail-size: var(--spectrum-thumbnail-size-500)

global css .spectrum-Table--sizeXL
	--spectrum-table-min-header-height: var(--spectrum-component-height-300)
	--spectrum-table-header-top-to-text: var(--spectrum-table-column-header-row-top-to-text-extra-large)
	--spectrum-table-header-bottom-to-text: var(--spectrum-table-column-header-row-bottom-to-text-extra-large)
	--spectrum-table-min-row-height: var(--spectrum-table-row-height-extra-large-regular)
	--spectrum-table-row-top-to-text: var(--spectrum-table-row-top-to-text-extra-large-regular)
	--spectrum-table-row-bottom-to-text: var(--spectrum-table-row-bottom-to-text-extra-large-regular)
	--spectrum-table-icon-to-text: var(--spectrum-text-to-visual-300)
	--spectrum-table-row-font-size: var(--spectrum-font-size-300)
	--spectrum-table-header-checkbox-block-spacing: var(--spectrum-table-header-row-checkbox-to-top-extra-large)
	--spectrum-table-row-checkbox-block-spacing: var(--spectrum-table-row-checkbox-to-top-extra-large-regular)
	--spectrum-table-section-header-min-height: var(--spectrum-table-section-header-row-height-extra-large)
	--spectrum-table-section-header-block-start-spacing: var(--spectrum-component-top-to-text-300)
	--spectrum-table-section-header-block-end-spacing: var(--spectrum-component-bottom-to-text-300)
	--spectrum-table-disclosure-icon-size: var(--spectrum-component-height-300)
	--spectrum-table-thumbnail-block-spacing: var(--spectrum-table-thumbnail-to-top-minimum-extra-large-regular)
	--spectrum-table-thumbnail-to-text: var(--spectrum-text-to-visual-300)
	--spectrum-table-thumbnail-size: var(--spectrum-thumbnail-size-700)

global css .spectrum-Table--compact
	--mod-table-min-row-height: var(--mod-table-min-row-height--compact, var(--spectrum-table-row-height-medium-compact))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--compact, var(--spectrum-table-row-top-to-text-medium-compact))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--compact, var(--spectrum-table-row-bottom-to-text-medium-compact))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--compact, var(--spectrum-table-row-checkbox-to-top-medium-compact))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-compact, var(--spectrum-table-thumbnail-to-top-minimum-medium-compact))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-compact, var(--spectrum-thumbnail-size-200))

global css .spectrum-Table--compact.spectrum-Table--sizeS
	--mod-table-min-row-height: var(--mod-table-min-row-height--compact, var(--spectrum-table-row-height-small-compact))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--compact, var(--spectrum-table-row-top-to-text-small-compact))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--compact, var(--spectrum-table-row-bottom-to-text-small-compact))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--compact, var(--spectrum-table-row-checkbox-to-top-small-compact))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-compact, var(--spectrum-table-thumbnail-to-top-minimum-small-compact))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-compact, var(--spectrum-thumbnail-size-50))

global css .spectrum-Table--compact.spectrum-Table--sizeL
	--mod-table-min-row-height: var(--mod-table-min-row-height--compact, var(--spectrum-table-row-height-large-compact))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--compact, var(--spectrum-table-row-top-to-text-large-compact))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--compact, var(--spectrum-table-row-bottom-to-text-large-compact))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--compact, var(--spectrum-table-row-checkbox-to-top-large-compact))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-compact, var(--spectrum-table-thumbnail-to-top-minimum-large-compact))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-compact, var(--spectrum-thumbnail-size-300))

global css .spectrum-Table--compact.spectrum-Table--sizeXL
	--mod-table-min-row-height: var(--mod-table-min-row-height--compact, var(--spectrum-table-row-height-extra-large-compact))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--compact, var(--spectrum-table-row-top-to-text-extra-large-compact))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--compact, var(--spectrum-table-row-bottom-to-text-extra-large-compact))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--compact, var(--spectrum-table-row-checkbox-to-top-extra-large-compact))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-compact, var(--spectrum-table-thumbnail-to-top-minimum-extra-large-compact))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-compact, var(--spectrum-thumbnail-size-500))

global css .spectrum-Table--spacious
	--mod-table-min-row-height: var(--mod-table-min-row-height--spacious, var(--spectrum-table-row-height-medium-spacious))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--spacious, var(--spectrum-table-row-top-to-text-medium-spacious))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--spacious, var(--spectrum-table-row-bottom-to-text-medium-spacious))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--spacious, var(--spectrum-table-row-checkbox-to-top-medium-spacious))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-spacious, var(--spectrum-table-thumbnail-to-top-minimum-medium-spacious))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-spacious, var(--spectrum-thumbnail-size-500))

global css .spectrum-Table--spacious.spectrum-Table--sizeS
	--mod-table-min-row-height: var(--mod-table-min-row-height--spacious, var(--spectrum-table-row-height-small-spacious))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--spacious, var(--spectrum-table-row-top-to-text-small-spacious))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--spacious, var(--spectrum-table-row-bottom-to-text-small-spacious))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--spacious, var(--spectrum-table-row-checkbox-to-top-small-spacious))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-spacious, var(--spectrum-table-thumbnail-to-top-minimum-small-spacious))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-spacious, var(--spectrum-thumbnail-size-300))

global css .spectrum-Table--spacious.spectrum-Table--sizeL
	--mod-table-min-row-height: var(--mod-table-min-row-height--spacious, var(--spectrum-table-row-height-large-spacious))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--spacious, var(--spectrum-table-row-top-to-text-large-spacious))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--spacious, var(--spectrum-table-row-bottom-to-text-large-spacious))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--spacious, var(--spectrum-table-row-checkbox-to-top-large-spacious))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-spacious, var(--spectrum-table-thumbnail-to-top-minimum-large-spacious))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-spacious, var(--spectrum-thumbnail-size-700))

global css .spectrum-Table--spacious.spectrum-Table--sizeXL
	--mod-table-min-row-height: var(--mod-table-min-row-height--spacious, var(--spectrum-table-row-height-extra-large-spacious))
	--mod-table-row-top-to-text: var(--mod-table-row-top-to-text--spacious, var(--spectrum-table-row-top-to-text-extra-large-spacious))
	--mod-table-row-bottom-to-text: var(--mod-table-row-bottom-to-text--spacious, var(--spectrum-table-row-bottom-to-text-extra-large-spacious))
	--mod-table-row-checkbox-block-spacing: var(--mod-table-row-checkbox-block-spacing--spacious, var(--spectrum-table-row-checkbox-to-top-extra-large-spacious))
	--mod-table-thumbnail-block-spacing: var(--mod-table-thumbnail-block-spacing-spacious, var(--spectrum-table-thumbnail-to-top-minimum-extra-large-spacious))
	--mod-table-thumbnail-size: var(--mod-table-thumbnail-size-spacious, var(--spectrum-thumbnail-size-800))

global css .spectrum-Table--emphasized
	--spectrum-table-selected-cell-background-color: var(--highcontrast-table-selected-row-background-color, var(--mod-table-selected-row-background-color, var(--spectrum-table-selected-row-background-color)))
	--spectrum-table-selected-cell-background-color-focus: var(--highcontrast-table-selected-row-background-color-focus, var(--mod-table-selected-row-background-color-focus, var(--spectrum-table-selected-row-background-color-focus)))

global css .spectrum-Table--quiet
	--mod-table-border-radius: var(--mod-table-border-radius--quiet, 0px)
	--mod-table-outer-border-inline-width: var(--mod-table-outer-border-inline-width--quiet, 0px)
	--mod-table-header-background-color: var(--mod-table-header-background-color--quiet, var(--spectrum-transparent-white-100))
	--mod-table-row-background-color: var(--mod-table-row-background-color--quiet, var(--spectrum-transparent-white-100))

global css .spectrum-Table-main, .spectrum-Table@not(.spectrum-Table-scroller)
	border-collapse: initial
	border-spacing: 0
	display: table

# The tag element around the chevron is not part of the picture: without this it is a block, and
# a block between the cell and the chevron is a line of its own above the column's words.
global css .spectrum-Table-arrowHost
	display: contents

global css .spectrum-Table-sortedIcon
	display: none
	# `initial` is baseline, which hangs a 10-pixel glyph off the bottom of the words it sits
	# beside. The menu icon in the same header is `middle`, and so is this.
	vertical-align: middle
	margin-inline-start: var(--mod-table-sort-icon-inline-start-spacing, 0)
	margin-inline-end: var(--mod-table-sort-icon-inline-end-spacing, var(--mod-table-icon-to-text, var(--spectrum-table-icon-to-text)))
	transition-property: transform
	transition-duration: var(--highcontrast-table-transition-duration, var(--mod-table-transition-duration, var(--spectrum-table-transition-duration)))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-Table-menuIcon
	vertical-align: middle
	margin-inline-start: var(--mod-table-icon-to-text, var(--spectrum-table-icon-to-text))

global css .spectrum-Table-headCell
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-default, var(--spectrum-table-icon-color-default)))
	box-sizing: border-box
	text-align: start
	vertical-align: var(--mod-table-header-vertical-align, var(--spectrum-table-header-vertical-align))
	font-family: var(--mod-table-header-font-family, var(--spectrum-table-row-font-family))
	font-size: var(--mod-table-header-font-size, var(--spectrum-table-row-font-size))
	font-weight: var(--mod-table-header-font-weight, var(--spectrum-table-header-font-weight))
	line-height: var(--mod-table-header-line-height, var(--spectrum-table-row-line-height))
	text-transform: var(--mod-table-header-text-transform, none)
	block-size: var(--mod-table-min-header-height, var(--spectrum-table-min-header-height))
	padding-block: var(--mod-table-header-top-to-text, var(--spectrum-table-header-top-to-text)) var(--mod-table-header-bottom-to-text, var(--spectrum-table-header-bottom-to-text))
	padding-inline: var(--mod-table-cell-inline-spacing, var(--spectrum-table-cell-inline-spacing))
	color: var(--mod-table-header-text-color, var(--spectrum-table-header-text-color))
	background-color: var(--mod-table-header-background-color, var(--spectrum-table-header-background-color))
	border-radius: 0
	transition-property: color
	transition-duration: var(--highcontrast-table-transition-duration, var(--mod-table-transition-duration, var(--spectrum-table-transition-duration)))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	cursor: var(--mod-table-cursor-style-header-default, initial)
	outline: 0

global css .spectrum-Table-headCell .spectrum-Table-menuIcon, .spectrum-Table-headCell .spectrum-Table-sortedIcon
	color: var(--spectrum-table-icon-color)

global css .spectrum-Table-headCell.is-sortable
	cursor: var(--mod-table-cursor-style-header-sortable, pointer)

global css .spectrum-Table-headCell.is-sortable@active
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color-focus, var(--mod-table-icon-color-active, var(--spectrum-table-icon-color-active)))

global css .spectrum-Table-headCell.is-sortable@focus
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color-focus, var(--mod-table-icon-color-focus, var(--spectrum-table-icon-color-focus)))

global css .spectrum-Table-headCell.is-sortable.is-keyboardFocused, .spectrum-Table-headCell.is-sortable@focus-visible
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color-focus, var(--mod-table-icon-color-key-focus, var(--spectrum-table-icon-color-key-focus)))

global css .spectrum-Table-headCell.is-sorted-asc .spectrum-Table-sortedIcon, .spectrum-Table-headCell.is-sorted-desc .spectrum-Table-sortedIcon
	display: inline-block

global css .spectrum-Table-headCell.is-sorted-asc .spectrum-Table-sortedIcon
	transform: rotate(-90deg)

global css .spectrum-Table-columnTitle
	display: inline-block

global css .spectrum-Table-cell--alignCenter
	text-align: center

global css .spectrum-Table-cell--alignRight
	text-align: end

global css .spectrum-Table-body
	position: relative
	border: none
	border-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))
	display: table-row-group

global css .spectrum-Table-body.is-drop-target
	--mod-table-border-color: rgb(0 0 0 / 0%)
	outline-width: var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness))
	outline-style: solid
	outline-color: var(--highcontrast-table-focus-indicator-color, var(--mod-table-drop-zone-outline-color, var(--spectrum-table-drop-zone-outline-color)))

global css .spectrum-Table-cell
	border-block-start: var(--mod-table-border-width, var(--spectrum-table-border-width)) solid var(--highcontrast-table-divider-color, var(--mod-table-divider-color, var(--spectrum-table-divider-color)))
	box-sizing: border-box
	font-size: var(--mod-table-row-font-size, var(--spectrum-table-row-font-size))
	font-weight: var(--mod-table-row-font-weight, var(--spectrum-table-row-font-weight))
	line-height: var(--mod-table-row-line-height, var(--spectrum-table-row-line-height))
	vertical-align: var(--mod-table-default-vertical-align, var(--spectrum-table-default-vertical-align))
	color: var(--highcontrast-table-row-text-color, var(--mod-table-row-text-color, var(--spectrum-table-row-text-color)))
	background-color: var(--spectrum-table-cell-background-color)
	block-size: var(--mod-table-min-row-height, var(--spectrum-table-min-row-height))
	padding-block-start: calc(var(--mod-table-row-top-to-text, var(--spectrum-table-row-top-to-text)) - var(--mod-table-border-width, var(--spectrum-table-border-width)))
	padding-block-end: var(--mod-table-row-bottom-to-text, var(--spectrum-table-row-bottom-to-text))
	padding-inline: calc(var(--mod-table-edge-to-content, var(--spectrum-table-edge-to-content)) - var(--mod-table-outer-border-inline-width, var(--spectrum-table-outer-border-inline-width)))

global css .spectrum-Table-body .spectrum-Table-row@first-child .spectrum-Table-cell
	border-block-start: var(--mod-table-border-width, var(--spectrum-table-border-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))

global css .spectrum-Table-body .spectrum-Table-row@last-child .spectrum-Table-cell
	border-block-end: var(--mod-table-border-width, var(--spectrum-table-border-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))

global css .spectrum-Table-body .spectrum-Table-row .spectrum-Table-cell@first-child
	border-inline-start: var(--mod-table-outer-border-inline-width, var(--spectrum-table-outer-border-inline-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))

global css .spectrum-Table-body .spectrum-Table-row .spectrum-Table-cell@last-child
	border-inline-end: var(--mod-table-outer-border-inline-width, var(--spectrum-table-outer-border-inline-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))

global css .spectrum-Table-row
	position: relative
	transition-property: background-color
	transition-duration: var(--highcontrast-table-transition-duration, var(--mod-table-transition-duration, var(--spectrum-table-transition-duration)))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	cursor: var(--mod-table-cursor-style-row-default, pointer)
	border-block-start: none

global css .spectrum-Table-row@first-child .spectrum-Table-cell@first-child
	border-start-start-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))

global css .spectrum-Table-row@first-child .spectrum-Table-cell@last-child
	border-start-end-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))

global css .spectrum-Table-row@last-child .spectrum-Table-cell@first-child
	border-end-start-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))

global css .spectrum-Table-row@last-child .spectrum-Table-cell@last-child
	border-end-end-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))

global css .spectrum-Table-row@first-child
	border-start-start-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))
	border-start-end-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))

global css .spectrum-Table-row@last-child
	border-end-start-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))
	border-end-end-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))

global css .spectrum-Table-row@focus
	outline: 0

global css .spectrum-Table-row.is-focused, .spectrum-Table-row@focus-visible
	--highcontrast-table-row-text-color: var(--highcontrast-table-row-text-color-hover)
	--highcontrast-table-icon-color: var(--highcontrast-table-row-text-color-hover)
	--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color-hover, var(--mod-table-row-background-color-hover, var(--spectrum-table-row-background-color-hover)))

global css .spectrum-Table-row@active
	--highcontrast-table-row-text-color: var(--highcontrast-table-row-text-color-hover)
	--highcontrast-table-icon-color: var(--highcontrast-table-row-text-color-hover)
	--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color-hover, var(--mod-table-row-active-color, var(--spectrum-table-row-active-color)))

global css .spectrum-Table-row.is-selected
	--highcontrast-table-row-text-color: var(--highcontrast-table-selected-row-text-color)
	--highcontrast-table-icon-color: var(--highcontrast-table-selected-row-text-color)
	--spectrum-table-cell-background-color: var(--highcontrast-table-selected-row-background-color, var(--spectrum-table-selected-cell-background-color))

global css .spectrum-Table-row.is-selected.is-focused, .spectrum-Table-row.is-selected@focus-visible
	--highcontrast-table-row-text-color: var(--highcontrast-table-selected-row-text-color-focus)
	--highcontrast-table-icon-color: var(--highcontrast-table-selected-row-text-color-focus)
	--spectrum-table-cell-background-color: var(--highcontrast-table-selected-row-background-color-focus, var(--spectrum-table-selected-cell-background-color-focus))

global css .spectrum-Table-body.is-drop-target .spectrum-Table-row, .spectrum-Table-row.is-drop-target
	--highcontrast-table-row-text-color: var(--highcontrast-table-selected-row-text-color)
	--highcontrast-table-icon-color: var(--highcontrast-table-selected-row-text-color)
	--spectrum-table-cell-background-color: var(--highcontrast-table-selected-row-background-color, var(--mod-table-drop-zone-background-color, var(--spectrum-table-drop-zone-background-color)))

global css .spectrum-Table-row.is-drop-target
	--mod-table-border-color: var(--highcontrast-table-focus-indicator-color, rgb(0 0 0 / 0%))
	outline-width: var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness))
	outline-style: solid
	outline-color: var(--highcontrast-table-focus-indicator-color, var(--mod-table-drop-zone-outline-color, var(--spectrum-table-drop-zone-outline-color)))
	outline-offset: calc(var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness)) * -1)

global css .spectrum-Table-row.is-drop-target .spectrum-Table-cell
	border-block-start-color: var(--highcontrast-table-focus-indicator-color, var(--mod-table-drop-zone-outline-color, var(--spectrum-table-drop-zone-outline-color)))

global css .spectrum-Table-cell, .spectrum-Table-headCell
	position: relative
	display: table-cell

global css .spectrum-Table-cell.is-focused, .spectrum-Table-cell@focus-visible, .spectrum-Table-headCell.is-focused, .spectrum-Table-headCell@focus-visible
	outline-width: var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness))
	outline-style: solid
	outline-color: var(--highcontrast-table-cell-focus-indicator-color, var(--highcontrast-table-focus-indicator-color, var(--mod-table-focus-indicator-color, var(--spectrum-table-focus-indicator-color))))
	outline-offset: calc(var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness)) * -1 - var(--highcontrast-table-cell-focus-extra-offset, 0px))

global css .spectrum-Table-cell--divider
	border-inline-end: var(--mod-table-border-width, var(--spectrum-table-border-width)) solid var(--highcontrast-table-divider-color, var(--mod-table-divider-color, var(--spectrum-table-divider-color)))

global css .spectrum-Table-row--summary
	--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color, var(--mod-table-summary-row-background-color, var(--spectrum-table-summary-row-background-color)))

global css .spectrum-Table-row--summary .spectrum-Table-cell
	font-weight: var(--mod-table-summary-row-font-weight, var(--spectrum-table-summary-row-font-weight))
	font-size: var(--mod-table-summary-row-font-size, var(--spectrum-table-row-font-size))
	font-family: var(--mod-table-summary-row-font-family, var(--spectrum-table-row-font-family))
	font-style: var(--mod-table-summary-row-font-style, var(--spectrum-table-row-font-style))
	line-height: var(--mod-table-summary-row-line-height, var(--spectrum-table-row-line-height))
	color: var(--highcontrast-table-row-text-color, var(--mod-table-summary-row-text-color, var(--spectrum-table-row-text-color)))

global css .spectrum-Table-row--sectionHeader
	--spectrum-table-cell-background-color: var(--highcontrast-table-section-header-background-color, var(--mod-table-section-header-background-color, var(--spectrum-table-section-header-background-color)))
	cursor: var(--mod-table-cursor-style-section-header, initial)

global css .spectrum-Table-row--sectionHeader .spectrum-Table-cell
	font-weight: var(--mod-table-section-header-font-weight, var(--spectrum-table-section-header-font-weight))
	text-align: start
	block-size: var(--mod-table-section-header-min-height, var(--spectrum-table-section-header-min-height))
	padding-block-start: calc(var(--mod-table-section-header-block-start-spacing, var(--spectrum-table-section-header-block-start-spacing)) - var(--mod-table-border-width, var(--spectrum-table-border-width)))
	padding-block-end: calc(var(--mod-table-section-header-block-end-spacing, var(--spectrum-table-section-header-block-end-spacing)) - var(--mod-table-border-width, var(--spectrum-table-border-width)))
	font-size: var(--mod-table-section-header-font-size, var(--spectrum-table-row-font-size))
	font-family: var(--mod-table-section-header-font-family, var(--spectrum-table-row-font-family))
	font-style: var(--mod-table-section-header-font-style, var(--spectrum-table-row-font-style))
	line-height: var(--mod-table-section-header-line-height, var(--spectrum-table-row-line-height))
	color: var(--highcontrast-table-section-header-text-color, var(--mod-table-section-header-text-color, var(--spectrum-table-row-text-color)))

global css .spectrum-Table-checkboxCell
	inline-size: var(--spectrum-checkbox-control-size-small)
	padding-inline-end: calc(var(--mod-table-checkbox-to-text, var(--spectrum-table-checkbox-to-text)) - var(--mod-table-edge-to-content, var(--spectrum-table-edge-to-content)))
	padding-block: 0

global css .spectrum-Table-checkboxCell .spectrum-Table-checkbox
	--mod-checkbox-spacing: 0px
	min-block-size: 0

global css .spectrum-Table-checkboxCell.spectrum-Table-cell .spectrum-Table-checkbox
	margin-block-start: calc(var(--mod-table-row-checkbox-block-spacing, var(--spectrum-table-row-checkbox-block-spacing)) - var(--mod-table-border-width, var(--spectrum-table-border-width)))
	margin-block-end: var(--mod-table-row-checkbox-block-spacing, var(--spectrum-table-row-checkbox-block-spacing))

global css .spectrum-Table-checkboxCell.spectrum-Table-headCell .spectrum-Table-checkbox
	margin-block-start: calc(var(--mod-table-header-checkbox-block-spacing, var(--spectrum-table-header-checkbox-block-spacing)) - var(--mod-table-border-width, var(--spectrum-table-border-width)))
	margin-block-end: var(--mod-table-header-checkbox-block-spacing, var(--spectrum-table-header-checkbox-block-spacing))

global css .spectrum-Table-head
	display: table-header-group

global css .spectrum-Table-head [role="row"], .spectrum-Table-row
	display: table-row

global css .spectrum-Table-scroller
	--spectrum-table-header-background-color: var(--mod-table-header-background-color-scrollable, var(--spectrum-background-layer-1-color, var(--spectrum-gray-75)))
	box-sizing: border-box
	display: inline-block
	position: relative
	overflow: auto
	border-radius: var(--mod-table-border-radius, var(--spectrum-table-border-radius))
	border-block: var(--mod-table-border-width, var(--spectrum-table-border-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))
	border-inline: var(--mod-table-outer-border-inline-width, var(--spectrum-table-outer-border-inline-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))
	scroll-padding-top: var(--mod-table-current-header-height, calc(var(--mod-table-header-line-height, var(--spectrum-table-row-line-height)) * var(--mod-table-header-font-size, var(--spectrum-table-row-font-size)) + var(--mod-table-header-top-to-text, var(--spectrum-table-header-top-to-text)) + var(--mod-table-header-bottom-to-text, var(--spectrum-table-header-bottom-to-text)) + var(--mod-table-border-width, var(--spectrum-table-border-width))))

global css .spectrum-Table-scroller.spectrum-Table--quiet
	border-block-start: none

global css .spectrum-Table-scroller .spectrum-Table-head
	position: sticky
	inset-block-start: 0
	z-index: 1

global css .spectrum-Table-scroller .spectrum-Table-headCell
	border-block-end: var(--mod-table-border-width, var(--spectrum-table-border-width)) solid var(--highcontrast-table-border-color, var(--mod-table-border-color, var(--spectrum-table-border-color)))

global css .spectrum-Table-scroller .spectrum-Table-body .spectrum-Table-row@first-child .spectrum-Table-cell
	border-block-start: none
	border-radius: 0

global css .spectrum-Table-scroller .spectrum-Table-body .spectrum-Table-row@last-child .spectrum-Table-cell
	border-block-end: none
	border-radius: 0

global css .spectrum-Table-scroller .spectrum-Table-body .spectrum-Table-row .spectrum-Table-cell@first-child
	border-inline-start: none

global css .spectrum-Table-scroller .spectrum-Table-body .spectrum-Table-row .spectrum-Table-cell@last-child
	border-inline-end: none

global css .spectrum-Table-row--collapsible
	--spectrum-table-row-tier: 0

global css .spectrum-Table-row--collapsible[data-tier="1"]
	--spectrum-table-row-tier: 1

global css .spectrum-Table-row--collapsible[data-tier="2"]
	--spectrum-table-row-tier: 2

global css .spectrum-Table-row--collapsible[data-tier="3"]
	--spectrum-table-row-tier: 3

global css .spectrum-Table-row--collapsible[data-tier="4"]
	--spectrum-table-row-tier: 4

global css .spectrum-Table-row--collapsible[data-tier="5"]
	--spectrum-table-row-tier: 5

global css .spectrum-Table-row--collapsible[data-tier="6"]
	--spectrum-table-row-tier: 6

global css .spectrum-Table-row--collapsible .spectrum-Table-checkboxCell
	padding-inline-end: 0

global css .spectrum-Table-row--collapsible.is-last-tier .spectrum-Table-cell--collapsible
	padding-inline-start: calc(var(--spectrum-table-row-tier) * var(--spectrum-table-collapsible-tier-indent) + var(--mod-table-disclosure-icon-size, var(--spectrum-table-disclosure-icon-size)) + var(--mod-table-collapsible-disclosure-inline-spacing, var(--spectrum-table-collapsible-disclosure-inline-spacing)) * 2)

global css .spectrum-Table-row--collapsible.is-last-tier .spectrum-Table-disclosureIcon
	display: none

global css .spectrum-Table-row--collapsible .spectrum-Table-disclosureIcon
	margin-inline: var(--mod-table-collapsible-disclosure-inline-spacing, var(--spectrum-table-collapsible-disclosure-inline-spacing))
	margin-block-start: max(0px, calc((var(--mod-table-min-row-height, var(--spectrum-table-min-row-height)) - var(--mod-table-disclosure-icon-size, var(--spectrum-table-disclosure-icon-size))) / 2))

global css .spectrum-Table-row--collapsible[hidden]
	display: none

global css .spectrum-Table-cell--collapsible
	padding-inline-start: calc(var(--spectrum-table-row-tier, 0px) * var(--spectrum-table-collapsible-tier-indent))
	padding-block: 0

global css .spectrum-Table-collapseInner
	display: flex
	flex-direction: row
	flex-wrap: nowrap
	justify-content: flex-start
	align-items: flex-start

global css .spectrum-Table-collapseInner .spectrum-Table-collapseContent
	padding-block-start: calc(var(--mod-table-row-top-to-text, var(--spectrum-table-row-top-to-text)) - var(--mod-table-border-width, var(--spectrum-table-border-width)))
	padding-block-end: var(--mod-table-row-bottom-to-text, var(--spectrum-table-row-bottom-to-text))

global css .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-default, var(--spectrum-table-icon-color-default)))
	# Not the disclosure size: that is the button's hit area, and Spectrum puts it here because
	# upstream the icon *is* the button. Here a real button wraps it, so this rule sizing the
	# glyph stretched a 10-pixel chevron to 32.
	flex-grow: 0
	flex-shrink: 0
	transition-property: transform
	transition-duration: var(--mod-table-collapsible-icon-animation-duration, var(--spectrum-table-collapsible-icon-animation-duration))
	transition-timing-function: ease
	transition-delay: 0s
	border-radius: 0
	background: rgb(0 0 0 / 0%)
	border: 0
	color: var(--spectrum-table-icon-color)
	transform: var(--spectrum-logical-rotation, initial)

global css .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon[aria-expanded="true"]
	transform: var(--spectrum-logical-rotation, initial) rotate(90deg)

global css .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon@after
	display: none

global css .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon@active
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-active, var(--spectrum-table-icon-color-active)))

global css .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon@focus
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-focus, var(--spectrum-table-icon-color-focus)))

global css @media(hover: hover)
	.spectrum-Table-headCell.is-sortable@hover
		--spectrum-table-icon-color: var(--highcontrast-table-icon-color-focus, var(--mod-table-icon-color-hover, var(--spectrum-table-icon-color-hover)))
	.spectrum-Table-headCell.is-sortable@focus@hover
		--spectrum-table-icon-color: var(--highcontrast-table-icon-color-focus, var(--mod-table-icon-color-focus-hover, var(--spectrum-table-icon-color-focus-hover)))
	.spectrum-Table-row@hover
		--highcontrast-table-row-text-color: var(--highcontrast-table-row-text-color-hover)
		--highcontrast-table-icon-color: var(--highcontrast-table-row-text-color-hover)
		--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color-hover, var(--mod-table-row-background-color-hover, var(--spectrum-table-row-background-color-hover)))
	.spectrum-Table-row.is-selected@hover
		--highcontrast-table-row-text-color: var(--highcontrast-table-selected-row-text-color-focus)
		--highcontrast-table-icon-color: var(--highcontrast-table-selected-row-text-color-focus)
		--spectrum-table-cell-background-color: var(--highcontrast-table-selected-row-background-color-focus, var(--spectrum-table-selected-cell-background-color-focus))
	.spectrum-Table-row--sectionHeader@hover
		--highcontrast-table-row-text-color: var(--highcontrast-table-section-header-text-color)
		--spectrum-table-cell-background-color: var(--highcontrast-table-section-header-background-color, var(--mod-table-section-header-background-color, var(--spectrum-table-section-header-background-color)))
	.spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon@hover
		--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-hover, var(--spectrum-table-icon-color-hover)))
	.spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon@focus@hover
		--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-focus-hover, var(--spectrum-table-icon-color-focus-hover)))

global css .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon.is-keyboardFocused, .spectrum-Table-disclosureIcon.spectrum-Table-disclosureIcon@focus-visible
	--spectrum-table-icon-color: var(--highcontrast-table-icon-color, var(--mod-table-icon-color-key-focus, var(--spectrum-table-icon-color-key-focus)))
	outline-width: var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness))
	outline-style: solid
	outline-color: var(--highcontrast-table-focus-indicator-color, var(--mod-table-focus-indicator-color, var(--spectrum-table-focus-indicator-color)))
	outline-offset: calc(var(--mod-table-focus-indicator-thickness, var(--spectrum-table-focus-indicator-thickness)) * -1 - 2px)

global css .spectrum-Table-row--thumbnail
	--spectrum-table-thumbnail-cell-block-spacing: var(--mod-table-thumbnail-block-spacing, var(--spectrum-table-thumbnail-block-spacing))
	--spectrum-table-thumbnail-inner-content-block-spacing: max(0px, calc((var(--mod-table-thumbnail-size, var(--spectrum-table-thumbnail-size)) - (var(--mod-table-row-line-height, var(--spectrum-table-row-line-height)) * var(--mod-table-header-font-size, var(--spectrum-table-row-font-size)))) / 2))

global css .spectrum-Table-row--thumbnail .spectrum-Table-cell
	padding-block: calc(var(--spectrum-table-thumbnail-cell-block-spacing) + var(--spectrum-table-thumbnail-inner-content-block-spacing))

global css .spectrum-Table-row--thumbnail .spectrum-Table-cell--thumbnail
	padding-block: 0

global css .spectrum-Table-row--thumbnail.spectrum-Table-row--collapsible
	--spectrum-table-thumbnail-inner-minimum-block-spacing: max(0px, calc((var(--mod-table-disclosure-icon-size, var(--spectrum-table-disclosure-icon-size)) - var(--mod-table-thumbnail-size, var(--spectrum-table-thumbnail-size))) / 2))
	--spectrum-table-thumbnail-cell-block-spacing: max(var(--mod-table-thumbnail-block-spacing, var(--spectrum-table-thumbnail-block-spacing)), var(--spectrum-table-thumbnail-inner-minimum-block-spacing))

global css .spectrum-Table-thumbnailInner
	display: flex
	flex-direction: row
	flex-wrap: nowrap
	justify-content: flex-start
	align-items: flex-start
	padding-block: var(--spectrum-table-thumbnail-cell-block-spacing)

global css .spectrum-Table-thumbnailInner .spectrum-Thumbnail
	flex-grow: 0
	flex-shrink: 0
	margin-inline-end: var(--mod-table-thumbnail-to-text, var(--spectrum-table-thumbnail-to-text))
	line-height: var(--mod-table-row-line-height, var(--spectrum-table-row-line-height))

global css .spectrum-Table-thumbnailInner .spectrum-Table-thumbnailContent
	padding-block: var(--spectrum-table-thumbnail-inner-content-block-spacing)

# ---- @spectrum-css/table/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-table-header-background-color: var(--spectrum-transparent-white-100)
	--system-table-border-color: var(--spectrum-gray-300)
	--system-table-divider-color: var(--spectrum-gray-300)
	--system-table-row-background-color: var(--spectrum-gray-50)
	--system-table-summary-row-background-color: var(--spectrum-gray-200)
	--system-table-section-header-background-color: var(--spectrum-gray-200)
	--system-table-icon-color-focus: var(--spectrum-neutral-subdued-content-color-key-focus)
	--system-table-icon-color-focus-hover: var(--spectrum-neutral-subdued-content-down)
	--system-table-quiet-header-background-color: var(--spectrum-transparent-white-100)
	--system-table-quiet-row-background-color: var(--spectrum-transparent-white-100)

#
# Everything the Table adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-Table-host
	display: inline-block
	max-inline-size: 100%

# A table that scrolls is a box with a height of its own; one that does not is drawn straight
# into the page.
global css .spectrum-Table-frame
	max-inline-size: 100%

global css .spectrum-Table-host--scrolls .spectrum-Table-element
	inline-size: 100%

# The head's row, which Spectrum styles through [role="row"] rather than a class of its own.
global css .spectrum-Table-headRow
	display: table-row

# The arrow that opens a row: a plain button holding Spectrum's chevron, turned a quarter as
# the row opens. The chevron already points the way a shut row's does, so the open state turns
# it from there rather than from vertical.
# Spectrum sizes its own marks from a token; these two are drawn as real elements, so they are
# sized here rather than by a rule that only applies to Spectrum's collapsible rows.
# `--spectrum-table-disclosure-icon-size` is a component height — a hit area, not a glyph. Putting
# it on the svg stretched a 10-pixel chevron to 32 against its own 0 0 10 10 viewBox, three times
# the size the same icon is anywhere else. The button around it takes the hit area; the chevron
# draws at the size its own UI-icon class gives it.
global css .spectrum-Table-open
	inline-size: var(--mod-table-disclosure-icon-size, var(--spectrum-table-disclosure-icon-size))
	block-size: var(--mod-table-disclosure-icon-size, var(--spectrum-table-disclosure-icon-size))

# Spectrum takes the spacing off a tick box in a row, but its rule lands on the tag rather than
# on the box inside it, which keeps its own smallest height and makes every row taller.
global css .spectrum-Table-check .spectrum-Checkbox
	--mod-checkbox-spacing: 0px
	min-block-size: 0

# What a column with no words in its head is called: there for readers and for voice control,
# not on screen.
global css .spectrum-Table-hiddenTitle
	position: absolute
	inline-size: 1px
	block-size: 1px
	margin: -1px
	padding: 0
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap
	border: 0

# The arrow's cell holds nothing but the arrow, which is already as tall as a row needs to be,
# so the cell adds no space of its own — the same as Spectrum does for a tick box's cell.
global css .spectrum-Table-openCell
	inline-size: var(--mod-table-disclosure-icon-size, var(--spectrum-table-disclosure-icon-size))
	padding-block: 0
	padding-inline-end: 0

global css .spectrum-Table-open
	display: flex
	align-items: center
	justify-content: center
	padding: 0
	border: none
	background: none
	color: inherit
	cursor: pointer
	block-size: 100%

global css .spectrum-Table-open .spectrum-Table-arrow
	display: block
	transition: transform var(--spectrum-animation-duration-100) ease-in-out

# The turn is in lib/chevron.styles.imba now. It used to say `rotate(90deg)` here, which replaced
# the quarter ChevronDown100's own class already applies with the same quarter — so the arrow never
# visibly moved. `--spectrum-chevron-rest` is how the shared file adds to that quarter instead.
# `transform: var(--spectrum-logical-rotation, initial)` above resets the quarter
# ChevronDown100's own class applies, so this chevron rests pointing right and wants a quarter
# turn, not a half — which is what Spectrum's own `[aria-expanded]` rule says. That rule never
# matched: it expects the icon to be the button, and here a real button wraps it.

# The detail under a row runs across the whole table and is drawn as part of it rather than as
# a panel of its own: it is more of the row, not something else.
global css .spectrum-Table-detailRow
	display: table-row

global css .spectrum-Table-detail
	padding-block: var(--spectrum-spacing-100)

# A cell cannot span columns, so the detail's words sit in a box of no width — which would
# otherwise widen the first column to fit them (size containment does not apply to a table
# cell) — and run on over the empty cells beside it, as wide as the table less the cell's own
# padding on both sides (table.imba keeps --simba-table-width).
global css .spectrum-Table-detailBox
	inline-size: 0

global css .spectrum-Table-detailInner
	color: var(--spectrum-body-color)
	position: relative
	z-index: 1
	box-sizing: border-box
	inline-size: calc(var(--simba-table-width, 100%) - 2 * var(--mod-table-edge-to-content, var(--spectrum-table-edge-to-content)))

# Every other row shaded (`striped`). Spectrum has no striped table, so the shade is the next step
# up the gray scale from a row's own (gray-25 under gray-75; quiet rows are transparent, and the
# stripe is the same gray-75), through a hook of its own. It sets the same variable a row's hover,
# press and selection set, with one class where those have two, so any of them still wins over it.
#
# Rows the table draws itself get `--stripe` by their place among the rows, which leaves out the
# detail rows an expandable table opens between them, so opening one doesn't swap the stripes
# below it. Rows a page writes as children (`--written`) have no detail rows between them and are
# counted by `nth-child`, inside `@where` so the count adds no weight.
global css .spectrum-Table--striped
	--spectrum-table-row-background-color-alternate: var(--spectrum-gray-75)

global css .spectrum-Table-row--stripe
	--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color, var(--mod-table-row-background-color-alternate, var(--spectrum-table-row-background-color-alternate)))

global css .spectrum-Table-row--written@where(.spectrum-Table--striped .spectrum-Table-row--written@nth-child(even))
	--spectrum-table-cell-background-color: var(--highcontrast-table-row-background-color, var(--mod-table-row-background-color-alternate, var(--spectrum-table-row-background-color-alternate)))

# A row header names its row, and reads as a heading: in the same weight as the head's own words.
global css .spectrum-Table-rowHeader
	font-weight: var(--mod-table-row-header-font-weight, var(--spectrum-bold-font-weight))

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-table-border-color
#   --mod-table-border-radius
#   --mod-table-border-radius--quiet
#   --mod-table-border-width
#   --mod-table-cell-inline-spacing
#   --mod-table-checkbox-to-text
#   --mod-table-collapsible-disclosure-inline-spacing
#   --mod-table-collapsible-icon-animation-duration
#   --mod-table-current-header-height
#   --mod-table-cursor-style-header-default
#   --mod-table-cursor-style-header-sortable
#   --mod-table-cursor-style-row-default
#   --mod-table-cursor-style-section-header
#   --mod-table-default-vertical-align
#   --mod-table-disclosure-icon-size
#   --mod-table-divider-color
#   --mod-table-drop-zone-background-color
#   --mod-table-drop-zone-outline-color
#   --mod-table-edge-to-content
#   --mod-table-focus-indicator-color
#   --mod-table-focus-indicator-thickness
#   --mod-table-header-background-color
#   --mod-table-header-background-color--quiet
#   --mod-table-header-background-color-scrollable
#   --mod-table-header-bottom-to-text
#   --mod-table-header-checkbox-block-spacing
#   --mod-table-header-font-family
#   --mod-table-header-font-size
#   --mod-table-header-font-weight
#   --mod-table-header-line-height
#   --mod-table-header-text-color
#   --mod-table-header-text-transform
#   --mod-table-header-top-to-text
#   --mod-table-header-vertical-align
#   --mod-table-icon-color-active
#   --mod-table-icon-color-default
#   --mod-table-icon-color-focus
#   --mod-table-icon-color-focus-hover
#   --mod-table-icon-color-hover
#   --mod-table-icon-color-key-focus
#   --mod-table-icon-to-text
#   --mod-table-min-header-height
#   --mod-table-min-row-height
#   --mod-table-min-row-height--compact
#   --mod-table-min-row-height--spacious
#   --mod-table-outer-border-inline-width
#   --mod-table-outer-border-inline-width--quiet
#   --mod-table-row-active-color
#   --mod-table-row-background-color
#   --mod-table-row-background-color--quiet
#   --mod-table-row-background-color-alternate
#   --mod-table-row-background-color-hover
#   --mod-table-row-bottom-to-text
#   --mod-table-row-bottom-to-text--compact
#   --mod-table-row-bottom-to-text--spacious
#   --mod-table-row-checkbox-block-spacing
#   --mod-table-row-checkbox-block-spacing--compact
#   --mod-table-row-checkbox-block-spacing--spacious
#   --mod-table-row-font-size
#   --mod-table-row-font-weight
#   --mod-table-row-header-font-weight
#   --mod-table-row-line-height
#   --mod-table-row-text-color
#   --mod-table-row-top-to-text
#   --mod-table-row-top-to-text--compact
#   --mod-table-row-top-to-text--spacious
#   --mod-table-section-header-background-color
#   --mod-table-section-header-block-end-spacing
#   --mod-table-section-header-block-start-spacing
#   --mod-table-section-header-font-family
#   --mod-table-section-header-font-size
#   --mod-table-section-header-font-style
#   --mod-table-section-header-font-weight
#   --mod-table-section-header-line-height
#   --mod-table-section-header-min-height
#   --mod-table-section-header-text-color
#   --mod-table-selected-row-background-color
#   --mod-table-selected-row-background-color-focus
#   --mod-table-selected-row-background-color-non-emphasized
#   --mod-table-selected-row-background-color-non-emphasized-focus
#   --mod-table-sort-icon-inline-end-spacing
#   --mod-table-sort-icon-inline-start-spacing
#   --mod-table-summary-row-background-color
#   --mod-table-summary-row-font-family
#   --mod-table-summary-row-font-size
#   --mod-table-summary-row-font-style
#   --mod-table-summary-row-font-weight
#   --mod-table-summary-row-line-height
#   --mod-table-summary-row-text-color
#   --mod-table-thumbnail-block-spacing
#   --mod-table-thumbnail-block-spacing-compact
#   --mod-table-thumbnail-block-spacing-spacious
#   --mod-table-thumbnail-size
#   --mod-table-thumbnail-size-compact
#   --mod-table-thumbnail-size-spacious
#   --mod-table-thumbnail-to-text
#   --mod-table-transition-duration
