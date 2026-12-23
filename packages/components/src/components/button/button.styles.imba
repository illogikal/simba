# Spectrum button (base + Spectrum theme, then the Express theme)
#
# Every rule this component is drawn with. It started as @spectrum-css/button, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/button/dist/index.css

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--secondary.spectrum-Button--outline
	--spectrum-button-border-color-default: var(--spectrum-transparent-black-300)
	--spectrum-button-border-color-hover: var(--spectrum-transparent-black-400)
	--spectrum-button-border-color-down: var(--spectrum-transparent-black-400)
	--spectrum-button-border-color-focus: var(--spectrum-transparent-black-400)
	--spectrum-button-background-color-default: var(--spectrum-transparent-black-25)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-down: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-black-100)

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--secondary
	--spectrum-button-background-color-default: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-black-200)
	--spectrum-button-background-color-down: var(--spectrum-transparent-black-200)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-black-200)
	--spectrum-button-content-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-content-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-focus: var(--spectrum-transparent-black-900)

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--outline
	--spectrum-button-background-color-default: var(--spectrum-transparent-black-25)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-down: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-black-100)
	--spectrum-button-content-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-content-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-button-border-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-border-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-border-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-border-color-focus: var(--spectrum-transparent-black-900)

global css .spectrum-Button.spectrum-Button--staticBlack
	--spectrum-button-background-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-background-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)

global css .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--secondary.spectrum-Button--outline
	--spectrum-button-border-color-default: var(--spectrum-transparent-white-300)
	--spectrum-button-border-color-hover: var(--spectrum-transparent-white-400)
	--spectrum-button-border-color-down: var(--spectrum-transparent-white-400)
	--spectrum-button-border-color-focus: var(--spectrum-transparent-white-400)
	--spectrum-button-background-color-default: var(--spectrum-transparent-white-25)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-down: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-white-100)

global css .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--secondary
	--spectrum-button-background-color-default: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-white-200)
	--spectrum-button-background-color-down: var(--spectrum-transparent-white-200)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-white-200)
	--spectrum-button-content-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-content-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-focus: var(--spectrum-transparent-white-900)

global css .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--outline
	--spectrum-button-background-color-default: var(--spectrum-transparent-white-25)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-down: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-white-100)
	--spectrum-button-content-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-content-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-button-border-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-border-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-border-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-border-color-focus: var(--spectrum-transparent-white-900)

global css .spectrum-Button.spectrum-Button--staticWhite
	--spectrum-button-background-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-background-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-default: var(--spectrum-black)
	--spectrum-button-content-color-hover: var(--spectrum-black)
	--spectrum-button-content-color-down: var(--spectrum-black)
	--spectrum-button-content-color-focus: var(--spectrum-black)

global css .spectrum-Button.spectrum-Button--secondary.spectrum-Button--outline
	--spectrum-button-background-color-hover: var(--spectrum-gray-100)
	--spectrum-button-background-color-down: var(--spectrum-gray-100)
	--spectrum-button-background-color-focus: var(--spectrum-gray-100)
	--spectrum-button-border-color-down: var(--spectrum-gray-400)

global css .spectrum-Button.spectrum-Button--secondary
	--spectrum-button-background-color-default: var(--spectrum-gray-100)
	--spectrum-button-background-color-hover: var(--spectrum-gray-200)
	--spectrum-button-background-color-down: var(--spectrum-gray-200)
	--spectrum-button-background-color-focus: var(--spectrum-gray-200)

global css .spectrum-Button.spectrum-Button--primary.spectrum-Button--outline
	--spectrum-button-background-color-hover: var(--spectrum-gray-100)
	--spectrum-button-background-color-down: var(--spectrum-gray-100)
	--spectrum-button-background-color-focus: var(--spectrum-gray-100)

global css .spectrum-Button.spectrum-Button--primary
	--spectrum-button-content-color-default: var(--spectrum-gray-25)
	--spectrum-button-content-color-hover: var(--spectrum-gray-25)
	--spectrum-button-content-color-down: var(--spectrum-gray-25)
	--spectrum-button-content-color-focus: var(--spectrum-gray-25)

global css .spectrum-Button.is-selected
	--spectrum-button-background-color-default: var(--spectrum-neutral-subdued-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-neutral-subdued-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-neutral-subdued-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-neutral-subdued-background-color-key-focus)

global css .spectrum-Button
	--spectrum-button-background-color-default: var(--spectrum-gray-50)
	--spectrum-button-background-color-hover: var(--spectrum-gray-100)
	--spectrum-button-background-color-down: var(--spectrum-gray-200)
	--spectrum-button-background-color-focus: var(--spectrum-gray-100)
	--spectrum-button-border-color-default: var(--spectrum-gray-400)
	--spectrum-button-border-color-hover: var(--spectrum-gray-500)
	--spectrum-button-border-color-down: var(--spectrum-gray-600)
	--spectrum-button-border-color-focus: var(--spectrum-gray-500)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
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
	transition-property: background, border-color, color, box-shadow
	transition-duration: var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-animation-duration-100, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease-out, ease-out, ease-out, ease-out
	transition-delay: 0s, 0s, 0s, 0s

global css .spectrum-Button::-moz-focus-inner
	border-style: none
	padding: 0

global css .spectrum-Button@focus
	outline: none

global css .spectrum-Button.is-disabled, .spectrum-Button@disabled
	cursor: default

global css .spectrum-Button@after
	inset-block-start: 0
	inset-block-end: 0
	inset-inline-start: 0
	inset-inline-end: 0
	display: block
	margin: calc(var(--mod-button-focus-indicator-gap, var(--spectrum-focus-indicator-gap)) * -1)
	transition-property: opacity, margin
	transition-duration: var(--mod-button-animation-duration, var(--mod-button-animation-duration, var(--spectrum-animation-duration-100))), var(--mod-button-animation-duration, var(--mod-button-animation-duration, var(--spectrum-animation-duration-100)))
	transition-timing-function: ease-out, ease-out
	transition-delay: 0s, 0s

global css .spectrum-Button@focus-visible@after
	margin: calc(var(--mod-focus-indicator-gap, var(--spectrum-focus-indicator-gap)) * -2)

global css a.spectrum-Button
	-webkit-user-select: none
	user-select: none
	-webkit-appearance: none

global css .spectrum-Button-label
	align-self: center
	justify-self: center
	text-align: center

global css .spectrum-Button-label@empty
	display: none

