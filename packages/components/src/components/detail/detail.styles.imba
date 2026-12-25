# Styles of the Detail tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Detail tag (kept by `bun run styles`) ====
#
# Everything the Detail is drawn with.

# The tag is only a wrapper: the element inside it is the detail, and takes the room.
global css .spectrum-Detail-host
	display: contents

# `inline`: in the line of the text around it
global css .spectrum-Detail--inline
	display: inline
