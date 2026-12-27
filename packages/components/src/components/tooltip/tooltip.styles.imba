# Spectrum tooltip
#
# Copied from @spectrum-css/tooltip@7.2.0 (dist/index.css, dist/themes/express.css) and converted
# to Imba css by tools/spectrum-to-imba.ts. Regenerate with `bun run styles` after
# updating the package instead of editing this part. A component's own rules go in the
# "# ==== Local styles" section at the end, if the file has one: regenerating keeps it.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/tooltip/dist/index.css

global css .spectrum-Tooltip
	--spectrum-tooltip-backgound-color-default-neutral: var(--spectrum-neutral-subdued-background-color-default)
	pointer-events: none
	visibility: hidden
	opacity: 0
	transition-property: transform, opacity, visibility
	transition-duration: var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s)), 0s
	transition-timing-function: ease-in-out, ease-in-out, linear
	transition-delay: 0s, 0s, var(--mod-overlay-animation-duration, var(--spectrum-animation-duration-100, 0.13s))

global css .spectrum-Tooltip.is-open
	pointer-events: auto
	visibility: visible
	opacity: 1
	transition-delay: var(--mod-overlay-animation-duration-opened, var(--spectrum-animation-duration-0, 0s))

global css .spectrum-Tooltip
	--spectrum-tooltip-animation-duration: var(--spectrum-animation-duration-100)
	--spectrum-tooltip-margin: 0px
	--spectrum-tooltip-height: var(--spectrum-component-height-75)
	--spectrum-tooltip-max-inline-size: var(--spectrum-tooltip-maximum-width)
	--spectrum-tooltip-border-radius: var(--spectrum-corner-radius-100)
	--spectrum-tooltip-icon-width: var(--spectrum-workflow-icon-size-50)
	--spectrum-tooltip-icon-height: var(--spectrum-workflow-icon-size-50)
	--spectrum-tooltip-font-size: var(--spectrum-font-size-75)
	--spectrum-tooltip-line-height: var(--spectrum-line-height-100)
	--spectrum-tooltip-cjk-line-height: var(--spectrum-cjk-line-height-100)
	--spectrum-tooltip-font-weight: var(--spectrum-regular-font-weight)
	--spectrum-tooltip-spacing-inline: var(--spectrum-component-edge-to-text-75)
	--spectrum-tooltip-spacing-block-start: var(--spectrum-component-top-to-text-75)
	--spectrum-tooltip-spacing-block-end: var(--spectrum-component-bottom-to-text-75)
	--spectrum-tooltip-icon-spacing-inline-start: var(--spectrum-text-to-visual-75)
	--spectrum-tooltip-icon-spacing-inline-end: var(--spectrum-text-to-visual-75)
	--spectrum-tooltip-icon-spacing-block-start: var(--spectrum-component-top-to-workflow-icon-75)
	--spectrum-tooltip-background-color-informative: var(--spectrum-informative-background-color-default)
	--spectrum-tooltip-background-color-positive: var(--spectrum-positive-background-color-default)
	--spectrum-tooltip-background-color-negative: var(--spectrum-negative-background-color-default)
	--spectrum-tooltip-content-color: var(--spectrum-white)
	--spectrum-tooltip-tip-inline-size: var(--spectrum-tooltip-tip-width)
	--spectrum-tooltip-tip-block-size: var(--spectrum-tooltip-tip-height)
	--spectrum-tooltip-tip-square-size: var(--spectrum-tooltip-tip-inline-size)
	--spectrum-tooltip-tip-height-percentage: 50%
	--spectrum-tooltip-tip-antialiasing-inset: 0.5px
	--spectrum-tooltip-pointer-corner-spacing: var(--spectrum-corner-radius-100)
	--spectrum-tooltip-background-color-default: var(--spectrum-tooltip-backgound-color-default-neutral)

global css @media(forced-colors: active)
	.spectrum-Tooltip
		border: 1px solid rgb(0 0 0 / 0%)
	.spectrum-Tooltip-tip
		--highcontrast-tooltip-background-color-default: CanvasText
		--highcontrast-tooltip-background-color-informative: CanvasText
		--highcontrast-tooltip-background-color-positive: CanvasText
		--highcontrast-tooltip-background-color-negative: CanvasText
		forced-color-adjust: none

global css .spectrum-Tooltip
	position: relative
	display: inline-flex
	flex-direction: row
	align-items: center
	box-sizing: border-box
	vertical-align: top
	inline-size: auto
	padding-inline: var(--mod-tooltip-spacing-inline, var(--spectrum-tooltip-spacing-inline))
	border-radius: var(--mod-tooltip-border-radius, var(--spectrum-tooltip-border-radius))
	block-size: auto
	min-block-size: var(--mod-tooltip-height, var(--spectrum-tooltip-height))
	max-inline-size: var(--mod-tooltip-max-inline-size, var(--spectrum-tooltip-max-inline-size))
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-default, var(--spectrum-tooltip-background-color-default)))
	color: var(--mod-tooltip-content-color, var(--spectrum-tooltip-content-color))
	font-size: var(--mod-tooltip-font-size, var(--spectrum-tooltip-font-size))
	font-weight: var(--mod-tooltip-font-weight, var(--spectrum-tooltip-font-weight))
	line-height: var(--mod-tooltip-line-height, var(--spectrum-tooltip-line-height))
	overflow-wrap: break-word
	-webkit-font-smoothing: antialiased
	cursor: default
	-webkit-user-select: none
	user-select: none

