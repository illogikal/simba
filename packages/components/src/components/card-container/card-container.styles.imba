# Styles of the CardContainer tag.
#
# Spectrum ships no CSS for this one: it draws the cards and leaves the page to arrange them,
# so every rule here is ours, written from its tokens.

# ==== Local styles of the CardContainer tag (kept by `bun run styles`) ====
#
# Everything the CardContainer is drawn with.

# `auto-fill` rather than `auto-fit`: a container holding two cards keeps them their own size
# instead of stretching them across the room, which is what a half-empty shelf should look
# like. The gap and the smallest card come from the store, as two custom properties.
global css .spectrum-CardContainer
	display: grid
	grid-template-columns: repeat(auto-fill, minmax(var(--isn-card-container-min, 240px), 1fr))
	gap: var(--isn-card-container-gap, var(--spectrum-spacing-300))
	# stretched, not start-aligned: cards in a row that end at the same line read as a set,
	# and each card fills the height its row was given
	align-items: stretch

global css .spectrum-CardContainer--padded
	padding: var(--isn-card-container-gap, var(--spectrum-spacing-300))

# One row that scrolls sideways, for a shelf under a heading. The cards hold their width
# rather than squeezing, and the row keeps a little room under it for the scrollbar.
global css .spectrum-CardContainer--scrolls
	display: flex
	flex-wrap: nowrap
	overflow-x: auto
	overflow-y: hidden
	padding-block-end: var(--spectrum-spacing-100)
	scroll-snap-type: x proximity

global css .spectrum-CardContainer--scrolls > *
	flex: 0 0 var(--isn-card-container-min, 240px)
	scroll-snap-align: start

# The scrolling row takes focus, so it shows that it has it.
global css .spectrum-CardContainer--scrolls@focus-visible
	outline: var(--spectrum-focus-indicator-thickness) solid var(--spectrum-focus-indicator-color)
	outline-offset: var(--spectrum-focus-indicator-gap)
