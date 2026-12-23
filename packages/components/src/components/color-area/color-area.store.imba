import { types } from 'mobx-state-tree'
import { COLOR_FORMATS, COLOR_SPACES, axisNames, clamp, colorDetail, describeColor, formatColor, parseColor, toHex, wrapDegrees } from '../../lib/color'
import { COLOR_AREA_MODES, colorAt } from '../../lib/paint-area'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The spaces a picker can work in, the ways a color can be written, and the ways a square's
# two axes can be mapped — re-exported so a page importing this component has them to hand
# (`<ColorArea colorSpace='oklch' mode='hue-lightness'>`).
export { COLOR_FORMATS, COLOR_SPACES } from '../../lib/color'
export { COLOR_AREA_MODES } from '../../lib/paint-area'

# Everything a ColorArea shows. Add a field per attribute; `<ColorArea hue=210>` sets it.
export const ColorAreaStore = types.model('ColorAreaStore', {
	# The hue the square is drawn in, 0 to 360. In the plain square a hue comes from a slider
	# or a wheel beside it; in the rainbow modes the square picks it itself, across.
	hue: types.optional(types.number, 210)
	# How much color: saturation in HSV, chroma in OKLCH. 0 to 1.
	x: types.optional(types.number, 1)
	# How light: value in HSV, lightness in OKLCH. 0 to 1.
	y: types.optional(types.number, 1)
	# How opaque the picked color is, 0 to 1. It shows through the handle's chequerboard.
	alpha: types.optional(types.number, 1)
	# Which two things the square picks:
	#   square          the usual one — how much color across, how light up, at a fixed hue
	#   hue-lightness   a rainbow: every hue across, how light up, at a fixed amount of color
	#   hue-saturation  a rainbow: every hue across, how much color up, at a fixed lightness
	# The rainbow modes pick a hue without a wheel or a hue slider, which is the whole picker
	# in one control when the third axis can be left where it is.
	mode: types.optional(types.enumeration('ColorAreaMode', COLOR_AREA_MODES), 'square')
	# Which space the square works in: `hsv` as Spectrum's own controls do, `oklch`, where one
	# row really does read as one lightness at every hue, or `okhsv`, which is that same
	# perception with HSV's two axes and no out-of-gamut corner to drag into.
	# The color, as a page would write one. It works both ways: set it and the control
	# moves to that color; move the control and it is rewritten, in this component's own
	# format. A page holding a color has no way in through a hue and two positions.
	color: types.optional(types.string, '')
	colorSpace: types.optional(types.enumeration('ColorSpace', COLOR_SPACES), 'hsv')
	# How the picked color is written when it leaves: hex, rgb(), hsl() or oklch().
	format: types.optional(types.enumeration('ColorFormat', COLOR_FORMATS), 'hex')
	# How wide and tall the square is drawn, as CSS writes it.
	size: types.optional(types.string, '192px')
	# Whether the color this control holds has been checked, and how it came out (see
	# lib/field.ts). Spectrum draws neither state on a color control, so the ring in
	# validation.styles.imba does.
	validation: types.optional(types.enumeration('ColorAreaValidation', VALIDATION_STATES), 'neutral')
	# The words underneath: what is expected, and what went wrong. The error is shown in
	# place of the help text while the field is invalid.
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		# the words underneath: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get picked
			{ hue: store.hue, x: store.x, y: store.y, alpha: store.alpha }

		get isRainbow
			store.mode != 'square'

		# Where the handle sits, 0 to 1 across and up, whichever axes this mode is picking.
		get across
			store.isRainbow ? wrapDegrees(store.hue) / 360 : store.x

		get up
			store.mode == 'hue-saturation' ? store.x : store.y

		# The color the handle sits on, written the way `format` asks for. This is what the
		# `input` and `change` events carry, along with everything else about the pick.
		# What the control's own numbers come out as. `color` is the field beside it, which a
		# page may also write; lib/color-sync keeps the two in step.
		get derivedColor
			formatColor(store.picked, store.colorSpace, store.format)

		# Everything a page might want from the pick: the color in all four notations, and
		# the numbers behind it.
		get detail
			colorDetail(store.picked, store.colorSpace, store.format)

		# The same color as a plain hex, for the things that paint: the handle and the loupe.
		get swatch
			toHex(store.picked, store.colorSpace)

		get isOklch
			store.colorSpace == 'oklch'

		# either of the perceptual spaces: neither is a pair of gradients over a flat hue
		get isPerceptual
			store.colorSpace != 'hsv'

		# A plain HSV square is two gradients over a flat hue, which is how Spectrum draws it
		# and what the browser is good at. Everything else is painted pixel by pixel instead
		# (see lib/paint-area.ts): a perceptual square's edges are curves no pair of gradients
		# follows, and a rainbow is a dozen hue stops crossed with a second axis.
		get isPainted
			store.isPerceptual or store.isRainbow

		get gradientStyle
			return '' if store.isPainted
			const hue = toHex({ hue: store.hue, x: 1, y: 1, alpha: 1 }, 'hsv')
			"background: linear-gradient(to top, rgb(0 0 0) 0%, rgb(0 0 0 / 0%) 100%), linear-gradient(to right, rgb(255 255 255) 0%, rgb(255 255 255 / 0%) 100%), {hue}"

		# Spectrum positions the handle from a left and a top, and its own negative margins
		# centre it over that point.
		get handleStyle
			"left: {store.across * 100}%; top: {(1 - store.up) * 100}%"

		get sizeStyle
			"inline-size: {store.size}; block-size: {store.size}"

		# What the two axes are called, which depends on the mode as well as the space: a
		# rainbow picks a hue across, whatever the space calls its other two.
		get axisLabels
			const names = axisNames(store.colorSpace)
			if store.mode == 'hue-lightness' then { x: 'Hue', y: names.y }
			elif store.mode == 'hue-saturation' then { x: 'Hue', y: names.x }
			else names

		# What a screen reader says: the color in words, not two numbers nobody can picture.
		get accessibleValue
			describeColor(store.picked, store.colorSpace)
	}
).actions(do(store)
	const base = storeActions(store)
	{
		...base

		# Changing the space on its own keeps the color and changes only the axes it is
		# described by: hsv(210, 1, 1) and the OKLCH that matches it are the same blue, and a
		# picker that jumped to white on the way across would be losing the user's work. A
		# caller that sets the axes in the same breath means those, so they win.
		update: do(values)
			const changingSpace = values and values.colorSpace and values.colorSpace != store.colorSpace and values.hue == undefined and values.x == undefined and values.y == undefined
			const held = changingSpace ? toHex(store.picked, store.colorSpace) : ''
			base.update(values)
			store.setColor(held) if changingSpace

		setHue: do(hue) store.hue = hue

		# A point on the square, 0 to 1 across and up — whichever axes the mode is picking, so
		# a drag never has to know. Both at once: setting them one at a time would have a page
		# see a color that was never picked.
		setPosition: do(across, up)
			const next = colorAt(clamp(across, 0, 1), clamp(up, 0, 1), store.mode, store.picked)
			store.hue = wrapDegrees(next.hue)
			store.x = clamp(next.x, 0, 1)
			store.y = clamp(next.y, 0, 1)

		setAlpha: do(alpha) store.alpha = clamp(alpha, 0, 1)

		# A color from anywhere — a text field, a swatch, a page's own state — in any CSS
		# syntax, `oklch()` included. The hue comes with it; a color that cannot be read
		# leaves the square as it was rather than jumping to black.
		setColor: do(text)
			const parsed = parseColor(text, store.colorSpace)
			return no unless parsed
			store.hue = parsed.hue
			store.x = parsed.x
			store.y = parsed.y
			store.alpha = parsed.alpha
			yes
	}
)

# A ColorAreaStore from loose values (invalid ones are dropped instead of throwing).
export const createColorAreaStore = storeFactory(ColorAreaStore)
