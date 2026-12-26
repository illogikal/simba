# Styles of the FontField tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the FontField tag (kept by `bun run styles`) ====
#
# Everything the FontField is drawn with. Each row is a TextField with a control at the end and a
# list behind it, so the fields themselves are the text field's and only what surrounds them is
# here.

global css .spectrum-FontField-host
	display: inline-block
	position: relative

global css .spectrum-FontField
	display: flex
	flex-direction: column
	gap: var(--mod-font-field-row-gap, var(--spectrum-spacing-100))

global css .spectrum-FontField-host.is-full-width
	display: block
	inline-size: 100%

# A single-part field is one row and should sit in a line of them without a column's worth of
# space around it.
global css .spectrum-FontField-host.spectrum-FontField--single .spectrum-FontField
	gap: 0

global css .spectrum-FontField-groupLabel
	font-family: var(--mod-font-field-label-font-family, var(--spectrum-sans-font-family-stack))
	font-size: var(--mod-font-field-label-font-size, var(--spectrum-font-size-75))
	font-weight: var(--mod-font-field-label-font-weight, var(--spectrum-bold-font-weight))
	color: var(--mod-font-field-label-color, var(--spectrum-gray-700))
	text-transform: uppercase
	letter-spacing: var(--mod-font-field-label-letter-spacing, 0.06em)

global css .spectrum-FontField-row
	display: block

# The row at the end of a field: the clear button, then the control that opens the list.
global css .spectrum-FontField-end
	display: flex
	align-items: center
	gap: var(--mod-font-field-end-gap, var(--spectrum-spacing-50))

global css .spectrum-FontField-picker
	display: flex
	align-items: baseline
	justify-content: center
	padding: 0
	border: none
	background: none
	color: var(--mod-font-field-picker-color, var(--spectrum-gray-700))
	cursor: pointer
	inline-size: var(--mod-font-field-picker-size, var(--spectrum-component-height-75))
	block-size: var(--mod-font-field-picker-size, var(--spectrum-component-height-75))
	border-radius: var(--mod-font-field-picker-corner-radius, var(--spectrum-corner-radius-75, 4px))

global css .spectrum-FontField-picker@hover
	color: var(--mod-font-field-picker-color-hover, var(--spectrum-gray-900))

global css .spectrum-FontField-picker@disabled
	color: var(--spectrum-disabled-content-color)
	cursor: default

# The mark on the control: a large letter and a small one, which is what a type control carries
# everywhere. A serif stack, because the difference between the two sizes is what it is saying.
global css .spectrum-FontField-pickerMark
	display: flex
	align-items: baseline
	gap: 1px
	font-family: var(--mod-font-field-mark-font-family, var(--spectrum-serif-font-family-stack))
	line-height: 1

global css .spectrum-FontField-markLarge
	font-size: var(--mod-font-field-mark-large-font-size, var(--spectrum-font-size-100))

global css .spectrum-FontField-markSmall
	font-size: var(--mod-font-field-mark-small-font-size, var(--spectrum-font-size-50))

# What a row's variable comes out as, under the row, where a help text sits.
global css .spectrum-FontField-resolved
	margin-block-start: var(--mod-font-field-resolved-spacing, var(--spectrum-spacing-50))
	font-family: var(--mod-font-field-resolved-font-family, var(--spectrum-code-font-family-stack))
	font-size: var(--mod-font-field-resolved-font-size, var(--spectrum-font-size-50))
	color: var(--mod-font-field-resolved-color, var(--spectrum-gray-700))

# The five parts drawn as the one thing they add up to.
# ==== The frame ====
#
# The buttons and the sample in one box that reads as a field. The values are the ones the
# TextField's own tokens resolve to, not its tokens themselves: `--spectrum-textfield-*` are
# declared on `.spectrum-Textfield` and nowhere else, so reading them from here gives an
# undefined fallback, which makes the whole declaration invalid — a 3px border where 1px was
# asked for, and no radius or background at all. The global tokens underneath are what both
# components actually sit on.

