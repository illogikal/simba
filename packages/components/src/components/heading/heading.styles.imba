# Styles of the Heading tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Heading tag (kept by `bun run styles`) ====
#
# Everything the Heading is drawn with.

# The tag is only a wrapper: the element inside it is the heading, and takes the room.
global css .spectrum-Heading-host
	display: contents

# `inline`: in the line of the text around it
global css .spectrum-Heading--inline
	display: inline
