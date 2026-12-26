# Styles of the Spacer tag.
#
# Spectrum ships no CSS for layout, so every rule here is ours, written from its tokens.

# ==== Local styles of the Spacer tag (kept by `bun run styles`) ====
#
# A growing spacer takes the free room along whichever way its Flex runs; a fixed one is exactly
# its size that way, and nothing across.

global css .spectrum-Spacer
	display: block
	flex: 1 1 0
	min-inline-size: 0
	min-block-size: 0

global css .spectrum-Spacer--fixed
	flex: 0 0 var(--spectrum-spacer-size, 0)