global css .spectrum-FontField-frame
	display: flex
	flex-direction: column
	box-sizing: border-box
	background-color: var(--mod-font-field-background-color, var(--spectrum-gray-25))
	border-width: var(--mod-font-field-border-width, var(--spectrum-border-width-100))
	border-style: solid
	border-color: var(--mod-font-field-border-color, var(--spectrum-gray-500))
	border-radius: var(--mod-font-field-corner-radius, var(--spectrum-corner-radius-100, 4px))
	# The buttons inside sit against the box's border, so their corners take the inner curve: a
	# border's inside radius is its outside one less its own width, and a button using the outer
	# figure leaves a sliver of the box showing in the corner. The group has a hook for exactly
	# this, which also keeps each button's focus ring the right shape.
	--mod-actiongroup-border-radius: calc(var(--mod-font-field-corner-radius, var(--spectrum-corner-radius-100, 4px)) - var(--mod-font-field-border-width, var(--spectrum-border-width-100)))

global css .spectrum-FontField-frame@hover
	border-color: var(--mod-font-field-border-color-hover, var(--spectrum-gray-600))

# A field shows where the keyboard is, and this one is a box of buttons, so the box answers to
# whichever of them has focus rather than to itself.
global css .spectrum-FontField-frame@focus-within
	border-color: var(--mod-font-field-border-color-focus, var(--spectrum-gray-800))

global css .spectrum-FontField-host.is-invalid .spectrum-FontField-frame
	border-color: var(--mod-font-field-border-color-invalid, var(--spectrum-negative-border-color-default))

global css .spectrum-FontField-host.is-disabled .spectrum-FontField-frame
	border-color: var(--mod-font-field-border-color-disabled, var(--spectrum-gray-300))

# The buttons fill the box and share it equally.
global css .spectrum-FontField-frame .spectrum-ActionGroup
	display: flex
	inline-size: 100%

# Each button starts from the width of its own label and then shares out what is left over, rather
# than taking an equal share of the whole: six equal shares cut "Line height" to "Line …", which is
# the one label on the row that has to be read. Growing into the spare room matters most when the
# field is wider than its buttons: a single-part field (one row of the Mods panel) used to leave
# its one button at the width of "Family", with the rest of the box dead to a click.
global css .spectrum-FontField-frame .spectrum-ActionGroup-item
	flex: 1 1 auto

# A single-part field reads as an input, so its one button's label sits at the start, where an
# input's text would, rather than floating in the middle of the box.
global css .spectrum-FontField-host.spectrum-FontField--single .spectrum-FontField-frame .spectrum-ActionButton
	justify-content: flex-start

# A line between each button. The buttons themselves are quiet, which means their own borders are
# transparent, so the line is drawn on the item that holds them — and not after the last one,
# where the box's own border already is.
global css .spectrum-FontField-frame .spectrum-ActionGroup-item@not(@last-child)
	border-inline-end: var(--mod-font-field-divider-width, var(--spectrum-border-width-100)) solid var(--mod-font-field-divider-color, var(--spectrum-gray-500))

global css .spectrum-FontField-frame .spectrum-ActionButton
	inline-size: 100%

# Square where a button meets the sample under it. The group rounds the first and last items at
# both ends of their own edge, which is right in a toolbar and wrong in a box with something
# under it, so the two bottom corners are put back flat — and the focus ring with them, or it
# would curve where the button no longer does.
#
# The selector carries the host as well as the frame on purpose: the group's own rule is four
# classes deep (`--compact`, `@not(--quiet)`, `-item`, `@first-child`), so three would tie with
# it and leave the result to whichever stylesheet the bundler happened to put last.
global css .spectrum-FontField-host .spectrum-FontField-frame .spectrum-ActionGroup--compact .spectrum-ActionGroup-item@first-child
	border-end-start-radius: 0
	--mod-actionbutton-focus-indicator-border-radius: var(--mod-actiongroup-border-radius) 0px 0px 0px

global css .spectrum-FontField-host .spectrum-FontField-frame .spectrum-ActionGroup--compact .spectrum-ActionGroup-item@last-child
	border-end-end-radius: 0
	--mod-actionbutton-focus-indicator-border-radius: 0px var(--mod-actiongroup-border-radius) 0px 0px

