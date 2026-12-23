# Spectrum action button
#
# Every rule this component is drawn with. It started as @spectrum-css/actionbutton, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/actionbutton/dist/index.css

global css .spectrum-ActionButton.spectrum-ActionButton--staticWhite.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-background-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-ActionButton.spectrum-ActionButton--staticWhite
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-disabled: var(--spectrum-disabled-static-white-background-color)
	--spectrum-actionbutton-background-color-selected-disabled: var(--spectrum-disabled-static-white-background-color)
	--spectrum-actionbutton-background-color-default: var(--spectrum-transparent-white-100)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-white-200)

global css .spectrum-ActionButton.spectrum-ActionButton--staticBlack.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-background-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-ActionButton.spectrum-ActionButton--staticBlack
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-disabled: var(--spectrum-disabled-static-black-background-color)
	--spectrum-actionbutton-background-color-selected-disabled: var(--spectrum-disabled-static-black-background-color)
	--spectrum-actionbutton-background-color-default: var(--spectrum-transparent-black-100)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-black-200)

global css .spectrum-ActionButton.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-selected-disabled: var(--spectrum-disabled-background-color)

global css .spectrum-ActionButton.spectrum-ActionButton--sizeXL
	--spectrum-actionbutton-border-radius-default: var(--spectrum-corner-radius-medium-size-extra-large)

global css .spectrum-ActionButton.spectrum-ActionButton--sizeL
	--spectrum-actionbutton-border-radius-default: var(--spectrum-corner-radius-medium-size-large)

global css .spectrum-ActionButton.spectrum-ActionButton--sizeS
	--spectrum-actionbutton-border-radius-default: var(--spectrum-corner-radius-medium-size-small)

global css .spectrum-ActionButton.spectrum-ActionButton--sizeXS
	--spectrum-actionbutton-border-radius-default: var(--spectrum-corner-radius-medium-size-extra-small)

global css .spectrum-ActionButton.spectrum-ActionButton--sizeM
	--spectrum-actionbutton-border-radius-default: var(--spectrum-corner-radius-medium-size-medium)

global css .spectrum-ActionButton
	--spectrum-actionbutton-background-color-default: var(--spectrum-gray-100)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-neutral-background-color-selected-default)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-neutral-background-color-selected-hover)
	--spectrum-actionbutton-background-color-selected-down: var(--spectrum-neutral-background-color-selected-down)
	--spectrum-actionbutton-background-color-selected-focus: var(--spectrum-neutral-background-color-selected-key-focus)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-gray-50)
	cursor: pointer
	-webkit-user-select: none
	user-select: none
	overflow: visible
	display: inline-flex
	align-items: center
	justify-content: center
	box-sizing: border-box
	margin: 0
	font-family: var(--mod-button-font-family, var(--mod-sans-font-family-stack, var(--spectrum-sans-font-family-stack)))
	-webkit-font-smoothing: antialiased
	-moz-osx-font-smoothing: grayscale
	line-height: var(--mod-button-line-height, var(--mod-line-height-100, var(--spectrum-line-height-100)))
	-webkit-text-decoration: none
	text-decoration: none
	text-transform: none
	vertical-align: top
	-webkit-appearance: button
	border-style: solid
	transition-property: background, border-color, color, box-shadow
	transition-duration: var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease-out, ease-out, ease-out, ease-out
	transition-delay: 0s, 0s, 0s, 0s

global css .spectrum-ActionButton::-moz-focus-inner
	border-style: none
	padding: 0

global css .spectrum-ActionButton@focus
	outline: none

global css .spectrum-ActionButton.is-disabled, .spectrum-ActionButton@disabled
	cursor: default

global css .spectrum-ActionButton-icon
	flex-shrink: 0
	max-block-size: 100%

global css a.spectrum-ActionButton
	-webkit-user-select: none
	user-select: none
	-webkit-appearance: none

global css .spectrum-ActionButton-label
	align-self: center
	justify-self: center
	text-align: center

global css .spectrum-ActionButton-label@empty
	display: none

global css @media(forced-colors: active)
	.spectrum-ActionButton
		--highcontrast-actionbutton-focus-indicator-color: ButtonText
		--highcontrast-actionbutton-content-color: ButtonText
	.spectrum-ActionButton@after
		forced-color-adjust: none
	.spectrum-ActionButton.is-selected
		--highcontrast-actionbutton-background-color: Highlight
		--highcontrast-actionbutton-border-color: HighlightText
		--highcontrast-actionbutton-content-color: HighlightText
	.spectrum-ActionButton.is-selected .spectrum-ActionButton-hold, .spectrum-ActionButton.is-selected .spectrum-ActionButton-icon, .spectrum-ActionButton.is-selected .spectrum-ActionButton-label
		forced-color-adjust: none
	.spectrum-ActionButton.is-disabled, .spectrum-ActionButton@disabled
		--highcontrast-actionbutton-content-color: GrayText
		--highcontrast-actionbutton-border-color: GrayText
		--highcontrast-actionbutton-background-color: ButtonFace