global css .spectrum-Tooltip@lang(ja), .spectrum-Tooltip@lang(ko), .spectrum-Tooltip@lang(zh)
	line-height: var(--mod-tooltip-cjk-line-height, var(--spectrum-tooltip-cjk-line-height))

global css .spectrum-Tooltip p
	margin: 0

global css .spectrum-Tooltip--info
	background-color: var(--highcontrast-tooltip-background-color-informative, var(--mod-tooltip-background-color-informative, var(--spectrum-tooltip-background-color-informative)))

global css .spectrum-Tooltip--positive
	background-color: var(--highcontrast-tooltip-background-color-positive, var(--mod-tooltip-background-color-positive, var(--spectrum-tooltip-background-color-positive)))

global css .spectrum-Tooltip--negative
	background-color: var(--highcontrast-tooltip-background-color-negative, var(--mod-tooltip-background-color-negative, var(--spectrum-tooltip-background-color-negative)))

global css .spectrum-Tooltip-tip
	position: absolute
	block-size: var(--mod-tooltip-tip-square-size, var(--spectrum-tooltip-tip-square-size))
	inline-size: var(--mod-tooltip-tip-square-size, var(--spectrum-tooltip-tip-square-size))
	inset-block-start: 100%
	left: 50%
	transform: translateX(-50%)
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-default, var(--spectrum-tooltip-background-color-default)))
	clip-path: polygon(0 calc(0% - var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))), 50% var(--mod-tooltip-tip-height-percentage, var(--spectrum-tooltip-tip-height-percentage)), 100% calc(0% - var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))))

global css .spectrum-Tooltip--info .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-informative, var(--mod-tooltip-background-color-informative, var(--spectrum-tooltip-background-color-informative)))

global css .spectrum-Tooltip--positive .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-positive, var(--mod-tooltip-background-color-positive, var(--spectrum-tooltip-background-color-positive)))

global css .spectrum-Tooltip--negative .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-negative, var(--mod-tooltip-background-color-negative, var(--spectrum-tooltip-background-color-negative)))

global css .spectrum-Tooltip--top .spectrum-Tooltip-tip, .spectrum-Tooltip--top-end .spectrum-Tooltip-tip, .spectrum-Tooltip--top-left .spectrum-Tooltip-tip, .spectrum-Tooltip--top-right .spectrum-Tooltip-tip, .spectrum-Tooltip--top-start .spectrum-Tooltip-tip
	inset-block-start: 100%

global css .spectrum-Tooltip--bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-end .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-left .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-right .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-start .spectrum-Tooltip-tip
	clip-path: polygon(50% calc(100% - var(--mod-tooltip-tip-height-percentage, var(--spectrum-tooltip-tip-height-percentage))), 0 calc(100% + var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))), 100% calc(100% + var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))))
	inset-block: auto 100%

global css .spectrum-Tooltip--bottom-end .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-left .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-right .spectrum-Tooltip-tip, .spectrum-Tooltip--bottom-start .spectrum-Tooltip-tip, .spectrum-Tooltip--top-end .spectrum-Tooltip-tip, .spectrum-Tooltip--top-left .spectrum-Tooltip-tip, .spectrum-Tooltip--top-right .spectrum-Tooltip-tip, .spectrum-Tooltip--top-start .spectrum-Tooltip-tip
	transform: none

global css .spectrum-Tooltip--bottom-left .spectrum-Tooltip-tip, .spectrum-Tooltip--top-left .spectrum-Tooltip-tip
	inset-inline-start: var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))

global css .spectrum-Tooltip--bottom-right .spectrum-Tooltip-tip, .spectrum-Tooltip--top-right .spectrum-Tooltip-tip
	inset-inline: auto var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))

global css .spectrum-Tooltip--bottom-start .spectrum-Tooltip-tip, .spectrum-Tooltip--top-start .spectrum-Tooltip-tip
	inset-inline: var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing)) auto

global css .spectrum-Tooltip--bottom-start .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--top-start .spectrum-Tooltip-tip@dir(rtl), [dir="rtl"] .spectrum-Tooltip--bottom-start .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--top-start .spectrum-Tooltip-tip
	right: var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))
	left: auto

global css .spectrum-Tooltip--bottom-end .spectrum-Tooltip-tip, .spectrum-Tooltip--top-end .spectrum-Tooltip-tip
	inset-inline: auto var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))

global css .spectrum-Tooltip--bottom-end .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--top-end .spectrum-Tooltip-tip@dir(rtl), [dir="rtl"] .spectrum-Tooltip--bottom-end .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--top-end .spectrum-Tooltip-tip
	left: var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))
	right: auto

global css .spectrum-Tooltip--end .spectrum-Tooltip-tip, .spectrum-Tooltip--end-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--end-top .spectrum-Tooltip-tip, .spectrum-Tooltip--left .spectrum-Tooltip-tip, .spectrum-Tooltip--left-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--left-top .spectrum-Tooltip-tip, .spectrum-Tooltip--right .spectrum-Tooltip-tip, .spectrum-Tooltip--right-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--right-top .spectrum-Tooltip-tip, .spectrum-Tooltip--start .spectrum-Tooltip-tip, .spectrum-Tooltip--start-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--start-top .spectrum-Tooltip-tip
	inset-block-start: 50%
	transform: translateY(-50%)

