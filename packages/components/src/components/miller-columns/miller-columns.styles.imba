# Styles of the MillerColumns tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens. The
# rows inside the columns are an AssetList, which brings Spectrum's own.

# ==== Local styles of the MillerColumns tag (kept by `bun run styles`) ====
#
# Everything the MillerColumns is drawn with.

# The columns stand side by side and the whole thing scrolls sideways as the trail gets longer,
# which is the point of the layout: every step from the top stays on the screen.
global css .spectrum-MillerColumns
	display: flex
	align-items: stretch
	overflow-x: auto
	overflow-y: hidden
	block-size: var(--isn-miller-height)
	border: 1px solid var(--spectrum-gray-300)
	border-radius: var(--spectrum-corner-radius-100)
	background: var(--spectrum-background-layer-2-color)

# Each column is as wide as it is told, scrolls on its own, and is marked off from the next
# one by a line rather than a gap, so the columns read as one surface.
global css .spectrum-MillerColumns-column
	flex: 0 0 var(--isn-miller-column-width)
	inline-size: var(--isn-miller-column-width)
	overflow-y: auto
	padding: var(--spectrum-spacing-75)
	border-inline-end: 1px solid var(--spectrum-gray-300)

global css .spectrum-MillerColumns-column@last-child
	border-inline-end: 0

# The row the trail goes through. Spectrum's `is-selected` is for rows a tick has been put
# against, so the trail is marked separately: it is where you are, not something you chose.
global css .spectrum-MillerColumns .is-current .spectrum-AssetList-item
	background-color: var(--spectrum-gray-200)

global css .spectrum-MillerColumns .is-current .spectrum-AssetList-item@hover
	background-color: var(--spectrum-gray-300)