global css .spectrum-ActionButton
	--spectrum-actionbutton-background-color: var(--highcontrast-actionbutton-background-color, var(--mod-actionbutton-background-color-default, var(--spectrum-actionbutton-background-color-default)))
	--spectrum-actionbutton-border-color: var(--highcontrast-actionbutton-border-color, var(--mod-actionbutton-border-color-default, var(--spectrum-actionbutton-border-color-default)))
	--spectrum-actionbutton-content-color: var(--highcontrast-actionbutton-content-color, var(--mod-actionbutton-content-color-default, var(--spectrum-neutral-content-color-default)))
	--spectrum-actionbutton-border-radius: var(--mod-actionbutton-border-radius, var(--spectrum-actionbutton-border-radius-default))
	--spectrum-actionbutton-border-width: var(--mod-actionbutton-border-width, var(--spectrum-border-width-100))
	--spectrum-actionbutton-focus-indicator-gap: var(--mod-actionbutton-focus-indicator-gap, var(--spectrum-focus-indicator-gap))
	--spectrum-actionbutton-focus-indicator-thickness: var(--mod-actionbutton-focus-indicator-thickness, var(--spectrum-focus-indicator-thickness))
	--spectrum-actionbutton-focus-indicator-color: var(--highcontrast-actionbutton-focus-indicator-color, var(--mod-actionbutton-focus-indicator-color, var(--spectrum-focus-indicator-color)))

global css .spectrum-ActionButton@dir(rtl), [dir="rtl"] .spectrum-ActionButton
	--spectrum-logical-rotation: matrix(-1, 0, 0, 1, 0, 0)

global css .spectrum-ActionButton.spectrum-ActionButton--quiet
	--spectrum-actionbutton-border-color: rgb(0 0 0 / 0%)

global css .spectrum-ActionButton.spectrum-ActionButton--emphasized@not(.spectrum-ActionButton--staticBlack)@not(.spectrum-ActionButton--staticWhite)
	--mod-actionbutton-background-color-default-selected: var(--mod-actionbutton-background-color-default-selected-emphasized, var(--spectrum-accent-background-color-default))
	--mod-actionbutton-background-color-hover-selected: var(--mod-actionbutton-background-color-hover-selected-emphasized, var(--spectrum-accent-background-color-hover))
	--mod-actionbutton-background-color-down-selected: var(--mod-actionbutton-background-color-down-selected-emphasized, var(--spectrum-accent-background-color-down))
	--mod-actionbutton-background-color-focus-selected: var(--mod-actionbutton-background-color-focus-selected-emphasized, var(--spectrum-accent-background-color-key-focus))
	--mod-actionbutton-content-color-default-selected: var(--mod-actionbutton-content-color-default-selected-emphasized, var(--spectrum-white))
	--mod-actionbutton-content-color-hover-selected: var(--mod-actionbutton-content-color-hover-selected-emphasized, var(--spectrum-white))
	--mod-actionbutton-content-color-down-selected: var(--mod-actionbutton-content-color-down-selected-emphasized, var(--spectrum-white))
	--mod-actionbutton-content-color-focus-selected: var(--mod-actionbutton-content-color-focus-selected-emphasized, var(--spectrum-white))

global css .spectrum-ActionButton.spectrum-ActionButton--staticBlack
	--mod-actionbutton-background-color-default-selected: var(--spectrum-transparent-black-800)
	--mod-actionbutton-background-color-hover-selected: var(--spectrum-transparent-black-900)
	--mod-actionbutton-background-color-down-selected: var(--spectrum-transparent-black-900)
	--mod-actionbutton-background-color-focus-selected: var(--spectrum-transparent-black-900)
	--mod-actionbutton-content-color-default: var(--spectrum-black)
	--mod-actionbutton-content-color-hover: var(--spectrum-black)
	--mod-actionbutton-content-color-down: var(--spectrum-black)
	--mod-actionbutton-content-color-focus: var(--spectrum-black)
	--mod-actionbutton-content-color-disabled: var(--spectrum-disabled-static-black-content-color)
	--mod-actionbutton-content-color-default-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-white))
	--mod-actionbutton-content-color-hover-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-white))
	--mod-actionbutton-content-color-down-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-white))
	--mod-actionbutton-content-color-focus-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-white))
	--mod-actionbutton-focus-indicator-color: var(--spectrum-static-black-focus-indicator-color)

global css .spectrum-ActionButton.spectrum-ActionButton--staticWhite
	--mod-actionbutton-background-color-default-selected: var(--spectrum-transparent-white-800)
	--mod-actionbutton-background-color-hover-selected: var(--spectrum-transparent-white-900)
	--mod-actionbutton-background-color-down-selected: var(--spectrum-transparent-white-900)
	--mod-actionbutton-background-color-focus-selected: var(--spectrum-transparent-white-900)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-disabled: var(--spectrum-disabled-static-white-content-color)
	--mod-actionbutton-content-color-default-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-black))
	--mod-actionbutton-content-color-hover-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-black))
	--mod-actionbutton-content-color-down-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-black))
	--mod-actionbutton-content-color-focus-selected: var(--mod-actionbutton-static-content-color, var(--spectrum-black))
	--mod-actionbutton-focus-indicator-color: var(--spectrum-static-white-focus-indicator-color)

global css .spectrum-ActionButton.is-selected
	--mod-actionbutton-background-color-default: var(--mod-actionbutton-background-color-default-selected, var(--spectrum-actionbutton-background-color-selected))
	--mod-actionbutton-background-color-hover: var(--mod-actionbutton-background-color-hover-selected, var(--spectrum-actionbutton-background-color-selected-hover))
	--mod-actionbutton-background-color-down: var(--mod-actionbutton-background-color-down-selected, var(--spectrum-actionbutton-background-color-selected-down))
	--mod-actionbutton-background-color-focus: var(--mod-actionbutton-background-color-focus-selected, var(--spectrum-actionbutton-background-color-selected-focus))
	--mod-actionbutton-background-color-disabled: var(--spectrum-actionbutton-background-color-selected-disabled)
	--mod-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--mod-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--mod-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--mod-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--mod-actionbutton-border-color-disabled: rgb(0 0 0 / 0%)
	--mod-actionbutton-content-color-default: var(--mod-actionbutton-content-color-default-selected, var(--spectrum-actionbutton-content-color-selected))
	--mod-actionbutton-content-color-hover: var(--mod-actionbutton-content-color-hover-selected, var(--spectrum-actionbutton-content-color-selected))
	--mod-actionbutton-content-color-down: var(--mod-actionbutton-content-color-down-selected, var(--spectrum-actionbutton-content-color-selected))
	--mod-actionbutton-content-color-focus: var(--mod-actionbutton-content-color-focus-selected, var(--spectrum-actionbutton-content-color-selected))

