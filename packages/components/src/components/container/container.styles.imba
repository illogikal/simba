# Styles of the Container tag.
#
# Spectrum ships no CSS for layout, so every rule here is ours, written from its tokens.

# ==== Local styles of the Container tag (kept by `bun run styles`) ====
#
# The width includes the padding (border-box), so `size='S'` is 720px on the screen, padding and
# all. The padding is inline only: what goes above and below is the content's business.

global css .spectrum-Container
	display: block

global css .spectrum-Container[hidden]
	display: none

global css @where(.spectrum-Container)
	box-sizing: border-box
	inline-size: 100%
	max-inline-size: var(--spectrum-container-max-width, none)
	padding-inline: var(--spectrum-container-padding, 0)

global css @where(.spectrum-Container--centered)
	margin-inline: auto
