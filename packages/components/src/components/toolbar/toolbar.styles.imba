# Styles of the Toolbar tag.
#
# Spectrum ships no CSS for this one, so every rule here is ours, written from its tokens.

# ==== Local styles of the Toolbar tag (kept by `bun run styles`) ====

global css .spectrum-Toolbar
	display: flex
	align-items: center
	min-inline-size: 0

global css .spectrum-Toolbar[hidden]
	display: none

global css @where(.spectrum-Toolbar)
	gap: var(--spectrum-toolbar-gap, var(--spectrum-spacing-100))

global css @where(.spectrum-Toolbar--wrap)
	flex-wrap: wrap

# Overflowing: one line, and what doesn't fit is measured as sticking out (then moved into the
# "More" menu), not wrapped. Not `overflow: hidden`: that would clip every control's focus ring;
# the toolbar measures its children's edges instead. The menu sits at the end of the row.
global css .spectrum-Toolbar--overflow
	flex-wrap: nowrap

global css .spectrum-Toolbar-more
	margin-inline-start: auto
	flex: none
