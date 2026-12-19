import { types } from 'mobx-state-tree'
import { ariaInvalidFor, VALIDATION_STATES } from '../../lib/field'
import { storeActions, storeFactory } from '../../lib/store-tag'

export const RADIO_SIZES = ['S', 'M', 'L', 'XL']

# Everything one Radio shows. A radio on its own is a choice of one, which is no choice at all:
# the useful unit is a RadioGroup, which holds the value and hands each of these what it needs.
export const RadioStore = types.model('RadioStore', {
	# The words beside the button. A radio with no label is a dot that says nothing, so give
	# one here or an `aria-label` on the tag.
	label: types.optional(types.string, '')
	# what the group's value is when this one is picked
	value: types.optional(types.string, '')
	size: types.optional(types.enumeration('RadioSize', RADIO_SIZES), 'M')
	checked: types.optional(types.boolean, no)
	# The accented dot Spectrum uses where the choice carries weight.
	emphasized: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('RadioValidation', VALIDATION_STATES), 'neutral')
	# Shown, read out, and not to be changed. Unlike `disabled` it stays in the tab order,
	# because a value worth reading is worth reaching.
	readOnly: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	# the name a form would send this under; a group gives every button its own
	name: types.optional(types.string, '')
}).views(do(store)
	{
		get sizeClass
			"spectrum-Radio--size{store.size}"

		get isValid
			store.validation == 'valid'

		get isInvalid
			store.validation == 'invalid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get inert
			store.disabled or store.readOnly
	}
).actions(do(store)
	{
		...storeActions(store)
		setChecked: do(checked) store.set('checked', !!checked) # type: (checked: boolean) => boolean
	}
)

# Everything a RadioGroup shows: the question over the whole set, which button is picked, and
# how the buttons are laid out. The buttons are its children. The label, the layout and the
# words underneath are a <FieldGroup>'s job, which this hands them to — one copy of that for
# every set of fields in the library.
export const RadioGroupStore = types.model('RadioGroupStore', {
	# What the set as a whole is asking. Read out as the group's name.
	label: types.optional(types.string, '')
	# the value of the button that is picked
	value: types.optional(types.string, '')
	# the buttons in a row rather than down the page
	horizontal: types.optional(types.boolean, no)
	size: types.optional(types.enumeration('RadioGroupSize', RADIO_SIZES), 'M')
	emphasized: types.optional(types.boolean, no)
	validation: types.optional(types.enumeration('RadioGroupValidation', VALIDATION_STATES), 'neutral')
	readOnly: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
	required: types.optional(types.boolean, no)
	# the name every button is sent under, so a form treats them as one set. Left empty, the
	# group makes one up, because radios without a shared name are not a set to the browser.
	name: types.optional(types.string, '')
	# the label beside the buttons rather than above them
	sideLabel: types.optional(types.boolean, no)
	# the words under the set: what is expected, or what went wrong
	helpText: types.optional(types.string, '')
	errorText: types.optional(types.string, '')
}).views(do(store)
	{
		get isInvalid
			store.validation == 'invalid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		# what each button in the set is handed, so one place decides how they all look
		get buttonSettings
			{
				size: store.size
				emphasized: store.emphasized
				readOnly: store.readOnly
				disabled: store.disabled
				validation: store.validation
			}
	}
).actions(do(store)
	{
		...storeActions(store)
		select: do(value) store.set('value', value) # type: (value: string) => boolean
	}
)

# A RadioStore from loose values (invalid ones are dropped instead of throwing).
export const createRadioStore = storeFactory(RadioStore)
# A RadioGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createRadioGroupStore = storeFactory(RadioGroupStore)
