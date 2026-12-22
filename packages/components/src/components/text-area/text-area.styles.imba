# Styles of the TextArea tag.
#
# Spectrum ships no CSS of its own for this one: a text area is its textfield package with the
# multiline rules, which text-field.styles.imba carries. Everything here is what the tag adds
# around it, written from Spectrum's tokens.

# ==== Local styles of the TextArea tag (kept by `bun run styles`) ====
#
# Everything the TextArea is drawn with.

# The label row, the area and the help text sit one under the other; the area takes the width
# it is given.
global css .spectrum-TextArea
	display: inline-flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)

global css .spectrum-TextArea.is-full-width
	display: flex
	inline-size: 100%

# The name and what is left of the character limit share a row, the limit at the end.
global css .spectrum-TextArea-labelRow
	display: flex
	align-items: flex-end
	justify-content: space-between
	gap: var(--spectrum-spacing-100)

global css .spectrum-TextArea-field
	inline-size: 100%

# Spectrum's input rule fixes the height to one line's worth, which is right for a field and
# wrong here: an area is as tall as the `rows` it was asked for, and no shorter than Spectrum's
# smallest multiline height.
global css .spectrum-TextArea .spectrum-Textfield-input.spectrum-TextArea-input
	inline-size: 100%
	block-size: auto

# Past the limit the count says so in the colour an error is written in.
global css .spectrum-Textfield-characterCount.spectrum-TextArea-count.is-over
	color: var(--spectrum-negative-content-color-default)

# An area that grows has no scrollbar of its own: it is always the height of its writing.
global css .spectrum-TextArea .spectrum-Textfield--grows .spectrum-Textfield-input.spectrum-TextArea-input
	overflow-y: hidden

# With the label beside the area, the row is the label, then the area and its help.
global css .spectrum-TextArea--sideLabel
	display: grid
	grid-template-columns: auto 1fr
	align-items: start
	gap: var(--spectrum-spacing-100)

global css .spectrum-TextArea--sideLabel .spectrum-TextArea-labelRow
	grid-column: 1
	grid-row: 1
	padding-block-start: var(--spectrum-spacing-75)

global css .spectrum-TextArea--sideLabel .spectrum-TextArea-field
	grid-column: 2
	grid-row: 1

global css .spectrum-TextArea--sideLabel .spectrum-TextArea-help
	grid-column: 2
	grid-row: 2