# The sample: square against the buttons, rounded with the box at the bottom, and a line between
# the two. Its own background is the box's, so the box is one surface rather than two.
global css .spectrum-FontField-sample
	padding: var(--mod-font-field-sample-padding, var(--spectrum-spacing-100))
	border-block-start: var(--mod-font-field-divider-width, var(--spectrum-border-width-100)) solid var(--mod-font-field-divider-color, var(--spectrum-gray-500))
	border-start-start-radius: 0
	border-start-end-radius: 0
	border-end-start-radius: var(--mod-actiongroup-border-radius)
	border-end-end-radius: var(--mod-actiongroup-border-radius)
	background: var(--mod-font-field-sample-background-color, transparent)
	color: var(--mod-font-field-sample-color, var(--spectrum-gray-900))
	overflow: hidden

global css .spectrum-FontField-help
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--mod-font-field-help-color, var(--spectrum-gray-700))

global css .spectrum-FontField-error
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	color: var(--mod-font-field-error-color, var(--spectrum-negative-content-color-default))

# ==== The list ====

global css .spectrum-FontField-card
	display: flex
	flex-direction: column
	gap: var(--mod-font-field-card-gap, var(--spectrum-spacing-100))
	padding: var(--mod-font-field-card-padding, var(--spectrum-spacing-100))
	max-block-size: var(--mod-font-field-card-max-height, 320px)
	min-inline-size: var(--mod-font-field-card-min-width, 280px)
	overflow-y: auto

global css .spectrum-FontField-scale
	display: flex
	flex-direction: column

global css .spectrum-FontField-vars
	display: flex
	flex-direction: column
	border-block-start: 1px solid var(--mod-font-field-vars-border-color, var(--spectrum-gray-300))
	padding-block-start: var(--mod-font-field-vars-spacing, var(--spectrum-spacing-100))

global css .spectrum-FontField-token
	display: flex
	align-items: center
	gap: var(--mod-font-field-token-gap, var(--spectrum-spacing-100))
	inline-size: 100%
	padding: var(--mod-font-field-token-padding, var(--spectrum-spacing-50)) var(--spectrum-spacing-100)
	border: none
	background: none
	color: var(--mod-font-field-token-color, var(--spectrum-gray-900))
	text-align: start
	cursor: pointer
	border-radius: var(--mod-font-field-token-corner-radius, var(--spectrum-corner-radius-75, 4px))

global css .spectrum-FontField-token@hover
	background: var(--mod-font-field-token-background-color-hover, var(--spectrum-gray-200))

global css .spectrum-FontField-token.is-picked
	background: var(--mod-font-field-token-background-color-selected, var(--spectrum-gray-300))

# Each row drawn in the thing it stands for, in a box of its own so a 48px size or a heavy weight
# cannot push the name along the row.
global css .spectrum-FontField-tokenSample
	flex: 0 0 auto
	inline-size: var(--mod-font-field-token-sample-width, 36px)
	font-size: var(--spectrum-font-size-200)
	line-height: 1.1
	overflow: hidden
	white-space: nowrap

global css .spectrum-FontField-tokenName
	flex: 1 1 auto
	font-family: var(--mod-font-field-token-name-font-family, var(--spectrum-code-font-family-stack))
	font-size: var(--mod-font-field-token-name-font-size, var(--spectrum-font-size-75))
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-FontField-tokenValue
	flex: 0 0 auto
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--mod-font-field-token-value-font-size, var(--spectrum-font-size-50))
	color: var(--mod-font-field-token-value-color, var(--spectrum-gray-700))
	max-inline-size: var(--mod-font-field-token-value-max-width, 110px)
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-FontField-var
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--mod-font-field-var-gap, var(--spectrum-spacing-100))
	inline-size: 100%
	padding: var(--mod-font-field-var-padding, var(--spectrum-spacing-50)) var(--spectrum-spacing-100)
	border: none
	background: none
	color: var(--mod-font-field-var-color, var(--spectrum-gray-900))
	text-align: start
	cursor: pointer
	border-radius: var(--mod-font-field-var-corner-radius, var(--spectrum-corner-radius-75, 4px))

global css .spectrum-FontField-var@hover
	background: var(--mod-font-field-var-background-color-hover, var(--spectrum-gray-200))

global css .spectrum-FontField-var.is-picked
	background: var(--mod-font-field-var-background-color-selected, var(--spectrum-gray-300))

global css .spectrum-FontField-varName
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--spectrum-font-size-75)
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-FontField-varValue
	flex: 0 0 auto
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--spectrum-font-size-50)
	color: var(--mod-font-field-var-value-color, var(--spectrum-gray-700))
	max-inline-size: var(--mod-font-field-var-value-max-width, 110px)
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-FontField-keywords
	display: flex
	flex-direction: column
	border-block-start: 1px solid var(--mod-font-field-keywords-border-color, var(--spectrum-gray-300))
	padding-block-start: var(--mod-font-field-keywords-spacing, var(--spectrum-spacing-100))