global css @media(hover: hover)
	.spectrum-ActionButton@hover
		--mod-actionbutton-background-color-default: var(--mod-actionbutton-background-color-hover, var(--spectrum-actionbutton-background-color-hover))
		--mod-actionbutton-border-color-default: var(--mod-actionbutton-border-color-hover, var(--spectrum-actionbutton-border-color-hover))
		--mod-actionbutton-content-color-default: var(--mod-actionbutton-content-color-hover, var(--spectrum-neutral-content-color-hover))

global css .spectrum-ActionButton@focus-visible
	--mod-actionbutton-background-color-default: var(--mod-actionbutton-background-color-focus, var(--spectrum-actionbutton-background-color-focus))
	--mod-actionbutton-border-color-default: var(--mod-actionbutton-border-color-focus, var(--spectrum-actionbutton-border-color-focus))
	--mod-actionbutton-content-color-default: var(--mod-actionbutton-content-color-focus, var(--spectrum-neutral-content-color-key-focus))

global css .spectrum-ActionButton@active
	--mod-actionbutton-background-color-default: var(--mod-actionbutton-background-color-down, var(--spectrum-actionbutton-background-color-down))
	--mod-actionbutton-border-color-default: var(--mod-actionbutton-border-color-down, var(--spectrum-actionbutton-border-color-down))
	--mod-actionbutton-content-color-default: var(--mod-actionbutton-content-color-down, var(--spectrum-neutral-content-color-down))

global css .spectrum-ActionButton.is-disabled, .spectrum-ActionButton@disabled
	--mod-actionbutton-background-color-default: var(--mod-actionbutton-background-color-disabled, var(--spectrum-actionbutton-background-color-disabled))
	--mod-actionbutton-border-color-default: var(--mod-actionbutton-border-color-disabled, var(--spectrum-actionbutton-border-color-disabled))
	--mod-actionbutton-content-color-default: var(--mod-actionbutton-content-color-disabled, var(--spectrum-disabled-content-color))

global css .spectrum-ActionButton, .spectrum-ActionButton--sizeM
	--spectrum-actionbutton-sized-height: var(--spectrum-component-height-100)
	--spectrum-actionbutton-sized-icon-size: var(--spectrum-workflow-icon-size-100)
	--spectrum-actionbutton-sized-font-size: var(--spectrum-font-size-100)
	--spectrum-actionbutton-sized-text-to-visual: var(--spectrum-text-to-visual-100)
	--spectrum-actionbutton-sized-edge-to-hold-icon: var(--spectrum-action-button-edge-to-hold-icon-medium)
	--spectrum-actionbutton-sized-edge-to-visual: var(--spectrum-component-edge-to-visual-100)
	--spectrum-actionbutton-sized-edge-to-text: var(--spectrum-component-edge-to-text-100)
	--spectrum-actionbutton-sized-edge-to-visual-only: var(--spectrum-component-edge-to-visual-only-100)

global css .spectrum-ActionButton--sizeXS
	--spectrum-actionbutton-sized-height: var(--spectrum-component-height-50)
	--spectrum-actionbutton-sized-icon-size: var(--spectrum-workflow-icon-size-50)
	--spectrum-actionbutton-sized-font-size: var(--spectrum-font-size-50)
	--spectrum-actionbutton-sized-text-to-visual: var(--spectrum-text-to-visual-50)
	--spectrum-actionbutton-sized-edge-to-hold-icon: var(--spectrum-action-button-edge-to-hold-icon-extra-small)
	--spectrum-actionbutton-sized-edge-to-visual: var(--spectrum-component-edge-to-visual-50)
	--spectrum-actionbutton-sized-edge-to-text: var(--spectrum-component-edge-to-text-50)
	--spectrum-actionbutton-sized-edge-to-visual-only: var(--spectrum-component-edge-to-visual-only-50)

global css .spectrum-ActionButton--sizeS
	--spectrum-actionbutton-sized-height: var(--spectrum-component-height-75)
	--spectrum-actionbutton-sized-icon-size: var(--spectrum-workflow-icon-size-75)
	--spectrum-actionbutton-sized-font-size: var(--spectrum-font-size-75)
	--spectrum-actionbutton-sized-text-to-visual: var(--spectrum-text-to-visual-75)
	--spectrum-actionbutton-sized-edge-to-hold-icon: var(--spectrum-action-button-edge-to-hold-icon-small)
	--spectrum-actionbutton-sized-edge-to-visual: var(--spectrum-component-edge-to-visual-75)
	--spectrum-actionbutton-sized-edge-to-text: var(--spectrum-component-edge-to-text-75)
	--spectrum-actionbutton-sized-edge-to-visual-only: var(--spectrum-component-edge-to-visual-only-75)

