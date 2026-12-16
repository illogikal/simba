# All of the ColorHandle's styles: Spectrum's colour handle CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './color-handle.styles'
import { ColorHandleStore } from './color-handle.store'
import { connectStore } from '../../lib/store-tag'

export * from './color-handle.store'

# Spectrum colour handle: the ring that marks the picked colour on an area, a slider or a
# wheel. Its own data lives in a ColorHandleStore (color-handle.store.imba).
#
#   <ColorHandle color='#1473e6'>
#   <ColorHandle color=picked focused disabled>
#
# The colour components place their own, so there is rarely a reason to write one. Each of
# them hands the handle the class Spectrum positions it by — `spectrum-ColorArea-handle`,
# `spectrum-ColorSlider-handle`, `spectrum-ColorWheel-handle` — and the point to sit on as a
# `left`/`top`, which the handle's own negative margins centre it over.
#
# The chequerboard under the colour is what shows through a part-transparent pick. Children go
# inside the handle, which is where the loupe belongs: Spectrum places it against the handle's
# own box, so it rises from wherever the handle is.
export tag ColorHandle
	<self.isn-ColorHandle.spectrum-ColorHandle
		.is-disabled=store.disabled
		.is-focused=store.focused
		aria-hidden='true'
	>
		# the colour goes on the element Spectrum paints, not on the handle itself: a `style` a
		# parent passes down (`<ColorHandle style=handleStyle>`) replaces the tag's own
		<div.spectrum-ColorHandle-inner style=store.pickedStyle>
		<slot>

connectStore(ColorHandle, ColorHandleStore)