global css .spectrum-FontField-keyword
	display: flex
	align-items: center
	gap: var(--mod-font-field-keyword-gap, var(--spectrum-spacing-100))
	inline-size: 100%
	padding: var(--mod-font-field-keyword-padding, var(--spectrum-spacing-50)) var(--spectrum-spacing-100)
	border: none
	background: none
	color: var(--mod-font-field-keyword-color, var(--spectrum-gray-900))
	text-align: start
	cursor: pointer
	border-radius: var(--mod-font-field-keyword-corner-radius, var(--spectrum-corner-radius-75, 4px))

global css .spectrum-FontField-keyword@hover
	background: var(--mod-font-field-keyword-background-color-hover, var(--spectrum-gray-200))

global css .spectrum-FontField-keyword.is-picked
	background: var(--mod-font-field-keyword-background-color-selected, var(--spectrum-gray-300))

global css .spectrum-FontField-keywordSample
	flex: 0 0 auto
	inline-size: var(--mod-font-field-keyword-sample-width, 36px)
	font-size: var(--spectrum-font-size-200)
	line-height: 1.1
	overflow: hidden
	white-space: nowrap

global css .spectrum-FontField-keywordName
	flex: 1 1 auto
	font-family: var(--mod-font-field-keyword-name-font-family, var(--spectrum-code-font-family-stack))
	font-size: var(--mod-font-field-keyword-name-font-size, var(--spectrum-font-size-75))
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-FontField-extras
	display: flex
	flex-direction: column

global css .spectrum-FontField-extra
	display: flex
	align-items: center
	gap: var(--mod-font-field-extra-gap, var(--spectrum-spacing-100))
	inline-size: 100%
	padding: var(--mod-font-field-extra-padding, var(--spectrum-spacing-75)) var(--spectrum-spacing-100)
	border: none
	background: none
	color: var(--mod-font-field-extra-color, var(--spectrum-gray-900))
	text-align: start
	cursor: pointer
	border-radius: var(--mod-font-field-extra-corner-radius, var(--spectrum-corner-radius-75, 4px))

global css .spectrum-FontField-extra@hover
	background: var(--mod-font-field-extra-background-color-hover, var(--spectrum-gray-200))

# A property that is set reads as set: the name goes bold and its value is in the theme's own
# accent, so the ten can be scanned for the two that are doing something.
global css .spectrum-FontField-extra.is-set .spectrum-FontField-extraName
	font-weight: var(--mod-font-field-extra-font-weight-set, var(--spectrum-bold-font-weight))

global css .spectrum-FontField-extra.is-set .spectrum-FontField-extraValue
	color: var(--mod-font-field-extra-value-color-set, var(--spectrum-accent-content-color-default))

global css .spectrum-FontField-extraIcon
	flex: 0 0 auto
	color: var(--mod-font-field-extra-icon-color, var(--spectrum-gray-700))

global css .spectrum-FontField-extraName
	flex: 1 1 auto
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--mod-font-field-extra-font-size, var(--spectrum-font-size-75))
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

global css .spectrum-FontField-extraValue
	flex: 0 0 auto
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--spectrum-font-size-50)
	color: var(--mod-font-field-extra-value-color, var(--spectrum-gray-700))
	max-inline-size: var(--mod-font-field-extra-value-max-width, 120px)
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

# One press in, one press out.
global css .spectrum-FontField-back
	display: flex
	align-items: center
	gap: var(--spectrum-spacing-75)
	inline-size: 100%
	padding: var(--mod-font-field-back-padding, var(--spectrum-spacing-50)) var(--spectrum-spacing-100)
	border: none
	background: none
	color: var(--mod-font-field-back-color, var(--spectrum-gray-700))
	text-align: start
	cursor: pointer
	border-radius: var(--mod-font-field-back-corner-radius, var(--spectrum-corner-radius-75, 4px))
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)

global css .spectrum-FontField-back@hover
	color: var(--mod-font-field-back-color-hover, var(--spectrum-gray-900))
	background: var(--mod-font-field-back-background-color-hover, var(--spectrum-gray-200))

