# Styles of the Flex tag.
#
# Spectrum ships no CSS for layout, so every rule here is ours, written from its tokens.

# ==== Local styles of the Flex tag (kept by `bun run styles`) ====
#
# Two weights, on purpose. That a Flex *is* a flex container is written at the library's usual
# weight, so it beats the `display: block` Imba gives every tag. Everything a page might want to
# change — the gap, the padding, the direction, the alignment — is inside `@where`, which weighs
# nothing, so a page's own class on the Flex wins without a fight.
#
# The gap and padding come in as variables on the host (lib/layout), set from the props.

global css .spectrum-Flex
	display: flex
	# a child as wide as a code line or a table scrolls in its own box instead of pushing the row
	# wider than its container
	min-inline-size: 0

global css .spectrum-Flex--inline
	display: inline-flex

global css @where(.spectrum-Flex)
	flex-direction: row
	gap: var(--spectrum-flex-gap, 0)
	box-sizing: border-box

global css @where(.spectrum-Flex--padded)
	padding: var(--spectrum-flex-padding, 0)

global css @where(.spectrum-Flex--column)
	flex-direction: column

global css @where(.spectrum-Flex--wrap)
	flex-wrap: wrap

global css @where(.spectrum-Flex--align-stretch)
	align-items: stretch
global css @where(.spectrum-Flex--align-start)
	align-items: flex-start
global css @where(.spectrum-Flex--align-center)
	align-items: center
global css @where(.spectrum-Flex--align-end)
	align-items: flex-end
global css @where(.spectrum-Flex--align-baseline)
	align-items: baseline

global css @where(.spectrum-Flex--justify-start)
	justify-content: flex-start
global css @where(.spectrum-Flex--justify-center)
	justify-content: center
global css @where(.spectrum-Flex--justify-end)
	justify-content: flex-end
global css @where(.spectrum-Flex--justify-between)
	justify-content: space-between
global css @where(.spectrum-Flex--justify-around)
	justify-content: space-around
global css @where(.spectrum-Flex--justify-evenly)
	justify-content: space-evenly

# `hidden` hides it, which the display rule above would otherwise overrule
global css .spectrum-Flex[hidden]
	display: none