global css .spectrum-Button
	--spectrum-button-sized-height: var(--spectrum-component-height-100)
	--spectrum-button-sized-font-size: var(--spectrum-font-size-100)
	--spectrum-button-sized-edge-to-visual: calc(var(--spectrum-component-pill-edge-to-visual-100) - var(--spectrum-button-border-width))
	--spectrum-button-sized-edge-to-visual-only: var(--spectrum-component-pill-edge-to-visual-only-100)
	--spectrum-button-sized-edge-to-text: calc(var(--spectrum-component-pill-edge-to-text-100) - var(--spectrum-button-border-width))
	--spectrum-button-sized-padding-label-to-icon: var(--spectrum-text-to-visual-100)
	--spectrum-button-sized-top-to-text: var(--spectrum-button-top-to-text-medium)
	--spectrum-button-sized-bottom-to-text: var(--spectrum-button-bottom-to-text-medium)
	--spectrum-button-sized-top-to-icon: var(--spectrum-component-top-to-workflow-icon-100)
	--spectrum-button-intended-icon-size: var(--spectrum-workflow-icon-size-100)

global css .spectrum-Button--sizeS
	--spectrum-button-sized-height: var(--spectrum-component-height-75)
	--spectrum-button-sized-font-size: var(--spectrum-font-size-75)
	--spectrum-button-sized-edge-to-visual: calc(var(--spectrum-component-pill-edge-to-visual-75) - var(--spectrum-button-border-width))
	--spectrum-button-sized-edge-to-visual-only: var(--spectrum-component-pill-edge-to-visual-only-75)
	--spectrum-button-sized-edge-to-text: calc(var(--spectrum-component-pill-edge-to-text-75) - var(--spectrum-button-border-width))
	--spectrum-button-sized-padding-label-to-icon: var(--spectrum-text-to-visual-75)
	--spectrum-button-sized-top-to-text: var(--spectrum-button-top-to-text-small)
	--spectrum-button-sized-bottom-to-text: var(--spectrum-button-bottom-to-text-small)
	--spectrum-button-sized-top-to-icon: var(--spectrum-component-top-to-workflow-icon-75)
	--spectrum-button-intended-icon-size: var(--spectrum-workflow-icon-size-75)

global css .spectrum-Button--sizeL
	--spectrum-button-sized-height: var(--spectrum-component-height-200)
	--spectrum-button-sized-font-size: var(--spectrum-font-size-200)
	--spectrum-button-sized-edge-to-visual: calc(var(--spectrum-component-pill-edge-to-visual-200) - var(--spectrum-button-border-width))
	--spectrum-button-sized-edge-to-visual-only: var(--spectrum-component-pill-edge-to-visual-only-200)
	--spectrum-button-sized-edge-to-text: calc(var(--spectrum-component-pill-edge-to-text-200) - var(--spectrum-button-border-width))
	--spectrum-button-sized-padding-label-to-icon: var(--spectrum-text-to-visual-200)
	--spectrum-button-sized-top-to-text: var(--spectrum-button-top-to-text-large)
	--spectrum-button-sized-bottom-to-text: var(--spectrum-button-bottom-to-text-large)
	--spectrum-button-sized-top-to-icon: var(--spectrum-component-top-to-workflow-icon-200)
	--spectrum-button-intended-icon-size: var(--spectrum-workflow-icon-size-200)

global css .spectrum-Button--sizeXL
	--spectrum-button-sized-height: var(--spectrum-component-height-300)
	--spectrum-button-sized-font-size: var(--spectrum-font-size-300)
	--spectrum-button-sized-edge-to-visual: calc(var(--spectrum-component-pill-edge-to-visual-300) - var(--spectrum-button-border-width))
	--spectrum-button-sized-edge-to-visual-only: var(--spectrum-component-pill-edge-to-visual-only-300)
	--spectrum-button-sized-edge-to-text: calc(var(--spectrum-component-pill-edge-to-text-300) - var(--spectrum-button-border-width))
	--spectrum-button-sized-padding-label-to-icon: var(--spectrum-text-to-visual-300)
	--spectrum-button-sized-top-to-text: var(--spectrum-button-top-to-text-extra-large)
	--spectrum-button-sized-bottom-to-text: var(--spectrum-button-bottom-to-text-extra-large)
	--spectrum-button-sized-top-to-icon: var(--spectrum-component-top-to-workflow-icon-300)
	--spectrum-button-intended-icon-size: var(--spectrum-workflow-icon-size-300)

global css .spectrum-Button
	--spectrum-button-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-button-content-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-button-content-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-button-content-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.is-selected
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.is-selected.spectrum-Button--emphasized, .spectrum-Button.spectrum-Button--accent
	--spectrum-button-background-color-default: var(--spectrum-accent-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-accent-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-accent-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-accent-background-color-key-focus)

global css .spectrum-Button.spectrum-Button--accent
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)