global css .spectrum-FontField-backIcon
	flex: 0 0 auto
	inline-size: var(--mod-font-field-back-icon-size, 10px)
	block-size: var(--mod-font-field-back-icon-size, 10px)
	color: currentColor

global css .spectrum-FontField-clearRow
	display: flex
	align-items: center
	justify-content: space-between
	gap: var(--mod-font-field-clear-gap, var(--spectrum-spacing-100))
	inline-size: 100%
	padding: var(--mod-font-field-clear-padding, var(--spectrum-spacing-75)) var(--spectrum-spacing-100)
	border: none
	border-block-end: 1px solid var(--mod-font-field-clear-border-color, var(--spectrum-gray-300))
	background: none
	color: var(--mod-font-field-clear-color, var(--spectrum-gray-800))
	text-align: start
	cursor: pointer
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-75)

global css .spectrum-FontField-clearRow@hover
	color: var(--mod-font-field-clear-color-hover, var(--spectrum-gray-900))
	background: var(--mod-font-field-clear-background-color-hover, var(--spectrum-gray-200))

global css .spectrum-FontField-clearValue
	flex: 0 0 auto
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--spectrum-font-size-50)
	color: var(--mod-font-field-clear-value-color, var(--spectrum-gray-700))
	max-inline-size: var(--mod-font-field-clear-value-max-width, 120px)
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

# The part at fault says so on its own button, with the alert icon the ActionButton draws from
# its  prop. The frame takes the invalid border as a field does, and this says which of the
# fifteen put it there — one border round the lot says something is wrong without saying what.
global css .spectrum-FontField-frame .spectrum-ActionButton .spectrum-Icon
	color: var(--mod-font-field-invalid-color, var(--spectrum-negative-content-color-default))

global css .spectrum-FontField-frame .spectrum-ActionButton-label
	display: flex
	flex-direction: column
	align-items: start
	gap: 1px
	min-inline-size: 0

global css .spectrum-FontField-buttonName
	display: flex
	align-items: center
	gap: var(--mod-font-field-button-gap, var(--spectrum-spacing-50))
	inline-size: 100%

global css .spectrum-FontField-buttonAlert
	flex: 0 0 auto
	color: var(--mod-font-field-invalid-color, var(--spectrum-negative-content-color-default))

# The value is the part that has to give way: a font stack or a long token name would otherwise
# set the width of every button in the row.
global css .spectrum-FontField-buttonValue
	inline-size: 100%
	max-inline-size: var(--mod-font-field-button-value-max-width, 120px)
	font-family: var(--mod-font-field-button-value-font-family, var(--spectrum-code-font-family-stack))
	font-size: var(--mod-font-field-button-value-font-size, var(--spectrum-font-size-50))
	color: var(--mod-font-field-button-value-color, var(--spectrum-gray-700))
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

# ==== Typing in the list ====

global css .spectrum-FontField-entry
	display: flex
	flex-direction: column
	gap: var(--mod-font-field-entry-gap, var(--spectrum-spacing-50))
	padding-block-end: var(--mod-font-field-entry-spacing, var(--spectrum-spacing-100))
	border-block-end: 1px solid var(--mod-font-field-entry-border-color, var(--spectrum-gray-300))
	px:var(--spectrum-spacing-75)

global css .spectrum-FontField-entryResolved
	font-family: var(--spectrum-code-font-family-stack)
	font-size: var(--spectrum-font-size-50)
	color: var(--mod-font-field-entry-resolved-color, var(--spectrum-gray-700))
	overflow: hidden
	text-overflow: ellipsis
	white-space: nowrap