global css .spectrum-Tooltip--end-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--end-top .spectrum-Tooltip-tip, .spectrum-Tooltip--left-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--left-top .spectrum-Tooltip-tip, .spectrum-Tooltip--right-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--right-top .spectrum-Tooltip-tip, .spectrum-Tooltip--start-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--start-top .spectrum-Tooltip-tip
	transform: none
	inset-block-start: auto

global css .spectrum-Tooltip--end .spectrum-Tooltip-tip, .spectrum-Tooltip--end-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--end-top .spectrum-Tooltip-tip, .spectrum-Tooltip--right .spectrum-Tooltip-tip, .spectrum-Tooltip--right-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--right-top .spectrum-Tooltip-tip
	clip-path: polygon(calc(100% - var(--mod-tooltip-tip-height-percentage, var(--spectrum-tooltip-tip-height-percentage))) 50%, calc(100% + var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 100%, calc(100% + var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 0)
	inset-inline: auto 100%

global css .spectrum-Tooltip--left .spectrum-Tooltip-tip, .spectrum-Tooltip--left-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--left-top .spectrum-Tooltip-tip, .spectrum-Tooltip--start .spectrum-Tooltip-tip, .spectrum-Tooltip--start-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--start-top .spectrum-Tooltip-tip
	clip-path: polygon(calc(0% - var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 0, calc(0% - var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 100%, var(--mod-tooltip-tip-height-percentage, var(--spectrum-tooltip-tip-height-percentage)) 50%)
	inset-inline-start: 100%

global css .spectrum-Tooltip--end-top .spectrum-Tooltip-tip, .spectrum-Tooltip--left-top .spectrum-Tooltip-tip, .spectrum-Tooltip--right-top .spectrum-Tooltip-tip, .spectrum-Tooltip--start-top .spectrum-Tooltip-tip
	inset-block-start: var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))

global css .spectrum-Tooltip--end-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--left-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--right-bottom .spectrum-Tooltip-tip, .spectrum-Tooltip--start-bottom .spectrum-Tooltip-tip
	inset-block-end: var(--mod-tooltip-pointer-corner-spacing, var(--spectrum-tooltip-pointer-corner-spacing))

global css .spectrum-Tooltip--end .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--end-bottom .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--end-top .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--left .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--left-bottom .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--left-top .spectrum-Tooltip-tip@dir(rtl), [dir="rtl"] .spectrum-Tooltip--end .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--end-bottom .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--end-top .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--left .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--left-bottom .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--left-top .spectrum-Tooltip-tip
	clip-path: polygon(calc(0% - var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 0, calc(0% - var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 100%, var(--mod-tooltip-tip-height-percentage, var(--spectrum-tooltip-tip-height-percentage)) 50%)
	right: auto
	left: 100%

global css .spectrum-Tooltip--right .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--right-bottom .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--right-top .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--start .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--start-bottom .spectrum-Tooltip-tip@dir(rtl), .spectrum-Tooltip--start-top .spectrum-Tooltip-tip@dir(rtl), [dir="rtl"] .spectrum-Tooltip--right .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--right-bottom .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--right-top .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--start .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--start-bottom .spectrum-Tooltip-tip, [dir="rtl"] .spectrum-Tooltip--start-top .spectrum-Tooltip-tip
	clip-path: polygon(var(--mod-tooltip-tip-height-percentage, var(--spectrum-tooltip-tip-height-percentage)) 50%, calc(100% + var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 100%, calc(100% + var(--mod-tooltip-tip-antialiasing-inset, var(--spectrum-tooltip-tip-antialiasing-inset))) 0)
	left: auto
	right: 100%

global css .spectrum-Tooltip-typeIcon
	margin-inline-start: calc(var(--mod-tooltip-icon-spacing-inline-start, var(--spectrum-tooltip-icon-spacing-inline-start)) - var(--mod-tooltip-spacing-inline, var(--spectrum-tooltip-spacing-inline)))
	margin-inline-end: var(--mod-tooltip-icon-spacing-inline-end, var(--spectrum-tooltip-icon-spacing-inline-end))
	margin-block-start: var(--mod-tooltip-icon-spacing-block-start, var(--spectrum-tooltip-icon-spacing-block-start))
	inline-size: var(--mod-tooltip-icon-width, var(--spectrum-tooltip-icon-width))
	block-size: var(--mod-tooltip-icon-height, var(--spectrum-tooltip-icon-height))
	align-self: flex-start
	flex-shrink: 0

global css .spectrum-Tooltip-label
	line-height: var(--mod-tooltip-line-height, var(--spectrum-tooltip-line-height))
	margin-block-start: var(--mod-tooltip-spacing-block-start, var(--spectrum-tooltip-spacing-block-start))
	margin-block-end: var(--mod-tooltip-spacing-block-end, var(--spectrum-tooltip-spacing-block-end))

global css .spectrum-Tooltip, .spectrum-Tooltip--top, .spectrum-Tooltip--top-end, .spectrum-Tooltip--top-left, .spectrum-Tooltip--top-right, .spectrum-Tooltip--top-start
	margin-block-end: calc(var(--mod-tooltip-tip-block-size, var(--spectrum-tooltip-tip-block-size)) + var(--mod-tooltip-margin, var(--spectrum-tooltip-margin)))

global css .spectrum-Tooltip--top-end.is-open, .spectrum-Tooltip--top-left.is-open, .spectrum-Tooltip--top-right.is-open, .spectrum-Tooltip--top-start.is-open, .spectrum-Tooltip--top.is-open, .spectrum-Tooltip.is-open
	transform: translateY(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1))

global css .spectrum-Tooltip--bottom, .spectrum-Tooltip--bottom-end, .spectrum-Tooltip--bottom-left, .spectrum-Tooltip--bottom-right, .spectrum-Tooltip--bottom-start
	margin-block-start: calc(var(--mod-tooltip-tip-block-size, var(--spectrum-tooltip-tip-block-size)) + var(--mod-tooltip-margin, var(--spectrum-tooltip-margin)))

global css .spectrum-Tooltip--bottom-end.is-open, .spectrum-Tooltip--bottom-left.is-open, .spectrum-Tooltip--bottom-right.is-open, .spectrum-Tooltip--bottom-start.is-open, .spectrum-Tooltip--bottom.is-open
	transform: translateY(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)))

global css .spectrum-Tooltip--right, .spectrum-Tooltip--right-bottom, .spectrum-Tooltip--right-top
	margin-left: calc(var(--mod-tooltip-tip-block-size, var(--spectrum-tooltip-tip-block-size)) + var(--mod-tooltip-margin, var(--spectrum-tooltip-margin)))

global css .spectrum-Tooltip--right-bottom.is-open, .spectrum-Tooltip--right-top.is-open, .spectrum-Tooltip--right.is-open
	transform: translateX(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)))