global css .spectrum-Button.spectrum-Button--accent.spectrum-Button--outline
	--spectrum-button-background-color-hover: var(--spectrum-accent-color-200)
	--spectrum-button-background-color-down: var(--spectrum-accent-color-300)
	--spectrum-button-background-color-focus: var(--spectrum-accent-color-200)
	--spectrum-button-border-color-default: var(--spectrum-accent-color-900)
	--spectrum-button-border-color-hover: var(--spectrum-accent-color-1000)
	--spectrum-button-border-color-down: var(--spectrum-accent-color-1100)
	--spectrum-button-border-color-focus: var(--spectrum-accent-color-1000)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-default: var(--spectrum-accent-content-color-default)
	--spectrum-button-content-color-hover: var(--spectrum-accent-content-color-hover)
	--spectrum-button-content-color-down: var(--spectrum-accent-content-color-down)
	--spectrum-button-content-color-focus: var(--spectrum-accent-content-color-key-focus)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.spectrum-Button--negative
	--spectrum-button-background-color-default: var(--spectrum-negative-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-negative-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-negative-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-negative-background-color-key-focus)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.spectrum-Button--negative.spectrum-Button--outline
	--spectrum-button-background-color-hover: var(--spectrum-negative-color-200)
	--spectrum-button-background-color-down: var(--spectrum-negative-color-300)
	--spectrum-button-background-color-focus: var(--spectrum-negative-color-200)
	--spectrum-button-border-color-default: var(--spectrum-negative-color-900)
	--spectrum-button-border-color-hover: var(--spectrum-negative-color-1000)
	--spectrum-button-border-color-down: var(--spectrum-negative-color-1100)
	--spectrum-button-border-color-focus: var(--spectrum-negative-color-1000)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-default: var(--spectrum-negative-content-color-default)
	--spectrum-button-content-color-hover: var(--spectrum-negative-content-color-hover)
	--spectrum-button-content-color-down: var(--spectrum-negative-content-color-down)
	--spectrum-button-content-color-focus: var(--spectrum-negative-content-color-key-focus)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.spectrum-Button--primary
	--spectrum-button-background-color-default: var(--spectrum-neutral-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-neutral-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-neutral-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-neutral-background-color-key-focus)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.spectrum-Button--primary.spectrum-Button--outline
	--spectrum-button-border-color-default: var(--spectrum-gray-800)
	--spectrum-button-border-color-hover: var(--spectrum-gray-900)
	--spectrum-button-border-color-down: var(--spectrum-gray-900)
	--spectrum-button-border-color-focus: var(--spectrum-gray-900)
	--spectrum-button-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-button-content-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-button-content-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-button-content-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.spectrum-Button--secondary
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-button-content-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-button-content-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-button-content-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.spectrum-Button--secondary.spectrum-Button--outline
	--spectrum-button-background-color-down: var(--spectrum-gray-400)
	--spectrum-button-border-color-default: var(--spectrum-gray-300)
	--spectrum-button-border-color-hover: var(--spectrum-gray-400)
	--spectrum-button-border-color-focus: var(--spectrum-gray-400)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-default: var(--spectrum-neutral-content-color-default)
	--spectrum-button-content-color-hover: var(--spectrum-neutral-content-color-hover)
	--spectrum-button-content-color-down: var(--spectrum-neutral-content-color-down)
	--spectrum-button-content-color-focus: var(--spectrum-neutral-content-color-key-focus)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button.spectrum-Button--quiet
	--spectrum-button-background-color-hover: var(--spectrum-gray-200)
	--spectrum-button-background-color-down: var(--spectrum-gray-300)
	--spectrum-button-background-color-focus: var(--spectrum-gray-200)

global css .spectrum-Button.spectrum-Button--quiet, .spectrum-Button.spectrum-Button--staticBlack, .spectrum-Button.spectrum-Button--staticWhite
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.spectrum-Button--staticBlack.is-selected, .spectrum-Button.spectrum-Button--staticWhite.is-selected
	--mod-button-content-color-default: var(--mod-button-static-content-color)
	--mod-button-content-color-hover: var(--mod-button-static-content-color)
	--mod-button-content-color-down: var(--mod-button-static-content-color)
	--mod-button-content-color-focus: var(--mod-button-static-content-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--secondary, .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--secondary
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--secondary.spectrum-Button--outline, .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--secondary.spectrum-Button--outline
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--quiet, .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--quiet
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button.spectrum-Button--staticWhite
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-white-content-color)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-static-white-background-color)
	--spectrum-button-focus-indicator-color: var(--spectrum-static-white-focus-indicator-color)

global css .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--outline
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-white-content-color)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-static-white-border-color)

global css .spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--secondary
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-static-white-background-color)

global css .spectrum-Button.spectrum-Button--staticBlack
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-black-content-color)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-static-black-background-color)
	--spectrum-button-focus-indicator-color: var(--mod-static-black-focus-indicator-color, var(--spectrum-static-black-focus-indicator-color))

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--outline
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-black-content-color)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-static-black-border-color)

global css .spectrum-Button.spectrum-Button--staticBlack.spectrum-Button--secondary
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-static-black-background-color)

global css .spectrum-Button.spectrum-Button--outline, .spectrum-Button.spectrum-Button--quiet
	--spectrum-button-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)

global css .spectrum-Button
	--spectrum-button-height: var(--mod-button-height, var(--spectrum-button-sized-height))
	--spectrum-button-min-width: var(--mod-button-min-width, calc(var(--spectrum-button-height) * var(--spectrum-button-minimum-width-multiplier)))
	--spectrum-button-line-height: var(--mod-button-line-height, 1.2)
	--spectrum-button-font-size: var(--mod-button-font-size, var(--spectrum-button-sized-font-size))
	--spectrum-button-padding-label-to-icon: var(--mod-button-padding-label-to-icon, var(--spectrum-button-sized-padding-label-to-icon))
	--spectrum-button-edge-to-visual: var(--mod-button-edge-to-visual, var(--spectrum-button-sized-edge-to-visual))
	--spectrum-button-edge-to-visual-only: var(--mod-button-edge-to-visual-only, var(--spectrum-button-sized-edge-to-visual-only))
	--spectrum-button-edge-to-text: var(--mod-button-edge-to-text, var(--spectrum-button-sized-edge-to-text))
	--spectrum-button-top-to-text: var(--mod-button-top-to-text, var(--spectrum-button-sized-top-to-text))
	--spectrum-button-bottom-to-text: var(--mod-button-bottom-to-text, var(--spectrum-button-sized-bottom-to-text))
	--spectrum-button-top-to-icon: var(--mod-button-top-to-icon, var(--spectrum-button-sized-top-to-icon))
	--spectrum-button-focus-ring-thickness: var(--mod-button-focus-ring-thickness, var(--spectrum-focus-indicator-thickness))
	--spectrum-button-focus-indicator-color: var(--mod-button-focus-ring-color, var(--spectrum-focus-indicator-color))
	--spectrum-button-animation-duration: var(--mod-button-animation-duration, var(--spectrum-animation-duration-100))
	--spectrum-button-border-width: var(--mod-button-border-width, var(--spectrum-border-width-200))
	--spectrum-button-focus-ring-gap: var(--mod-focus-indicator-gap, var(--mod-button-focus-ring-gap, var(--spectrum-focus-indicator-gap)))
	--spectrum-button-border-radius: var(--mod-button-border-radius, calc(var(--spectrum-button-height) / 2))
	--mod-progress-circle-position: absolute
	border-radius: var(--spectrum-button-border-radius)
	border-width: var(--spectrum-button-border-width)
	border-style: solid
	font-size: var(--spectrum-button-font-size)
	font-weight: var(--mod-bold-font-weight, var(--spectrum-bold-font-weight))
	gap: var(--spectrum-button-padding-label-to-icon)
	max-inline-size: var(--mod-button-max-inline-size, none)
	min-inline-size: var(--spectrum-button-min-width)
	min-block-size: var(--spectrum-button-height)
	padding-block: 0
	padding-inline: var(--spectrum-button-edge-to-text)
	position: relative
	margin-block: var(--mod-button-margin-block)
	margin-inline-end: var(--mod-button-margin-right)
	margin-inline-start: var(--mod-button-margin-left)
	background-color: var(--highcontrast-button-background-color-default, var(--mod-button-background-color-default, var(--spectrum-button-background-color-default)))
	border-color: var(--highcontrast-button-border-color-default, var(--mod-button-border-color-default, var(--spectrum-button-border-color-default)))
	color: var(--highcontrast-button-content-color-default, var(--mod-button-content-color-default, var(--spectrum-button-content-color-default, inherit)))
	transition-property: border, color, background-color
	transition-duration: var(--spectrum-button-animation-duration, 0.13s), var(--spectrum-button-animation-duration, 0.13s), var(--spectrum-button-animation-duration, 0.13s)
	transition-timing-function: linear, linear, linear
	transition-delay: 0s, 0s, 0s