# ==== Mod hooks read by this file (generated by `bun run styles`) ====
#
# Spectrum's --mod-* custom properties are override hooks: nothing declares them, so every
# read here falls through to the --spectrum-* token behind it until an app — or the docs Mods
# panel, which sets them on the wrapper — gives one a value on the element or an ancestor.
# Declaring them here with a value of their own would shadow those overrides, so this is a
# list of what the file reads, not a declaration of it.
#
# Its own:
#   --mod-font-field-back-background-color-hover
#   --mod-font-field-back-color
#   --mod-font-field-back-color-hover
#   --mod-font-field-back-corner-radius
#   --mod-font-field-back-icon-size
#   --mod-font-field-back-padding
#   --mod-font-field-background-color
#   --mod-font-field-border-color
#   --mod-font-field-border-color-disabled
#   --mod-font-field-border-color-focus
#   --mod-font-field-border-color-hover
#   --mod-font-field-border-color-invalid
#   --mod-font-field-border-width
#   --mod-font-field-button-gap
#   --mod-font-field-button-value-color
#   --mod-font-field-button-value-font-family
#   --mod-font-field-button-value-font-size
#   --mod-font-field-button-value-max-width
#   --mod-font-field-card-gap
#   --mod-font-field-card-max-height
#   --mod-font-field-card-min-width
#   --mod-font-field-card-padding
#   --mod-font-field-clear-background-color-hover
#   --mod-font-field-clear-border-color
#   --mod-font-field-clear-color
#   --mod-font-field-clear-color-hover
#   --mod-font-field-clear-gap
#   --mod-font-field-clear-padding
#   --mod-font-field-clear-value-color
#   --mod-font-field-clear-value-max-width
#   --mod-font-field-corner-radius
#   --mod-font-field-divider-color
#   --mod-font-field-divider-width
#   --mod-font-field-end-gap
#   --mod-font-field-entry-border-color
#   --mod-font-field-entry-gap
#   --mod-font-field-entry-resolved-color
#   --mod-font-field-entry-spacing
#   --mod-font-field-error-color
#   --mod-font-field-extra-background-color-hover
#   --mod-font-field-extra-color
#   --mod-font-field-extra-corner-radius
#   --mod-font-field-extra-font-size
#   --mod-font-field-extra-font-weight-set
#   --mod-font-field-extra-gap
#   --mod-font-field-extra-icon-color
#   --mod-font-field-extra-padding
#   --mod-font-field-extra-value-color
#   --mod-font-field-extra-value-color-set
#   --mod-font-field-extra-value-max-width
#   --mod-font-field-help-color
#   --mod-font-field-invalid-color
#   --mod-font-field-keyword-background-color-hover
#   --mod-font-field-keyword-background-color-selected
#   --mod-font-field-keyword-color
#   --mod-font-field-keyword-corner-radius
#   --mod-font-field-keyword-gap
#   --mod-font-field-keyword-name-font-family
#   --mod-font-field-keyword-name-font-size
#   --mod-font-field-keyword-padding
#   --mod-font-field-keyword-sample-width
#   --mod-font-field-keywords-border-color
#   --mod-font-field-keywords-spacing
#   --mod-font-field-label-color
#   --mod-font-field-label-font-family
#   --mod-font-field-label-font-size
#   --mod-font-field-label-font-weight
#   --mod-font-field-label-letter-spacing
#   --mod-font-field-mark-font-family
#   --mod-font-field-mark-large-font-size
#   --mod-font-field-mark-small-font-size
#   --mod-font-field-picker-color
#   --mod-font-field-picker-color-hover
#   --mod-font-field-picker-corner-radius
#   --mod-font-field-picker-size
#   --mod-font-field-resolved-color
#   --mod-font-field-resolved-font-family
#   --mod-font-field-resolved-font-size
#   --mod-font-field-resolved-spacing
#   --mod-font-field-row-gap
#   --mod-font-field-sample-background-color
#   --mod-font-field-sample-color
#   --mod-font-field-sample-padding
#   --mod-font-field-token-background-color-hover
#   --mod-font-field-token-background-color-selected
#   --mod-font-field-token-color
#   --mod-font-field-token-corner-radius
#   --mod-font-field-token-gap
#   --mod-font-field-token-name-font-family
#   --mod-font-field-token-name-font-size
#   --mod-font-field-token-padding
#   --mod-font-field-token-sample-width
#   --mod-font-field-token-value-color
#   --mod-font-field-token-value-font-size
#   --mod-font-field-token-value-max-width
#   --mod-font-field-var-background-color-hover
#   --mod-font-field-var-background-color-selected
#   --mod-font-field-var-color
#   --mod-font-field-var-corner-radius
#   --mod-font-field-var-gap
#   --mod-font-field-var-padding
#   --mod-font-field-var-value-color
#   --mod-font-field-var-value-max-width
#   --mod-font-field-vars-border-color
#   --mod-font-field-vars-spacing
#
# Another component's, read through this one:
#   --mod-actiongroup-border-radius
