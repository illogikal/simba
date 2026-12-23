import { types } from 'mobx-state-tree'
import { COLOR_FORMATS, COLOR_SPACES, axisNames, axisStops, clamp, colorDetail, describeColor, formatColor, hueName, hueStops, parseColor, rangeColor, rangeStops, toHex, wrapDegrees } from '../../lib/color'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The spaces a picker can work in and the ways a color can be written, re-exported so a page
# importing this component has them to hand (`<ColorArea colorSpace='oklch' format='oklch'>`).
export { COLOR_FORMATS, COLOR_SPACES } from '../../lib/color'

# What the track runs through. `hue` is the rainbow a color area takes its hue from; `x` and
# `y` are the space's other two axes — saturation and brightness in HSV, chroma and lightness
# in OKLCH — and `alpha` is how opaque the color is.
export const COLOR_SLIDER_CHANNELS = ['hue', 'x', 'y', 'alpha']

# Everything a ColorSlider shows. Add a field per attribute; `<ColorSlider vertical>`.
export const ColorSliderStore = types.model('ColorSliderStore', {
	channel: types.optional(types.enumeration('ColorSliderChannel', COLOR_SLIDER_CHANNELS), 'hue')
	# The color the other channels are held at while this one runs, and which the track is
	# drawn from. A hue track ignores everything but its own axis.
	hue: types.optional(types.number, 210)
	x: types.optional(types.number, 1)
	y: types.optional(types.number, 1)
	alpha: types.optional(types.number, 1)
	# Where the handle sits along a custom range, 0 to 1. The channels keep their own position
	# in the color itself; a range of the page's own colors has nowhere else to put it.
	position: types.optional(types.number, 0)
	# The color, as a page would write one. It works both ways: set it and the control
	# moves to that color; move the control and it is rewritten, in this component's own
	# format. A page holding a color has no way in through a hue and two positions.
	color: types.optional(types.string, '')
	colorSpace: types.optional(types.enumeration('ColorSpace', COLOR_SPACES), 'hsv')
	format: types.optional(types.enumeration('ColorFormat', COLOR_FORMATS), 'hex')
	# A track of the page's own colors instead of one of a color's own axes: a list of CSS
	# colors, written one per line or separated by commas, run through in order. A palette's
	# own ramp, a brand's spectrum, a heat scale — anything the page wants picked from. With
	# fewer than two readable colors in it, the slider stays on its `channel`.
	colors: types.optional(types.string, '')
	# A column rather than a row: how a slider sits beside a color area.
	vertical: types.optional(types.boolean, no)
	# How long the track is drawn, as CSS writes it.
	length: types.optional(types.string, '192px')
	# Whether the color this control holds has been checked, and how it came out (see
	# lib/field.ts). Spectrum draws neither state on a color control, so the ring in
	# validation.styles.imba does.
	validation: types.optional(types.enumeration('ColorSliderValidation', VALIDATION_STATES), 'neutral')
	# The words underneath: what is expected, and what went wrong. The error is shown in
	# place of the help text while the field is invalid.
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# Fill the column the slider is in, rather than its own `length`.
	fullWidth: types.optional(types.boolean, no)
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

		# What the handle sits on, which has to be what the track paints under it. A hue track
		# runs the hues at their own strength — full in HSV, and in OKLCH at the one lightness
		# that keeps every hue inside the gamut — so a hue slider's handle shows that, not the
		# color the other two axes happen to be holding. (In OKLCH a lightness of 1 is white
		# whatever the hue, which is what a hue handle used to show.)
		get shown
			return store.picked unless store.isHue
			{ hue: store.hue, x: 1, y: store.colorSpace == 'oklch' ? 0.7 : 1, alpha: store.alpha }

		# The colors a custom range holds, in order. Written one per line or comma-separated.
		get rangeColors
			rangeStops(store.colors.split(/[,\n]/).filter(do $1.trim!))

		# A range of its own replaces the channel: there is no hue or alpha to run through,
		# only the page's own colors.
		get isRange
			store.rangeColors.length > 1

		get isHue
			store.channel == 'hue' and !store.isRange

		# Where the handle sits, 0 to 1 along the track. Every channel but the hue already
		# counts that way; the hue counts in degrees.
		get fraction
			if store.isRange then clamp(store.position, 0, 1)
			elif store.isHue then wrapDegrees(store.hue) / 360
			elif store.channel == 'alpha' then clamp(store.alpha, 0, 1)
			elif store.channel == 'y' then clamp(store.y, 0, 1)
			else clamp(store.x, 0, 1)

		# The color the slider is picking, written the way `format` asks for.
		# What the control's own numbers come out as. `color` is the field beside it, which a
		# page may also write; lib/color-sync keeps the two in step.
		get derivedColor
			formatColor(store.shown, store.colorSpace, store.format)

		# Where the handle is along a custom range, as a color. The range is the thing being
		# picked from, so this is what the handle, the loupe and the events show.
		get rangePick
			rangeColor(store.rangeColors, store.fraction, store.colorSpace) or '#000000'

		# The same color as a plain hex, for the handle and the loupe.
		get swatch
			store.isRange ? store.rangePick : toHex(store.shown, store.colorSpace)

		# Everything a page might want from the pick: the color in all four notations, the
		# numbers behind it, and how far along its own track this slider is. On a custom range
		# the numbers are those of the color it landed on, since that is what was picked.
		get detail
			const picked = store.isRange ? (parseColor(store.rangePick, store.colorSpace) or store.shown) : store.shown
			{ ...colorDetail(picked, store.colorSpace, store.format), value: store.fraction, channel: store.isRange ? 'range' : store.channel }

		# The track: every hue for a hue slider, and for the rest the color it is given with
		# that one axis run from end to end. The stops are worked out rather than left to the
		# browser, because a straight line through sRGB is not the path the axis takes.
		get gradientStyle
			const to = store.vertical ? 'to top' : 'to right'
			let stops = []
			if store.isRange
				stops = store.rangeColors
			elif store.isHue
				# a hue ramp shows the hues themselves, at full strength, rather than the
				# current color's own muted version of each
				stops = hueStops(store.colorSpace, 12)
			elif store.channel == 'alpha'
				const solid = store.swatch
				stops = ["{solid}00", solid]
			else
				stops = axisStops(store.picked, store.colorSpace, (store.channel == 'y' ? 'y' : 'x'))
			"background: linear-gradient({to}, {stops.join(', ')})"

		# Spectrum positions the handle from a left or a top, and centres it on that point.
		get handleStyle
			store.vertical ? "top: {(1 - store.fraction) * 100}%" : "left: {store.fraction * 100}%"

		get trackStyle
			store.vertical ? "block-size: {store.length}" : "inline-size: {store.length}"

		# What the slider is called, which depends on the space: HSV picks saturation and
		# brightness, OKLCH chroma and lightness.
		get accessibleLabel
			if store.isRange then 'Color'
			elif store.isHue then 'Hue'
			elif store.channel == 'alpha' then 'Opacity'
			elif store.channel == 'y' then axisNames(store.colorSpace).y
			else axisNames(store.colorSpace).x

		# What a screen reader says. "210 degrees" pictures nothing, so a hue is named as well.
		get accessibleValue
			if store.isRange
				"{Math.round(store.fraction * 100)}%, {describeColor(parseColor(store.rangePick, store.colorSpace) or store.picked, store.colorSpace)}"
			elif store.isHue
				"{Math.round(wrapDegrees(store.hue))} degrees, {hueName(store.hue)}"
			else
				"{Math.round(store.fraction * 100)}%"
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
			const changingSpace = values and values.colorSpace and values.colorSpace != store.colorSpace and values.hue == undefined and values.x == undefined and values.y == undefined and values.alpha == undefined
			const held = changingSpace ? toHex(store.picked, store.colorSpace) : ''
			base.update(values)
			store.setColor(held) if changingSpace

		# From a fraction of the track, which is what a drag and the arrow keys both have.
		setFraction: do(fraction)
			const within = clamp(fraction, 0, 1)
			if store.isRange then store.position = within
			elif store.isHue then store.hue = within * 360
			elif store.channel == 'alpha' then store.alpha = within
			elif store.channel == 'y' then store.y = within
			else store.x = within

		# A color from anywhere, in any CSS syntax: it sets the channels this slider is
		# holding steady as well as its own.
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

# A ColorSliderStore from loose values (invalid ones are dropped instead of throwing).
export const createColorSliderStore = storeFactory(ColorSliderStore)
