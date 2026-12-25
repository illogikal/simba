# Styles of the Body tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Body tag (kept by `bun run styles`) ====
#
# Everything the Body is drawn with.

# The tag is only a wrapper: the element inside it is the body, and takes the room.
global css .spectrum-Body-host
	display: contents

# `inline`: in the line of the text around it
global css .spectrum-Body--inline
	display: inline