global css .spectrum-Tooltip--left, .spectrum-Tooltip--left-bottom, .spectrum-Tooltip--left-top
	margin-right: calc(var(--mod-tooltip-tip-block-size, var(--spectrum-tooltip-tip-block-size)) + var(--mod-tooltip-margin, var(--spectrum-tooltip-margin)))

global css .spectrum-Tooltip--left-bottom.is-open, .spectrum-Tooltip--left-top.is-open, .spectrum-Tooltip--left.is-open
	transform: translateX(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1))

global css .spectrum-Tooltip--start, .spectrum-Tooltip--start-bottom, .spectrum-Tooltip--start-top
	margin-inline-end: calc(var(--mod-tooltip-tip-block-size, var(--spectrum-tooltip-tip-block-size)) + var(--mod-tooltip-margin, var(--spectrum-tooltip-margin)))

global css .spectrum-Tooltip--start-bottom.is-open, .spectrum-Tooltip--start-top.is-open, .spectrum-Tooltip--start.is-open
	transform: translateX(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1))

global css .spectrum-Tooltip--start-bottom.is-open@dir(rtl), .spectrum-Tooltip--start-top.is-open@dir(rtl), .spectrum-Tooltip--start.is-open@dir(rtl), [dir="rtl"] .spectrum-Tooltip--start-bottom.is-open, [dir="rtl"] .spectrum-Tooltip--start-top.is-open, [dir="rtl"] .spectrum-Tooltip--start.is-open
	transform: translateX(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)))

global css .spectrum-Tooltip--end, .spectrum-Tooltip--end-bottom, .spectrum-Tooltip--end-top
	margin-inline-start: calc(var(--mod-tooltip-tip-block-size, var(--spectrum-tooltip-tip-block-size)) + var(--mod-tooltip-margin, var(--spectrum-tooltip-margin)))

global css .spectrum-Tooltip--end-bottom.is-open, .spectrum-Tooltip--end-top.is-open, .spectrum-Tooltip--end.is-open
	transform: translateX(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)))

global css .spectrum-Tooltip--end-bottom.is-open@dir(rtl), .spectrum-Tooltip--end-top.is-open@dir(rtl), .spectrum-Tooltip--end.is-open@dir(rtl), [dir="rtl"] .spectrum-Tooltip--end-bottom.is-open, [dir="rtl"] .spectrum-Tooltip--end-top.is-open, [dir="rtl"] .spectrum-Tooltip--end.is-open
	transform: translateX(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1))

global css .u-tooltip-showOnHover
	display: inline-block
	position: relative

global css .u-tooltip-showOnHover .spectrum-Tooltip
	position: absolute
	white-space: nowrap
	visibility@important: visible
	transition-property: transform
	transition-duration: var(--spectrum-tooltip-animation-duration)
	transition-timing-function: ease-in-out
	transition-delay: 0s

global css .u-tooltip-showOnHover .spectrum-Tooltip-label
	max-inline-size: none

global css .u-tooltip-showOnHover @focus .spectrum-Tooltip, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip, .u-tooltip-showOnHover@focus .spectrum-Tooltip
	opacity: 1

global css .u-tooltip-showOnHover .spectrum-Tooltip--bottom, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-end, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-left, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-right, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-start, .u-tooltip-showOnHover .spectrum-Tooltip--top, .u-tooltip-showOnHover .spectrum-Tooltip--top-end, .u-tooltip-showOnHover .spectrum-Tooltip--top-left, .u-tooltip-showOnHover .spectrum-Tooltip--top-right, .u-tooltip-showOnHover .spectrum-Tooltip--top-start
	left: 50%
	transform: translate(-50%)