global css .spectrum-ActionButton--sizeL
	--spectrum-actionbutton-sized-height: var(--spectrum-component-height-200)
	--spectrum-actionbutton-sized-icon-size: var(--spectrum-workflow-icon-size-200)
	--spectrum-actionbutton-sized-font-size: var(--spectrum-font-size-200)
	--spectrum-actionbutton-sized-text-to-visual: var(--spectrum-text-to-visual-200)
	--spectrum-actionbutton-sized-edge-to-hold-icon: var(--spectrum-action-button-edge-to-hold-icon-large)
	--spectrum-actionbutton-sized-edge-to-visual: var(--spectrum-component-edge-to-visual-200)
	--spectrum-actionbutton-sized-edge-to-text: var(--spectrum-component-edge-to-text-200)
	--spectrum-actionbutton-sized-edge-to-visual-only: var(--spectrum-component-edge-to-visual-only-200)

global css .spectrum-ActionButton--sizeXL
	--spectrum-actionbutton-sized-height: var(--spectrum-component-height-300)
	--spectrum-actionbutton-sized-icon-size: var(--spectrum-workflow-icon-size-300)
	--spectrum-actionbutton-sized-font-size: var(--spectrum-font-size-300)
	--spectrum-actionbutton-sized-text-to-visual: var(--spectrum-text-to-visual-300)
	--spectrum-actionbutton-sized-edge-to-hold-icon: var(--spectrum-action-button-edge-to-hold-icon-extra-large)
	--spectrum-actionbutton-sized-edge-to-visual: var(--spectrum-component-edge-to-visual-300)
	--spectrum-actionbutton-sized-edge-to-text: var(--spectrum-component-edge-to-text-300)
	--spectrum-actionbutton-sized-edge-to-visual-only: var(--spectrum-component-edge-to-visual-only-300)

global css .spectrum-ActionButton
	--spectrum-actionbutton-height: var(--mod-actionbutton-height, var(--spectrum-actionbutton-sized-height))
	--spectrum-actionbutton-icon-size: var(--mod-actionbutton-icon-size, var(--spectrum-actionbutton-sized-icon-size))
	--spectrum-actionbutton-font-size: var(--mod-actionbutton-font-size, var(--spectrum-actionbutton-sized-font-size))
	--spectrum-actionbutton-text-to-visual: var(--mod-actionbutton-text-to-visual, var(--spectrum-actionbutton-sized-text-to-visual))
	--spectrum-actionbutton-edge-to-hold-icon: var(--mod-actionbutton-edge-to-hold-icon, var(--spectrum-actionbutton-sized-edge-to-hold-icon))
	--spectrum-actionbutton-edge-to-visual: var(--mod-actionbutton-edge-to-visual, calc(var(--spectrum-actionbutton-sized-edge-to-visual) - var(--spectrum-actionbutton-border-width)))
	--spectrum-actionbutton-edge-to-text: var(--mod-actionbutton-edge-to-text, calc(var(--spectrum-actionbutton-sized-edge-to-text) - var(--spectrum-actionbutton-border-width)))
	--spectrum-actionbutton-edge-to-visual-only: var(--mod-actionbutton-edge-to-visual-only, calc(var(--spectrum-actionbutton-sized-edge-to-visual-only) - var(--spectrum-actionbutton-border-width)))
	position: relative
	min-inline-size: var(--mod-actionbutton-min-width, calc(var(--mod-actionbutton-edge-to-visual-only, var(--spectrum-actionbutton-sized-edge-to-visual-only)) * 2 + var(--spectrum-actionbutton-icon-size)))
	block-size: var(--spectrum-actionbutton-height)
	border-radius: var(--spectrum-actionbutton-border-radius)
	border-width: var(--spectrum-actionbutton-border-width)
	gap: calc(var(--spectrum-actionbutton-text-to-visual) + var(--spectrum-actionbutton-edge-to-text) - var(--spectrum-actionbutton-edge-to-visual-only))
	padding-inline: var(--spectrum-actionbutton-edge-to-text)
	background-color: var(--spectrum-actionbutton-background-color)
	border-color: var(--spectrum-actionbutton-border-color)
	color: var(--spectrum-actionbutton-content-color)
	transition-property: border-color
	transition-duration: var(--mod-actionbutton-animation-duration, var(--spectrum-animation-duration-100))
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-ActionButton@after
	position: absolute
	inset-block: 0
	inset-inline: 0
	margin: calc((var(--spectrum-actionbutton-focus-indicator-gap) + var(--spectrum-actionbutton-border-width)) * -1)
	border-radius: var(--mod-actionbutton-focus-indicator-border-radius, calc(var(--spectrum-actionbutton-border-radius) + var(--spectrum-actionbutton-focus-indicator-gap)))
	transition-property: box-shadow
	transition-duration: var(--mod-actionbutton-animation-duration, var(--spectrum-animation-duration-100))
	transition-timing-function: ease-in-out
	transition-delay: 0s
	pointer-events: none
	content: ""

global css .spectrum-ActionButton@focus-visible
	box-shadow: none
	outline: none

global css .spectrum-ActionButton@focus-visible@after
	box-shadow: 0 0 0 var(--spectrum-actionbutton-focus-indicator-thickness) var(--spectrum-actionbutton-focus-indicator-color)

global css .spectrum-ActionButton-icon
	inline-size: var(--spectrum-actionbutton-icon-size)
	block-size: var(--spectrum-actionbutton-icon-size)
	margin-inline-start: calc(var(--spectrum-actionbutton-edge-to-visual) - var(--spectrum-actionbutton-edge-to-text))
	margin-inline-end: calc(var(--spectrum-actionbutton-edge-to-visual-only) - var(--spectrum-actionbutton-edge-to-text))
	color: inherit

