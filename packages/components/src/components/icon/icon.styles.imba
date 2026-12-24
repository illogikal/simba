# Spectrum icon (sizes and fill)
#
# Every rule this component is drawn with. It started as @spectrum-css/icon, converted to
# Imba css by tools/spectrum-to-imba.ts, and is now the component's own: the package is no
# longer read and `bun run styles` no longer rewrites this file. Edit it here.
#
# Copyright Adobe. Licensed under the Apache License, Version 2.0
# <http://www.apache.org/licenses/LICENSE-2.0>. Distributed on an "AS IS" BASIS,
# WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND.

# ---- @spectrum-css/icon/dist/index.css

global css .spectrum-Icon, .spectrum-UIIcon
	--spectrum-icon-inline-size: var(--mod-icon-inline-size, var(--mod-icon-size, var(--spectrum-icon-size)))
	--spectrum-icon-block-size: var(--mod-icon-block-size, var(--mod-icon-size, var(--spectrum-icon-size)))
	display: inline-block
	inline-size: var(--spectrum-icon-inline-size)
	block-size: var(--spectrum-icon-block-size)
	color: var(--mod-icon-color, inherit)
	fill: currentColor
	pointer-events: none

global css @media(forced-colors: active)
	.spectrum-Icon, .spectrum-UIIcon
		forced-color-adjust: auto

global css .spectrum-Icon
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-100)

global css .spectrum-Icon--sizeXXS
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-xxs)

global css .spectrum-Icon--sizeXS
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-50)

global css .spectrum-Icon--sizeS
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-75)

global css .spectrum-Icon--sizeL
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-200)

global css .spectrum-Icon--sizeXL
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-300)

global css .spectrum-Icon--sizeXXL
	--spectrum-icon-size: var(--spectrum-workflow-icon-size-xxl)

global css .spectrum-Icon img, .spectrum-Icon svg
	inline-size: var(--spectrum-icon-inline-size)
	block-size: var(--spectrum-icon-block-size)

global css .spectrum-UIIcon--medium
	display: var(--mod-ui-icon-medium-display, var(--spectrum-ui-icon-medium-display, block))

global css .spectrum-UIIcon--large
	display: var(--mod-ui-icon-large-display, var(--spectrum-ui-icon-large-display, none))

global css .spectrum-UIIcon-ChevronRight50
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-50)

global css .spectrum-UIIcon-ChevronRight75
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-75)

global css .spectrum-UIIcon-ChevronRight100
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-100)

global css .spectrum-UIIcon-ChevronRight200
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-200)

global css .spectrum-UIIcon-ChevronRight300
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-300)

global css .spectrum-UIIcon-ChevronRight400
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-400)

global css .spectrum-UIIcon-ChevronRight500
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-500)

global css .spectrum-UIIcon-ChevronDown50
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-50)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronDown75
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-75)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronDown100
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-100)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronDown200
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-200)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronDown300
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-300)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronDown400
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-400)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronDown500
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-500)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ChevronLeft50
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-50)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronLeft75
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-75)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronLeft100
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-100)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronLeft200
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-200)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronLeft300
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-300)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronLeft400
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-400)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronLeft500
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-500)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ChevronUp50
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-50)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ChevronUp75
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-75)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ChevronUp100
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-100)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ChevronUp200
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-200)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ChevronUp300
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-300)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ChevronUp400
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-400)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ChevronUp500
	--spectrum-icon-size: var(--spectrum-chevron-icon-size-500)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowRight75
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-75)

global css .spectrum-UIIcon-ArrowRight100
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-100)

global css .spectrum-UIIcon-ArrowRight200
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-200)

global css .spectrum-UIIcon-ArrowRight300
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-300)

global css .spectrum-UIIcon-ArrowRight400
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-400)

global css .spectrum-UIIcon-ArrowRight500
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-500)

global css .spectrum-UIIcon-ArrowRight600
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-600)

global css .spectrum-UIIcon-ArrowDown75
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-75)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowDown100
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-100)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowDown200
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-200)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowDown300
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-300)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowDown400
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-400)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowDown500
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-500)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowDown600
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-600)
	transform: rotate(90deg)

global css .spectrum-UIIcon-ArrowLeft75
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-75)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowLeft100
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-100)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowLeft200
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-200)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowLeft300
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-300)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowLeft400
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-400)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowLeft500
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-500)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowLeft600
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-600)
	transform: rotate(180deg)

global css .spectrum-UIIcon-ArrowUp75
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-75)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowUp100
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-100)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowUp200
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-200)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowUp300
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-300)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowUp400
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-400)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowUp500
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-500)
	transform: rotate(270deg)

global css .spectrum-UIIcon-ArrowUp600
	--spectrum-icon-size: var(--spectrum-arrow-icon-size-600)
	transform: rotate(270deg)

global css .spectrum-UIIcon-Checkmark50
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-50)