global css .u-tooltip-showOnHover .spectrum-Tooltip--top, .u-tooltip-showOnHover .spectrum-Tooltip--top-end, .u-tooltip-showOnHover .spectrum-Tooltip--top-left, .u-tooltip-showOnHover .spectrum-Tooltip--top-right, .u-tooltip-showOnHover .spectrum-Tooltip--top-start
	inset-block-end: 100%

global css .u-tooltip-showOnHover .spectrum-Tooltip--bottom, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-end, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-left, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-right, .u-tooltip-showOnHover .spectrum-Tooltip--bottom-start
	inset-block-start: 100%

global css .u-tooltip-showOnHover .spectrum-Tooltip--end, .u-tooltip-showOnHover .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--end-top, .u-tooltip-showOnHover .spectrum-Tooltip--left, .u-tooltip-showOnHover .spectrum-Tooltip--left-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--left-top, .u-tooltip-showOnHover .spectrum-Tooltip--right, .u-tooltip-showOnHover .spectrum-Tooltip--right-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--right-top, .u-tooltip-showOnHover .spectrum-Tooltip--start, .u-tooltip-showOnHover .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--start-top
	inset-block-start: 50%
	transform: translateY(-50%)

global css .u-tooltip-showOnHover .spectrum-Tooltip--left, .u-tooltip-showOnHover .spectrum-Tooltip--left-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--left-top, .u-tooltip-showOnHover .spectrum-Tooltip--start, .u-tooltip-showOnHover .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--start-top
	right: 100%

global css .u-tooltip-showOnHover@dir(rtl) .spectrum-Tooltip--start, .u-tooltip-showOnHover@dir(rtl) .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover@dir(rtl) .spectrum-Tooltip--start-top, [dir="rtl"] .u-tooltip-showOnHover .spectrum-Tooltip--start, [dir="rtl"] .u-tooltip-showOnHover .spectrum-Tooltip--start-bottom, [dir="rtl"] .u-tooltip-showOnHover .spectrum-Tooltip--start-top
	left: 100%
	right: auto

global css .u-tooltip-showOnHover .spectrum-Tooltip--end, .u-tooltip-showOnHover .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--end-top, .u-tooltip-showOnHover .spectrum-Tooltip--right, .u-tooltip-showOnHover .spectrum-Tooltip--right-bottom, .u-tooltip-showOnHover .spectrum-Tooltip--right-top
	left: 100%

global css .u-tooltip-showOnHover@dir(rtl) .spectrum-Tooltip--end, .u-tooltip-showOnHover@dir(rtl) .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover@dir(rtl) .spectrum-Tooltip--end-top, [dir="rtl"] .u-tooltip-showOnHover .spectrum-Tooltip--end, [dir="rtl"] .u-tooltip-showOnHover .spectrum-Tooltip--end-bottom, [dir="rtl"] .u-tooltip-showOnHover .spectrum-Tooltip--end-top
	left: auto
	right: 100%

global css .u-tooltip-showOnHover @focus .spectrum-Tooltip--top, .u-tooltip-showOnHover @focus .spectrum-Tooltip--top-end, .u-tooltip-showOnHover @focus .spectrum-Tooltip--top-left, .u-tooltip-showOnHover @focus .spectrum-Tooltip--top-right, .u-tooltip-showOnHover @focus .spectrum-Tooltip--top-start, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--top, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--top-end, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--top-left, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--top-right, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--top-start, .u-tooltip-showOnHover@focus .spectrum-Tooltip--top, .u-tooltip-showOnHover@focus .spectrum-Tooltip--top-end, .u-tooltip-showOnHover@focus .spectrum-Tooltip--top-left, .u-tooltip-showOnHover@focus .spectrum-Tooltip--top-right, .u-tooltip-showOnHover@focus .spectrum-Tooltip--top-start
	transform: translate(-50%, calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1))

global css .u-tooltip-showOnHover @focus .spectrum-Tooltip--bottom, .u-tooltip-showOnHover @focus .spectrum-Tooltip--bottom-end, .u-tooltip-showOnHover @focus .spectrum-Tooltip--bottom-left, .u-tooltip-showOnHover @focus .spectrum-Tooltip--bottom-right, .u-tooltip-showOnHover @focus .spectrum-Tooltip--bottom-start, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--bottom, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--bottom-end, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--bottom-left, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--bottom-right, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--bottom-start, .u-tooltip-showOnHover@focus .spectrum-Tooltip--bottom, .u-tooltip-showOnHover@focus .spectrum-Tooltip--bottom-end, .u-tooltip-showOnHover@focus .spectrum-Tooltip--bottom-left, .u-tooltip-showOnHover@focus .spectrum-Tooltip--bottom-right, .u-tooltip-showOnHover@focus .spectrum-Tooltip--bottom-start
	transform: translate(-50%, var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)))