global css .spectrum-ActionButton-hold + .spectrum-ActionButton-icon, .spectrum-ActionButton-icon@only-child
	margin-inline-start: calc(var(--spectrum-actionbutton-edge-to-visual-only) - var(--spectrum-actionbutton-edge-to-text))

global css .spectrum-ActionButton-label
	pointer-events: none
	line-height: var(--spectrum-actionbutton-height)
	font-size: var(--spectrum-actionbutton-font-size)
	white-space: nowrap
	color: var(--mod-actionbutton-label-color, inherit)
	text-overflow: ellipsis
	overflow: hidden

global css .spectrum-ActionButton-hold
	position: absolute
	inset-inline-end: calc(var(--spectrum-actionbutton-edge-to-hold-icon) - var(--spectrum-actionbutton-border-width))
	inset-block-end: calc(var(--spectrum-actionbutton-edge-to-hold-icon) - var(--spectrum-actionbutton-border-width))
	color: inherit
	transform: var(--spectrum-logical-rotation, initial)

# ---- @spectrum-css/actionbutton/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-action-button-background-color-default: var(--spectrum-gray-200)
	--system-action-button-background-color-hover: var(--spectrum-gray-300)
	--system-action-button-background-color-down: var(--spectrum-gray-400)
	--system-action-button-background-color-focus: var(--spectrum-gray-300)
	--system-action-button-background-color-disabled: var(--spectrum-gray-200)
	--system-action-button-background-color-selected: var(--spectrum-neutral-background-color-selected-default)
	--system-action-button-background-color-selected-hover: var(--spectrum-neutral-background-color-selected-hover)
	--system-action-button-background-color-selected-down: var(--spectrum-neutral-background-color-selected-down)
	--system-action-button-background-color-selected-focus: var(--spectrum-neutral-background-color-selected-key-focus)
	--system-action-button-border-color-default: rgb(0 0 0 / 0%)
	--system-action-button-border-color-hover: rgb(0 0 0 / 0%)
	--system-action-button-border-color-down: rgb(0 0 0 / 0%)
	--system-action-button-border-color-focus: rgb(0 0 0 / 0%)
	--system-action-button-border-color-disabled: rgb(0 0 0 / 0%)
	--system-action-button-content-color-selected: var(--spectrum-gray-75)
	--system-action-button-size-m-border-radius-default: var(--spectrum-corner-radius-100)
	--system-action-button-size-xs-border-radius-default: var(--spectrum-corner-radius-100)
	--system-action-button-size-s-border-radius-default: var(--spectrum-corner-radius-100)
	--system-action-button-size-l-border-radius-default: var(--spectrum-corner-radius-100)
	--system-action-button-size-xl-border-radius-default: var(--spectrum-corner-radius-100)
	--system-action-button-quiet-background-color-default: rgb(0 0 0 / 0%)
	--system-action-button-quiet-background-color-hover: var(--spectrum-gray-300)
	--system-action-button-quiet-background-color-down: var(--spectrum-gray-400)
	--system-action-button-quiet-background-color-focus: var(--spectrum-gray-300)
	--system-action-button-quiet-background-color-disabled: rgb(0 0 0 / 0%)
	--system-action-button-quiet-background-color-selected-disabled: var(--spectrum-disabled-background-color)
	--system-action-button-static-black-border-color-default: rgb(0 0 0 / 0%)
	--system-action-button-static-black-border-color-hover: rgb(0 0 0 / 0%)
	--system-action-button-static-black-border-color-down: rgb(0 0 0 / 0%)
	--system-action-button-static-black-border-color-focus: rgb(0 0 0 / 0%)
	--system-action-button-static-black-border-color-disabled: var(--spectrum-disabled-static-black-border-color)
	--system-action-button-static-black-background-color-disabled: rgb(0 0 0 / 0%)
	--system-action-button-static-black-background-color-selected-disabled: var(--spectrum-disabled-static-black-background-color)
	--system-action-button-static-black-background-color-default: var(--spectrum-transparent-black-200)
	--system-action-button-static-black-background-color-hover: var(--spectrum-transparent-black-300)
	--system-action-button-static-black-background-color-down: var(--spectrum-transparent-black-400)
	--system-action-button-static-black-background-color-focus: var(--spectrum-transparent-black-300)
	--system-action-button-static-black-quiet-background-color-default: var(--spectrum-transparent-black-200)
	--system-action-button-static-black-quiet-background-color-hover: var(--spectrum-transparent-black-300)
	--system-action-button-static-black-quiet-background-color-down: var(--spectrum-transparent-black-400)
	--system-action-button-static-black-quiet-background-color-focus: var(--spectrum-transparent-black-300)
	--system-action-button-static-black-quiet-background-color-disabled: rgb(0 0 0 / 0%)
	--system-action-button-static-white-border-color-default: rgb(0 0 0 / 0%)
	--system-action-button-static-white-border-color-hover: rgb(0 0 0 / 0%)
	--system-action-button-static-white-border-color-down: rgb(0 0 0 / 0%)
	--system-action-button-static-white-border-color-focus: rgb(0 0 0 / 0%)
	--system-action-button-static-white-border-color-disabled: var(--spectrum-disabled-static-white-border-color)
	--system-action-button-static-white-background-color-disabled: rgb(0 0 0 / 0%)
	--system-action-button-static-white-background-color-selected-disabled: var(--spectrum-disabled-static-white-background-color)
	--system-action-button-static-white-background-color-default: var(--spectrum-transparent-white-200)
	--system-action-button-static-white-background-color-hover: var(--spectrum-transparent-white-300)
	--system-action-button-static-white-background-color-down: var(--spectrum-transparent-white-400)
	--system-action-button-static-white-background-color-focus: var(--spectrum-transparent-white-300)
	--system-action-button-static-white-quiet-background-color-default: var(--spectrum-transparent-white-200)
	--system-action-button-static-white-quiet-background-color-hover: var(--spectrum-transparent-white-300)
	--system-action-button-static-white-quiet-background-color-down: var(--spectrum-transparent-white-400)
	--system-action-button-static-white-quiet-background-color-focus: var(--spectrum-transparent-white-300)
	--system-action-button-static-white-quiet-background-color-disabled: rgb(0 0 0 / 0%)
	--system-action-button-background-color-selected-disabled: var(--spectrum-disabled-background-color)