global css .spectrum-UIIcon-Checkmark75
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-75)

global css .spectrum-UIIcon-Checkmark100
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-100)

global css .spectrum-UIIcon-Checkmark200
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-200)

global css .spectrum-UIIcon-Checkmark300
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-300)

global css .spectrum-UIIcon-Checkmark400
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-400)

global css .spectrum-UIIcon-Checkmark500
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-500)

global css .spectrum-UIIcon-Checkmark600
	--spectrum-icon-size: var(--spectrum-checkmark-icon-size-600)

global css .spectrum-UIIcon-Dash50
	--spectrum-icon-size: var(--spectrum-dash-icon-size-50)

global css .spectrum-UIIcon-Dash75
	--spectrum-icon-size: var(--spectrum-dash-icon-size-75)

global css .spectrum-UIIcon-Dash100
	--spectrum-icon-size: var(--spectrum-dash-icon-size-100)

global css .spectrum-UIIcon-Dash200
	--spectrum-icon-size: var(--spectrum-dash-icon-size-200)

global css .spectrum-UIIcon-Dash300
	--spectrum-icon-size: var(--spectrum-dash-icon-size-300)

global css .spectrum-UIIcon-Dash400
	--spectrum-icon-size: var(--spectrum-dash-icon-size-400)

global css .spectrum-UIIcon-Dash500
	--spectrum-icon-size: var(--spectrum-dash-icon-size-500)

global css .spectrum-UIIcon-Dash600
	--spectrum-icon-size: var(--spectrum-dash-icon-size-600)

global css .spectrum-UIIcon-Cross75
	--spectrum-icon-size: var(--spectrum-cross-icon-size-75)

global css .spectrum-UIIcon-Cross100
	--spectrum-icon-size: var(--spectrum-cross-icon-size-100)

global css .spectrum-UIIcon-Cross200
	--spectrum-icon-size: var(--spectrum-cross-icon-size-200)

global css .spectrum-UIIcon-Cross300
	--spectrum-icon-size: var(--spectrum-cross-icon-size-300)

global css .spectrum-UIIcon-Cross400
	--spectrum-icon-size: var(--spectrum-cross-icon-size-400)

global css .spectrum-UIIcon-Cross500
	--spectrum-icon-size: var(--spectrum-cross-icon-size-500)

global css .spectrum-UIIcon-Cross600
	--spectrum-icon-size: var(--spectrum-cross-icon-size-600)

global css .spectrum-UIIcon-CornerTriangle75
	--spectrum-icon-size: var(--spectrum-corner-triangle-icon-size-75)

global css .spectrum-UIIcon-CornerTriangle100
	--spectrum-icon-size: var(--spectrum-corner-triangle-icon-size-100)

global css .spectrum-UIIcon-CornerTriangle200
	--spectrum-icon-size: var(--spectrum-corner-triangle-icon-size-200)

global css .spectrum-UIIcon-CornerTriangle300
	--spectrum-icon-size: var(--spectrum-corner-triangle-icon-size-300)

global css .spectrum-UIIcon-Asterisk75
	--spectrum-icon-size: var(--spectrum-asterisk-icon-size-75)

global css .spectrum-UIIcon-Asterisk100
	--spectrum-icon-size: var(--spectrum-asterisk-icon-size-100)

global css .spectrum-UIIcon-Asterisk200
	--spectrum-icon-size: var(--spectrum-asterisk-icon-size-200)

global css .spectrum-UIIcon-Asterisk300
	--spectrum-icon-size: var(--spectrum-asterisk-icon-size-300)

# ---- What the Icon tag adds to the rules above ----
#
# Everything the Icon adds to Spectrum. Spectrum's own rules are above. Every selector
# starts with .spectrum-Icon (the tag), so these only reach Icons.

# The tag itself carries the .spectrum-Icon classes (so Spectrum selectors such as
# `.spectrum-Icon + .spectrum-Button-label` match); the <svg> inside just fills it.
global css .spectrum-Icon
	flex-shrink: 0

global css .spectrum-Icon > svg
	display: block
	inline-size: 100%
	block-size: 100%

# Mirror direction-dependent icons (flip_rtl) in right-to-left pages. By the icon's own
# direction (`:dir(rtl)`) as well as by a `dir` attribute above it, so an icon whose page is
# right-to-left through CSS or `dir="auto"` turns too — the same pair Spectrum's own RTL
# rules carry. In a left-to-right page it does nothing at all: that is the point of it.
global css .spectrum-Icon--flipRtl@dir(rtl) > svg, [dir="rtl"] .spectrum-Icon--flipRtl > svg
	transform: scaleX(-1)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-icon-block-size
#   --mod-icon-color
#   --mod-icon-inline-size
#   --mod-icon-size
#
# Global, for a token of the same name (see theme/tokens.styles.imba):
#   --mod-ui-icon-large-display
#   --mod-ui-icon-medium-display