global css .spectrum-Button.spectrum-Button--outline
	background-color: initial

global css .spectrum-Button@after
	position: absolute
	inset-block: 0
	inset-inline: 0
	margin: var(--mod-button-focus-ring-border-radius, calc((var(--spectrum-button-focus-ring-gap) + var(--spectrum-button-border-width)) * -1))
	transition-property: box-shadow
	transition-duration: var(--spectrum-button-animation-duration)
	transition-timing-function: ease-in-out
	transition-delay: 0s
	pointer-events: none
	content: ""
	border-radius: calc(var(--spectrum-button-border-radius) + var(--spectrum-focus-indicator-gap))

global css .spectrum-Button@focus-visible
	background-color: var(--highcontrast-button-background-color-focus, var(--mod-button-background-color-focus, var(--spectrum-button-background-color-focus)))
	border-color: var(--highcontrast-button-border-color-focus, var(--mod-button-border-color-focus, var(--spectrum-button-border-color-focus)))
	color: var(--highcontrast-button-content-color-focus, var(--mod-button-content-color-focus, var(--spectrum-button-content-color-focus)))
	box-shadow: none
	outline: none

global css .spectrum-Button.is-focused@after, .spectrum-Button@focus-visible@after
	box-shadow: 0 0 0 var(--spectrum-button-focus-ring-thickness) var(--spectrum-button-focus-indicator-color)

global css .spectrum-Button@active
	background-color: var(--highcontrast-button-background-color-down, var(--mod-button-background-color-down, var(--spectrum-button-background-color-down)))
	border-color: var(--highcontrast-button-border-color-down, var(--mod-button-border-color-down, var(--spectrum-button-border-color-down)))
	color: var(--highcontrast-button-content-color-down, var(--mod-button-content-color-down, var(--spectrum-button-content-color-down)))
	box-shadow: none

global css @media(hover: hover)
	.spectrum-Button@hover
		background-color: var(--highcontrast-button-background-color-hover, var(--mod-button-background-color-hover, var(--spectrum-button-background-color-hover)))
		border-color: var(--highcontrast-button-border-color-hover, var(--mod-button-border-color-hover, var(--spectrum-button-border-color-hover)))
		color: var(--highcontrast-button-content-color-hover, var(--mod-button-content-color-hover, var(--spectrum-button-content-color-hover)))
		box-shadow: none

global css .spectrum-Button.is-disabled, .spectrum-Button.is-pending, .spectrum-Button@disabled, .spectrum-Button[pending]
	background-color: var(--highcontrast-button-background-color-disabled, var(--mod-button-background-color-disabled, var(--spectrum-button-background-color-disabled)))
	border-color: var(--highcontrast-button-border-color-disabled, var(--mod-button-border-color-disabled, var(--spectrum-button-border-color-disabled)))
	color: var(--highcontrast-button-content-color-disabled, var(--mod-button-content-color-disabled, var(--spectrum-button-content-color-disabled)))

global css .spectrum-Button .spectrum-Icon
	--_icon-size-difference: max(0px, var(--spectrum-button-intended-icon-size) - var(--spectrum-icon-block-size, var(--spectrum-button-intended-icon-size)))
	margin-block-start: var(--mod-button-icon-margin-block-start, max(0px, var(--mod-button-top-to-icon, var(--spectrum-button-top-to-icon)) - var(--mod-button-border-width, var(--spectrum-button-border-width)) + (var(--_icon-size-difference, 0px) / 2)))
	margin-inline-start: calc(var(--mod-button-edge-to-visual, var(--spectrum-button-edge-to-visual)) - var(--mod-button-edge-to-text, var(--spectrum-button-edge-to-text)))

global css .spectrum-Button.spectrum-Button--iconOnly
	padding: calc(var(--mod-button-edge-to-visual-only, var(--spectrum-button-edge-to-visual-only)) - var(--mod-button-border-width, var(--spectrum-button-border-width)))

global css .spectrum-Button .spectrum-Button-label, .spectrum-Button .spectrum-Icon
	visibility: visible
	opacity: 1
	transition-property: opacity
	transition-duration: var(--spectrum-button-animation-duration, 0.13s)
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-Button .spectrum-ProgressCircle
	visibility: hidden
	opacity: 0
	transition-property: opacity, visibility
	transition-duration: var(--spectrum-button-animation-duration, 0.13s), 0s
	transition-timing-function: ease-in-out, linear
	transition-delay: 0s, var(--spectrum-button-animation-duration, 0.13s)

global css .spectrum-Button.is-pending, .spectrum-Button[pending]
	cursor: default

global css .spectrum-Button.is-pending .spectrum-Button-label, .spectrum-Button.is-pending .spectrum-Icon, .spectrum-Button[pending] .spectrum-Button-label, .spectrum-Button[pending] .spectrum-Icon
	visibility: hidden
	opacity: 0
	transition-property: opacity, visibility
	transition-duration: var(--spectrum-button-animation-duration, 0.13s), 0s
	transition-timing-function: ease-in-out, linear
	transition-delay: 0s, var(--spectrum-button-animation-duration, 0.13s)

global css .spectrum-Button.is-pending .spectrum-ProgressCircle, .spectrum-Button[pending] .spectrum-ProgressCircle
	visibility: visible
	opacity: 1
	transition-property: opacity
	transition-duration: var(--spectrum-button-animation-duration, 0.13s)
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .spectrum-Button .spectrum-Icon
	--_icon-size-difference: max(0px, calc(var(--spectrum-button-intended-icon-size) - var(--spectrum-icon-block-size, var(--spectrum-button-intended-icon-size))))
	margin-block-start: var(--mod-button-icon-margin-block-start, max(0px, calc(var(--spectrum-button-top-to-icon) - var(--spectrum-button-border-width) + var(--_icon-size-difference, 0px) / 2)))
	margin-inline-start: calc(var(--spectrum-button-edge-to-visual) - var(--spectrum-button-edge-to-text))
	color: inherit
	flex-shrink: 0
	align-self: flex-start