# ---- What the ActionButton tag adds to the rules above ----
#
# Everything the ActionButton adds to Spectrum. Spectrum's own rules are above.

global css .spectrum-ActionButton-host
	display: inline-block

# the tag is an inline wrapper around the native <button>
global css .spectrum-ActionButton-host
	display: inline-flex
	vertical-align: middle

# the live region for screen readers (action-button.imba): in the page, but not seen
global css .spectrum-ActionButton-status
	position: absolute
	inline-size: 1px
	block-size: 1px
	margin: -1px
	padding: 0
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap
	border: 0

# Pending keeps the button's own colors, a little faded, rather than Spectrum's disabled
# grey: it is busy, not unavailable. As on Button.
global css .spectrum-ActionButton-host .spectrum-ActionButton.is-pending
	cursor: default
	opacity: 0.7

# the pending spinner takes the button's text color, so it shows on every variant
global css .spectrum-ActionButton-host .spectrum-ActionButton .spectrum-ProgressCircle
	--mod-progress-circle-fill-border-color: currentColor
	--mod-progress-circle-track-border-color: color-mix(in srgb, currentColor 30%, transparent)

# The nine variants, generated from one table against the action button's own Spectrum
# tokens so they match the Button's colors exactly. `neutral` is Spectrum's own look and
# sets nothing. The yellow fills for `warning` are the ones button.styles.imba defines per
# theme (--mod-button-warning-fill*), because the yellow scale runs the other way in dark
# themes; both components read the same three variables.

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--accent
	--spectrum-actionbutton-background-color-default: var(--spectrum-accent-background-color-default)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-accent-background-color-hover)
	--spectrum-actionbutton-background-color-down: var(--spectrum-accent-background-color-down)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-accent-background-color-key-focus)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--spectrum-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-white)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-accent-background-color-down)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-accent-background-color-down)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--accent.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-accent-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-accent-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-accent-color-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-accent-color-900)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-accent-color-1000)
	--spectrum-actionbutton-border-color-down: var(--spectrum-accent-color-1100)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-accent-color-1000)
	--spectrum-actionbutton-content-color-default: var(--spectrum-accent-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-accent-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-accent-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-accent-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-accent-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-accent-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-accent-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-accent-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-accent-color-1100)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--primary
	--spectrum-actionbutton-background-color-default: var(--spectrum-neutral-background-color-default)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-neutral-background-color-hover)
	--spectrum-actionbutton-background-color-down: var(--spectrum-neutral-background-color-down)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-neutral-background-color-key-focus)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-gray-25)
	--mod-actionbutton-content-color-default: var(--spectrum-gray-25)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-gray-25)
	--mod-actionbutton-content-color-hover: var(--spectrum-gray-25)
	--spectrum-actionbutton-content-color-down: var(--spectrum-gray-25)
	--mod-actionbutton-content-color-down: var(--spectrum-gray-25)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-gray-25)
	--mod-actionbutton-content-color-focus: var(--spectrum-gray-25)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-gray-25)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-neutral-background-color-down)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-neutral-background-color-down)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--primary.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-neutral-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-neutral-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-neutral-color-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-neutral-color-900)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-neutral-color-1000)
	--spectrum-actionbutton-border-color-down: var(--spectrum-neutral-color-1100)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-neutral-color-1000)
	--spectrum-actionbutton-content-color-default: var(--spectrum-neutral-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-neutral-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-neutral-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-neutral-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-neutral-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-neutral-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-neutral-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-neutral-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-neutral-color-1100)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--success
	--spectrum-actionbutton-background-color-default: var(--spectrum-positive-background-color-default)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-positive-background-color-hover)
	--spectrum-actionbutton-background-color-down: var(--spectrum-positive-background-color-down)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-positive-background-color-key-focus)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--spectrum-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-white)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-positive-background-color-down)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-positive-background-color-down)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--success.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-positive-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-positive-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-positive-color-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-positive-color-900)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-positive-color-1000)
	--spectrum-actionbutton-border-color-down: var(--spectrum-positive-color-1100)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-positive-color-1000)
	--spectrum-actionbutton-content-color-default: var(--spectrum-positive-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-positive-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-positive-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-positive-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-positive-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-positive-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-positive-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-positive-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-positive-color-1100)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--danger
	--spectrum-actionbutton-background-color-default: var(--spectrum-negative-background-color-default)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-negative-background-color-hover)
	--spectrum-actionbutton-background-color-down: var(--spectrum-negative-background-color-down)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-negative-background-color-key-focus)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--spectrum-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-white)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-negative-background-color-down)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-negative-background-color-down)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--danger.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-negative-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-negative-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-negative-color-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-negative-color-900)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-negative-color-1000)
	--spectrum-actionbutton-border-color-down: var(--spectrum-negative-color-1100)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-negative-color-1000)
	--spectrum-actionbutton-content-color-default: var(--spectrum-negative-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-negative-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-negative-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-negative-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-negative-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-negative-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-negative-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-negative-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-negative-color-1100)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--info
	--spectrum-actionbutton-background-color-default: var(--spectrum-informative-background-color-default)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-informative-background-color-hover)
	--spectrum-actionbutton-background-color-down: var(--spectrum-informative-background-color-down)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-informative-background-color-key-focus)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--spectrum-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-white)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-informative-background-color-down)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-informative-background-color-down)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--info.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-informative-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-informative-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-informative-color-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-informative-color-900)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-informative-color-1000)
	--spectrum-actionbutton-border-color-down: var(--spectrum-informative-color-1100)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-informative-color-1000)
	--spectrum-actionbutton-content-color-default: var(--spectrum-informative-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-informative-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-informative-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-informative-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-informative-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-informative-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-informative-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-informative-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-informative-color-1100)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--secondary
	--spectrum-actionbutton-background-color-default: var(--spectrum-gray-100)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-gray-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-gray-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-gray-300)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-gray-300)
	--spectrum-actionbutton-border-color-down: var(--spectrum-gray-300)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-gray-300)
	--spectrum-actionbutton-content-color-default: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-default: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-hover: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-down: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-down: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-focus: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-gray-900)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-gray-300)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-gray-300)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--secondary.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-gray-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-gray-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-gray-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-gray-300)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-gray-400)
	--spectrum-actionbutton-border-color-down: var(--spectrum-gray-400)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-gray-400)
	--spectrum-actionbutton-content-color-default: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-default: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-hover: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-down: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-down: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-gray-900)
	--mod-actionbutton-content-color-focus: var(--spectrum-gray-900)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-gray-900)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--warning
	--spectrum-actionbutton-background-color-default: var(--mod-button-warning-fill, var(--spectrum-button-warning-fill))
	--spectrum-actionbutton-background-color-hover: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-actionbutton-background-color-down: var(--mod-button-warning-fill-down, var(--spectrum-button-warning-fill-down))
	--spectrum-actionbutton-background-color-focus: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-black)
	--mod-actionbutton-content-color-default: var(--spectrum-black)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-black)
	--mod-actionbutton-content-color-hover: var(--spectrum-black)
	--spectrum-actionbutton-content-color-down: var(--spectrum-black)
	--mod-actionbutton-content-color-down: var(--spectrum-black)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-black)
	--mod-actionbutton-content-color-focus: var(--spectrum-black)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-black)
	--spectrum-actionbutton-background-color-selected: var(--mod-button-warning-fill-down, var(--spectrum-button-warning-fill-down))
	--spectrum-actionbutton-background-color-selected-hover: var(--mod-button-warning-fill-down, var(--spectrum-button-warning-fill-down))

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--warning.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-yellow-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-yellow-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-yellow-200)
	--spectrum-actionbutton-border-color-default: var(--mod-button-warning-fill, var(--spectrum-button-warning-fill))
	--spectrum-actionbutton-border-color-hover: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-actionbutton-border-color-down: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-actionbutton-border-color-focus: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-actionbutton-content-color-default: var(--spectrum-yellow-1200)
	--mod-actionbutton-content-color-default: var(--spectrum-yellow-1200)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-yellow-1200)
	--mod-actionbutton-content-color-hover: var(--spectrum-yellow-1200)
	--spectrum-actionbutton-content-color-down: var(--spectrum-yellow-1200)
	--mod-actionbutton-content-color-down: var(--spectrum-yellow-1200)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-yellow-1200)
	--mod-actionbutton-content-color-focus: var(--spectrum-yellow-1200)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-yellow-1200)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--light
	--spectrum-actionbutton-background-color-default: var(--spectrum-transparent-white-800)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-black)
	--mod-actionbutton-content-color-default: var(--spectrum-black)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-black)
	--mod-actionbutton-content-color-hover: var(--spectrum-black)
	--spectrum-actionbutton-content-color-down: var(--spectrum-black)
	--mod-actionbutton-content-color-down: var(--spectrum-black)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-black)
	--mod-actionbutton-content-color-focus: var(--spectrum-black)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-black)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-transparent-white-900)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--light.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-white-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-white-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-transparent-white-800)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-border-color-down: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--spectrum-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-white)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--dark
	--spectrum-actionbutton-background-color-default: var(--spectrum-transparent-black-800)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-white)
	--mod-actionbutton-content-color-default: var(--spectrum-white)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-white)
	--mod-actionbutton-content-color-hover: var(--spectrum-white)
	--spectrum-actionbutton-content-color-down: var(--spectrum-white)
	--mod-actionbutton-content-color-down: var(--spectrum-white)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-white)
	--mod-actionbutton-content-color-focus: var(--spectrum-white)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-white)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-transparent-black-900)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--dark.spectrum-ActionButton--outline
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-transparent-black-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-transparent-black-200)
	--spectrum-actionbutton-border-color-default: var(--spectrum-transparent-black-800)
	--spectrum-actionbutton-border-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-border-color-down: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-border-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-actionbutton-content-color-default: var(--spectrum-black)
	--mod-actionbutton-content-color-default: var(--spectrum-black)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-black)
	--mod-actionbutton-content-color-hover: var(--spectrum-black)
	--spectrum-actionbutton-content-color-down: var(--spectrum-black)
	--mod-actionbutton-content-color-down: var(--spectrum-black)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-black)
	--mod-actionbutton-content-color-focus: var(--spectrum-black)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-black)

