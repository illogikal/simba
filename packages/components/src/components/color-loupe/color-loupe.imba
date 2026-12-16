# All of the ColorLoupe's styles: Spectrum's colour loupe CSS, copied into Imba by
# `bun run styles`, and the tag's own rules in the file's "Local styles" section.
import './color-loupe.styles'
import { ColorLoupeStore } from './color-loupe.store'
import { connectStore } from '../../lib/store-tag'

export * from './color-loupe.store'

# Spectrum's own bubble, as one path: a circle drawn down to a point, 48 wide by 64 tall.
const SHAPE = 'M24,0A24,24,0,0,1,48,24c0,16.255-24,40-24,40S0,40.255,0,24A24,24,0,0,1,24,0Z'

# one set of ids per loupe on the page: two of them sharing a pattern id would both draw the
# first one's, and the chequerboard would vanish from all but one
let nextId = 0

# Spectrum colour loupe: the bubble that rises above a dragged handle to show the colour under
# a finger, which would otherwise be covering the very thing being picked. Its own data lives
# in a ColorLoupeStore (color-loupe.store.imba).
#
#   <ColorLoupe color='#1473e6' open>
#   <ColorLoupe color=picked open=dragging flipped=nearTheTop>
#
# Three paths over one another: a chequerboard, so a part-transparent pick shows what is behind
# it; the colour itself, which Spectrum fills from `--spectrum-picked-color`; and a white
# outline over the top. Spectrum gives the whole thing its drop shadow and the little rise it
# makes as it opens.
#
# The colour components raise their own while a drag is in progress, and place it inside the
# handle, which is the box Spectrum positions it against. They also turn it over — `flipped` —
# when the handle is near the top of the window, where an upright bubble would be drawn off the
# edge and show nothing.
export tag ColorLoupe
	#id = "isn-colorloupe-{nextId++}"

	<self.isn-ColorLoupe.spectrum-ColorLoupe
		.is-open=store.open
		.is-flipped=store.flipped
		.is-disabled=store.disabled
		aria-hidden='true'
	>
		<svg.isn-ColorLoupe-shape viewBox='0 0 48 64' focusable='false'>
			<defs>
				<pattern id="{#id}-checkerboard" width='8' height='8' patternUnits='userSpaceOnUse'>
					<rect.spectrum-ColorLoupe-checkerboard-background width='8' height='8'>
					<rect.spectrum-ColorLoupe-checkerboard-pattern width='4' height='4'>
					<rect.spectrum-ColorLoupe-checkerboard-pattern x='4' y='4' width='4' height='4'>
			<path d=SHAPE fill="url(#{#id}-checkerboard)">
			# the colour goes on the path Spectrum fills, not on the loupe itself: a `style` a
			# parent passes down would replace the tag's own
			<path.spectrum-ColorLoupe-inner-border d=SHAPE style=store.pickedStyle>
			<path.spectrum-ColorLoupe-outer-border d=SHAPE>

connectStore(ColorLoupe, ColorLoupeStore)