global css .u-tooltip-showOnHover @focus .spectrum-Tooltip--left, .u-tooltip-showOnHover @focus .spectrum-Tooltip--left-bottom, .u-tooltip-showOnHover @focus .spectrum-Tooltip--left-top, .u-tooltip-showOnHover @focus .spectrum-Tooltip--start, .u-tooltip-showOnHover @focus .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover @focus .spectrum-Tooltip--start-top, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--left, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--left-bottom, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--left-top, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--start, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--start-top, .u-tooltip-showOnHover@focus .spectrum-Tooltip--left, .u-tooltip-showOnHover@focus .spectrum-Tooltip--left-bottom, .u-tooltip-showOnHover@focus .spectrum-Tooltip--left-top, .u-tooltip-showOnHover@focus .spectrum-Tooltip--start, .u-tooltip-showOnHover@focus .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover@focus .spectrum-Tooltip--start-top
	transform: translate(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1), -50%)

global css .u-tooltip-showOnHover @focus .spectrum-Tooltip--end, .u-tooltip-showOnHover @focus .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover @focus .spectrum-Tooltip--end-top, .u-tooltip-showOnHover @focus .spectrum-Tooltip--right, .u-tooltip-showOnHover @focus .spectrum-Tooltip--right-bottom, .u-tooltip-showOnHover @focus .spectrum-Tooltip--right-top, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--end, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--end-top, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--right, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--right-bottom, .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--right-top, .u-tooltip-showOnHover.is-focused@dir(rtl) .spectrum-Tooltip--start, .u-tooltip-showOnHover.is-focused@dir(rtl) .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover.is-focused@dir(rtl) .spectrum-Tooltip--start-top, .u-tooltip-showOnHover@dir(rtl) @focus .spectrum-Tooltip--start, .u-tooltip-showOnHover@dir(rtl) @focus .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover@dir(rtl) @focus .spectrum-Tooltip--start-top, .u-tooltip-showOnHover@dir(rtl)@focus .spectrum-Tooltip--start, .u-tooltip-showOnHover@dir(rtl)@focus .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover@dir(rtl)@focus .spectrum-Tooltip--start-top, .u-tooltip-showOnHover@focus .spectrum-Tooltip--end, .u-tooltip-showOnHover@focus .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover@focus .spectrum-Tooltip--end-top, .u-tooltip-showOnHover@focus .spectrum-Tooltip--right, .u-tooltip-showOnHover@focus .spectrum-Tooltip--right-bottom, .u-tooltip-showOnHover@focus .spectrum-Tooltip--right-top, [dir="rtl"] .u-tooltip-showOnHover @focus .spectrum-Tooltip--start, [dir="rtl"] .u-tooltip-showOnHover @focus .spectrum-Tooltip--start-bottom, [dir="rtl"] .u-tooltip-showOnHover @focus .spectrum-Tooltip--start-top, [dir="rtl"] .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--start, [dir="rtl"] .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--start-bottom, [dir="rtl"] .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--start-top, [dir="rtl"] .u-tooltip-showOnHover@focus .spectrum-Tooltip--start, [dir="rtl"] .u-tooltip-showOnHover@focus .spectrum-Tooltip--start-bottom, [dir="rtl"] .u-tooltip-showOnHover@focus .spectrum-Tooltip--start-top
	transform: translate(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)), -50%)

global css .u-tooltip-showOnHover.is-focused@dir(rtl) .spectrum-Tooltip--end, .u-tooltip-showOnHover.is-focused@dir(rtl) .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover.is-focused@dir(rtl) .spectrum-Tooltip--end-top, .u-tooltip-showOnHover@dir(rtl) @focus .spectrum-Tooltip--end, .u-tooltip-showOnHover@dir(rtl) @focus .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover@dir(rtl) @focus .spectrum-Tooltip--end-top, .u-tooltip-showOnHover@dir(rtl)@focus .spectrum-Tooltip--end, .u-tooltip-showOnHover@dir(rtl)@focus .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover@dir(rtl)@focus .spectrum-Tooltip--end-top, [dir="rtl"] .u-tooltip-showOnHover @focus .spectrum-Tooltip--end, [dir="rtl"] .u-tooltip-showOnHover @focus .spectrum-Tooltip--end-bottom, [dir="rtl"] .u-tooltip-showOnHover @focus .spectrum-Tooltip--end-top, [dir="rtl"] .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--end, [dir="rtl"] .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--end-bottom, [dir="rtl"] .u-tooltip-showOnHover.is-focused .spectrum-Tooltip--end-top, [dir="rtl"] .u-tooltip-showOnHover@focus .spectrum-Tooltip--end, [dir="rtl"] .u-tooltip-showOnHover@focus .spectrum-Tooltip--end-bottom, [dir="rtl"] .u-tooltip-showOnHover@focus .spectrum-Tooltip--end-top
	transform: translate(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1), -50%)