# A quiet button has no fill, so a quiet colored one wears its color on the icon and the
# label instead of behind them — the same colors the outlined look uses for its content, with
# no border, and the family's own tint under the pointer rather than Spectrum's grey. Without
# these, the variant rules above put the fill back that `--quiet` had just taken away, and a
# quiet success button came out as a solid green block.
#
# These sit after the variant rules on purpose: they share their specificity, so it is the
# order that decides, and they come last so a button that is both quiet and outlined is quiet.

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--accent.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-accent-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-accent-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-accent-color-200)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-accent-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-accent-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-accent-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-accent-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-accent-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-accent-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-accent-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-accent-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-accent-color-1100)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-accent-color-300)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-accent-color-400)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--success.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-positive-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-positive-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-positive-color-200)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-positive-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-positive-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-positive-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-positive-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-positive-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-positive-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-positive-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-positive-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-positive-color-1100)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-positive-color-300)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-positive-color-400)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--danger.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-negative-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-negative-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-negative-color-200)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-negative-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-negative-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-negative-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-negative-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-negative-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-negative-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-negative-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-negative-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-negative-color-1100)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-negative-color-300)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-negative-color-400)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--warning.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-notice-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-notice-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-notice-color-200)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-notice-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-notice-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-notice-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-notice-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-notice-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-notice-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-notice-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-notice-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-notice-color-1100)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-notice-color-300)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-notice-color-400)