global css .spectrum-Button.spectrum-Button--iconOnly
	min-inline-size: unset
	padding: calc(var(--spectrum-button-edge-to-visual-only) - var(--spectrum-button-border-width))
	border-radius: 50%

global css .spectrum-Button.spectrum-Button--iconOnly .spectrum-Icon
	align-self: center
	margin-inline-start: 0
	margin-block-start: 0

global css .spectrum-Button.spectrum-Button--iconOnly@after
	border-radius: 50%

global css .spectrum-Button .spectrum-Icon + .spectrum-Button-label
	text-align: var(--mod-button-text-align-with-icon, start)

global css .spectrum-Button-label
	padding-block-start: calc(var(--spectrum-button-top-to-text) - var(--spectrum-button-border-width))
	padding-block-end: calc(var(--spectrum-button-bottom-to-text) - var(--spectrum-button-border-width))
	line-height: var(--spectrum-button-line-height)
	align-self: start
	text-align: var(--mod-button-text-align, center)

global css .spectrum-Button--noWrap .spectrum-Button-label
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css @media(forced-colors: active)
	.spectrum-Button
		--highcontrast-button-content-color-default: ButtonText
		--highcontrast-button-content-color-hover: ButtonText
		--highcontrast-button-content-color-focus: ButtonText
		--highcontrast-button-content-color-down: ButtonText
		--highcontrast-button-content-color-disabled: GrayText
		--highcontrast-button-border-color-default: ButtonBorder
		--highcontrast-button-border-color-hover: ButtonBorder
		--highcontrast-button-border-color-focus: ButtonBorder
		--highcontrast-button-border-color-down: ButtonBorder
		--highcontrast-button-border-color-disabled: GrayText
		--highcontrast-button-background-color-default: ButtonFace
		--highcontrast-button-background-color-hover: ButtonFace
		--highcontrast-button-background-color-down: ButtonFace
		--highcontrast-button-background-color-focus: ButtonFace
		--highcontrast-button-background-color-disabled: ButtonFace
		--mod-progress-circle-track-border-color: ButtonText
		--mod-progress-circle-track-border-color-over-background: ButtonText
		--mod-progress-circle-thickness: var(--spectrum-progress-circle-thickness-medium)
		--spectrum-button-animation-duration: 0s
	.spectrum-Button .spectrum-Button-label
		forced-color-adjust: none
	.spectrum-Button@focus-visible@after
		forced-color-adjust: none
		box-shadow: 0 0 0 var(--spectrum-button-focus-ring-thickness) ButtonText
	.spectrum-Button.spectrum-Button--accent.spectrum-Button--fill
		--highcontrast-button-background-color-default: ButtonText
		--highcontrast-button-background-color-hover: Highlight
		--highcontrast-button-background-color-down: Highlight
		--highcontrast-button-background-color-focus: Highlight
		--highcontrast-button-background-color-disabled: ButtonFace
		--highcontrast-button-content-color-default: ButtonFace
		--highcontrast-button-content-color-hover: HighlightText
		--highcontrast-button-content-color-down: HighlightText
		--highcontrast-button-content-color-focus: HighlightText
		--highcontrast-button-border-color-default: ButtonText
		--highcontrast-button-border-color-hover: Highlight
		--highcontrast-button-border-color-focus: Highlight
		--highcontrast-button-border-color-down: Highlight
	.spectrum-Button.spectrum-Button--staticWhite.spectrum-Button--accent
		--highcontrast-button-content-color-disabled: GrayText

