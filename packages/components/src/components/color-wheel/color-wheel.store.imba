import { types } from 'mobx-state-tree'
import { COLOR_FORMATS, COLOR_SPACES, colorDetail, formatColor, hueName, hueStops, parseColor, toHex, wrapDegrees } from '../../lib/color'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'

# The spaces a picker can work in and the ways a color can be written, re-exported so a page
# importing this component has them to hand (`<ColorArea colorSpace='oklch' format='oklch'>`).
export { COLOR_FORMATS, COLOR_SPACES } from '../../lib/color'

# Everything a ColorWheel shows. Add a field per attribute; `<ColorWheel hue=210>` sets it.
export const ColorWheelStore = types.model('ColorWheelStore', {
	# Where the handle sits on the ring, 0 to 360. A wheel picks a hue and nothing else: the
	# square in its middle picks the rest.
	hue: types.optional(types.number, 210)
	# Which space the ring is drawn in. An OKLCH ring is the quieter one: its hues are held at
	# one perceived lightness, so none of them shouts over the others.
	# The color, as a page would write one. It works both ways: set it and the control
	# moves to that color; move the control and it is rewritten, in this component's own
	# format. A page holding a color has no way in through a hue and two positions.
	color: types.optional(types.string, '')
	colorSpace: types.optional(types.enumeration('ColorSpace', COLOR_SPACES), 'hsv')
	format: types.optional(types.enumeration('ColorFormat', COLOR_FORMATS), 'hex')
	# How wide the whole wheel is drawn, as CSS writes it.
	size: types.optional(types.string, '192px')
	# How thick the ring is. What is left in the middle is for a color area.
	thickness: types.optional(types.string, '24px')
	# Whether the color this control holds has been checked, and how it came out (see
	# lib/field.ts). Spectrum draws neither state on a color control, so the ring in
	# validation.styles.imba does.
	validation: types.optional(types.enumeration('ColorWheelValidation', VALIDATION_STATES), 'neutral')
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
			{ hue: store.hue, x: 1, y: store.colorSpace == 'oklch' ? 0.7 : 1, alpha: 1 }

		# What the control's own numbers come out as. `color` is the field beside it, which a
		# page may also write; lib/color-sync keeps the two in step.
		get derivedColor
			formatColor(store.picked, store.colorSpace, store.format)

		get swatch
			toHex(store.picked, store.colorSpace)

		# Everything a page might want from the pick: the color in all four notations and the
		# numbers behind it. A wheel picks a hue, so that is the one to read — `detail.hue`.
		get detail
			colorDetail(store.picked, store.colorSpace, store.format)

		# The ring: every hue in a circle, starting at three o'clock. `conic-gradient` starts at
		# twelve, so it is turned a quarter to meet the two things that measure from three —
		# the handle's own `rotate()`, and the angle a pointer is read at. The stops are worked
		# out in the wheel's own space rather than left to the browser.
		get wheelStyle
			# a disabled wheel is grey, and the styles say which grey; an inline gradient here
			# would win over that rule
			return '' if store.disabled
			const stops = hueStops(store.colorSpace, 24).map(do(color, index) "{color} {index * 15}deg")
			"background: conic-gradient(from 90deg, {stops.join(', ')})"

		# Spectrum's own sizes, handed over as the mod hooks it reads, so its rules — the
		# handle's reach out to the middle of the ring included — follow these two props.
		get sizeStyle
			"--mod-colorwheel-width: {store.size}; --mod-colorwheel-height: {store.size}; --mod-colorwheel-track-width: {store.thickness}"

		# Placed on the ring by its own angle, as a left and a top — not by a rotation.
		# `rotate()` would turn everything inside the handle with it, and the loupe that hangs
		# above the handle would swing round the circle and end up upside down at the bottom.
		# The reach stays in CSS so it follows Spectrum's own sizes; only the sine and cosine
		# come from here.
		get handleStyle
			const angle = wrapDegrees(store.hue) * Math.PI / 180
			# Half the wheel's own box, less half the ring's thickness: the middle of the
			# track. The 50% is of the wheel itself, not of a token — a wheel sized by a prop,
			# by a parent or by a percentage lands its handle on its own ring either way,
			# which the token's own width could not promise.
			const reach = 'calc(50% - var(--spectrum-colorwheel-track-width) / 2)'
			const across = Math.cos(angle).toFixed(5)
			const down = Math.sin(angle).toFixed(5)
			"left: calc(50% + {across} * {reach}); top: calc(50% + {down} * {reach}); transform: none"

		get accessibleValue
			"{Math.round(wrapDegrees(store.hue))} degrees, {hueName(store.hue)}"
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
			const changingSpace = values and values.colorSpace and values.colorSpace != store.colorSpace and values.hue == undefined
			const held = changingSpace ? toHex(store.picked, store.colorSpace) : ''
			base.update(values)
			store.setColor(held) if changingSpace

		setHue: do(hue) store.hue = wrapDegrees(hue)

		# A color from anywhere, in any CSS syntax: the wheel takes its hue and leaves the
		# rest to whatever is picking it.
		setColor: do(text)
			const parsed = parseColor(text, store.colorSpace)
			return no unless parsed
			store.hue = parsed.hue
			yes
	}
)

# A ColorWheelStore from loose values (invalid ones are dropped instead of throwing).
export const createColorWheelStore = storeFactory(ColorWheelStore)
