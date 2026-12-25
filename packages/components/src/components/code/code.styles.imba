# Styles of the Code tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Code tag (kept by `bun run styles`) ====
#
# Everything the Code is drawn with.

# The tag is only a wrapper: the element inside it is the code, and takes the room.
global css .spectrum-Code-host
	display: contents

# `inline`: in the line of the text around it
global css .spectrum-Code--inline
	display: inline

# the wrapper is a <span> with no box of its own unless it is the `pre` block
global css .spectrum-Code-wrap@not(.spectrum-Code-pre)
	display: contents

# `pre`: a block that keeps its line breaks and spaces. The <pre> brings the browser's own
# margin and font, which Spectrum's code element already has the right ones for.
global css .spectrum-Code-pre
	margin: 0
	font: inherit
	white-space: pre
	overflow-x: auto
