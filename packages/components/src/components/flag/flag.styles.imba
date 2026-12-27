# Styles of the Flag tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours.

# ==== Local styles of the Flag tag (kept by `bun run styles`) ====
#
# A flag sits in a line of text, so its size is a height taken from the type scale; its width
# follows from its shape (4:3, or 1:1 with `square`). Before the drawing arrives the box is
# already that size, so nothing moves when it does. The hairline around it keeps a white flag
# (Japan's ground, Finland's) from melting into a white page; it's drawn inside, so it adds
# nothing to the size.

global css .spectrum-Flag
	display: inline-block
	vertical-align: middle
	block-size: var(--simba-flag-size, 1.25rem)
	aspect-ratio: 4 / 3
	position: relative
	overflow: hidden
	border-radius: var(--spectrum-corner-radius-75)
	background: var(--spectrum-gray-200)
	flex-shrink: 0

global css .spectrum-Flag@after
	content: ''
	position: absolute
	inset: 0
	border-radius: inherit
	box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12)
	pointer-events: none

global css .spectrum-Flag.spectrum-Flag--square
	aspect-ratio: 1

global css .spectrum-Flag svg
	display: block
	inline-size: 100%
	block-size: 100%

global css .spectrum-Flag--sizeXS
	--simba-flag-size: 0.75rem

global css .spectrum-Flag--sizeS
	--simba-flag-size: 1rem

global css .spectrum-Flag--sizeM
	--simba-flag-size: 1.25rem

global css .spectrum-Flag--sizeL
	--simba-flag-size: 1.75rem

global css .spectrum-Flag--sizeXL
	--simba-flag-size: 2.5rem
