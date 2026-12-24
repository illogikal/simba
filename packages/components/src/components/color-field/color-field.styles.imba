# The ColorField's own styles. There is no Spectrum CSS for this one — Spectrum has no color
# field — so all of it is here, and all of it sits on top of the text field's rules rather than
# repeating them.

global css .spectrum-ColorField-host
	display: inline-block

global css .spectrum-ColorField-host.is-full-width
	display: block
	inline-size: 100%

global css .spectrum-ColorField
	position: relative
	display: block

# The swatch sits inside the field, at the end of the writing, and the writing is kept clear of
# it. `--mod-color-field-swatch-size` is the room it takes; the padding is that plus the gap
# either side, so a long color name runs under nothing.
global css .spectrum-ColorField .spectrum-TextField-input.spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-color-field-swatch-size, var(--spectrum-infield-button-width-stacked-medium, 28px)) + var(--spectrum-spacing-200) + var(--mod-textfield-end-offset, var(--spectrum-textfield-end-offset, 0px)))

# With a clear button beside the swatch there is a second control to keep the writing clear of.
global css .spectrum-ColorField.has-clear .spectrum-TextField-input.spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-color-field-swatch-size, var(--spectrum-infield-button-width-stacked-medium, 28px)) * 2 + var(--spectrum-spacing-300) + var(--mod-textfield-end-offset, var(--spectrum-textfield-end-offset, 0px)))

# Everything that lives inside the field, in one row at the end of it. The row is what is
# positioned; the controls in it just sit side by side. When the field is also carrying a
# validation mark the row steps inward by the room the mark takes — see `--spectrum-textfield-end-offset`
# where the text field declares it — so the two sit side by side instead of on top of each other.
global css .spectrum-ColorField-end
	position: absolute
	inset-inline-end: calc(var(--spectrum-spacing-75) + var(--mod-textfield-end-offset, var(--spectrum-textfield-end-offset, 0px)))
	inset-block-start: 50%
	translate: 0 -50%
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-75)

# Qualified with the swatch's own class: both are one class, and the swatch's stylesheet is
# loaded after this one, so an unqualified rule here loses the tie and the swatch stays in the
# flow — which is what pushed the field onto two lines.
global css .spectrum-Swatch.spectrum-ColorField-swatch
	cursor: pointer

# A field nobody may change still shows its color; it just is not a way in any more.
global css .spectrum-Swatch.spectrum-ColorField-swatch.is-disabled
	cursor: default

# A field with a label above it has the label row to clear as well, so the swatch is measured
# from the field rather than from the whole thing.
global css .spectrum-ColorField .spectrum-TextField-field
	position: relative

# The picker. The pieces are stacked with the page's own colors at the top, because the color
# a page uses over and over is worth one press rather than a mix.
global css .spectrum-ColorField-card.spectrum-Popover
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-200)
	padding: var(--spectrum-spacing-200)
	inline-size: max-content

global css .spectrum-ColorField-palette
	max-inline-size: 192px

global css .spectrum-ColorField-area
	align-self: center

global css .spectrum-ColorField-track
	align-self: center

global css .spectrum-ColorField-space
	inline-size: 192px

global css .spectrum-ColorField-vars
	display: flex
	flex-direction: column
	# As wide as the color area under it and no wider: variable names run long, and left to
	# itself a list of them stretches the whole picker across the page.
	inline-size: 192px
	max-block-size: 160px
	overflow-y: auto
	margin-block-end: var(--spectrum-spacing-100)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-100)

global css .spectrum-ColorField-var
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-100)
	padding: var(--spectrum-spacing-50) var(--spectrum-spacing-100)
	border: none
	background: transparent
	cursor: pointer
	text-align: start
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-body-color)

global css .spectrum-ColorField-var@hover
	background: var(--spectrum-gray-200)

global css .spectrum-ColorField-var.is-picked
	background: var(--spectrum-gray-300)

# A square of the color the name stands for. Chequered underneath, so a see-through one reads as
# see-through rather than as whatever the row happens to be sitting on.
global css .spectrum-ColorField-varSwatch
	inline-size: 16px
	block-size: 16px
	flex: 0 0 auto
	border-radius: var(--spectrum-corner-radius-75)
	border: var(--spectrum-border-width-100) solid var(--spectrum-gray-400)

global css .spectrum-ColorField-varName
	white-space: nowrap
	overflow: hidden
	text-overflow: ellipsis

global css .spectrum-ColorField-varNone
	padding: var(--spectrum-spacing-100)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-gray-700)

# What a variable goes through on the way to its color.
global css .spectrum-ColorField-chain
	display: flex
	flex-wrap: wrap
	max-inline-size: 192px
	overflow-wrap: anywhere
	align-items: center
	gap: var(--spectrum-spacing-50)
	margin-block-end: var(--spectrum-spacing-100)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-gray-700)

global css .spectrum-ColorField-chainArrow
	color: var(--spectrum-gray-600)

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-color-field-swatch-size
#
# Another component's, read through this one:
#   --mod-textfield-end-offset