global css @media(hover: hover)
	.u-tooltip-showOnHover@hover .spectrum-Tooltip
		opacity: 1
	.u-tooltip-showOnHover@hover .spectrum-Tooltip--top, .u-tooltip-showOnHover@hover .spectrum-Tooltip--top-end, .u-tooltip-showOnHover@hover .spectrum-Tooltip--top-left, .u-tooltip-showOnHover@hover .spectrum-Tooltip--top-right, .u-tooltip-showOnHover@hover .spectrum-Tooltip--top-start
		transform: translate(-50%, calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1))
	.u-tooltip-showOnHover@hover .spectrum-Tooltip--bottom, .u-tooltip-showOnHover@hover .spectrum-Tooltip--bottom-end, .u-tooltip-showOnHover@hover .spectrum-Tooltip--bottom-left, .u-tooltip-showOnHover@hover .spectrum-Tooltip--bottom-right, .u-tooltip-showOnHover@hover .spectrum-Tooltip--bottom-start
		transform: translate(-50%, var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)))
	.u-tooltip-showOnHover@hover .spectrum-Tooltip--left, .u-tooltip-showOnHover@hover .spectrum-Tooltip--left-bottom, .u-tooltip-showOnHover@hover .spectrum-Tooltip--left-top, .u-tooltip-showOnHover@hover .spectrum-Tooltip--start, .u-tooltip-showOnHover@hover .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover@hover .spectrum-Tooltip--start-top
		transform: translate(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1), -50%)
	.u-tooltip-showOnHover@dir(rtl)@hover .spectrum-Tooltip--start, .u-tooltip-showOnHover@dir(rtl)@hover .spectrum-Tooltip--start-bottom, .u-tooltip-showOnHover@dir(rtl)@hover .spectrum-Tooltip--start-top, .u-tooltip-showOnHover@hover .spectrum-Tooltip--end, .u-tooltip-showOnHover@hover .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover@hover .spectrum-Tooltip--end-top, .u-tooltip-showOnHover@hover .spectrum-Tooltip--right, .u-tooltip-showOnHover@hover .spectrum-Tooltip--right-bottom, .u-tooltip-showOnHover@hover .spectrum-Tooltip--right-top, [dir="rtl"] .u-tooltip-showOnHover@hover .spectrum-Tooltip--start, [dir="rtl"] .u-tooltip-showOnHover@hover .spectrum-Tooltip--start-bottom, [dir="rtl"] .u-tooltip-showOnHover@hover .spectrum-Tooltip--start-top
		transform: translate(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)), -50%)
	.u-tooltip-showOnHover@dir(rtl)@hover .spectrum-Tooltip--end, .u-tooltip-showOnHover@dir(rtl)@hover .spectrum-Tooltip--end-bottom, .u-tooltip-showOnHover@dir(rtl)@hover .spectrum-Tooltip--end-top, [dir="rtl"] .u-tooltip-showOnHover@hover .spectrum-Tooltip--end, [dir="rtl"] .u-tooltip-showOnHover@hover .spectrum-Tooltip--end-bottom, [dir="rtl"] .u-tooltip-showOnHover@hover .spectrum-Tooltip--end-top
		transform: translate(calc(var(--mod-tooltip-animation-distance, var(--spectrum-tooltip-animation-distance)) * -1), -50%)

# ---- @spectrum-css/tooltip/dist/themes/express.css

global css .spectrum.spectrum--express
	--system-tooltip-backgound-color-default-neutral: var(--spectrum-neutral-background-color-default)

# ==== Local styles of the Tooltip tag (kept by `bun run styles`) ====
#
# Everything the Tooltip adds to Spectrum. Spectrum's own rules are above.

# The tag only wraps its trigger: it takes no room of its own, and the trigger lays out as if
# the tag were not there.
global css .spectrum-Tooltip-host
	display: contents

# The tooltip is in the top layer, placed by lib/popover against its trigger; the popup is only
# where it sits. Spectrum's own `.is-open` slide (its animation distance) is the gap between the
# tooltip and the trigger, so the popup is placed with none.
global css .spectrum-Tooltip-popup
	pointer-events: auto

# Without its tip the bubble is a plain label.
global css .spectrum-Tooltip--noTip .spectrum-Tooltip-tip
	display: none

# Accent and clear, the old library's two colors beyond Spectrum's four. Each reads a hook
# named the way Spectrum names its own (`--mod-tooltip-background-color-informative`), so a page
# can restyle them; the tip takes the box's color, as it does for Spectrum's variants.
global css .spectrum-Tooltip--accent, .spectrum-Tooltip--accent .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-accent, var(--spectrum-accent-background-color-default)))

global css .spectrum-Tooltip--clear, .spectrum-Tooltip--clear .spectrum-Tooltip-tip
	background-color: var(--mod-tooltip-background-color-clear, transparent)

# the words of a clear tooltip are the page's own color, since the page is what is behind them
global css .spectrum-Tooltip--clear
	color: var(--mod-tooltip-content-color-clear, var(--spectrum-neutral-content-color-default))

# Notice and Badge's fourteen named colors, each on Spectrum's own background token for it
# (the one Badge paints with) and each through a hook named as Spectrum's are
# (`--mod-tooltip-background-color-red`). The tip takes the box's color.
global css .spectrum-Tooltip--notice, .spectrum-Tooltip--notice .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-notice, var(--spectrum-notice-background-color-default)))

global css .spectrum-Tooltip--gray, .spectrum-Tooltip--gray .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-gray, var(--spectrum-gray-background-color-default)))

global css .spectrum-Tooltip--red, .spectrum-Tooltip--red .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-red, var(--spectrum-red-background-color-default)))

global css .spectrum-Tooltip--orange, .spectrum-Tooltip--orange .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-orange, var(--spectrum-orange-background-color-default)))

global css .spectrum-Tooltip--yellow, .spectrum-Tooltip--yellow .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-yellow, var(--spectrum-yellow-background-color-default)))

