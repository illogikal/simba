# Spectrum action menu
#
# Every rule this component is drawn with. It started as @spectrum-css/menu, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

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

# ---- What the ActionMenu tag adds to the rules above ----
#
# Everything the ActionMenu adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-ActionMenu-host
	display: inline-block

global css .spectrum-ActionMenu-trigger
	display: inline-flex

# The popup is a native popover, so the browser puts it in the top layer and gives it a border
# and a backdrop of its own to clear. Everything it is drawn with comes from the tokens, which
# is where Spectrum's own popover takes its card from too.
# Where it sits is `.spectrum-Popup` in lib/popover.styles.imba, which the popup carries as well;
# this is the card itself, which the menu draws rather than wrapping a Spectrum popover.
global css .spectrum-ActionMenu-popup
	padding: 0
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-100)
	background-color: var(--spectrum-background-layer-2-color)
	box-shadow: 0 1px 4px var(--spectrum-drop-shadow-color)
	color: inherit
	overflow: auto
	max-block-size: 50vh

# With `tip` the card is the Popover's own, because Spectrum's tip is part of that card (it is
# drawn on its edge, in its border color). The popup then stops being a card itself — two
# borders and two shadows otherwise — and lets the tip hang outside it; the scrolling moves to
# the menu inside the card.
global css .spectrum-ActionMenu-host--tip .spectrum-ActionMenu-popup
	border: none
	background-color: transparent
	box-shadow: none
	overflow: visible
	max-block-size: none

global css .spectrum-ActionMenu-host--tip .spectrum-ActionMenu-popup .spectrum-Menu
	overflow: auto
	max-block-size: 50vh

# A row is a tag rather than an `<li>`, so it needs the cursor and the text handling a menu
# item has — but not the layout. Spectrum lays `.spectrum-Menu-item` out as a grid and puts
# every part in a named area of it (`labelArea`, `checkmarkArea`, and five more), which the
# row already carries.
#
# There used to be a `display: flex` with `align-items: center` and a `gap` here, from when a
# row really was a plain div. Spectrum's `display: grid` won — the two rules have the same
# weight and its comes later — but the `gap` stayed, and a grid takes it as a *row* gap: three
# gaps between four rows, three of which are empty, is 36px of nothing added to every item.
# A 33px row was being drawn 69px tall.
global css .spectrum-ActionMenu-popup .spectrum-Menu-item
	cursor: default
	user-select: none

global css .spectrum-ActionMenu-popup .spectrum-Menu-item[aria-disabled='true']
	cursor: default

# The tick belongs at the end of the row, away from the label. Spectrum's own
# `checkmarkArea` is a column to the *left* of the label, which is where the tick went when the
# row stopped being a flex box and became Spectrum's grid — pushing the label across and
# leaving the right end empty. `actionsArea` is the grid's right-hand column, which is where
# this library has always put it, so the tick is placed there by name rather than by an `auto`
# margin that only worked under flex.
# Three classes on purpose: Spectrum's own `.spectrum-Menu .spectrum-Menu-checkmark` carries
# the same weight as two would, and this has to win wherever the two files land in the bundle.
global css .spectrum-ActionMenu-popup .spectrum-Menu-item .spectrum-Menu-itemCheckmark
	grid-area: actionsArea
	justify-self: end
	align-self: center
	# Spectrum gives its own checkmark a top margin (it aligns one to the first line of a
	# wrapping label, with `align-self: start`) and an inline-end margin meant for a chevron
	# after it. Neither applies here: this tick is centred on the row and is the last thing in
	# it, so both would only push it off the edge it is supposed to sit against.
	padding-left: 10px
	margin: 0
	inline-size: 10px
	block-size: 10px

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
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
