# Styles of the GalleryCard tag.
#
# Spectrum draws the gallery card in `@spectrum-css/card`, under `.spectrum-Card--gallery`, and
# the tag imports that file alongside this one. Everything here is what the tag adds.

# ==== Local styles of the GalleryCard tag (kept by `bun run styles`) ====
#
# Everything the GalleryCard adds to Spectrum. Spectrum's own rules are in the card's file.

global css .spectrum-GalleryCard
	display: block

# As with the card: Spectrum's own rule shrinks to fit, which leaves the card adrift in the
# box it was given.
global css .spectrum-GalleryCard .spectrum-Card
	display: flex
	inline-size: 100%
	block-size: 100%

# The picture keeps its shape whatever the card is given, so a row of these lines up. The
# ratio comes from the store, since a wall of album covers and a wall of screenshots are not
# the same shape.
global css .spectrum-Card-preview.spectrum-GalleryCard-preview
	aspect-ratio: var(--isn-gallery-card-ratio, 3 / 2)
	background-position: center
	background-size: cover
	background-repeat: no-repeat
	background-color: var(--spectrum-gray-200)
	overflow: hidden

global css .spectrum-Card-preview.spectrum-GalleryCard-preview > *
	inline-size: 100%
	block-size: 100%
	object-fit: cover

# Spectrum lays the gallery card's words over the foot of the picture. Keeping them in a band
# under it instead means a long title cannot cover the picture it names, and the row of cards
# still lines up because the picture's shape is fixed above.
global css .spectrum-Card-body.spectrum-GalleryCard-body
	display: flex
	flex-direction: column
	gap: var(--spectrum-spacing-75)
	padding: var(--spectrum-spacing-200)

global css .spectrum-GalleryCard-actions
	margin-inline-start: auto

global css .spectrum-GalleryCard-pickable
	cursor: pointer

# Picking, drawn the way the asset card draws it, from the same tokens: a wash over the
# picture, and a mark or a number in the corner.
global css .spectrum-Card-preview.spectrum-GalleryCard-preview
	position: relative

global css .spectrum-GalleryCard-selectionOverlay
	position: absolute
	inset: 0
	background-color: rgb(0 0 0 / 0%)
	transition: background-color var(--spectrum-animation-duration-100) ease-in-out
	pointer-events: none

global css .spectrum-GalleryCard--highlightSelection.is-selected .spectrum-GalleryCard-selectionOverlay
	background-color: rgb(var(--spectrum-blue-800-rgb) / 15%)

global css .spectrum-GalleryCard--checkboxSelection.is-selected .spectrum-GalleryCard-selectionOverlay
	background-color: rgb(var(--spectrum-blue-800-rgb) / 10%)

global css .spectrum-GalleryCard--orderedSelection.is-selected .spectrum-GalleryCard-selectionOverlay
	background-color: rgb(var(--spectrum-blue-800-rgb) / 10%)

# The corner mark: an empty ring until the card is picked, then the accent with the tick or
# the number in it.
global css .spectrum-GalleryCard-selectionIndicator
	position: absolute
	inset-block-start: var(--spectrum-spacing-100)
	inset-inline-start: var(--spectrum-spacing-100)
	display: flex
	align-items: center
	justify-content: center
	inline-size: 18px
	block-size: 18px
	border: var(--spectrum-border-width-200) solid var(--spectrum-white)
	border-radius: 50%
	background-color: rgb(0 0 0 / 20%)
	color: var(--spectrum-white)
	font-size: var(--spectrum-font-size-50)
	line-height: 1

# `is-selected` sits on the card itself, which is a child of the tag: a rule hung on the tag
# would never match.
global css .spectrum-GalleryCard .spectrum-Card.is-selected .spectrum-GalleryCard-selectionIndicator
	border-color: var(--spectrum-accent-background-color-default)
	background-color: var(--spectrum-accent-background-color-default)

global css .spectrum-GalleryCard-checkmark
	inline-size: 10px
	block-size: 10px

# An unpicked card shows the empty ring and no mark inside it.
global css .spectrum-GalleryCard-checkmark
	opacity: 0

global css .spectrum-GalleryCard .spectrum-Card.is-selected .spectrum-GalleryCard-checkmark
	opacity: 1

global css .spectrum-GalleryCard-selectionOrder
	font-variant-numeric: tabular-nums