global css .spectrum-ActionButton-host .spectrum-ActionButton.spectrum-ActionButton--info.spectrum-ActionButton--quiet
	--spectrum-actionbutton-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-background-color-hover: var(--spectrum-informative-color-200)
	--spectrum-actionbutton-background-color-down: var(--spectrum-informative-color-300)
	--spectrum-actionbutton-background-color-focus: var(--spectrum-informative-color-200)
	--spectrum-actionbutton-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-actionbutton-content-color-default: var(--spectrum-informative-color-900)
	--mod-actionbutton-content-color-default: var(--spectrum-informative-color-900)
	--spectrum-actionbutton-content-color-hover: var(--spectrum-informative-color-1000)
	--mod-actionbutton-content-color-hover: var(--spectrum-informative-color-1000)
	--spectrum-actionbutton-content-color-down: var(--spectrum-informative-color-1100)
	--mod-actionbutton-content-color-down: var(--spectrum-informative-color-1100)
	--spectrum-actionbutton-content-color-focus: var(--spectrum-informative-color-1000)
	--mod-actionbutton-content-color-focus: var(--spectrum-informative-color-1000)
	--spectrum-actionbutton-content-color-selected: var(--spectrum-informative-color-1100)
	--spectrum-actionbutton-background-color-selected: var(--spectrum-informative-color-300)
	--spectrum-actionbutton-background-color-selected-hover: var(--spectrum-informative-color-400)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-actionbutton-animation-duration
#   --mod-actionbutton-background-color-default
#   --mod-actionbutton-background-color-default-selected
#   --mod-actionbutton-background-color-default-selected-emphasized
#   --mod-actionbutton-background-color-disabled
#   --mod-actionbutton-background-color-down
#   --mod-actionbutton-background-color-down-selected
#   --mod-actionbutton-background-color-down-selected-emphasized
#   --mod-actionbutton-background-color-focus
#   --mod-actionbutton-background-color-focus-selected
#   --mod-actionbutton-background-color-focus-selected-emphasized
#   --mod-actionbutton-background-color-hover
#   --mod-actionbutton-background-color-hover-selected
#   --mod-actionbutton-background-color-hover-selected-emphasized
#   --mod-actionbutton-border-color-default
#   --mod-actionbutton-border-color-disabled
#   --mod-actionbutton-border-color-down
#   --mod-actionbutton-border-color-focus
#   --mod-actionbutton-border-color-hover
#   --mod-actionbutton-border-radius
#   --mod-actionbutton-border-width
#   --mod-actionbutton-content-color-default
#   --mod-actionbutton-content-color-default-selected
#   --mod-actionbutton-content-color-default-selected-emphasized
#   --mod-actionbutton-content-color-disabled
#   --mod-actionbutton-content-color-down
#   --mod-actionbutton-content-color-down-selected
#   --mod-actionbutton-content-color-down-selected-emphasized
#   --mod-actionbutton-content-color-focus
#   --mod-actionbutton-content-color-focus-selected
#   --mod-actionbutton-content-color-focus-selected-emphasized
#   --mod-actionbutton-content-color-hover
#   --mod-actionbutton-content-color-hover-selected
#   --mod-actionbutton-content-color-hover-selected-emphasized
#   --mod-actionbutton-edge-to-hold-icon
#   --mod-actionbutton-edge-to-text
#   --mod-actionbutton-edge-to-visual
#   --mod-actionbutton-edge-to-visual-only
#   --mod-actionbutton-focus-indicator-border-radius
#   --mod-actionbutton-focus-indicator-color
#   --mod-actionbutton-focus-indicator-gap
#   --mod-actionbutton-focus-indicator-thickness
#   --mod-actionbutton-font-size
#   --mod-actionbutton-height
#   --mod-actionbutton-icon-size
#   --mod-actionbutton-label-color
#   --mod-actionbutton-min-width
#   --mod-actionbutton-static-content-color
#   --mod-actionbutton-text-to-visual
#
# Another component's, read through this one:
#   --mod-button-animation-duration
#   --mod-button-font-family
#   --mod-button-line-height
#   --mod-button-warning-fill
#   --mod-button-warning-fill-down
#   --mod-button-warning-fill-hover
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
#   --mod-line-height-100
#   --mod-sans-font-family-stack