global css .spectrum-Tooltip--chartreuse, .spectrum-Tooltip--chartreuse .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-chartreuse, var(--spectrum-chartreuse-background-color-default)))

global css .spectrum-Tooltip--celery, .spectrum-Tooltip--celery .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-celery, var(--spectrum-celery-background-color-default)))

global css .spectrum-Tooltip--green, .spectrum-Tooltip--green .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-green, var(--spectrum-green-background-color-default)))

global css .spectrum-Tooltip--seafoam, .spectrum-Tooltip--seafoam .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-seafoam, var(--spectrum-seafoam-background-color-default)))

global css .spectrum-Tooltip--cyan, .spectrum-Tooltip--cyan .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-cyan, var(--spectrum-cyan-background-color-default)))

global css .spectrum-Tooltip--blue, .spectrum-Tooltip--blue .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-blue, var(--spectrum-blue-background-color-default)))

global css .spectrum-Tooltip--indigo, .spectrum-Tooltip--indigo .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-indigo, var(--spectrum-indigo-background-color-default)))

global css .spectrum-Tooltip--purple, .spectrum-Tooltip--purple .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-purple, var(--spectrum-purple-background-color-default)))

global css .spectrum-Tooltip--fuchsia, .spectrum-Tooltip--fuchsia .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-fuchsia, var(--spectrum-fuchsia-background-color-default)))

global css .spectrum-Tooltip--magenta, .spectrum-Tooltip--magenta .spectrum-Tooltip-tip
	background-color: var(--highcontrast-tooltip-background-color-default, var(--mod-tooltip-background-color-magenta, var(--spectrum-magenta-background-color-default)))

# The words are black on the five light backgrounds (6:1 and up, where white is under 3.5:1)
# and white on the rest (4.5:1 and up), in both themes; `--mod-tooltip-content-color` still
# overrides either. Badge makes the same choice for the same colors.
global css .spectrum-Tooltip--notice, .spectrum-Tooltip--orange, .spectrum-Tooltip--yellow, .spectrum-Tooltip--chartreuse, .spectrum-Tooltip--celery
	color: var(--mod-tooltip-content-color, var(--spectrum-black))

# A custom background (`color`), over whichever variant it is on. The words go white on a dark
# color and black on a light one: the color's own lightness, read in OKLCH, past a middle
# value. Later than Spectrum's variant rules and as specific, so it wins over them.
global css .spectrum-Tooltip--custom, .spectrum-Tooltip--custom .spectrum-Tooltip-tip
	background-color: var(--spectrum-tooltip-background-color-custom, var(--spectrum-tooltip-background-color-default))

global css .spectrum-Tooltip--custom
	color: oklch(from var(--spectrum-tooltip-background-color-custom, var(--spectrum-tooltip-background-color-default)) clamp(0, (0.65 - l) * 1000, 1) 0 0)

# The keys after the label: the same words in the same color, set apart by a space and kept on
# one line, in the UI font rather than the browser's monospace for <kbd>.
global css .spectrum-Tooltip-shortcut
	margin-inline-start: var(--spectrum-spacing-100)
	font: inherit
	white-space: nowrap
	opacity: 0.85

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-tooltip-animation-distance
#   --mod-tooltip-background-color-accent
#   --mod-tooltip-background-color-blue
#   --mod-tooltip-background-color-celery
#   --mod-tooltip-background-color-chartreuse
#   --mod-tooltip-background-color-clear
#   --mod-tooltip-background-color-cyan
#   --mod-tooltip-background-color-default
#   --mod-tooltip-background-color-fuchsia
#   --mod-tooltip-background-color-gray
#   --mod-tooltip-background-color-green
#   --mod-tooltip-background-color-indigo
#   --mod-tooltip-background-color-informative
#   --mod-tooltip-background-color-magenta
#   --mod-tooltip-background-color-negative
#   --mod-tooltip-background-color-notice
#   --mod-tooltip-background-color-orange
#   --mod-tooltip-background-color-positive
#   --mod-tooltip-background-color-purple
#   --mod-tooltip-background-color-red
#   --mod-tooltip-background-color-seafoam
#   --mod-tooltip-background-color-yellow
#   --mod-tooltip-border-radius
#   --mod-tooltip-cjk-line-height
#   --mod-tooltip-content-color
#   --mod-tooltip-content-color-clear
#   --mod-tooltip-font-size
#   --mod-tooltip-font-weight
#   --mod-tooltip-height
#   --mod-tooltip-icon-height
#   --mod-tooltip-icon-spacing-block-start
#   --mod-tooltip-icon-spacing-inline-end
#   --mod-tooltip-icon-spacing-inline-start
#   --mod-tooltip-icon-width
#   --mod-tooltip-line-height
#   --mod-tooltip-margin
#   --mod-tooltip-max-inline-size
#   --mod-tooltip-pointer-corner-spacing
#   --mod-tooltip-spacing-block-end
#   --mod-tooltip-spacing-block-start
#   --mod-tooltip-spacing-inline
#   --mod-tooltip-tip-antialiasing-inset
#   --mod-tooltip-tip-block-size
#   --mod-tooltip-tip-height-percentage
#   --mod-tooltip-tip-square-size
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-overlay-animation-duration
#   --mod-overlay-animation-duration-opened
