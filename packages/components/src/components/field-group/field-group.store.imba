import { types } from 'mobx-state-tree'
import { storeActions, storeFactory } from '../../lib/store-tag'
import { VALIDATION_STATES, ariaInvalidFor } from '../../lib/field'

export const FIELD_GROUP_SIZES = ['S', 'M', 'L', 'XL']

# Everything a FieldGroup shows.
#
# A field group is the row the other fields live in: a label for the set, the fields
# themselves, and the words underneath that say what is expected or what went wrong. It
# carries `validation` like every other field in the library (lib/field.ts), and is the first
# thing that can show the *words* behind it rather than only the ring.
export const FieldGroupStore = types.model('FieldGroupStore', {
	label: types.optional(types.string, '')
	size: types.optional(types.enumeration('FieldGroupSize', FIELD_GROUP_SIZES), 'M')
	# the fields side by side rather than stacked
	horizontal: types.optional(types.boolean, no)
	# the label beside the fields rather than above them
	sideLabel: types.optional(types.boolean, no)
	# the words under the group: what is expected of it
	helpText: types.optional(types.string, '')
	# the words under the group when it is wrong, in place of the help. A group that is
	# invalid and has nothing to say here is a group that tells a reader only that something
	# is wrong, which is the thing `validation` on its own could never fix.
	errorText: types.optional(types.string, '')
	validation: types.optional(types.enumeration('ValidationState', VALIDATION_STATES), 'neutral')
	required: types.optional(types.boolean, no)
	disabled: types.optional(types.boolean, no)
}).views(do(store)
	{
		get isInvalid
			store.validation == 'invalid'

		get isValid
			store.validation == 'valid'

		get ariaInvalid
			ariaInvalidFor(store.validation)

		get layoutClass
			store.horizontal ? 'spectrum-FieldGroup--horizontal' : 'spectrum-FieldGroup--vertical'

		get labelClass
			store.sideLabel ? 'spectrum-FieldGroup--sidelabel' : 'spectrum-FieldGroup--toplabel'

		# The size was only being passed down to the label and the help text. The side-labelled
		# grid needs it on the element too: the gap between a label and the field beside it is a
		# per-size token, the same one the text field keys off its own size class.
		get sizeClass
			"spectrum-FieldGroup--size{store.size}"

		# the error replaces the help when there is one, because two lines of small grey and
		# red text under one group is two things to read and one of them is stale
		get shownHelp
			store.isInvalid and store.errorText ? store.errorText : store.helpText

		get showsHelp
			!!store.shownHelp

		# red words for the error, grey for the help
		get helpVariant
			store.isInvalid and store.errorText ? 'negative' : 'neutral'

		# the alert triangle belongs to the error, not to a hint
		get showsErrorIcon
			store.isInvalid and !!store.errorText
	}
).actions(do(store)
	{
		...storeActions(store)
	}
)

# A FieldGroupStore from loose values (invalid ones are dropped instead of throwing).
export const createFieldGroupStore = storeFactory(FieldGroupStore)