# ---- @spectrum-css/button/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-button-background-color-default: var(--spectrum-gray-200)
	--system-button-background-color-hover: var(--spectrum-gray-300)
	--system-button-background-color-down: var(--spectrum-gray-400)
	--system-button-background-color-focus: var(--spectrum-gray-300)
	--system-button-border-color-default: rgb(0 0 0 / 0%)
	--system-button-border-color-hover: rgb(0 0 0 / 0%)
	--system-button-border-color-down: rgb(0 0 0 / 0%)
	--system-button-border-color-focus: rgb(0 0 0 / 0%)
	--system-button-background-color-disabled: rgb(0 0 0 / 0%)
	--system-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--system-button-selected-background-color-default: var(--spectrum-neutral-background-color-default)
	--system-button-selected-background-color-hover: var(--spectrum-neutral-background-color-hover)
	--system-button-selected-background-color-down: var(--spectrum-neutral-background-color-down)
	--system-button-selected-background-color-focus: var(--spectrum-neutral-background-color-key-focus)
	--system-button-primary-content-color-default: var(--spectrum-white)
	--system-button-primary-content-color-hover: var(--spectrum-white)
	--system-button-primary-content-color-down: var(--spectrum-white)
	--system-button-primary-content-color-focus: var(--spectrum-white)
	--system-button-primary-outline-background-color-hover: var(--spectrum-gray-300)
	--system-button-primary-outline-background-color-down: var(--spectrum-gray-400)
	--system-button-primary-outline-background-color-focus: var(--spectrum-gray-300)
	--system-button-secondary-background-color-default: var(--spectrum-gray-200)
	--system-button-secondary-background-color-hover: var(--spectrum-gray-300)
	--system-button-secondary-background-color-down: var(--spectrum-gray-400)
	--system-button-secondary-background-color-focus: var(--spectrum-gray-300)
	--system-button-secondary-outline-background-color-hover: var(--spectrum-gray-300)
	--system-button-secondary-outline-background-color-down: var(--spectrum-gray-400)
	--system-button-secondary-outline-background-color-focus: var(--spectrum-gray-300)
	--system-button-secondary-outline-border-color-default: var(--spectrum-gray-300)
	--system-button-secondary-outline-border-color-down: var(--spectrum-gray-500)
	--system-button-static-white-background-color-default: var(--spectrum-transparent-white-800)
	--system-button-static-white-background-color-hover: var(--spectrum-transparent-white-900)
	--system-button-static-white-background-color-down: var(--spectrum-transparent-white-900)
	--system-button-static-white-background-color-focus: var(--spectrum-transparent-white-900)
	--system-button-static-white-content-color-default: var(--spectrum-black)
	--system-button-static-white-content-color-hover: var(--spectrum-black)
	--system-button-static-white-content-color-down: var(--spectrum-black)
	--system-button-static-white-content-color-focus: var(--spectrum-black)
	--system-button-static-white-outline-background-color-default: var(--spectrum-transparent-white-25)
	--system-button-static-white-outline-background-color-hover: var(--spectrum-transparent-white-300)
	--system-button-static-white-outline-background-color-down: var(--spectrum-transparent-white-400)
	--system-button-static-white-outline-background-color-focus: var(--spectrum-transparent-white-300)
	--system-button-static-white-outline-content-color-default: var(--spectrum-white)
	--system-button-static-white-outline-content-color-hover: var(--spectrum-white)
	--system-button-static-white-outline-content-color-down: var(--spectrum-white)
	--system-button-static-white-outline-content-color-focus: var(--spectrum-white)
	--system-button-static-white-outline-border-color-default: var(--spectrum-transparent-white-800)
	--system-button-static-white-outline-border-color-hover: var(--spectrum-transparent-white-900)
	--system-button-static-white-outline-border-color-down: var(--spectrum-transparent-white-900)
	--system-button-static-white-outline-border-color-focus: var(--spectrum-transparent-white-900)
	--system-button-static-white-secondary-background-color-default: var(--spectrum-transparent-white-200)
	--system-button-static-white-secondary-background-color-hover: var(--spectrum-transparent-white-300)
	--system-button-static-white-secondary-background-color-down: var(--spectrum-transparent-white-400)
	--system-button-static-white-secondary-background-color-focus: var(--spectrum-transparent-white-300)
	--system-button-static-white-secondary-content-color-default: var(--spectrum-white)
	--system-button-static-white-secondary-content-color-hover: var(--spectrum-white)
	--system-button-static-white-secondary-content-color-down: var(--spectrum-white)
	--system-button-static-white-secondary-content-color-focus: var(--spectrum-white)
	--system-button-static-white-secondary-outline-border-color-default: var(--spectrum-transparent-white-300)
	--system-button-static-white-secondary-outline-border-color-hover: var(--spectrum-transparent-white-400)
	--system-button-static-white-secondary-outline-border-color-down: var(--spectrum-transparent-white-500)
	--system-button-static-white-secondary-outline-border-color-focus: var(--spectrum-transparent-white-400)
	--system-button-static-white-secondary-outline-background-color-default: var(--spectrum-transparent-white-800)
	--system-button-static-white-secondary-outline-background-color-hover: var(--spectrum-transparent-white-300)
	--system-button-static-white-secondary-outline-background-color-down: var(--spectrum-transparent-white-400)
	--system-button-static-white-secondary-outline-background-color-focus: var(--spectrum-transparent-white-300)
	--system-button-static-black-background-color-default: var(--spectrum-transparent-black-800)
	--system-button-static-black-background-color-hover: var(--spectrum-transparent-black-900)
	--system-button-static-black-background-color-down: var(--spectrum-transparent-black-900)
	--system-button-static-black-background-color-focus: var(--spectrum-transparent-black-900)
	--system-button-static-black-content-color-default: var(--spectrum-white)
	--system-button-static-black-content-color-hover: var(--spectrum-white)
	--system-button-static-black-content-color-down: var(--spectrum-white)
	--system-button-static-black-content-color-focus: var(--spectrum-white)
	--system-button-static-black-outline-background-color-default: var(--spectrum-transparent-black-25)
	--system-button-static-black-outline-background-color-hover: var(--spectrum-transparent-black-300)
	--system-button-static-black-outline-background-color-down: var(--spectrum-transparent-black-400)
	--system-button-static-black-outline-background-color-focus: var(--spectrum-transparent-black-300)
	--system-button-static-black-outline-content-color-default: var(--spectrum-black)
	--system-button-static-black-outline-content-color-hover: var(--spectrum-black)
	--system-button-static-black-outline-content-color-down: var(--spectrum-black)
	--system-button-static-black-outline-content-color-focus: var(--spectrum-black)
	--system-button-static-black-outline-border-color-default: var(--spectrum-transparent-black-400)
	--system-button-static-black-outline-border-color-hover: var(--spectrum-transparent-black-500)
	--system-button-static-black-outline-border-color-down: var(--spectrum-transparent-black-600)
	--system-button-static-black-outline-border-color-focus: var(--spectrum-transparent-black-500)
	--system-button-static-black-secondary-background-color-default: var(--spectrum-transparent-black-200)
	--system-button-static-black-secondary-background-color-hover: var(--spectrum-transparent-black-300)
	--system-button-static-black-secondary-background-color-down: var(--spectrum-transparent-black-400)
	--system-button-static-black-secondary-background-color-focus: var(--spectrum-transparent-black-300)
	--system-button-static-black-secondary-content-color-default: var(--spectrum-black)
	--system-button-static-black-secondary-content-color-hover: var(--spectrum-black)
	--system-button-static-black-secondary-content-color-down: var(--spectrum-black)
	--system-button-static-black-secondary-content-color-focus: var(--spectrum-black)
	--system-button-static-black-secondary-outline-border-color-default: var(--spectrum-transparent-black-300)
	--system-button-static-black-secondary-outline-border-color-hover: var(--spectrum-transparent-black-400)
	--system-button-static-black-secondary-outline-border-color-down: var(--spectrum-transparent-black-500)
	--system-button-static-black-secondary-outline-border-color-focus: var(--spectrum-transparent-black-400)
	--system-button-static-black-secondary-outline-background-color-default: var(--spectrum-transparent-black-800)
	--system-button-static-black-secondary-outline-background-color-hover: var(--spectrum-transparent-black-300)
	--system-button-static-black-secondary-outline-background-color-down: var(--spectrum-transparent-black-400)
	--system-button-static-black-secondary-outline-background-color-focus: var(--spectrum-transparent-black-300)

# ---- What the Button tag adds to the rules above ----
#
# Everything the Button adds to Spectrum. Spectrum's own rules are above. Restyle a button
# through Spectrum's --mod-button-* custom properties (listed on the docs page), e.g.
# <Button [--mod-button-border-radius:4px]>, rather than by adding rules here.
# Every selector starts with .spectrum-Button-host (the tag), so these only reach Buttons and take
# precedence over the Spectrum rules they refine.

# the tag is an inline wrapper around the native <button>/<a>
global css .spectrum-Button-host
	display: inline-flex
	vertical-align: middle
	max-inline-size: 100%

global css .spectrum-Button-host a.spectrum-Button
	text-decoration: none

