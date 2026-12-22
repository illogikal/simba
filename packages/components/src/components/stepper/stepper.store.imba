import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const STEPPER_SIZES = ['S', 'M', 'L', 'XL']

# Rounds to the nearest step from `min`, and takes the float noise off: 0.1 + 0.2 is 0.3 here,
# not 0.30000000000000004, which is what a reader would otherwise see in the field.
const toStep = do(value, min, max, step)
	return Math.min(Math.max(value, min), max) unless step > 0
	const steps = Math.round((value - min) / step)
	const places = String(step).includes('.') ? String(step).split('.')[1].length : 0
	const landed = Number((min + steps * step).toFixed(Math.min(places + 2, 12)))
	Math.min(Math.max(landed, min), max)

# Everything a Stepper shows: a number, and the two little buttons that walk it. A page reads
# `value`; everything else is how far each press moves it and how the field looks.
export const StepperStore = types.model('StepperStore', {
	value: types.optional(types.number, 0)
	min: types.optional(types.number, 0)
	max: types.optional(types.number, 100)
	# how far one press, or one arrow key, moves it
	step: types.optional(types.number, 1)
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('StepperSize', STEPPER_SIZES), 'M')
	quiet: types.optional(types.boolean, no)
	# no border until it is hovered or has the keyboard, and only as wide as its number
	autoWidth: types.optional(types.boolean, no)
	# the number can be typed as well as stepped. Off, the field is read-only and the buttons
	# are the only way to move it.
	typable: types.optional(types.boolean, yes)
	disabled: types.optional(types.boolean, no)
	readOnly: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('StepperValidation', VALIDATION_STATES), 'neutral')
	# the words under the field: what is expected, or what went wrong
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
	# what a form would send the number under
	name: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-Stepper--size{store.size}"

		# the field inside is a Textfield and takes that package's own size class
		get textfieldSizeClass
			"spectrum-Textfield--size{store.size}"

		# the value pulled onto a step and inside its bounds — what the field actually shows
		get steppedValue
			toStep(store.value, store.min, store.max, store.step)

		get shownValue
			String(store.steppedValue)

		get atMin
			store.steppedValue <= store.min

		get atMax
			store.steppedValue >= store.max

		get isInvalid
			store.validation == 'invalid'

		get isValid
			store.validation == 'valid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get inert
			store.disabled or store.readOnly

		# the words under the field: the error while it is invalid, the help text otherwise
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		# A field that grows with its number rather than sitting at a fixed width. The number's
		# own length decides it, with room for the buttons.
		get autoWidthStyle
			return '' unless store.autoWidth
			"inline-size: calc({Math.max(store.shownValue.length, 2)}ch + 5.5em)"
	}
).actions(do(store)
	{
		...storeActions(store)
		# Sets the number, pulled onto a step and inside its bounds.
		setValue: do(value)
			const next = Number(value)
			return store.value if Number.isNaN(next)
			store.set('value', toStep(next, store.min, store.max, store.step))
		# type: (value: number) => unknown
		increment: do store.setValue(store.steppedValue + (store.step > 0 ? store.step : 1)) # type: () => unknown
		decrement: do store.setValue(store.steppedValue - (store.step > 0 ? store.step : 1)) # type: () => unknown
	}
)

# A StepperStore from loose values (invalid ones are dropped instead of throwing).
export const createStepperStore = storeFactory(StepperStore)
