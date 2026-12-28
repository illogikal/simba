import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { strings } from '../../lib/strings'

export const DIAL_SIZES = ['M', 'S']

# A dial turns through three quarters of a circle: its lowest value points down and to the
# left, its highest down and to the right, and the quarter at the bottom is the gap between
# them. Spectrum draws the two end ticks at the same angles.
export const DIAL_SWEEP = 270
export const DIAL_START = -45

const clamp = do(value, low, high) Math.min(high, Math.max(low, value))

# Everything a Dial shows.
export const DialStore = types.model('DialStore', {
	value: types.optional(types.number, 0)
	min: types.optional(types.number, 0)
	max: types.optional(types.number, 100)
	step: types.optional(types.number, 1)
	label: types.optional(types.string, '')
	# The label names the dial for a screen reader but isn't drawn: a volume knob in a player.
	hideLabel: types.optional(types.boolean, no)
	# Written after the number, shown and read out: '%' makes a volume say "80%", not "80".
	unit: types.optional(types.string, '')
	# show the number beside the label
	showValue: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('DialSize', DIAL_SIZES), 'M')
	# Whether what the dial holds has been checked, and how it came out (see lib/field.ts).
	# Spectrum draws neither state on a dial, so the ring in validation.styles.imba does.
	validation: types.optional(types.enumeration('DialValidation', VALIDATION_STATES), 'neutral')
	# The words underneath: what is expected, and what went wrong. The error is shown in
	# place of the help text while the field is invalid.
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		# min and max the right way round, whichever way they were given
		get low
			Math.min(store.min, store.max)

		get high
			Math.max(store.min, store.max)

		get span
			store.high - store.low

		get picked
			clamp(store.value, store.low, store.high)

		# where the value sits between the ends, 0 to 1
		get fraction
			store.span ? (store.picked - store.low) / store.span : 0

		# the handle's own turn, which the marker on it points along
		get angle
			DIAL_START + store.fraction * DIAL_SWEEP

		get handleStyle
			"transform: rotate({store.angle.toFixed(2)}deg)"

		# a step of 0 means a dial that moves smoothly: it is reported to the input as 'any'
		get stepAttribute
			store.step > 0 ? String(store.step) : 'any'

		# Snap a value to the dial's own steps, and keep it between the ends. The steps are
		# counted from the low end, as a range input counts them.
		snap: do(value)
			const held = clamp(value, store.low, store.high)
			return held unless store.step > 0
			clamp(store.low + Math.round((held - store.low) / store.step) * store.step, store.low, store.high)

		# how many digits a step needs, so 0.1 doesn't read as 0.30000000000000004
		get decimals
			const text = String(store.step)
			const at = text.indexOf('.')
			at < 0 ? 0 : text.length - at - 1

		get valueText
			"{store.picked.toFixed(store.decimals)}{store.unit}"

		get accessibleLabel
			store.label or strings.dial

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		# the words underneath: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get ariaInvalid
			ariaInvalidFor(store.validation)

		# what a page is handed with every input and change
		get detail # type: { value: number, fraction: number, min: number, max: number }
			{ value: store.picked, fraction: store.fraction, min: store.low, max: store.high }
	}
).actions(do(store)
	const base = storeActions(store)
	return {
		...base

		# Moving an end moves the value with it: a dial told its highest value is now 50 while
		# it is turned to 80 would otherwise point past its own end. The same goes for a step:
		# a value that no longer sits on one is settled onto the nearest.
		set: do(key, value)
			const ok = base.set(key, value)
			store.settle! if ok and (key == 'min' or key == 'max' or key == 'step')
			ok

		update: do(values = {})
			base.update(values)
			store.settle!

		settle: do
			const next = store.snap(store.value)
			store.value = next unless Number.isNaN(next) or next == store.value

		# the one way the value moves: everything that sets it (a drag, the keyboard, a page)
		# goes through the dial's own steps and ends
		setValue: do(value)
			const next = store.snap(value)
			store.value = next unless Number.isNaN(next)

		# a point on the dial's sweep, 0 at the low end and 1 at the high end
		setFraction: do(fraction)
			store.setValue(store.low + clamp(fraction, 0, 1) * store.span)
	}
)

# A DialStore from loose values (invalid ones are dropped instead of throwing).
export const createDialStore = storeFactory(DialStore)
