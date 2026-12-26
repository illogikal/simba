# Styles of the Grid tag.
#
# Spectrum ships no CSS for layout, so every rule here is ours, written from its tokens.

# ==== Local styles of the Grid tag (kept by `bun run styles`) ====
#
# As with Flex: that it is a grid is written at the library's weight, to beat the `display:
# block` Imba gives every tag; everything a page might tune is inside `@where`, which weighs
# nothing. The columns and gaps arrive as variables on the host (lib/layout).

global css .spectrum-Grid
	display: grid
	min-inline-size: 0

global css .spectrum-Grid[hidden]
	display: none

global css @where(.spectrum-Grid)
	grid-template-columns: var(--spectrum-grid-columns, minmax(0, 1fr))
	gap: var(--spectrum-grid-gap, 0)
	row-gap: var(--spectrum-grid-row-gap, var(--spectrum-grid-gap, 0))
	box-sizing: border-box

global css @where(.spectrum-Grid--align-stretch)
	align-items: stretch
global css @where(.spectrum-Grid--align-start)
	align-items: start
global css @where(.spectrum-Grid--align-center)
	align-items: center
global css @where(.spectrum-Grid--align-end)
	align-items: end