# fullWidth: the wrapper and the real button fill the container
global css .spectrum-Button-host.spectrum-Button-host--fullWidth
	display: flex
	inline-size: 100%

global css .spectrum-Button-host.spectrum-Button-host--fullWidth .spectrum-Button
	inline-size: 100%
	max-inline-size: none

# the live region for screen readers (button.imba): in the page, but not seen
global css .spectrum-Button-status
	position: absolute
	inline-size: 1px
	block-size: 1px
	margin: -1px
	padding: 0
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap
	border: 0

# Pending keeps the button's own colors, a little faded, instead of Spectrum's disabled
# grey: it is busy, not unavailable. It stays focusable (aria-disabled) but must not look
# clickable, and hover/press don't change it.
# The high-contrast variables come first, as in Spectrum's own rules, so forced-colors
# mode keeps its system colors.
global css .spectrum-Button-host .spectrum-Button.is-pending
	cursor: default
	opacity: 0.7
	background-color: var(--highcontrast-button-background-color-default, var(--mod-button-background-color-default, var(--spectrum-button-background-color-default)))
	border-color: var(--highcontrast-button-border-color-default, var(--mod-button-border-color-default, var(--spectrum-button-border-color-default)))
	color: var(--highcontrast-button-content-color-default, var(--mod-button-content-color-default, var(--spectrum-button-content-color-default)))

# the pending spinner takes the button's text color, so it shows on every variant
global css .spectrum-Button-host .spectrum-Button .spectrum-ProgressCircle
	--mod-progress-circle-fill-border-color: currentColor
	--mod-progress-circle-track-border-color: color-mix(in srgb, currentColor 30%, transparent)

# disabled links have no href; keep them consistent with disabled buttons
global css .spectrum-Button-host a.spectrum-Button.is-disabled
	cursor: default
	pointer-events: none

# Variants beyond Spectrum's accent, primary and secondary: success, danger and info take
# the semantic color tokens (positive, negative, informative), warning Spectrum's yellow
# (its notice color is orange; the fill shades are set per theme just below, as the yellow
# scale runs the other way in dark themes, and the text is black); light and dark take the fixed
# white and black colors Spectrum uses for static buttons, so they look the same in every
# theme (light for dark backgrounds, dark for light ones). Each has a fill and an outline.
global css .spectrum--light
	--spectrum-button-warning-fill: var(--spectrum-yellow-400)
	--spectrum-button-warning-fill-hover: var(--spectrum-yellow-500)
	--spectrum-button-warning-fill-down: var(--spectrum-yellow-600)

global css .spectrum--dark
	--spectrum-button-warning-fill: var(--spectrum-yellow-1300)
	--spectrum-button-warning-fill-hover: var(--spectrum-yellow-1200)
	--spectrum-button-warning-fill-down: var(--spectrum-yellow-1100)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--success
	--spectrum-button-background-color-default: var(--spectrum-positive-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-positive-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-positive-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-positive-background-color-key-focus)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--success.spectrum-Button--outline
	--spectrum-button-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-background-color-hover: var(--spectrum-positive-color-200)
	--spectrum-button-background-color-down: var(--spectrum-positive-color-300)
	--spectrum-button-background-color-focus: var(--spectrum-positive-color-200)
	--spectrum-button-border-color-default: var(--spectrum-positive-color-900)
	--spectrum-button-border-color-hover: var(--spectrum-positive-color-1000)
	--spectrum-button-border-color-down: var(--spectrum-positive-color-1100)
	--spectrum-button-border-color-focus: var(--spectrum-positive-color-1000)
	--spectrum-button-content-color-default: var(--spectrum-positive-color-900)
	--spectrum-button-content-color-hover: var(--spectrum-positive-color-1000)
	--spectrum-button-content-color-down: var(--spectrum-positive-color-1100)
	--spectrum-button-content-color-focus: var(--spectrum-positive-color-1000)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--danger
	--spectrum-button-background-color-default: var(--spectrum-negative-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-negative-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-negative-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-negative-background-color-key-focus)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--danger.spectrum-Button--outline
	--spectrum-button-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-background-color-hover: var(--spectrum-negative-color-200)
	--spectrum-button-background-color-down: var(--spectrum-negative-color-300)
	--spectrum-button-background-color-focus: var(--spectrum-negative-color-200)
	--spectrum-button-border-color-default: var(--spectrum-negative-color-900)
	--spectrum-button-border-color-hover: var(--spectrum-negative-color-1000)
	--spectrum-button-border-color-down: var(--spectrum-negative-color-1100)
	--spectrum-button-border-color-focus: var(--spectrum-negative-color-1000)
	--spectrum-button-content-color-default: var(--spectrum-negative-color-900)
	--spectrum-button-content-color-hover: var(--spectrum-negative-color-1000)
	--spectrum-button-content-color-down: var(--spectrum-negative-color-1100)
	--spectrum-button-content-color-focus: var(--spectrum-negative-color-1000)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--warning
	--spectrum-button-background-color-default: var(--mod-button-warning-fill, var(--spectrum-button-warning-fill))
	--spectrum-button-background-color-hover: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-button-background-color-down: var(--mod-button-warning-fill-down, var(--spectrum-button-warning-fill-down))
	--spectrum-button-background-color-focus: var(--mod-button-warning-fill-hover, var(--spectrum-button-warning-fill-hover))
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-black)
	--spectrum-button-content-color-hover: var(--spectrum-black)
	--spectrum-button-content-color-down: var(--spectrum-black)
	--spectrum-button-content-color-focus: var(--spectrum-black)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--warning.spectrum-Button--outline
	--spectrum-button-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-background-color-hover: var(--spectrum-yellow-200)
	--spectrum-button-background-color-down: var(--spectrum-yellow-300)
	--spectrum-button-background-color-focus: var(--spectrum-yellow-200)
	--spectrum-button-border-color-default: var(--spectrum-yellow-900)
	--spectrum-button-border-color-hover: var(--spectrum-yellow-1000)
	--spectrum-button-border-color-down: var(--spectrum-yellow-1100)
	--spectrum-button-border-color-focus: var(--spectrum-yellow-1000)
	--spectrum-button-content-color-default: var(--spectrum-yellow-900)
	--spectrum-button-content-color-hover: var(--spectrum-yellow-1000)
	--spectrum-button-content-color-down: var(--spectrum-yellow-1100)
	--spectrum-button-content-color-focus: var(--spectrum-yellow-1000)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--info
	--spectrum-button-background-color-default: var(--spectrum-informative-background-color-default)
	--spectrum-button-background-color-hover: var(--spectrum-informative-background-color-hover)
	--spectrum-button-background-color-down: var(--spectrum-informative-background-color-down)
	--spectrum-button-background-color-focus: var(--spectrum-informative-background-color-key-focus)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--info.spectrum-Button--outline
	--spectrum-button-background-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-background-color-hover: var(--spectrum-informative-color-200)
	--spectrum-button-background-color-down: var(--spectrum-informative-color-300)
	--spectrum-button-background-color-focus: var(--spectrum-informative-color-200)
	--spectrum-button-border-color-default: var(--spectrum-informative-color-900)
	--spectrum-button-border-color-hover: var(--spectrum-informative-color-1000)
	--spectrum-button-border-color-down: var(--spectrum-informative-color-1100)
	--spectrum-button-border-color-focus: var(--spectrum-informative-color-1000)
	--spectrum-button-content-color-default: var(--spectrum-informative-color-900)
	--spectrum-button-content-color-hover: var(--spectrum-informative-color-1000)
	--spectrum-button-content-color-down: var(--spectrum-informative-color-1100)
	--spectrum-button-content-color-focus: var(--spectrum-informative-color-1000)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--light
	--spectrum-button-background-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-background-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-black)
	--spectrum-button-content-color-hover: var(--spectrum-black)
	--spectrum-button-content-color-down: var(--spectrum-black)
	--spectrum-button-content-color-focus: var(--spectrum-black)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-static-white-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-white-content-color)
	--spectrum-button-focus-indicator-color: var(--spectrum-static-white-focus-indicator-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--light.spectrum-Button--outline
	--spectrum-button-background-color-default: var(--spectrum-transparent-white-25)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-down: var(--spectrum-transparent-white-100)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-white-100)
	--spectrum-button-border-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-border-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-border-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-border-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-default: var(--spectrum-transparent-white-800)
	--spectrum-button-content-color-hover: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-down: var(--spectrum-transparent-white-900)
	--spectrum-button-content-color-focus: var(--spectrum-transparent-white-900)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-static-white-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-white-content-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--dark
	--spectrum-button-background-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-background-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-button-border-color-default: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-hover: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-down: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-focus: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-default: var(--spectrum-white)
	--spectrum-button-content-color-hover: var(--spectrum-white)
	--spectrum-button-content-color-down: var(--spectrum-white)
	--spectrum-button-content-color-focus: var(--spectrum-white)
	--spectrum-button-background-color-disabled: var(--spectrum-disabled-static-black-background-color)
	--spectrum-button-border-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-black-content-color)
	--spectrum-button-focus-indicator-color: var(--spectrum-static-black-focus-indicator-color)

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--dark.spectrum-Button--outline
	--spectrum-button-background-color-default: var(--spectrum-transparent-black-25)
	--spectrum-button-background-color-hover: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-down: var(--spectrum-transparent-black-100)
	--spectrum-button-background-color-focus: var(--spectrum-transparent-black-100)
	--spectrum-button-border-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-border-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-border-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-border-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-default: var(--spectrum-transparent-black-800)
	--spectrum-button-content-color-hover: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-down: var(--spectrum-transparent-black-900)
	--spectrum-button-content-color-focus: var(--spectrum-transparent-black-900)
	--spectrum-button-background-color-disabled: rgb(0 0 0 / 0%)
	--spectrum-button-border-color-disabled: var(--spectrum-disabled-static-black-border-color)
	--spectrum-button-content-color-disabled: var(--spectrum-disabled-static-black-content-color)

