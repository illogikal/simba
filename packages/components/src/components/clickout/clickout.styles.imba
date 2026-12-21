# Styles of the Clickout tag.
#
# There is nothing to draw: the tag is behaviour. `display: contents` keeps it out of the way
# entirely, so what it wraps is laid out by whatever the Clickout itself sits in — a wrapper
# that changed the layout would be a surprise for a tag that is meant to be invisible.

# ==== Local styles of the Clickout tag (kept by `bun run styles`) ====
#
# Everything the Clickout is drawn with.

global css .spectrum-Clickout
	display: contents
