# The ColorFieldGroup's own styles. There is no Spectrum CSS for this one — Spectrum has no
# color field, so it has no group of them either — and all of it sits on top of the color
# field's rules rather than repeating them.

# The label, the rows, the way to add one and whatever the page says underneath, in that order
# down the page. Left to themselves the button and the help text sit side by side, because both
# are inline, and the help text reads as a note on the button rather than on the group.
global css .spectrum-ColorFieldGroup-host
	display: flex
	flex-direction: column
	align-items: start
	gap: var(--spectrum-spacing-100)

global css .spectrum-ColorFieldGroup
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-100)
	margin-block-end: var(--spectrum-spacing-100)

# A row is the handle, the field and the way to be rid of it. The handle and the remove button
# are the same height as the field so the three line up on one baseline rather than drifting.
global css .spectrum-ColorFieldGroup-row
	display: flex
	align-items: end
	gap: var(--spectrum-spacing-100)

# The row being dragged is drawn where it would land, so the gap under the pointer is the gap it
# would leave. Dimmed rather than hidden: a row that vanishes takes its place in the list with it
# and the rest jump about.
global css .spectrum-ColorFieldGroup-row.is-dragging
	opacity: 0.6
	outline: var(--spectrum-border-width-200) dashed var(--spectrum-accent-color-900)
	outline-offset: var(--spectrum-spacing-50)
	border-radius: var(--spectrum-corner-radius-100)

# A compact row has no label above its field, so there is nothing to line the handle up under.
global css .spectrum-ColorFieldGroup-host.is-compact .spectrum-ColorFieldGroup-row
	align-items: center

global css .spectrum-ColorFieldGroup-handle
	display: flex
	align-items: center
	justify-content: center
	inline-size: var(--spectrum-component-height-100, 24px)
	block-size: var(--spectrum-component-height-100, 32px)
	flex: 0 0 auto
	border: none
	background: transparent
	border-radius: var(--spectrum-corner-radius-100)
	cursor: grab
	color: var(--spectrum-gray-700)

global css .spectrum-ColorFieldGroup-handle@hover
	background: var(--spectrum-gray-200)
	color: var(--spectrum-gray-900)

# Held by the keyboard: the arrows are moving this row, and it says so rather than looking the
# same as every other row while the list changes under it.
global css .spectrum-ColorFieldGroup-handle[aria-pressed='true']
	background: var(--spectrum-accent-color-900)
	color: var(--spectrum-gray-50)
	cursor: grabbing

global css .spectrum-ColorFieldGroup-handle@disabled
	cursor: default
	opacity: 0.4

global css .spectrum-ColorFieldGroup-grip
	font-size: var(--spectrum-font-size-200)
	line-height: 1

# The field takes what is left, so a group in a narrow column still has room to write a color in.
global css .spectrum-ColorFieldGroup-field
	flex: 1 1 auto
	min-inline-size: 0

global css .spectrum-ColorFieldGroup-none
	margin: 0
	padding: var(--spectrum-spacing-200) 0
	color: var(--spectrum-gray-700)
	font-family: var(--spectrum-sans-font-family-stack)
	font-size: var(--spectrum-font-size-100)

global css .spectrum-ColorFieldGroup-host.is-disabled .spectrum-ColorFieldGroup-none
	opacity: 0.4