# the Button's content wrapper (ButtonContent in button.imba) takes no box of its own
global css .spectrum-Button-content
	display: contents

# Pending shows the spinner in place of the icon, next to the label, rather than Spectrum's
# spinner over a hidden label: the spinner joins the flow (Spectrum positions it absolutely),
# the icon steps aside and the label stays visible, so the button reads "Save pending".
global css .spectrum-Button-host .spectrum-Button
	--mod-progress-circle-position: relative

global css .spectrum-Button-host .spectrum-Button .spectrum-ProgressCircle
	flex-shrink: 0
	align-self: center
	margin-inline-start: calc(var(--spectrum-button-edge-to-visual) - var(--spectrum-button-edge-to-text))

global css .spectrum-Button-host .spectrum-Button.spectrum-Button--iconOnly .spectrum-ProgressCircle
	margin-inline-start: 0

global css .spectrum-Button-host .spectrum-Button.is-pending .spectrum-Icon
	display: none

global css .spectrum-Button-host .spectrum-Button.is-pending .spectrum-Button-label
	visibility: visible
	opacity: 1

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-button-animation-duration
#   --mod-button-background-color-default
#   --mod-button-background-color-disabled
#   --mod-button-background-color-down
#   --mod-button-background-color-focus
#   --mod-button-background-color-hover
#   --mod-button-border-color-default
#   --mod-button-border-color-disabled
#   --mod-button-border-color-down
#   --mod-button-border-color-focus
#   --mod-button-border-color-hover
#   --mod-button-border-radius
#   --mod-button-border-width
#   --mod-button-bottom-to-text
#   --mod-button-content-color-default
#   --mod-button-content-color-disabled
#   --mod-button-content-color-down
#   --mod-button-content-color-focus
#   --mod-button-content-color-hover
#   --mod-button-edge-to-text
#   --mod-button-edge-to-visual
#   --mod-button-edge-to-visual-only
#   --mod-button-focus-indicator-gap
#   --mod-button-focus-ring-border-radius
#   --mod-button-focus-ring-color
#   --mod-button-focus-ring-gap
#   --mod-button-focus-ring-thickness
#   --mod-button-font-family
#   --mod-button-font-size
#   --mod-button-height
#   --mod-button-icon-margin-block-start
#   --mod-button-line-height
#   --mod-button-margin-block
#   --mod-button-margin-left
#   --mod-button-margin-right
#   --mod-button-max-inline-size
#   --mod-button-min-width
#   --mod-button-padding-label-to-icon
#   --mod-button-static-content-color
#   --mod-button-text-align
#   --mod-button-text-align-with-icon
#   --mod-button-top-to-icon
#   --mod-button-top-to-text
#   --mod-button-warning-fill
#   --mod-button-warning-fill-down
#   --mod-button-warning-fill-hover
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-animation-duration-100
#   --mod-bold-font-weight
#   --mod-focus-indicator-gap
#   --mod-line-height-100
#   --mod-sans-font-family-stack
#   --mod-static-black-focus-indicator-color
