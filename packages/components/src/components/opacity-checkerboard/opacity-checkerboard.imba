# All of the OpacityCheckerboard's styles: Spectrum's opacity checkerboard CSS, copied into Imba
# by `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './opacity-checkerboard.styles'
import { OpacityCheckerboardStore } from './opacity-checkerboard.store'
import { connectStore } from '../../lib/store-tag'

export * from './opacity-checkerboard.store'

# Spectrum's opacity checkerboard: the grey squares that show through whatever is transparent,
# so a reader can tell transparent from white. Its data lives in an OpacityCheckerboardStore
# (opacity-checkerboard.store.imba); what lies over it is its children:
#
#   <OpacityCheckerboard> <img src='/cutout.png' alt='A cut-out leaf'>
#   <OpacityCheckerboard size='4px' position='2px 2px'> …
#
# A component that wants the pattern on a part of its own wears the class instead, and imports
# this file's styles (Thumbnail does). The pattern is on an element inside the tag rather than
# the tag itself, so the `style` a page sets on the tag is the page's alone.
export tag OpacityCheckerboard
	<self.spectrum-OpacityCheckerboard-host>
		<div.spectrum-OpacityCheckerboard style=store.patternStyle>
			<slot>

connectStore(OpacityCheckerboard, OpacityCheckerboardStore)
