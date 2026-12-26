# Styles of the VisuallyHidden tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours.

# ==== Local styles of the VisuallyHidden tag (kept by `bun run styles`) ====
#
# The usual way of taking something off the screen while leaving it in the accessibility tree:
# one pixel, clipped, out of the flow. A focusable one comes back while focus is inside it.

global css .spectrum-VisuallyHidden
	position: absolute
	inline-size: 1px
	block-size: 1px
	margin: -1px
	padding: 0
	border: 0
	overflow: hidden
	clip-path: inset(50%)
	white-space: nowrap

global css .spectrum-VisuallyHidden--focusable@focus-within
	position: static
	inline-size: auto
	block-size: auto
	margin: 0
	overflow: visible
	clip-path: none
	white-space: normal
