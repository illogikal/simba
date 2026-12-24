# Styles of the SpacingField tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the SpacingField tag (kept by `bun run styles`) ====
#
# Everything the SpacingField is drawn with. It is a TextField with a control at the end and a
# list behind it, so the field itself is the text field's and only what surrounds it is here.

global css .spectrum-SpacingField-host
	display: inline-block
	position: relative

global css .spectrum-SpacingField
	display: block

global css .spectrum-SpacingField-host.is-full-width
	display: block
	inline-size: 100%

# The row at the end of the field: the clear button, then the control that opens the list.
global css .spectrum-SpacingField-end
	position: absolute;
	inset-inline-end: var(--spectrum-spacing-75);
	inset-block-start: 50%;
	translate: 0 -50%;
	display: flex;
	align-items: center;
	gap: var(--spectrum-spacing-75);

# The clear button sits *over* the input rather than beside it, so the room it needs has to be
# kept by hand — out of flow, the field no longer reserves it. Only when there is something to
# clear: an empty field has nothing at its end and should use its whole width.
global css .spectrum-SpacingField.has-clear .spectrum-TextField-input.spectrum-Textfield-input
	padding-inline-end: calc(var(--mod-spacing-field-clear-size, var(--spectrum-component-height-75)) + var(--spectrum-spacing-200))

global css .spectrum-SpacingField-picker
	display: flex
	align-items: center
	justify-content: center
	padding: 0
	border: none
	background: none
	color: var(--mod-spacing-field-picker-color, var(--spectrum-gray-700))
	cursor: pointer
	inline-size: var(--mod-spacing-field-picker-size, var(--spectrum-component-height-75))
	block-size: var(--mod-spacing-field-picker-size, var(--spectrum-component-height-75))
	border-radius: var(--mod-spacing-field-picker-corner-radius, var(--spectrum-corner-radius-75, 4px))

global css .spectrum-SpacingField-picker@hover
	color: var(--mod-spacing-field-picker-color-hover, var(--spectrum-gray-900))

global css .spectrum-SpacingField-picker@disabled
	color: var(--spectrum-disabled-content-color)
	cursor: default

# Three bars, widest at the bottom. A chevron would say "there is a list"; this says what the
# list holds, which is the thing a reader is looking for when the field is a length.
global css .spectrum-SpacingField-pickerMark
	display: flex
	flex-direction: column
	align-items: start
	justify-content: center
	gap: 2px
	inline-size: 10px

global css .spectrum-SpacingField-bar
	display: block
	block-size: 2px
	background: currentColor
	border-radius: 1px

global css .spectrum-SpacingField-bar@first-child
	inline-size: 4px

global css .spectrum-SpacingField-bar@nth-child(2)
	inline-size: 7px

global css .spectrum-SpacingField-bar@last-child
	inline-size: 10px

# What a variable in the field comes out as, and the names it passed through. Under the field,
# where a help text sits, and in the same small grey the help text uses.
global css .spectrum-SpacingField-resolved
	display: flex
	align-items: baseline
	gap: var(--spectrum-spacing-100)
	margin-block-start: var(--spectrum-spacing-50)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--spectrum-gray-700)

global css .spectrum-SpacingField-resolvedValue
	font-family: var(--spectrum-code-font-family-stack, ui-monospace, Menlo, monospace)

global css .spectrum-SpacingField-chain
	color: var(--spectrum-gray-600)

# The list. Two groups when the page's own variables are offered as well: the scale first,
# because it is the answer most of the time.
global css .spectrum-SpacingField-card
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-100)
	padding: var(--spectrum-spacing-100)
	max-block-size: 320px
	overflow-y: auto

global css .spectrum-SpacingField-scale, .spectrum-SpacingField-vars
	display: flex
	flex-direction: column
	min-inline-size: 240px

global css .spectrum-SpacingField-vars
	border-block-start: 1px solid var(--spectrum-gray-300)
	padding-block-start: var(--spectrum-spacing-100)

global css .spectrum-SpacingField-token, .spectrum-SpacingField-var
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
	color: var(--spectrum-neutral-content-color-default)
	border-radius: var(--spectrum-corner-radius-75, 4px)

global css .spectrum-SpacingField-token@hover, .spectrum-SpacingField-var@hover
	background: var(--spectrum-gray-200)

global css .spectrum-SpacingField-token.is-picked, .spectrum-SpacingField-var.is-picked
	background: var(--spectrum-gray-300)

# The length itself, drawn. A row of names and numbers is a table to read; a row of bars is a
# scale to look at, and the one that is wanted is usually obvious by its width.
global css .spectrum-SpacingField-tokenBar
	display: block
	flex: 0 0 auto
	block-size: 8px
	min-inline-size: 2px
	max-inline-size: 96px
	border-radius: 1px
	background: var(--mod-spacing-field-bar-color, var(--spectrum-accent-background-color-default))

global css .spectrum-SpacingField-tokenName, .spectrum-SpacingField-varName
	flex: 1 1 auto
	font-family: var(--spectrum-code-font-family-stack, ui-monospace, Menlo, monospace)
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-SpacingField-tokenValue, .spectrum-SpacingField-varValue
	flex: 0 0 auto
	color: var(--spectrum-gray-700)
	font-variant-numeric: tabular-nums

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-spacing-field-bar-color
#   --mod-spacing-field-clear-size
#   --mod-spacing-field-picker-color
#   --mod-spacing-field-picker-color-hover
#   --mod-spacing-field-picker-corner-radius
#   --mod-spacing-field-picker-size
