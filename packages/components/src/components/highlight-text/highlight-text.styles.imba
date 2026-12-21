# Styles of the HighlightText tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the HighlightText tag (kept by `bun run styles`) ====
#
# Everything the HighlightText is drawn with.

# Inline, so it marks words in the middle of a sentence and wraps with them. The colour is a
# background image rather than a background colour: an image can be given a size and a place
# in the line, which is what makes it a stripe across the words instead of a filled box.
# Both come from the tag, which sets --isn-highlight-* from the store.
global css .spectrum-HighlightText
	display: inline
	background-image: linear-gradient(var(--isn-highlight-color), var(--isn-highlight-color))
	background-size: 100% var(--isn-highlight-size)
	background-position: var(--isn-highlight-position)
	background-repeat: no-repeat
	# the stripe is drawn behind every line the words run onto, not just the first
	box-decoration-break: clone
	-webkit-box-decoration-break: clone

# A highlight is a colour, and colour alone is not something everyone can see. In forced
# colours there are no background images at all, so the words are underlined instead.
global css .spectrum-HighlightText@media(forced-colors: active)
	background-image: none
	text-decoration: underline
	text-decoration-thickness: 2px
